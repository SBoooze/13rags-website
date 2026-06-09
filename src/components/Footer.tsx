import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://www.instagram.com/13rags/" },
  { label: "Bandcamp", href: "https://13rags.bandcamp.com/album/13-rags" },
  { label: "Spotify", href: "https://open.spotify.com/intl-de/artist/3rTEhtvlOJq2KhFJGpicn8" },
  { label: "YouTube", href: "https://www.youtube.com/@13rags44" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-border/60 bg-background py-14">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 text-center">
        <a href="#top" className="inline-flex items-center" aria-label="13 RAGS — home">
          <img src={logo} alt="13 RAGS" className="h-16 w-auto md:h-20" />
        </a>
        <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {SOCIAL_LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative font-display text-[11px] uppercase tracking-[0.32em] text-foreground/75 hover:text-primary"
              >
                {link.label}
                <span className="absolute -bottom-0.5 left-1/2 h-px w-0 -translate-x-1/2 bg-primary transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>
        <p className="font-typewriter text-[10px] uppercase tracking-[0.4em] text-foreground/45">
          Made in Quedlinburg · © {new Date().getFullYear()} 13 RAGS
        </p>
        <Link
          to="/imprint"
          className="font-typewriter text-[10px] uppercase tracking-[0.4em] text-foreground/55 hover:text-primary"
        >
          Imprint · Privacy
        </Link>
      </div>
    </footer>
  );
}
