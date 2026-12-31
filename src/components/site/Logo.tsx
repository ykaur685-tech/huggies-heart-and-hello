import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={cn("size-9", className)} aria-hidden="true">
      <rect width="48" height="48" rx="14" fill="var(--espresso)" />
      <path
        d="M23.5 21c-4.2-2.7-5.8-4.8-5.8-6.9a3 3 0 0 1 5.8-1.3 3 3 0 0 1 5.8 1.3c0 2.1-1.6 4.2-5.8 6.9z"
        fill="var(--caramel)"
      />
      <path d="M13 24.5h21v4a10.5 10.5 0 0 1-21 0z" fill="var(--cream)" />
      <path
        d="M34 26.5h1.8a3.4 3.4 0 0 1 0 6.8H33"
        fill="none"
        stroke="var(--cream)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path d="M13 41h21" stroke="var(--cream)" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ className, tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <LogoMark className={tone === "light" ? "rounded-[14px] ring-1 ring-cream/25" : ""} />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-[1.45rem] font-medium tracking-[0.2em]",
            tone === "light" ? "text-cream" : "text-espresso",
          )}
        >
          HUGGIES
        </span>
        <span
          className={cn(
            "mt-1 text-[0.58rem] font-semibold uppercase tracking-[0.34em]",
            tone === "light" ? "text-caramel" : "text-caramel-deep",
          )}
        >
          Coffee · Donuts
        </span>
      </span>
    </span>
  );
}
