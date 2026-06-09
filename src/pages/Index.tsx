import Header from "../components/Header";
import Hero from "../components/Hero";
import TourSection from "../components/TourSection";
import QuidditySection from "../components/QuidditySection";
import AboutSection from "../components/AboutSection";
import ShopSection from "../components/ShopSection";
import Footer from "../components/Footer";
import coverQuiddity from "../assets/cover-quiddity.jpeg";
import bandPhoto from "../assets/band_pic_up_todate.jpg";

const RELEASE_ISO = "2026-06-26T00:00:00";
const PREORDER_URL = "https://13rags.bandcamp.com/album/13-rags";

export default function Index() {
  return (
    <main className="relative bg-background text-foreground">
      <Header />
      <Hero
        videoUrl={undefined}
        albumCover={coverQuiddity}
        releaseIso={RELEASE_ISO}
        preorderUrl={PREORDER_URL}
      />
      <TourSection />
      <QuidditySection cover={coverQuiddity} releaseIso={RELEASE_ISO} preorderUrl={PREORDER_URL} />
      <AboutSection image={bandPhoto} />
      <ShopSection />
      <Footer />
    </main>
  );
}
