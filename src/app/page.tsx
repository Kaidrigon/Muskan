
import Hero from "@/components/sections/Hero";
import Collection from "@/components/sections/Collection";
import EditorialIntroduction from "@/components/sections/EditorialIntroduction";
import OrbitalInterlude from "@/components/sections/OrbitalInterlude";
import Philosophy from "@/components/sections/Philosophy";
import Footer from "@/components/layout/Footer";

import ScrollReveal from "@/components/ui/ScrollReveal";
import ScrollProgress from "@/components/layout/ScrollProgress";

export default function Home() {
  return (
    <>
      <ScrollProgress />

      <main>
        <Hero />

        <ScrollReveal>
          <EditorialIntroduction />
        </ScrollReveal>

        <ScrollReveal delay={0.04} distance={30}>
          <Collection />
        </ScrollReveal>

        <ScrollReveal distance={22}>
          <OrbitalInterlude />
        </ScrollReveal>

        <ScrollReveal distance={30}>
          <Philosophy />
        </ScrollReveal>

        <ScrollReveal distance={22}>
          <Footer />
        </ScrollReveal>
      </main>
    </>
  );
}
