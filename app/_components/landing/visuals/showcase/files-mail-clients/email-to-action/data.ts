export const ETA_MAIL = {
  from: "Priya Nair",
  initials: "PN",
  org: "Brightline Studio",
  subject: "Re: Homepage changes before launch",
  time: "Tue, 11:20 am",
  request: "Could you swap the hero photo and update the pricing copy before we launch? We need it by Friday, 21 Mar.",
  meeting: "Let\u2019s walk through it together on Thursday at 3:30 pm IST, 30 minutes.",
  decision: "We decided to go with the annual-first pricing layout, so please use option B.",
};

export const ETA_TASK = {
  title: "Swap hero photo and update pricing copy",
  project: "Brightline launch",
  owner: "Harshit" as const,
  due: "Fri, 21 Mar",
  priority: "High",
};

export const ETA_EVENT = {
  title: "Homepage walkthrough",
  day: "Thu, 20 Mar",
  time: "3:30 to 4:00 pm IST",
  who: ["Priya Nair", "Harshit"],
};

export const ETA_DOC = {
  title: "Brightline pricing decision",
  lines: ["Use option B, annual plan first", "Hero photo and pricing copy due Fri, 21 Mar", "Source: email from Priya Nair"],
};

export const ETA_PROMPT = "Make a task, an event and a note from this email";
