import Nav from "@/components/Nav";
import ScrollProgress from "@/components/ScrollProgress";
import CursorGlow from "@/components/CursorGlow";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import StatStrip from "@/components/StatStrip";
import Flagship from "@/components/Flagship";
import ProjectsGrid from "@/components/ProjectsGrid";
import WorkShowcase from "@/components/WorkShowcase";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import SkillsGrid from "@/components/SkillsGrid";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <CursorGlow />
      <div aria-hidden="true" className="grain" />
      <Nav />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Marquee />
        <StatStrip />
        <Flagship />
        <ProjectsGrid />
        <WorkShowcase />
        <ExperienceTimeline />
        <SkillsGrid />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
