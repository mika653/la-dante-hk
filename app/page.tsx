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

// Section order per Giulia's 1 Dec feedback (restored):
//   1 Find Your Course   2 Happening at Dante   3 Our Workshops   4 PLIDA
//   5 Il Salotto di Dante   6 Join the Comunità (+ reviews, mural band)
//   7 Sponsors   8 Newsletter
// Word of the week lives inside the hero; opening hours live in the footer.
export default function Home() {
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
      <PlidaTeaser />

      {/* 5. Il Salotto di Dante */}
      <LibraryTrio above="white" below="paper" />

      {/* 6. Join the Comunità + reviews (mural band) */}
      <WaveDivider from="paper" to="azzurro" />
      <MembershipBand />
      <WaveDivider from="azzurro" to="paper" />

      {/* 7. Sponsors */}
      <SponsorsStrip />

      {/* 8. Newsletter */}
      <WaveDivider from="paper" to="white" />
      <Newsletter />
    </>
  );
}
