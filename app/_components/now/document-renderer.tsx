import React from "react";

export interface DocumentNode {
  type?: string;
  text?: string;
  bold?: boolean;
  italic?: boolean;
  code?: boolean;
  strikethrough?: boolean;
  underline?: boolean;
  href?: string;
  level?: number;
  language?: string;
  children?: DocumentNode[];
}

export function getNodeText(node: DocumentNode): string {
  if (!node) return "";
  if (typeof node.text === "string") return node.text;
  if (node.children) return node.children.map(getNodeText).join("");
  return "";
}

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

/**
 * Generates deterministic, unique heading IDs for a document so repeated
 * heading titles never collide in the DOM or Table of Contents.
 */
export function createHeadingSlugger() {
  const counts = new Map<string, number>();
  return (text: string): string => {
    const base = slugifyHeading(text);
    if (!base) return "";
    const count = counts.get(base) ?? 0;
    counts.set(base, count + 1);
    return count === 0 ? base : `${base}-${count + 1}`;
  };
}

function renderText(node: DocumentNode, key: number): React.ReactNode {
  let content: React.ReactNode = node.text ?? "";
  if (node.code) {
    content = (
      <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.875em]">
        {content}
      </code>
    );
  }
  if (node.bold) content = <strong className="font-semibold text-foreground">{content}</strong>;
  if (node.italic) content = <em>{content}</em>;
  if (node.underline) content = <u>{content}</u>;
  if (node.strikethrough) content = <s>{content}</s>;
  return <React.Fragment key={key}>{content}</React.Fragment>;
}

function renderNode(
  node: DocumentNode,
  key: number,
  getHeadingId: (text: string) => string
): React.ReactNode {
  if (typeof node.text === "string" && !node.type) {
    return renderText(node, key);
  }

  const children = node.children?.map((child, i) => renderNode(child, i, getHeadingId));

  switch (node.type) {
    case "paragraph":
      return <p key={key}>{children}</p>;

    case "heading": {
      const level = node.level ?? 2;
      const id = getHeadingId(getNodeText(node)) || undefined;
      if (level === 1) {
        return (
          <h1 key={key} id={id} className="scroll-mt-28 font-display text-2xl font-semibold tracking-tight text-foreground mt-8">
            {children}
          </h1>
        );
      }
      if (level === 2) {
        return (
          <h2 key={key} id={id} className="scroll-mt-28 font-display text-[22px] font-semibold tracking-tight text-foreground mt-8">
            {children}
          </h2>
        );
      }
      if (level === 3) {
        return (
          <h3 key={key} id={id} className="scroll-mt-28 font-display text-[18px] font-semibold tracking-tight text-foreground mt-6">
            {children}
          </h3>
        );
      }
      if (level === 4) {
        return (
          <h4 key={key} id={id} className="scroll-mt-28 font-display text-[16px] font-semibold text-foreground mt-5">
            {children}
          </h4>
        );
      }
      return (
        <h5 key={key} id={id} className="scroll-mt-28 font-display text-[15px] font-semibold text-foreground mt-4">
          {children}
        </h5>
      );
    }

    case "unordered-list":
      return (
        <ul key={key} className="list-disc pl-5 space-y-2.5">
          {children}
        </ul>
      );

    case "ordered-list":
      return (
        <ol key={key} className="list-decimal pl-5 space-y-2.5">
          {children}
        </ol>
      );

    case "list-item":
      return <li key={key}>{children}</li>;

    case "list-item-content":
      return <React.Fragment key={key}>{children}</React.Fragment>;

    case "blockquote":
      return (
        <blockquote key={key} className="border-l-2 border-border pl-5 py-1 text-muted-foreground space-y-2 my-2">
          {children}
        </blockquote>
      );

    case "code":
      return (
        <pre key={key} className="rounded-sm border border-border bg-card p-4 overflow-x-auto font-mono text-[13px]">
          <code>{children}</code>
        </pre>
      );

    case "divider":
      return <hr key={key} className="border-border my-4" />;

    case "link": {
      const href = node.href || "#";
      const isExternal = /^https?:\/\//.test(href);
      return (
        <a
          key={key}
          href={href}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
          className="underline underline-offset-4 decoration-border hover:decoration-foreground"
        >
          {children}
        </a>
      );
    }

    default:
      return children ? <React.Fragment key={key}>{children}</React.Fragment> : null;
  }
}

export function DocumentRenderer({ document }: { document: DocumentNode[] }) {
  if (!Array.isArray(document) || document.length === 0) return null;
  const getHeadingId = createHeadingSlugger();
  return <>{document.map((node, index) => renderNode(node, index, getHeadingId))}</>;
}
