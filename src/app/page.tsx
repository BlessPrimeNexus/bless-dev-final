import { Hero } from "@/components/Hero";
import { About, Skills, Services, Mayelia } from "@/components/Sections";
import { Projects } from "@/components/Projects";
import { Contact } from "@/components/Contact";
import { Reviews } from "@/components/Reviews";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Mayelia />
      <Services />
      <Reviews />
      <Contact />
    </main>
  );
}
