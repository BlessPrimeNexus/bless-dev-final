import fs from "node:fs";
import path from "node:path";
import { Hero } from "@/components/Hero";
import { About, Skills, Services, Mayelia } from "@/components/Sections";
import { Projects } from "@/components/Projects";
import { Contact } from "@/components/Contact";
import { Reviews } from "@/components/Reviews";

export default function Home() {
  const hasPortrait = fs.existsSync(path.join(process.cwd(), "public", "images", "portrait.jpg"));
  return (
    <main>
      <Hero hasPortrait={hasPortrait} />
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
