import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { INFO_PAGES } from "@/content/feedback";
import { STEPS } from "@/content/site";

const page = INFO_PAGES["how-it-works"];

export const Route = createFileRoute("/how-it-works")({
  head: () => ({
    meta: [
      { title: page.title + " — Roots & Runs" },
      { name: "description", content: page.lede },
      { property: "og:title", content: page.title },
      { property: "og:description", content: page.lede },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HowItWorksPage,
});

function HowItWorksPage() {
  const [activeStep, setActiveStep] = useState(0);
  const currentStep = STEPS[activeStep] ?? STEPS[0]!;

  return (
    <>
      <section className="relative overflow-hidden bg-sand px-5 pb-16 pt-36 text-forest md:px-12 md:pb-24">
        <div className="pointer-events-none absolute -right-24 -top-20 h-72 w-72 rounded-full border border-gold/30 md:h-96 md:w-96" />
        <div className="pointer-events-none absolute -right-10 top-12 h-52 w-52 rounded-full border border-gold/20 md:h-72 md:w-72" />

        <div className="relative mx-auto max-w-6xl">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.24em] text-gold-deep">
            Roots &amp; Runs Diaspora Concierge
          </p>
          <h1 className="max-w-4xl font-display text-5xl font-medium leading-[1.05] md:text-7xl">
            {page.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-forest/75 md:text-2xl">
            {page.lede}
          </p>

          <div className="mt-12 flex items-center gap-3 text-sm font-medium text-forest/70">
            <span className="h-px w-12 bg-gold-deep" />
            <span>Four simple steps</span>
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-16 md:px-12 md:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 flex items-end justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-deep">
                Your journey
              </p>
              <h2 className="mt-3 font-display text-3xl text-forest md:text-4xl">
                How the process works
              </h2>
            </div>
            <p className="hidden text-sm text-muted-foreground sm:block">
              Select a step to explore
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-1">
              {STEPS.map((step, index) => {
                const isActive = activeStep === index;
                const isComplete = index < activeStep;

                return (
                  <button
                    key={step.title}
                    type="button"
                    onClick={() => setActiveStep(index)}
                    aria-pressed={isActive}
                    className={[
                      "group relative flex min-h-36 flex-col items-start border p-4 text-left transition-all duration-300 sm:min-h-40 lg:min-h-0 lg:flex-row lg:items-center lg:gap-5 lg:p-5",
                      isActive
                        ? "border-forest bg-forest text-white shadow-xl shadow-forest/10"
                        : "border-forest/15 bg-sand/50 text-forest hover:border-gold-deep hover:bg-sand",
                    ].join(" ")}
                  >
                    <span
                      className={[
                        "flex h-11 w-11 shrink-0 items-center justify-center rounded-full border text-sm font-semibold transition-colors",
                        isActive
                          ? "border-gold bg-gold text-forest"
                          : isComplete
                            ? "border-forest bg-forest text-white"
                            : "border-forest/25 bg-white text-forest",
                      ].join(" ")}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="mt-4 flex-1 lg:mt-0">
                      <span
                        className={[
                          "block text-[10px] font-semibold uppercase tracking-[0.18em]",
                          isActive ? "text-gold" : "text-gold-deep",
                        ].join(" ")}
                      >
                        Step {index + 1}
                      </span>
                      <span className="mt-2 block font-display text-lg leading-snug sm:text-xl">
                        {step.title}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={[
                        "mt-3 hidden text-xl transition-transform lg:mt-0 lg:block",
                        isActive ? "translate-x-1 text-gold" : "text-forest/35",
                      ].join(" ")}
                    >
                      →
                    </span>
                  </button>
                );
              })}
            </div>

            <div
              className="relative flex min-h-[390px] flex-col justify-between overflow-hidden bg-forest p-7 text-white sm:p-10 md:min-h-[440px] md:p-12"
              aria-live="polite"
            >
              <div className="pointer-events-none absolute -bottom-28 -right-20 h-72 w-72 rounded-full border border-white/10" />
              <div className="pointer-events-none absolute -bottom-16 -right-8 h-48 w-48 rounded-full border border-gold/20" />

              <div className="relative">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
                    Step {activeStep + 1} of {STEPS.length}
                  </span>
                  <span className="font-display text-5xl text-white/15 md:text-6xl">
                    {String(activeStep + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="mt-8 h-1.5 overflow-hidden rounded-full bg-white/15">
                  <div
                    className="h-full rounded-full bg-gold transition-all duration-500"
                    style={{ width: `${((activeStep + 1) / STEPS.length) * 100}%` }}
                  />
                </div>

                <h3 className="mt-9 max-w-xl font-display text-3xl leading-tight md:text-5xl">
                  {currentStep.title}
                </h3>
                <p className="mt-6 max-w-xl text-base leading-relaxed text-white/80 md:text-lg">
                  {currentStep.text}
                </p>
              </div>

              <div className="relative mt-12 flex items-center justify-between gap-4 border-t border-white/15 pt-6">
                <button
                  type="button"
                  onClick={() => setActiveStep((step) => Math.max(0, step - 1))}
                  disabled={activeStep === 0}
                  className="text-sm font-medium text-white/75 transition-colors hover:text-gold disabled:cursor-not-allowed disabled:opacity-30"
                >
                  ← Previous
                </button>
                {activeStep < STEPS.length - 1 ? (
                  <button
                    type="button"
                    onClick={() =>
                      setActiveStep((step) => Math.min(STEPS.length - 1, step + 1))
                    }
                    className="inline-flex items-center gap-3 bg-gold px-5 py-3 text-sm font-semibold text-forest transition-colors hover:bg-white"
                  >
                    Next step <span aria-hidden="true">→</span>
                  </button>
                ) : (
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-3 bg-gold px-5 py-3 text-sm font-semibold text-forest transition-colors hover:bg-white"
                  >
                    Request a Service <span aria-hidden="true">→</span>
                  </Link>
                )}
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            {STEPS.map((step, index) => (
              <button
                key={step.title}
                type="button"
                onClick={() => setActiveStep(index)}
                aria-label={`Go to step ${index + 1}: ${step.title}`}
                aria-current={activeStep === index ? "step" : undefined}
                className={[
                  "h-2.5 rounded-full transition-all duration-300",
                  activeStep === index
                    ? "w-10 bg-gold-deep"
                    : "w-2.5 bg-forest/20 hover:bg-forest/50",
                ].join(" ")}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-sand px-5 py-14 md:px-12 md:py-20">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 border-t border-forest/15 pt-10 md:flex-row md:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-deep">
              Ready when you are
            </p>
            <h2 className="mt-3 max-w-2xl font-display text-3xl text-forest md:text-4xl">
              Request a Service
            </h2>
          </div>
          <Link to="/contact" className="btn btn-gold">
            Request a Service <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </>
  );
}
