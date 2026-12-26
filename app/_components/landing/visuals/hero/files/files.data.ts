

export type FmType = "ppt" | "mp4" | "pdf" | "xls" | "png" | "doc";

export const FM_TYPE: Record<FmType, { label: string; tone: string }> = {
  ppt: { label: "PPT", tone: "bg-orange-300/15 text-orange-600 dark:text-orange-300" },
  mp4: { label: "MP4", tone: "bg-rose-300/15 text-rose-600 dark:text-rose-300" },
  pdf: { label: "PDF", tone: "bg-red-300/15 text-red-600 dark:text-red-300" },
  xls: { label: "XLS", tone: "bg-emerald-300/15 text-emerald-600 dark:text-emerald-300" },
  png: { label: "PNG", tone: "bg-sky-300/15 text-sky-600 dark:text-sky-300" },
  doc: { label: "DOC", tone: "bg-blue-300/15 text-blue-600 dark:text-blue-300" },
};

export const FM_FILES: { name: string; type: FmType; folder: string; x: number; y: number }[] = [
  { name: "Acme pitch v3.pptx", type: "ppt", folder: "Sales", x: 8, y: 20 },
  { name: "Launch teaser.mp4", type: "mp4", folder: "Marketing", x: 38, y: 40 },
  { name: "Brand guidelines.pdf", type: "pdf", folder: "Design", x: 6, y: 62 },
  { name: "Q2 budget.xlsx", type: "xls", folder: "Finance", x: 40, y: 86 },
  { name: "Homepage mock.png", type: "png", folder: "Design", x: 8, y: 110 },
  { name: "Acme call notes.docx", type: "doc", folder: "Sales", x: 36, y: 132 },
];

export const FM_FOLDERS = ["Sales", "Design", "Marketing", "Finance"];

export const FM_MOUTH = { x: 96, y: 77 }; // where files enter the funnel

export const FM_T0 = 0.5; // first file leaves at 0.5s

export const FM_GAP = 0.9; // seconds between files

export const FM_FLIGHT = 1.1;
