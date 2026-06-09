const BANDCAMP_URL = "https://13rags.bandcamp.com/album/13-rags";

const PRODUCTS = [
  { name: "QUIDDITY — LP", price: "€28", tag: "Vinyl" },
  { name: "TEE — Black", price: "€22", tag: "Apparel" },
  { name: "Poster — A2", price: "€10", tag: "Print" },
];

export default function ShopSection() {
  return (
    <section
      id="shop"
      aria-labelledby="shop-heading"
      className="relative border-t border-border/60 bg-background py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12">
          <p className="font-typewriter text-[11px] uppercase tracking-[0.4em] text-primary">
            04 — Merch
          </p>
          <h2
            id="shop-heading"
            className="mt-2 font-display text-4xl md:text-5xl font-bold uppercase tracking-[0.12em]"
          >
            Limited, rough, ours.
          </h2>
        </div>

        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((product, i) => (
            <li key={product.name}>
              <a
                href={BANDCAMP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group block border border-border/70 bg-background transition-all hover:border-primary hover:rotate-[-0.5deg]"
              >
                <div
                  className="relative aspect-square overflow-hidden border-b border-border/70"
                  style={{
                    backgroundColor: i % 2 === 0 ? "#1a1816" : "#161413",
                    backgroundImage:
                      "repeating-linear-gradient(135deg, rgba(249,252,250,0.04) 0 1px, transparent 1px 8px)",
                  }}
                >
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-display text-2xl uppercase tracking-[0.32em] text-foreground/40 group-hover:text-primary">
                      {product.tag}
                    </span>
                  </div>
                </div>
                <div className="flex items-baseline justify-between px-4 py-4">
                  <div>
                    <p className="font-display text-sm uppercase tracking-[0.16em] text-foreground">
                      {product.name}
                    </p>
                    <p className="mt-1 font-typewriter text-[10px] uppercase tracking-[0.3em] text-foreground/55">
                      {product.tag}
                    </p>
                  </div>
                  <span className="font-display text-base text-primary">{product.price}</span>
                </div>
                <div className="px-4 pb-4">
                  <span className="inline-flex items-center gap-2 font-display text-[11px] uppercase tracking-[0.3em] text-foreground/85">
                    <span className="relative">
                      Buy on Bandcamp
                      <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-primary transition-all duration-300 group-hover:w-full" />
                    </span>
                    <span aria-hidden className="transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
