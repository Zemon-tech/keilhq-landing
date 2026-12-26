

type IbKind = "client" | "news" | "note";

export const IB_ROWS: { kind: IbKind; out?: number; from: string; subject: string; date: string; flag?: boolean }[] = [
  { kind: "client", from: "Maya Lopez", subject: "Homepage feedback: can the pricing link be easier to find?", date: "Dec 8", flag: true },
  { kind: "news", out: 0, from: "Weekly Digest", subject: "Five launch ideas worth stealing", date: "Dec 8" },
  { kind: "client", from: "Ravi Menon", subject: "Invoice question for November", date: "Dec 7", flag: true },
  { kind: "note", out: 1, from: "Notion", subject: "Satyajit mentioned you in a page", date: "Dec 7" },
  { kind: "news", out: 2, from: "Product Hunt", subject: "Today\u2019s top products", date: "Dec 6" },
  { kind: "client", from: "Dana Reed", subject: "Kickoff notes from Tuesday", date: "Dec 5" },
  { kind: "note", out: 3, from: "GitHub", subject: "Build failed on main", date: "Dec 5" },
  { kind: "news", out: 4, from: "The Hustle", subject: "Why small teams ship faster", date: "Dec 4" },
];
