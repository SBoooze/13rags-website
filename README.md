# 13 RAGS — Website

Lokaler Nachbau von [rags-cinematic-hub.lovable.app](https://rags-cinematic-hub.lovable.app/) —
Band-Website für 13 RAGS (Grunge, Quedlinburg) mit dem Album **QUIDDITY** (Release: 26.06.2026).

## Stack

- React 18 + TypeScript
- Vite 6
- Tailwind CSS 4
- React Router (Routen: `/` und `/imprint`)

## Entwicklung

```bash
npm install
npm run dev      # Dev-Server auf http://localhost:5173
npm run build    # Produktions-Build nach dist/
npm run preview  # Produktions-Build lokal testen
```

## Struktur

```
src/
├── assets/              # Logo, Album-Cover (vorne/hinten), Bandfoto
├── components/
│   ├── Header.tsx       # Fixierte Navigation, schrumpft beim Scrollen (> 40px)
│   ├── Hero.tsx         # Vollbild-Hero mit schwebendem Cover + Countdown
│   ├── Countdown.tsx    # Release-Countdown (Ziel: 2026-06-26T00:00:00)
│   ├── TourSection.tsx  # Tourdaten, Release-Show hervorgehoben
│   ├── QuidditySection.tsx  # Album mit 3D-Flip-Cover + Tracklist
│   ├── AboutSection.tsx # Bandfoto, Bio, Mitglieder
│   ├── ShopSection.tsx  # Merch-Karten (Bandcamp-Links)
│   └── Footer.tsx       # Social Links + Imprint-Link
└── pages/
    ├── Index.tsx        # Startseite
    └── Imprint.tsx      # Impressum & Datenschutz (Dummy-Daten!)
```

## Anpassen

- **Release-Datum / Pre-Order-Link:** `src/pages/Index.tsx` (`RELEASE_ISO`, `PREORDER_URL`)
- **Tourdaten:** `src/components/TourSection.tsx` (`SHOWS`)
- **Tracklist:** `src/components/QuidditySection.tsx` (`SIDE_A`, `SIDE_B`)
- **Merch:** `src/components/ShopSection.tsx` (`PRODUCTS`)
- **Farben / Fonts:** `src/index.css` (CSS-Variablen)
- **Hero-Hintergrundvideo:** in `Index.tsx` der `Hero`-Komponente eine `videoUrl` übergeben

⚠️ Das Impressum enthält Platzhalter (Max Mustermann) — vor Veröffentlichung durch echte Daten ersetzen.
