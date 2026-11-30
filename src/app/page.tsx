import fs from "node:fs";
import path from "node:path";
import { Loader } from "@/components/Loader";
import { Hero } from "@/components/Hero";
import { About, Skills, Services, Mayelia } from "@/components/Sections";
import { Projects } from "@/components/Projects";
import { Contact } from "@/components/Contact";

export default function Home() {
  const hasPortrait = fs.existsSync(path.join(process.cwd(), "public", "images", "portrait.jpg"));
  return (
    <>
      <Loader />
      <main>
        <Hero hasPortrait={hasPortrait} />
        <About />
        <Skills />
        <Projects />
        <Mayelia />
        <Services />
        <Contact />
      </main>
    </>
  );
}
