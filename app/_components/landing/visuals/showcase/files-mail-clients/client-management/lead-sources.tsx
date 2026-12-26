import React from "react";
import { Database, FileSpreadsheet, FileText, Globe, Mail, Megaphone, MessageCircle } from "lucide-react";

export function LeadSources() {
  const left = [
    { label: "CSV file", icon: <FileSpreadsheet className="size-4" />, on: true },
    { label: "Gmail", icon: <Mail className="size-4" />, on: true },
    { label: "Web form", icon: <Globe className="size-4" />, on: false },
  ];
  const right = [
    { label: "Meta Lead Ads", icon: <Megaphone className="size-4" />, on: true },
    { label: "WhatsApp", icon: <MessageCircle className="size-4" />, on: false },
    { label: "Tally Forms", icon: <FileText className="size-4" />, on: false },
  ];
  const ys = [20, 118, 216];
  const node = (n: { label: string; icon: React.ReactNode; on: boolean }, x: number, y: number) => (
    <div
      key={n.label}
      className="absolute flex h-11 w-[150px] items-center gap-2.5 rounded-md border border-border bg-card px-3 shadow-[0_8px_24px_rgba(0,0,0,0.25)]"
      style={{ left: x, top: y }}
    >
      <span className="grid size-7 shrink-0 place-items-center rounded-md bg-muted text-foreground">
        {n.icon}
      </span>
      <span className="truncate text-[12.5px] font-medium text-foreground">{n.label}</span>
      <span
        className={`ml-auto size-1.5 shrink-0 rounded-full ${n.on ? "bg-copper" : "bg-muted-foreground/40"}`}
      />
    </div>
  );
  return (
    <div className="relative mx-auto h-[280px] w-[520px] max-w-full">
      <svg
        viewBox="0 0 520 280"
        className="absolute inset-0 size-full text-border"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        aria-hidden
      >
        <path d="M150 42 C190 42 180 110 212 110" />
        <path d="M150 140 H212" />
        <path d="M150 238 C190 238 180 170 212 170" />
        <path d="M370 42 C330 42 340 110 308 110" />
        <path d="M370 140 H308" />
        <path d="M370 238 C330 238 340 170 308 170" />
      </svg>

      {left.map((n, i) => node(n, 0, ys[i]))}
      {right.map((n, i) => node(n, 370, ys[i]))}

      <div className="absolute left-[212px] top-[92px] grid h-24 w-24 place-items-center rounded-lg border border-border bg-card shadow-[0_16px_40px_rgba(0,0,0,0.35)]">
        <div className="text-center">
          <Database className="mx-auto size-6 text-foreground" />
          <div className="mt-1.5 text-[12.5px] font-semibold text-foreground">Leads</div>
        </div>
      </div>
    </div>
  );
}
