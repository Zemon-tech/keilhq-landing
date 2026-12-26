

export const TB_PEOPLE = {
  Satyajit: { photo: "/team/satyajit.jpg", color: "#38BDF8" },
  Harshit: { photo: "/team/harshit.jpg", color: "#A78BFA" },
  Shashi: { photo: "/team/shashi.png", color: "#FBBF24" },
} as const;

export type TbPerson = keyof typeof TB_PEOPLE;
