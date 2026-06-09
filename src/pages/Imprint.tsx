import { Link } from "react-router-dom";

export default function Imprint() {
  return (
    <main className="relative min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-3xl px-6 py-24 md:py-32">
        <Link
          to="/"
          className="font-typewriter text-[11px] uppercase tracking-[0.4em] text-primary hover:underline"
        >
          ← Back
        </Link>
        <h1 className="mt-6 font-display text-4xl md:text-5xl font-bold uppercase tracking-[0.12em]">
          Imprint &amp; Privacy
        </h1>
        <p className="mt-3 font-typewriter text-[11px] uppercase tracking-[0.3em] text-foreground/60">
          Impressum &amp; Datenschutzerklärung
        </p>

        <div className="prose prose-invert mt-12 max-w-none font-body text-foreground/85 leading-relaxed space-y-10">
          <section>
            <h2 className="font-display text-2xl uppercase tracking-[0.14em] text-foreground">
              Impressum
            </h2>
            <p className="mt-2 text-sm text-foreground/65">
              Angaben gemäß § 5 DDG (Digitale-Dienste-Gesetz)
            </p>
            <div className="mt-4 space-y-1 text-base">
              <p>13 RAGS (GbR)</p>
              <p>c/o Max Mustermann</p>
              <p>Musterstraße 13</p>
              <p>06484 Quedlinburg</p>
              <p>Deutschland</p>
            </div>
            <div className="mt-4 space-y-1 text-base">
              <p>
                <strong>Vertreten durch:</strong> Max Mustermann
              </p>
              <p>
                <strong>E-Mail:</strong> 13ragsinq@gmail.com
              </p>
            </div>
          </section>

          <section>
            <h2 className="font-display text-2xl uppercase tracking-[0.14em] text-foreground">
              Verantwortlich für den Inhalt
            </h2>
            <p className="mt-2 text-sm text-foreground/65">nach § 18 Abs. 2 MStV</p>
            <div className="mt-4 space-y-1 text-base">
              <p>Max Mustermann</p>
              <p>Musterstraße 13, 06484 Quedlinburg</p>
            </div>
          </section>

          <section>
            <h2 className="font-display text-2xl uppercase tracking-[0.14em] text-foreground">
              Haftungsausschluss
            </h2>
            <h3 className="mt-4 font-display text-lg uppercase tracking-[0.12em] text-primary">
              Haftung für Inhalte
            </h3>
            <p className="mt-2">
              Die Inhalte unserer Seiten wurden mit größter Sorgfalt erstellt. Für die Richtigkeit,
              Vollständigkeit und Aktualität der Inhalte können wir jedoch keine Gewähr übernehmen.
              Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten
              nach den allgemeinen Gesetzen verantwortlich.
            </p>
            <h3 className="mt-4 font-display text-lg uppercase tracking-[0.12em] text-primary">
              Haftung für Links
            </h3>
            <p className="mt-2">
              Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir
              keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr
              übernehmen.
            </p>
            <h3 className="mt-4 font-display text-lg uppercase tracking-[0.12em] text-primary">
              Urheberrecht
            </h3>
            <p className="mt-2">
              Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten
              unterliegen dem deutschen Urheberrecht. Vervielfältigung, Bearbeitung, Verbreitung
              und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der
              schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl uppercase tracking-[0.14em] text-foreground">
              Datenschutzerklärung
            </h2>
            <p className="mt-2 text-sm text-foreground/65">
              Datenschutzerklärung gemäß DSGVO / GDPR
            </p>
            <h3 className="mt-6 font-display text-lg uppercase tracking-[0.12em] text-primary">
              1. Verantwortlicher
            </h3>
            <p className="mt-2">
              Verantwortlich im Sinne der Datenschutz-Grundverordnung (DSGVO) ist: Max Mustermann,
              Musterstraße 13, 06484 Quedlinburg, Deutschland, E-Mail: 13ragsinq@gmail.com.
            </p>
            <h3 className="mt-6 font-display text-lg uppercase tracking-[0.12em] text-primary">
              2. Hosting und Server-Logfiles (GitHub Pages)
            </h3>
            <p className="mt-2">
              Diese Website wird bei GitHub Pages gehostet, einem Dienst der GitHub Inc., 88 Colin
              P. Kelly Jr. Street, San Francisco, CA 94107, USA. Beim Aufruf der Website erfasst
              GitHub automatisch technische Informationen in Server-Logfiles (insbesondere
              IP-Adresse, Browsertyp, Betriebssystem, Referrer-URL und Zeitpunkt der Anfrage), um
              die Website technisch bereitzustellen und ihre Sicherheit zu gewährleisten.
              Rechtsgrundlage ist unser berechtigtes Interesse an einem zuverlässigen und sicheren
              Betrieb der Website (Art. 6 Abs. 1 lit. f DSGVO). Dabei können Daten in die USA
              übertragen werden; GitHub ist nach dem EU-US Data Privacy Framework zertifiziert
              (Art. 45 DSGVO). Weitere Informationen finden Sie in der Datenschutzerklärung von
              GitHub.
            </p>
            <h3 className="mt-6 font-display text-lg uppercase tracking-[0.12em] text-primary">
              3. Cookies
            </h3>
            <p className="mt-2">
              Diese Website setzt keine Cookies und verwendet keine vergleichbaren Technologien
              zur Speicherung von Informationen auf Ihrem Endgerät. Eine Verwendung von Tracking-
              oder Marketing-Cookies findet nicht statt; ein Cookie-Banner ist daher nicht
              erforderlich.
            </p>
            <h3 className="mt-6 font-display text-lg uppercase tracking-[0.12em] text-primary">
              4. Schriftarten
            </h3>
            <p className="mt-2">
              Die auf dieser Website verwendeten Schriftarten sind lokal eingebunden. Beim Aufruf
              der Seite werden keine Verbindungen zu Servern von Google (Google Fonts) oder
              anderen Schriftanbietern aufgebaut.
            </p>
            <h3 className="mt-6 font-display text-lg uppercase tracking-[0.12em] text-primary">
              5. Kontaktaufnahme
            </h3>
            <p className="mt-2">
              Bei Kontaktaufnahme per E-Mail werden Ihre Angaben zur Bearbeitung der Anfrage und
              für mögliche Anschlussfragen gespeichert (Art. 6 Abs. 1 lit. b DSGVO). Eine
              Weitergabe an Dritte erfolgt nicht.
            </p>
            <h3 className="mt-6 font-display text-lg uppercase tracking-[0.12em] text-primary">
              6. Externe Dienste
            </h3>
            <p className="mt-2">
              Unsere Website verlinkt auf Drittanbieter wie Bandcamp, Spotify, YouTube und
              Instagram. Beim Aufruf dieser Links gelten die Datenschutzbestimmungen der jeweiligen
              Anbieter.
            </p>
            <h3 className="mt-6 font-display text-lg uppercase tracking-[0.12em] text-primary">
              7. Ihre Rechte
            </h3>
            <p className="mt-2">
              Sie haben jederzeit das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16),
              Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18), Datenübertragbarkeit
              (Art. 20) sowie Widerspruch (Art. 21). Beschwerden können bei der zuständigen
              Aufsichtsbehörde eingereicht werden.
            </p>
            <h3 className="mt-6 font-display text-lg uppercase tracking-[0.12em] text-primary">
              8. Speicherdauer
            </h3>
            <p className="mt-2">
              Personenbezogene Daten werden nur so lange gespeichert, wie es für die jeweiligen
              Zwecke erforderlich ist oder gesetzliche Aufbewahrungsfristen es vorsehen.
            </p>
          </section>

          <p className="font-typewriter text-[10px] uppercase tracking-[0.3em] text-foreground/50">
            Stand: {new Date().toLocaleDateString("de-DE", { month: "long", year: "numeric" })} ·
            Dummy-Angaben — vor Veröffentlichung durch reale Daten ersetzen.
          </p>
        </div>
      </div>
    </main>
  );
}
