import MuralHero from "@/components/MuralHero";
import CourseCircles from "@/components/CourseCircles";
import LibraryTrio from "@/components/LibraryTrio";
import PlidaTeaser from "@/components/PlidaTeaser";
import FeaturedCarousel from "@/components/FeaturedCarousel";
import MembershipBand from "@/components/MembershipBand";
import WorkshopsGrid from "@/components/WorkshopsGrid";
import SponsorsStrip from "@/components/SponsorsStrip";
import Newsletter from "@/components/Newsletter";
import WaveDivider from "@/components/WaveDivider";
import { getPlidaContent } from "@/lib/plida-content";

// Section order per Giulia's 1 Dec feedback (restored):
//   1 Find Your Course   2 Happening at Dante   3 Our Workshops   4 PLIDA
//   5 Il Salotto di Dante   6 Join the Comunità (+ reviews, mural band)
//   7 Sponsors   8 Newsletter
// Word of the week lives inside the hero; opening hours live in the footer.
export default async function Home() {
  const { sessions: plidaSessions } = await getPlidaContent();
  return (
    <>
      <MuralHero />

      {/* 1. Find Your Course */}
      <CourseCircles />

      {/* 2. Happening at Dante */}
      <FeaturedCarousel above="white" below="paper" />

      {/* 3. Our Workshops */}
      <WorkshopsGrid home />

      {/* 4. PLIDA */}
      <WaveDivider from="paper" to="white" />
      <PlidaTeaser sessions={plidaSessions} />

      {/* 5. Il Salotto di Dante */}
      {/* Waves straight from the yellow salotto into the blue comunità band —
          no intermediate paper strip (removes the doubled grey bar). */}
      <LibraryTrio above="white" below="azzurro" />

      {/* 6. Join the Comunità + reviews (mural band) */}
      <MembershipBand />
      <WaveDivider from="azzurro" to="white" />

      {/* 7. Sponsors */}
      <SponsorsStrip />

      {/* 8. Newsletter */}
      <Newsletter />
    </>
  );
}
