

export const EA_TASK = "Fix checkout timeout on slow networks";

export const EA_SIDEBAR: { section: string; open: boolean; tasks: { title: string; state: "doing" | "todo"; selected?: boolean }[] }[] = [
  { section: "Needs attention", open: true, tasks: [{ title: "Checkout fails after 30 seconds", state: "todo" }] },
  {
    section: "Unscheduled",
    open: true,
    tasks: [
      { title: "Add OAuth login", state: "doing" },
      { title: EA_TASK, state: "doing", selected: true },
      { title: "Move docs search to the new index", state: "todo" },
    ],
  },
  { section: "Recently completed", open: false, tasks: [] },
];

export const EA_SUMMARY =
  "Shashi reported checkout failing after 30 seconds. Harshit\u2019s fix in #128 is in review. Shivang\u2019s agent added a retry and opened #134 with tests for the timeout case.";

export type FeedItem = {
  who: string;
  photo: string;
  via: "GitHub" | "agent";
  time: string;
  text: string;
  ref?: { kind: "issue" | "pr"; title: string; meta: string; pill: string; tone: "open" | "review" | "draft" | "done" };
};

export const EA_FEED: FeedItem[] = [
  {
    who: "Shashi",
    photo: "/team/shashi.png",
    via: "GitHub",
    time: "2 days ago",
    text: "Opened an issue from the checkout error logs.",
    ref: { kind: "issue", title: "Checkout fails after 30 seconds", meta: "#131 \u00b7 keilhq/web", pill: "Open", tone: "open" },
  },
  {
    who: "Harshit",
    photo: "/team/harshit.jpg",
    via: "GitHub",
    time: "Yesterday",
    text: "Opened a pull request and linked it to this task.",
    ref: { kind: "pr", title: "Retry slow payment calls", meta: "#128 \u00b7 harshit/checkout-retry", pill: "In review", tone: "review" },
  },
  {
    who: "Shivang",
    photo: "/team/shivang.jpg",
    via: "agent",
    time: "2 hours ago",
    text: "Added a retry with backoff to the payment call. Left: tests for the timeout case and a note in the docs.",
  },
  {
    who: "Shivang",
    photo: "/team/shivang.jpg",
    via: "GitHub",
    time: "12 min ago",
    text: "Opened a draft pull request with the timeout tests.",
    ref: { kind: "pr", title: "Add tests for the checkout timeout", meta: "#134 \u00b7 shivang/timeout-tests", pill: "Draft", tone: "draft" },
  },
];
