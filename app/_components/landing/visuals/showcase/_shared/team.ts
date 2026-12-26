export const TEAM = {
  Shashi: "/team/shashi.png",
  Satyajit: "/team/satyajit.jpg",
  Harshit: "/team/harshit.jpg",
  Shivang: "/team/shivang.jpg",
  Shivansh: "/team/shivansh.png",
  Saanvi: "/team/saanvi.png",
} as const;
export type Member = keyof typeof TEAM;
