import { ArrowRight, ArrowLeft } from "lucide-react";

export function ArrowText({ text }: { text: string }) {
  return <>{text.split(/(→|←)/).map((part, i) =>
    part === "→" ? <ArrowRight key={i} aria-label="to" className="mx-1 inline size-3.5" /> :
    part === "←" ? <ArrowLeft key={i} aria-label="from" className="mx-1 inline size-3.5" /> : part
  )}</>;
}
