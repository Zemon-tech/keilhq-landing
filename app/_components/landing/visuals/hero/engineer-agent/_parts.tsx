

export function GithubLogo({ className = "size-4" }: { className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/brand/github.svg" alt="" className={`${className} shrink-0 object-contain dark:invert`} />;
}
