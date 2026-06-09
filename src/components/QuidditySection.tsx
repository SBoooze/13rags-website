import { useState } from "react";
import Countdown from "./Countdown";
import coverBack from "../assets/cover-quiddity-back.jpeg";

const SIDE_A = ["Mr Spacey", "Bleed", "Double Trouble", "Seinerzeit", "If I Did"];
const SIDE_B = [
  "Me2Me",
  "Was ich denn eigentlich will",
  "Some Same Things",
  "On the Run",
  "The One I Adored",
];

interface QuidditySectionProps {
  cover: string;
  releaseIso: string;
  preorderUrl: string;
}

export default function QuidditySection({ cover, releaseIso, preorderUrl }: QuidditySectionProps) {
  const [side, setSide] = useState<"front" | "back">("front");
  const isFront = side === "front";
  const flip = () => setSide(isFront ? "back" : "front");

  return (
    <section
      id="quiddity"
      aria-labelledby="quiddity-heading"
      className="relative border-t border-border/60 py-20 md:py-32"
      style={{ backgroundColor: "color-mix(in oklab, var(--background) 92%, var(--secondary))" }}
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 max-w-2xl">
          <p className="font-typewriter text-[11px] uppercase tracking-[0.4em] text-primary">
            02 — The Record
          </p>
          <h2
            id="quiddity-heading"
            className="mt-2 font-display text-5xl md:text-7xl font-bold uppercase tracking-[0.1em]"
          >
            Quiddity
          </h2>
          <p className="mt-3 font-typewriter text-xs uppercase tracking-[0.3em] text-foreground/60">
            LP · 26.06.2026 · 10 Tracks
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <figure className="relative">
              <button
                type="button"
                onClick={flip}
                aria-label="Flip album cover"
                className="mx-auto block w-full max-w-md [perspective:1600px] cursor-pointer bg-transparent border-0 p-0"
              >
                <div
                  className="relative w-full aspect-square transition-transform duration-700 ease-in-out [transform-style:preserve-3d]"
                  style={{ transform: isFront ? "rotateY(0deg)" : "rotateY(180deg)" }}
                >
                  <img
                    src={cover}
                    alt="QUIDDITY — front cover"
                    className="absolute inset-0 w-full h-full object-cover shadow-2xl [backface-visibility:hidden]"
                    style={{ boxShadow: "0 30px 80px -20px rgba(0,0,0,0.7)" }}
                  />
                  <img
                    src={coverBack}
                    alt="QUIDDITY — back cover"
                    className="absolute inset-0 w-full h-full object-cover shadow-2xl [backface-visibility:hidden] [transform:rotateY(180deg)]"
                    style={{ boxShadow: "0 30px 80px -20px rgba(0,0,0,0.7)" }}
                  />
                </div>
              </button>
              <figcaption className="mx-auto mt-4 flex items-center justify-between gap-4 max-w-md">
                <span className="font-typewriter text-xs uppercase tracking-[0.3em] text-foreground/60">
                  QUIDDITY — {isFront ? "front" : "back"} cover
                </span>
                <button
                  type="button"
                  onClick={flip}
                  aria-label="Flip album cover"
                  className="group inline-flex items-center gap-2 border border-secondary/70 px-3 py-1.5 font-display text-[10px] uppercase tracking-[0.3em] text-foreground/85 transition-colors hover:bg-secondary/20 hover:text-primary"
                >
                  <span aria-hidden className="transition-transform group-hover:rotate-180">
                    ↻
                  </span>
                  Tap to flip
                </button>
              </figcaption>
            </figure>
          </div>

          <div className="md:col-span-6 flex flex-col gap-10">
            <p className="font-body text-base leading-relaxed text-foreground/85 max-w-md">
              Ten songs recorded in a cold rehearsal room over a long winter. No click, no polish,
              no apologies. The thing itself.
            </p>

            <div>
              <div className="mb-4 flex items-center gap-3">
                <div className="h-px flex-1 bg-secondary/70" />
                <span className="font-typewriter text-[10px] uppercase tracking-[0.4em] text-foreground/60">
                  Tracklist
                </span>
                <div className="h-px flex-1 bg-secondary/70" />
              </div>
              <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
                <div>
                  <p className="mb-3 font-typewriter text-[10px] uppercase tracking-[0.4em] text-primary">
                    A — Side
                  </p>
                  <ol className="space-y-2">
                    {SIDE_A.map((track, i) => (
                      <li
                        key={track}
                        className="flex items-baseline gap-3 font-body text-sm text-foreground/85"
                      >
                        <span className="font-display text-sm font-bold text-primary tabular-nums">
                          {i + 1}
                        </span>
                        <span>{track}</span>
                      </li>
                    ))}
                  </ol>
                </div>
                <div>
                  <p className="mb-3 font-typewriter text-[10px] uppercase tracking-[0.4em] text-primary">
                    B — Side
                  </p>
                  <ol className="space-y-2">
                    {SIDE_B.map((track, i) => (
                      <li
                        key={track}
                        className="flex items-baseline gap-3 font-body text-sm text-foreground/85"
                      >
                        <span className="font-display text-sm font-bold text-primary tabular-nums">
                          {i + 1}
                        </span>
                        <span>{track}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>

            <div>
              <p className="font-typewriter text-[10px] uppercase tracking-[0.4em] text-foreground/60">
                Formats
              </p>
              <p className="mt-2 font-display text-base uppercase tracking-[0.2em] text-foreground">
                180g Vinyl · CD · Digital
              </p>
            </div>

            <div className="border-t border-secondary/60 pt-8">
              <p className="mb-4 font-typewriter text-[10px] uppercase tracking-[0.4em] text-foreground/60">
                Out in
              </p>
              <Countdown targetIso={releaseIso} size="md" />
              <a
                href={preorderUrl}
                className="mt-8 inline-flex items-center gap-3 bg-primary px-7 py-3 font-display text-sm font-semibold uppercase tracking-[0.3em] text-primary-foreground transition-all hover:bg-primary/90 hover:-skew-x-2"
              >
                Pre-order LP
                <span aria-hidden>→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
