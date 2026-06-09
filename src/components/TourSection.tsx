const EVENT_URL = "https://open.spotify.com/intl-de/artist/3rTEhtvlOJq2KhFJGpicn8";

interface Show {
  date: string;
  iso: string;
  city: string;
  venue: string;
  url: string;
  releaseShow?: boolean;
  soldOut?: boolean;
}

const SHOWS: Show[] = [
  {
    date: "27 JUN 2026",
    iso: "2026-06-27",
    city: "Magdeburg, DE",
    venue: "Woodstock",
    url: EVENT_URL,
    releaseShow: true,
  },
  {
    date: "04 JUL 2026",
    iso: "2026-07-04",
    city: "Berlin, DE",
    venue: "HdJK / Cafe Köpenick",
    url: EVENT_URL,
  },
  {
    date: "10 JUL 2026",
    iso: "2026-07-10",
    city: "Berlin, DE",
    venue: "Arcanoa",
    url: EVENT_URL,
  },
  {
    date: "15 AUG 2026",
    iso: "2026-08-15",
    city: "Quedlinburg, DE",
    venue: "Reichenstraße",
    url: EVENT_URL,
  },
];

export default function TourSection() {
  return (
    <section
      id="tour"
      aria-labelledby="tour-heading"
      className="relative border-t border-border/60 bg-background py-20 md:py-28"
    >
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-10 flex flex-col items-start gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-typewriter text-[11px] uppercase tracking-[0.4em] text-primary">
              01 — Tour
            </p>
            <h2
              id="tour-heading"
              className="mt-2 font-display text-4xl md:text-5xl font-bold uppercase tracking-[0.14em]"
            >
              Upcoming Shows
            </h2>
          </div>
          <p className="font-typewriter text-xs uppercase tracking-[0.3em] text-foreground/60">
            * placeholder dates
          </p>
        </div>

        <ul className="border-t border-border/70">
          {SHOWS.map((show) => (
            <li
              key={show.iso}
              className={`group relative grid grid-cols-1 items-center gap-2 border-b border-border/70 py-5 transition-colors sm:grid-cols-[140px_1fr_auto] sm:gap-6 sm:py-6 ${
                show.releaseShow
                  ? "bg-primary/[0.06] hover:bg-primary/[0.12] px-4 sm:px-6 -mx-4 sm:-mx-6 border-y-2 border-primary/70"
                  : "hover:bg-secondary/10"
              }`}
            >
              {show.releaseShow && (
                <>
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 -z-10 opacity-40"
                    style={{
                      backgroundImage:
                        "repeating-linear-gradient(135deg, color-mix(in oklab, var(--primary) 22%, transparent) 0 2px, transparent 2px 9px)",
                    }}
                  />
                  <span className="absolute -top-3 left-4 sm:left-6 z-10 inline-flex items-center gap-1.5 bg-primary px-2.5 py-1 font-display text-[9px] font-bold uppercase tracking-[0.3em] text-primary-foreground shadow-lg">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary-foreground animate-pulse" />
                    Release Show
                  </span>
                </>
              )}
              <time
                dateTime={show.iso}
                className={`font-display text-lg uppercase tracking-[0.18em] ${
                  show.releaseShow ? "text-primary font-bold" : "text-primary"
                }`}
              >
                {show.date}
              </time>
              <div className="flex flex-col">
                <span
                  className={`font-display uppercase tracking-[0.12em] text-foreground ${
                    show.releaseShow ? "text-2xl sm:text-3xl" : "text-xl"
                  }`}
                >
                  {show.city}
                </span>
                <span className="font-body text-sm text-foreground/65">
                  {show.venue}
                  {show.releaseShow && (
                    <span className="ml-2 font-typewriter text-[10px] uppercase tracking-[0.3em] text-primary">
                      · LP launch
                    </span>
                  )}
                </span>
              </div>
              <div className="flex justify-start sm:justify-end">
                {show.soldOut ? (
                  <span className="inline-flex items-center border border-foreground/40 px-4 py-2 font-display text-[11px] uppercase tracking-[0.3em] text-foreground/60">
                    Sold Out
                  </span>
                ) : (
                  <a
                    href={show.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 px-4 py-2 font-display text-[11px] uppercase tracking-[0.3em] transition-all ${
                      show.releaseShow
                        ? "bg-primary text-primary-foreground border border-primary hover:-skew-x-2"
                        : "border border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                    }`}
                  >
                    Event
                    <span aria-hidden>→</span>
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
