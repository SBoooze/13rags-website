const BAND_MEMBERS = [
  { name: "Age", role: "Vocals / Guitar" },
  { name: "Trip", role: "Guitar" },
  { name: "Bente", role: "Bass" },
  { name: 'Basti "Check"', role: "Drums / Vocals" },
];

interface AboutSectionProps {
  image: string;
}

export default function AboutSection({ image }: AboutSectionProps) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative border-t border-border/60 bg-background py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-7">
            <figure className="relative">
              <div
                aria-hidden
                className="absolute -inset-2 -z-10"
                style={{
                  background:
                    "repeating-linear-gradient(45deg, rgba(52,96,73,0.25) 0 2px, transparent 2px 6px)",
                }}
              />
              <img
                src={image}
                alt="13 RAGS — band photo"
                className="w-full object-cover"
                style={{
                  border: "6px solid #f9fcfa",
                  boxShadow: "0 30px 60px -20px rgba(0,0,0,0.7), 6px 6px 0 rgba(52,96,73,0.45)",
                  transform: "rotate(-0.6deg)",
                  filter: "saturate(0.95) contrast(1.05)",
                }}
              />
              <figcaption className="mt-4 font-typewriter text-xs uppercase tracking-[0.3em] text-foreground/60">
                Quedlinburg, winter ’26
              </figcaption>
            </figure>
          </div>

          <div className="md:col-span-5 flex flex-col">
            <p className="font-typewriter text-[11px] uppercase tracking-[0.4em] text-primary">
              03 — About
            </p>
            <h2
              id="about-heading"
              className="mt-2 font-display text-4xl md:text-5xl font-bold uppercase tracking-[0.12em]"
            >
              13 RAGS
            </h2>
            <div className="mt-6 space-y-4 font-body text-base leading-relaxed text-foreground/85">
              <p>
                Get ready to dive into the raw, gritty sound of Quedlinburgs underground sensation:
                13 Rags. Hailing from the historic Q-Town, 13 Rags is making waves in the music
                scene with their unapologetic sound.
              </p>
              <p>
                Their music is a sonic rollercoaster that takes you through the highs and lows of
                life. With one electrifying EP under their belt, this band is just getting started.
              </p>
            </div>
            <div className="mt-8 border-t border-border/70 pt-8">
              <a
                href="mailto:13ragsinq@gmail.com"
                className="group relative inline-flex items-center gap-3 overflow-hidden border-2 border-primary bg-transparent px-7 py-3 font-display text-sm font-semibold uppercase tracking-[0.3em] text-primary transition-all hover:-skew-x-2 hover:text-primary-foreground"
              >
                <span
                  aria-hidden
                  className="absolute inset-0 -z-0 origin-left scale-x-0 bg-primary transition-transform duration-300 group-hover:scale-x-100"
                />
                <span className="relative z-10">Contact Us</span>
                <span aria-hidden className="relative z-10 transition-transform group-hover:translate-x-1">
                  →
                </span>
              </a>
              <p className="mt-3 font-typewriter text-[10px] uppercase tracking-[0.3em] text-foreground/55">
                13ragsinq@gmail.com
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-border/60 pt-10">
          <p className="font-typewriter text-[11px] uppercase tracking-[0.4em] text-primary">
            The Band
          </p>
          <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-4 sm:gap-x-8">
            {BAND_MEMBERS.map((member) => (
              <li
                key={member.name}
                className="group relative flex flex-col border-l-2 border-primary/70 pl-4 transition-all hover:border-primary hover:pl-5"
              >
                <span className="font-display text-xl uppercase tracking-[0.14em] text-foreground">
                  {member.name}
                </span>
                <span className="mt-1 font-typewriter text-[11px] uppercase tracking-[0.3em] text-foreground/65">
                  {member.role}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
