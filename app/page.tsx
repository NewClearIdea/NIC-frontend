import { Nav } from "@/components/sections/Nav";
import { Hero } from "@/components/sections/Hero";
import { Walkthrough } from "@/components/sections/Walkthrough";
import { Services } from "@/components/sections/Services";
import { Process } from "@/components/sections/Process";
import { Ideas } from "@/components/sections/Ideas";
import { Coverage } from "@/components/sections/Coverage";
import { Faq } from "@/components/sections/Faq";
import { Cta, Footer } from "@/components/sections/Footer";
import { HeroScene } from "@/components/three/HeroScene";
import { ScrollFX } from "@/components/motion/ScrollFX";

export default function Home() {
  return (
    <>
      <Nav />
      <HeroScene />
      <main>
        <Hero />
        <Walkthrough />
        <Services />
        <Process />
        <Ideas />
        <Coverage />
        <Faq />
        <Cta />
      </main>
      <Footer />
      <ScrollFX />
    </>
  );
}
