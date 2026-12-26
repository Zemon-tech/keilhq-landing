export function IntGoogleMsEmailVisual() {
  return (
    <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-left">
      {[
        { title: "Google Workspace", meta: "Calendar + Meet · Drive in Motion" },
        { title: "Microsoft 365", meta: "Edit Word, Excel & PPT via OneDrive" },
        { title: "Unified Inbox", meta: "Gmail & Zoho Mail in one place" },
      ].map((col) => (
        <div
          key={col.title}
          className="rounded-sm border border-border bg-background p-3 flex flex-col gap-1.5"
        >
          <span className="text-[11px] font-semibold text-foreground">{col.title}</span>
          <span className="text-[10.5px] text-muted-foreground leading-snug">{col.meta}</span>
        </div>
      ))}
    </div>
  );
}
