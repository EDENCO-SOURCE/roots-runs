import { cn } from "@/lib/utils";

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex flex-col items-center text-center leading-none", className)}>
      <span className="font-brand text-[1.15rem] font-medium tracking-[0.1em] min-[375px]:text-[1.45rem] sm:text-[1.65rem] sm:tracking-[0.14em]">
        ROOTS <span className="italic text-gold">&amp;</span> RUNS
      </span>
      <span className="mt-1.5 text-[0.55rem] font-bold tracking-[0.24em] opacity-100 min-[375px]:text-[0.65rem] sm:text-[0.72rem] sm:tracking-[0.32em]">
        DIASPORA CONCIERGE
      </span>
    </span>
  );
}
