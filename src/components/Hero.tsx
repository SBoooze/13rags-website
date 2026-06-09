import Countdown from "./Countdown";

interface HeroProps {
  videoUrl?: string;
  albumCover: string;
  releaseIso: string;
  preorderUrl: string;
}

export default function Hero({ videoUrl, albumCover, releaseIso, preorderUrl }: HeroProps) {
  return (
    <section
      id="top"
      aria-label="Hero"
      className="relative isolate flex min-h-screen w-full items-center justify-center overflow-hidden bg-background"
    >
      <div className="absolute inset-0 -z-10">
        {videoUrl ? (
          <video
            autoPlay
            muted
            loop
            playsInline
            className="h-full w-full object-cover"
            style={{ filter: "blur(8px) saturate(0.8)" }}
            src={videoUrl}
          />
        ) : (
          <div
            aria-hidden
            className="h-full w-full"
            style={{
              backgroundImage:
                "radial-gradient(ellipse at 50% 40%, rgba(52,96,73,0.25), transparent 60%), radial-gradient(ellipse at 80% 80%, rgba(240,184,11,0.08), transparent 60%)",
              backgroundColor: "#0E0D0B",
              filter: "blur(2px)",
            }}
          />
        )}
        <div className="absolute inset-0 bg-background/75" />
        <div className="grain-fixed" aria-hidden />
      </div>

      <div className="relative z-10 flex w-full max-w-3xl flex-col items-center px-6 pt-48 md:pt-56 pb-20 text-center">
        <p className="mb-6 font-typewriter text-[11px] uppercase tracking-[0.4em] text-foreground/60">
          New LP — Coming Soon
        </p>

        <div className="relative mb-10 animate-float-y">
          <div
            className="absolute -inset-4 -z-10 blur-2xl"
            style={{ background: "radial-gradient(circle, rgba(240,184,11,0.18), transparent 70%)" }}
            aria-hidden
          />
          <img
            src={albumCover}
            alt="QUIDDITY — album cover"
            className="h-72 w-72 sm:h-80 sm:w-80 md:h-96 md:w-96 object-cover shadow-2xl border-[#f9fbfa] border-2"
            style={{
              boxShadow: "0 30px 60px -20px rgba(0,0,0,0.8)",
              transform: "rotate(-1.5deg)",
            }}
          />
        </div>

        <h1 className="mb-2 font-display text-3xl sm:text-4xl md:text-5xl font-bold uppercase tracking-[0.18em] text-foreground">
          QUIDDITY
        </h1>
        <div aria-hidden className="mb-6 h-px w-16 bg-primary" />

        <Countdown targetIso={releaseIso} />

        <a
          href={preorderUrl}
          className="group mt-10 inline-flex items-center gap-3 bg-primary px-8 py-4 font-display text-sm font-semibold uppercase tracking-[0.32em] text-primary-foreground transition-all hover:bg-primary/90 hover:-skew-x-2"
        >
          Pre-order
          <span aria-hidden className="transition-transform group-hover:translate-x-1">
            →
          </span>
        </a>
        <p className="mt-4 font-typewriter text-[11px] uppercase tracking-[0.3em] text-foreground/50">
          Vinyl · CD · Digital
        </p>

        <a
          href="#tour"
          aria-label="Scroll down"
          className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-foreground/60 hover:text-primary"
        >
          <span className="font-display text-[10px] uppercase tracking-[0.4em]">Scroll</span>
          <span className="animate-scroll-pulse text-xl leading-none">↓</span>
        </a>
      </div>
    </section>
  );
}
