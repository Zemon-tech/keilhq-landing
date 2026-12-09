/**
 * Build-time script: compiles local app/_content/blog, app/_content/changelog, and
 * app/_content/press files into JSON at app/_content/__generated__/.
 *
 * Run via: node app/_lib/build/generate-content.ts
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { unfurlMany, downloadImageToPublic } from './unfurl.ts';

const repoPath = process.cwd();
const outDir = path.join(repoPath, 'app', '_content', '__generated__');

interface AstNode {
  type?: string;
  text?: string;
  bold?: boolean;
  italic?: boolean;
  code?: boolean;
  href?: string;
  level?: number;
  children?: AstNode[];
}

function parseFrontmatter(raw: string): { data: Record<string, unknown>; body: string } {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) return { data: {}, body: raw };

  const data: Record<string, unknown> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const idx = line.indexOf(':');
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    let val: string = line.slice(idx + 1).trim();
    if (!key) continue;

    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
      data[key] = val;
    } else if (val === 'true') {
      data[key] = true;
    } else if (val === 'false') {
      data[key] = false;
    } else {
      data[key] = val;
    }
  }

  return { data, body: match[2] };
}

function parseInline(text: string): AstNode[] {
  const nodes: AstNode[] = [];
  const pattern = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
  let lastIndex = 0;
  let m: RegExpExecArray | null;

  while ((m = pattern.exec(text)) !== null) {
    if (m.index > lastIndex) {
      nodes.push({ text: text.slice(lastIndex, m.index) });
    }
    const token = m[0];
    if (token.startsWith('**') && token.endsWith('**')) {
      nodes.push({ text: token.slice(2, -2), bold: true });
    } else if (token.startsWith('*') && token.endsWith('*')) {
      nodes.push({ text: token.slice(1, -1), italic: true });
    } else if (token.startsWith('`') && token.endsWith('`')) {
      nodes.push({ text: token.slice(1, -1), code: true });
    } else if (token.startsWith('[')) {
      const linkMatch = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (linkMatch) {
        nodes.push({
          type: 'link',
          href: linkMatch[2],
          children: [{ text: linkMatch[1] }],
        });
      } else {
        nodes.push({ text: token });
      }
    }
    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < text.length) {
    nodes.push({ text: text.slice(lastIndex) });
  }

  return nodes.length > 0 ? nodes : [{ text: '' }];
}

function parseMarkdownToAst(body: string): AstNode[] {
  const lines = body.split(/\r?\n/);
  const blocks: AstNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (!line.trim()) {
      i++;
      continue;
    }

    if (line.trim().startsWith('```')) {
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i++;
      }
      i++;
      blocks.push({ type: 'code', children: [{ text: codeLines.join('\n') }] });
      continue;
    }

    if (/^(-{3,}|\*{3,})$/.test(line.trim())) {
      blocks.push({ type: 'divider' });
      i++;
      continue;
    }

    const headingMatch = line.match(/^(#{1,6})\s+(.+)$/);
    if (headingMatch) {
      blocks.push({
        type: 'heading',
        level: headingMatch[1].length,
        children: parseInline(headingMatch[2].trim()),
      });
      i++;
      continue;
    }

    if (/^[-*]\s+/.test(line)) {
      const items: AstNode[] = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i])) {
        const text = lines[i].replace(/^[-*]\s+/, '');
        items.push({
          type: 'list-item',
          children: [{ type: 'list-item-content', children: parseInline(text) }],
        });
        i++;
      }
      blocks.push({ type: 'unordered-list', children: items });
      continue;
    }

    if (/^\d+\.\s+/.test(line)) {
      const items: AstNode[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i])) {
        const text = lines[i].replace(/^\d+\.\s+/, '');
        items.push({
          type: 'list-item',
          children: [{ type: 'list-item-content', children: parseInline(text) }],
        });
        i++;
      }
      blocks.push({ type: 'ordered-list', children: items });
      continue;
    }

    if (line.startsWith('>')) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].startsWith('>')) {
        quoteLines.push(lines[i].replace(/^>\s?/, ''));
        i++;
      }
      blocks.push({
        type: 'blockquote',
        children: [{ type: 'paragraph', children: parseInline(quoteLines.join(' ')) }],
      });
      continue;
    }

    const paraLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !/^(#{1,6}\s+|[-*]\s+|\d+\.\s+|>\s?|```|---|\*\*\*)/.test(lines[i])
    ) {
      paraLines.push(lines[i].trim());
      i++;
    }
    if (paraLines.length > 0) {
      blocks.push({ type: 'paragraph', children: parseInline(paraLines.join(' ')) });
    }
  }

  return blocks;
}

async function readMdocCollection(dirName: string) {
  const baseDir = path.join(repoPath, 'app', '_content', dirName);
  const slugs = (await fs.readdir(baseDir, { withFileTypes: true }))
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();

  const items: { slug: string; entry: Record<string, unknown> }[] = [];
  for (const slug of slugs) {
    const filePath = path.join(baseDir, slug, 'index.mdoc');
    try {
      const raw = await fs.readFile(filePath, 'utf8');
      const { data, body } = parseFrontmatter(raw);
      items.push({
        slug,
        entry: { ...data, content: parseMarkdownToAst(body) },
      });
    } catch {
      // skip directories without index.mdoc
    }
  }
  return items;
}

async function readPressCollection() {
  const baseDir = path.join(repoPath, 'app', '_content', 'press');
  const slugs = (await fs.readdir(baseDir, { withFileTypes: true }))
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();

  const items: { slug: string; entry: Record<string, unknown> }[] = [];
  for (const slug of slugs) {
    const filePath = path.join(baseDir, slug, 'index.json');
    try {
      const raw = await fs.readFile(filePath, 'utf8');
      items.push({ slug, entry: JSON.parse(raw) });
    } catch {
      // skip directories without index.json
    }
  }
  return items;
}

async function main() {
  console.log('[cms:generate] Compiling local content...');
  await fs.mkdir(outDir, { recursive: true });

  const blogData = await readMdocCollection('blog');
  await fs.writeFile(path.join(outDir, 'blog.json'), JSON.stringify(blogData, null, 2));
  console.log(`  ✓ blog: ${blogData.length} posts`);

  const changelogData = await readMdocCollection('changelog');
  await fs.writeFile(path.join(outDir, 'changelog.json'), JSON.stringify(changelogData, null, 2));
  console.log(`  ✓ changelog: ${changelogData.length} entries`);

  const pressItems = await readPressCollection();
  const pressUrls = pressItems
    .map((item) => item.entry.url)
    .filter((url): url is string => typeof url === 'string' && url.length > 0);
  const unfurled = await unfurlMany(pressUrls);
  const pressData = [];
  for (const item of pressItems) {
    const entry = { ...item.entry };
    const url = entry.url;
    const meta = typeof url === 'string' ? unfurled[url] ?? null : null;
    if (!entry.thumbnail && meta?.image) {
      const downloaded = await downloadImageToPublic(meta.image, item.slug);
      if (downloaded) entry.thumbnail = downloaded;
    }
    pressData.push({ ...item, entry, unfurled: meta });
  }
  await fs.writeFile(path.join(outDir, 'press.json'), JSON.stringify(pressData, null, 2));
  console.log(`  ✓ press: ${pressData.length} items`);

  console.log('[cms:generate] Done → app/_content/__generated__/');
}

main().catch((err) => {
  console.error('[cms:generate] Failed:', err);
  process.exit(1);
});
