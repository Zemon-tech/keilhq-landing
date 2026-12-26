import type { ComponentType, ReactNode } from "react";

/** Showcase and hero registries: rendered as `<Visual />`. */
export type VisualComponent = ComponentType;

/** Dashboard and PM registries: called as `render()`. */
export type VisualRender = () => ReactNode;
