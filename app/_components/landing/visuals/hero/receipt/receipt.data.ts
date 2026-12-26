/** The paper receipt in the camera view. */
export const RC_RECEIPT = {
  shop: "Stationery shop",
  date: "9 Apr 2026",
  lines: [
    ["Notebooks x4", "600"],
    ["Pens", "350"],
    ["Folders", "300"],
  ] as [string, string][],
  total: "1,250",
};

/** What the phone reads from the photo, in the order the fields tick in. */
export const RC_FIELDS = [
  { label: "Vendor", value: "Stationery shop" },
  { label: "Date", value: "9 Apr 2026" },
  { label: "Total", value: "\u20b91,250" },
  { label: "Category", value: "Office supplies" },
] as const;

export type RcTxn = {
  group: string;
  name: string;
  sub: string;
  tags: string[];
  amount: string;
};

/** The ledger before the new expense lands. */
export const RC_TXNS: RcTxn[] = [
  { group: "APRIL 8, 2026", name: "Google Workspace", sub: "Google", tags: ["EXPENSE", "SOFTWARE", "PAID"], amount: "\u2013 \u20b98,250" },
  { group: "APRIL 6, 2026", name: "CDN egress", sub: "Vendor", tags: ["EXPENSE", "INFRASTRUCTURE", "PENDING"], amount: "\u2013 \u20b96,800" },
  { group: "APRIL 4, 2026", name: "AWS \u2014 production", sub: "AWS", tags: ["EXPENSE", "INFRASTRUCTURE", "PENDING"], amount: "\u2013 \u20b941,200" },
];

/** The expense that gets logged from the photo. */
export const RC_NEW_TXN: RcTxn = {
  group: "APRIL 9, 2026",
  name: "Office supplies",
  sub: "Stationery shop",
  tags: ["EXPENSE", "OFFICE", "PAID"],
  amount: "\u2013 \u20b91,250",
};
