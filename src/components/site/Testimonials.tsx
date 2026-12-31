import { ChevronLeft, ChevronRight, Info, Pause, Play, Star } from "lucide-react";
import { useEffect, useState } from "react";

import { referenceQuotes, referenceRating } from "@/data/site";
import { cn } from "@/lib/utils";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const total = referenceQuotes.length;

  // Decided after mount: the server cannot read the visitor's motion setting.
  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % total), 6500);
    return () => clearInterval(id);
  }, [playing, total]);

  const go = (next: number) => {
    setPlaying(false);
    setIndex((next + total) % total);
  };

  const fullStars = Math.floor(referenceRating.score);

  return (
    <section aria-label="Reference customer feedback" className="bg-espresso text-cream">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[1fr_1.6fr] lg:gap-20 lg:py-32">
        <div>
          <p className="eyebrow text-caramel">Kind words</p>
          <h2 className="mt-4 text-4xl leading-[1.05] sm:text-5xl">
            The feeling we are <em className="text-caramel">brewing</em> for.
          </h2>

          <div className="mt-10 rounded-3xl border border-cream/15 bg-cream/5 p-6">
            <div className="flex items-end gap-3">
              <span className="font-display text-6xl leading-none">{referenceRating.score}</span>
              <span className="pb-1 text-cream/60">/ {referenceRating.outOf}</span>
            </div>
            <div
              className="mt-3 flex gap-1"
              role="img"
              aria-label={`${referenceRating.score} out of ${referenceRating.outOf} stars`}
            >
              {Array.from({ length: referenceRating.outOf }, (_, i) => (
                <Star
                  key={i}
                  className={cn(
                    "size-5",
                    i < fullStars ? "fill-caramel text-caramel" : "fill-caramel/25 text-caramel/40",
                  )}
                />
              ))}
            </div>
            <p className="mt-3 text-sm text-cream/75">
              Based on {referenceRating.count} existing {referenceRating.source}
            </p>
            <p className="mt-4 flex gap-2 border-t border-cream/15 pt-4 text-xs leading-relaxed text-cream/60">
              <Info className="mt-0.5 size-3.5 shrink-0" />
              <span>
                Reference information supplied for the café concept behind HUGGIES. This rating and
                these comments are not independently verified reviews of HUGGIES.
              </span>
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-center">
          <span aria-hidden="true" className="font-display text-8xl leading-[0.6] text-caramel">
            “
          </span>
          <div aria-live={playing ? "off" : "polite"} className="mt-4 min-h-[13rem] sm:min-h-[15rem]">
            <blockquote
              key={index}
              className="animate-rise font-display text-3xl leading-[1.2] sm:text-4xl lg:text-5xl"
            >
              {referenceQuotes[index]}
            </blockquote>
            <p className="mt-6 text-sm uppercase tracking-[0.2em] text-cream/55">
              Reference Google review · not a HUGGIES review
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label="Previous comment"
              className="grid size-12 place-items-center rounded-full border border-cream/30 transition-colors hover:bg-cream hover:text-espresso focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-caramel"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label="Next comment"
              className="grid size-12 place-items-center rounded-full border border-cream/30 transition-colors hover:bg-cream hover:text-espresso focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-caramel"
            >
              <ChevronRight className="size-5" />
            </button>
            <div className="flex gap-2">
              {referenceQuotes.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`Show comment ${i + 1} of ${total}`}
                  aria-current={i === index ? "true" : undefined}
                  className={cn(
                    "h-2 rounded-full transition-all duration-500 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-caramel",
                    i === index ? "w-10 bg-caramel" : "w-2 bg-cream/30 hover:bg-cream/60",
                  )}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="ml-auto inline-flex items-center gap-2 rounded-full border border-cream/30 px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-cream hover:text-espresso focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-caramel"
            >
              {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
              {playing ? "Pause" : "Play"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
