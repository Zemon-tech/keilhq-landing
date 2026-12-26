import { TEAM, type Member } from "./team";

export function Face({ name, className = "size-5" }: { name: Member; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={TEAM[name]} alt="" className={`${className} shrink-0 rounded-full object-cover`} />;
}
