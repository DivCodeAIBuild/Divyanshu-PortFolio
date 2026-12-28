import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Education } from "@/components/education";
import { Experience } from "@/components/experience";
import { Footer } from "@/components/footer";
import { FocusStrip } from "@/components/focus-strip";
import { Hero } from "@/components/hero";
import { Navbar } from "@/components/nav";
import { Projects } from "@/components/projects/projects";
import { Skills } from "@/components/skills";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <FocusStrip />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
