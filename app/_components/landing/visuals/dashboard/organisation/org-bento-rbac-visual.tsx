export function OrgBentoRbacVisual() {
  return (
    <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-left">
      <div className="rounded-sm border border-border bg-background p-3 flex flex-col gap-1.5">
        <span className="text-[10.5px] font-semibold text-copper">Isolated Workspaces</span>
        <div className="rounded-md bg-card/70 px-2.5 py-1.5 text-[11px] font-medium text-foreground">
          Personal Workspace · Private
        </div>
        <div className="rounded-md bg-card/70 px-2.5 py-1.5 text-[11px] font-medium text-foreground">
          Acme Corp Organisation · 14 seats
        </div>
      </div>

      <div className="rounded-sm border border-border bg-background p-3 flex flex-col gap-1.5">
        <span className="text-[10.5px] font-medium text-muted-foreground">Team Roles (RBAC)</span>
        <div className="flex flex-wrap gap-1 text-[10px] font-medium">
          {["Owner", "Admin", "Manager", "Member", "Guest"].map((role, idx) => (
            <span
              key={role}
              className={`px-2 py-0.5 rounded ${
                idx < 2
                  ? "bg-primary text-primary-foreground"
                  : "bg-card border border-border text-foreground"
              }`}
            >
              {role}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
