import { useEffect, useState } from "react";
import logo from "../assets/logo.png";

const NAV_ITEMS = [
  { label: "TOUR", href: "#tour" },
  { label: "QUIDDITY", href: "#quiddity" },
  { label: "ABOUT", href: "#about" },
  { label: "SHOP", href: "#shop" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/85 backdrop-blur-sm border-b border-border/60 py-2"
          : "bg-transparent py-4"
      }`}
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center px-4">
        <a href="#top" aria-label="13 RAGS — home" className="inline-flex items-center">
          <img
            src={logo}
            alt="13 RAGS"
            style={{ transform: "none" }}
            className={`w-auto transition-all duration-500 ${
              scrolled ? "h-12 md:h-14" : "h-20 md:h-24"
            }`}
          />
        </a>
        <nav aria-label="Primary" className={`transition-all ${scrolled ? "mt-1" : "mt-3"}`}>
          <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 sm:gap-x-8">
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="group relative font-display text-xs font-medium uppercase tracking-[0.32em] text-foreground/85 transition-colors hover:text-primary sm:text-sm"
                >
                  {item.label}
                  <span className="absolute -bottom-1 left-1/2 h-px w-0 -translate-x-1/2 bg-primary transition-all duration-300 group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
