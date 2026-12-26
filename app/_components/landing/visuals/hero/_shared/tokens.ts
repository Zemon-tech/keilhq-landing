

// Text sizes in canvas px, scaled with the frame.
export const T = {
  10: "text-[length:calc(var(--spacing)*2.5)]",
  11: "text-[length:calc(var(--spacing)*2.75)]",
  12: "text-[length:calc(var(--spacing)*3)]",
  13: "text-[length:calc(var(--spacing)*3.25)]",
  14: "text-[length:calc(var(--spacing)*3.5)]",
  15: "text-[length:calc(var(--spacing)*3.75)]",
  16: "text-[length:calc(var(--spacing)*4)]",
} as const;

export const R = {
  md: "rounded-[calc(var(--spacing)*2)]",
  lg: "rounded-[calc(var(--spacing)*3)]",
  xl: "rounded-[calc(var(--spacing)*4)]",
} as const;

// Text sizes on the 640-wide card canvas.
export const C = {
  12: "text-[length:calc(var(--spacing)*3)]",
  14: "text-[length:calc(var(--spacing)*3.5)]",
  16: "text-[length:calc(var(--spacing)*4)]",
  18: "text-[length:calc(var(--spacing)*4.5)]",
} as const;
