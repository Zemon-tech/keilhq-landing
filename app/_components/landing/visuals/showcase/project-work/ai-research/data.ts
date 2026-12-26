import type { Member } from "@/_components/landing/visuals/showcase/_shared/team";

/* Sample data for the "turn an AI conversation into work" visuals. */

export const AIR_GOAL = "We want to launch the referral program on 28 Jun. Saanvi and Harshit can help, and Shivansh is free the last week.";
export const AIR_REPLY = "Understood. Launch on 28 Jun, with Saanvi, Harshit and Shivansh.";
export const AIR_ASK = "Create a document with the plan, and tasks with owners and due dates.";
export const AIR_DRAFT = "Here is what I would add. Review it before I apply it.";

export const AIR_DOC = {
  title: "Referral program launch plan",
  goal: "Launch the referral program for existing customers on 28 Jun.",
  decisions: ["Reward: one free month for each referral", "Launch to current customers first", "Review results two weeks after launch"],
  next: ["Finalize the referral terms", "Build the referral signup page", "Email current customers"],
};

export type AirTask = {
  id: string;
  title: string;
  desc: string;
  owner: Member;
  due: string;
  priority: "High" | "Medium";
};

export const AIR_TASKS: AirTask[] = [
  { id: "t1", title: "Draft referral terms", desc: "Cover the reward, who can refer, and how a referral is counted.", owner: "Saanvi", due: "10 Jun", priority: "High" },
  { id: "t2", title: "Build referral signup page", desc: "A page where a customer shares a link and sees their referrals.", owner: "Harshit", due: "17 Jun", priority: "High" },
  { id: "t3", title: "Email current customers", desc: "Announce the program and link to the signup page.", owner: "Shivansh", due: "24 Jun", priority: "Medium" },
];
