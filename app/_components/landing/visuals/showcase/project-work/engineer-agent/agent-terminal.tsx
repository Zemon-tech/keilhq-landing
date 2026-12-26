/* How it works, step 2: the developer tells the coding agent what they are working on.
   A Claude Code terminal; it stays dark in both themes, as a terminal would. */
export function AgentTerminal() {
  const CORAL = "text-[#D97757]";
  const prompt =
    "I\u2019m fixing the checkout timeout on slow networks. Create a task for it in KeilHQ and log progress as we go.";
  const task = "Fix checkout timeout on slow networks";
  return (
    <div className="w-[calc(100%+20px)] sm:w-[calc(100%+32px)] overflow-hidden rounded-l-xl border border-r-0 border-white/10 bg-[#1F1F1F] font-mono text-[#E6E6E6] shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
      {/* Title bar */}
      <div className="flex items-center gap-2 bg-[#2A2A2A] px-4 py-3">
        <span className="size-3 rounded-full bg-white/25" />
        <span className="size-3 rounded-full bg-white/25" />
        <span className="size-3 rounded-full bg-white/25" />
        <span className="ml-3 text-[11.5px] text-white/45">claude &mdash; keilhq-web</span>
      </div>

      <div className="max-w-[520px] px-6 pb-6 pt-5 text-[13px] leading-[1.65]">
        <div>
          <span className={CORAL}>*</span> Welcome to <span className={CORAL}>Claude Code</span>!
        </div>

        {/* What the developer types */}
        <div className="mt-4 flex gap-2.5 rounded-md bg-white/[0.06] px-3 py-2.5 text-[#F7F8F8]">
          <span className="text-white/50">&gt;</span>
          <span>{prompt}</span>
        </div>

        {/* The agent calls the KeilHQ MCP */}
        <div className="mt-4 flex gap-2.5">
          <span className="text-emerald-400">&#9679;</span>
          <span>
            <span className="font-semibold">keilhq</span>
            <span className="text-white/55"> &middot; create_task (MCP)</span>
          </span>
        </div>
        <div className="flex gap-2.5 pl-1 text-white/60">
          <span>&#9492;</span>
          <span>
            Created &ldquo;<span className="text-[#F7F8F8]">{task}</span>&rdquo; in Development
          </span>
        </div>

        <div className="mt-3 flex gap-2.5">
          <span className="text-white/80">&#9679;</span>
          <span>Task created. I&rsquo;ll log updates to it as I work, starting with the payment call.</span>
        </div>

        <div className={`mt-4 ${CORAL}`}>* Simmering&hellip;</div>

        {/* Input */}
        <div className="mt-4 rounded-md border border-white/15 px-3 py-3 text-white/80">&gt;</div>
      </div>
    </div>
  );
}
