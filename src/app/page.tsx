import { Hero } from "@/components/Hero";
import { About, Skills, Services, Mayelia } from "@/components/Sections";
import { Projects } from "@/components/Projects";
import { Contact } from "@/components/Contact";
import { Reviews } from "@/components/Reviews";
import { Products } from "@/components/Products";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Mayelia />
      <Services />
      <Products />
      <Reviews />
      <Contact />
    </main>
  );
}
