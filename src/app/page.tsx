import Header from "@/components/Header/Header";
import Hero from "@/components/Hero/Hero";
import Skills from "@/components/Skills/Skills";
import Experience from "@/components/Experience/Experience";
import Projects from "@/components/Projects/Projects";
import Contact from "@/components/Contact/Contact";
import SectionReveal from "@/components/SectionReveal";
import ThemePersistence from "@/components/ThemePersistence";
import data from "@/utils/data.json";

export default function Home() {
  return (
    <>
      <input type="checkbox" id="dark-mode" className="theme-input" aria-label="Dark mode" defaultChecked />
      <ThemePersistence />
      <div className="page">
        <SectionReveal />
        <a className="skip" href="#main">Skip to content</a>
        <div className="container">
          <Header site={data.site} />
          <main id="main">
            <Hero profile={data.profile} />
            <Skills skills={data.skills} section={data.sections.skills} leetcode={data.profile.leetcode} />
            <Experience experience={data.experience} section={data.sections.experience} />
            <Projects projects={data.projects} section={data.sections.projects} />
          </main>
          <Contact profile={data.profile} contact={data.contact} />
        </div>
      </div>
    </>
  );
}
