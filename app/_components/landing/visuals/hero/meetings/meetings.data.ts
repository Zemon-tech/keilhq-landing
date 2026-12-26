

export const MC_TITLE = "Acme website kickoff";

export const MC_PEOPLE: { name: string; photo: string; x: number; y: number; speak?: number }[] = [
  // x, y: offset from the table centre in --spacing units (4 canvas px)
  { name: "Shashi", photo: "/team/shashi.png", x: -50, y: -48, speak: 0 },
  { name: "Harshit", photo: "/team/harshit.jpg", x: 0, y: -48, speak: 2 },
  { name: "Saanvi", photo: "/team/saanvi.png", x: 50, y: -48 },
  { name: "Shivansh", photo: "/team/shivansh.png", x: -50, y: 48, speak: 4 },
  { name: "Satyajit", photo: "/team/satyajit.jpg", x: 0, y: 48 },
  { name: "Shivang", photo: "/team/shivang.jpg", x: 50, y: 48 },
];

// Waveform bar heights (0 to 1) and their phase, so the bars do not move together.
export const MC_WAVE = [0.5, 0.8, 0.6, 1, 0.7, 0.9, 0.55, 0.85, 1, 0.65, 0.75, 0.95, 0.6, 0.8, 0.5, 0.9, 0.7, 1, 0.6, 0.85];

export const MC_TRANSCRIPT = [
  { t: "00:02", who: "Shashi", photo: "/team/shashi.png", text: "Let\u2019s lock the scope for the Acme site today." },
  { t: "03:40", who: "Harshit", photo: "/team/harshit.jpg", text: "I can take testing and fix the bugs from QA." },
  { t: "08:15", who: "Shivansh", photo: "/team/shivansh.png", text: "I\u2019ll do the motion work for the hero section." },
  { t: "12:30", who: "Satyajit", photo: "/team/satyajit.jpg", text: "Let\u2019s ship the first draft by Friday." },
];

export const MC_ITEMS = [
  { title: "Test the site and fix the bugs", who: "Harshit", photo: "/team/harshit.jpg", date: "Thu 11 June", quote: "I can take testing and fix the bugs" },
  { title: "Build the hero motion", who: "Shivansh", photo: "/team/shivansh.png", date: "Thu 11 June", quote: "I\u2019ll do the motion work for the hero" },
  { title: "Ship the first draft", who: "Satyajit", photo: "/team/satyajit.jpg", date: "Fri 12 June", quote: "Let\u2019s ship the first draft by Friday" },
];
