/* Every image on /download. To replace one, drop the new file in
   public/download/ and update the path and size here.
   The screenshots are placeholders cropped from public/mockups. Supply
   replacements at 2x (about 2880 x 1620) so they stay sharp on retina. */

export type Shot = { src: string; lightSrc?: string; width: number; height: number; alt: string };

export const BACKGROUNDS = {
  hero: "/download/bg-hero.webp",
  panel: "/download/bg-panel.webp",
  cta: "/download/bg-cta.webp",
};

export const APP_ICON = "/download/keilhq-app-icon.svg";

export const SHOTS = {
  hero: {
    lightSrc: "/mockups/home-hero-light.png", src: "/download/workspace.webp", width: 1440, height: 810,
    alt: "KeilHQ Desktop home screen with a greeting, the AI prompt box and the workspace sidebar",
  },
  connected: {
    lightSrc: "/mockups/motion/motion-page-light.png", src: "/download/docs.webp", width: 1440, height: 810,
    alt: "A KeilHQ document open beside the sidebar of recent pages and folders",
  },
  assistant: {
    lightSrc: "/mockups/dashboard/ai-chat-light.png", src: "/download/assistant.webp", width: 1440, height: 810,
    alt: "The KeilHQ assistant summarising a project and its deadlines",
  },
  transcript: {
    lightSrc: "/mockups/meeting/meetings-transcript-light.png", src: "/download/transcript.webp", width: 1265, height: 672,
    alt: "A meeting transcript in KeilHQ with timestamps for each speaker",
  },
  actions: {
    src: "/download/actions.webp", width: 1265, height: 672,
    alt: "Action items extracted from a meeting, waiting for approval",
  },
  board: {
    lightSrc: "/mockups/project-tasks-events/tasks-kanbanview-light.png", src: "/download/board.webp", width: 1440, height: 810,
    alt: "A KeilHQ project board with Backlog, In Progress, Testing and Done columns",
  },
} satisfies Record<string, Shot>;
