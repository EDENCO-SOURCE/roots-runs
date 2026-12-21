import { cn } from "@/lib/utils";

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex flex-col items-center text-center leading-none", className)}>
      <span className="font-brand text-[1.45rem] font-medium tracking-[0.14em] sm:text-[1.65rem]">
        ROOTS <span className="italic text-gold">&amp;</span> RUNS
      </span>
      <span className="mt-1.5 text-[0.52rem] font-medium tracking-[0.42em] opacity-80 sm:text-[0.56rem]">
        DIASPORA CONCIERGE
      </span>
    </span>
  );
}
