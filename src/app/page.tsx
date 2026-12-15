import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { AboutSection } from "@/components/sections/AboutSection";
import { ExpertsSection } from "@/components/sections/ExpertsSection";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { HeroSection } from "@/components/sections/HeroSection";
import { PressSection } from "@/components/sections/PressSection";
import { ResultsSection } from "@/components/sections/ResultsSection";
import { SolutionsSection } from "@/components/sections/SolutionsSection";
import { Marquee } from "@/components/ui/Marquee";
import { MotionProvider } from "@/components/ui/MotionProvider";
import { ScrollProgress } from "@/components/ui/ScrollProgress";

/** Jornada: impacto → soluções → história → especialistas → números → imprensa → contato. */
export default function HomePage() {
  return (
    <MotionProvider>
      <ScrollProgress />
      <Header />
      <main id="conteudo">
        <HeroSection />
        <Marquee />
        <SolutionsSection />
        <AboutSection />
        <ExpertsSection />
        <ResultsSection />
        <PressSection />
        <FinalCTA />
      </main>
      <Footer />
    </MotionProvider>
  );
}
