/* Sample data for the Shared AI skills use case (slug: intelligence). */

export const INT_SKILL = "Client proposal";

export const INT_WHEN = "Use when a client asks for a proposal or a scope and price.";

export const INT_DETAILS = ["Client name and what they need", "Timeline and budget", "Who will be on the project"];

export const INT_FORMAT = ["Summary in three lines", "Scope, in bullets", "Timeline by week", "Pricing table"];

export const INT_PROMPT = "@Client proposal for Northwind Logistics, 3-month rollout, \u20b94 lakh budget";

export const INT_RESULT = [
  { title: "Summary", body: "Three-month rollout for Northwind, in two phases." },
  { title: "Scope", body: "Setup and import, team training, weekly reviews." },
  { title: "Timeline", body: "Weeks 1-2 setup, weeks 3-8 rollout, weeks 9-12 review." },
  { title: "Pricing", body: "\u20b94,00,000 in three instalments." },
];

export const INT_GUIDELINES = ["Keep the summary under 60 words", "Always state what is out of scope", "Price in rupees, not ranges"];

export const INT_PROCESSES = [
  { name: "Client proposal", sub: "Every new lead" },
  { name: "Document review", sub: "Before anything goes out" },
  { name: "Weekly update", sub: "Every Friday" },
  { name: "Monthly report", sub: "First of the month" },
];
