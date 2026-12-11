import type { PortfolioData, SectionContent } from "@/utils/types";
import styles from "./Skills.module.scss";

export default function Skills({ skills, section }: { skills: PortfolioData["skills"]; section: SectionContent }) {
  return (
    <section className="section" id="skills" aria-labelledby="skills-heading">
      <p className="eyebrow">{section.eyebrow}</p><h2 id="skills-heading">{section.heading}</h2>
      <dl className={styles.list}>
        {skills.map((skill) => <div className={styles.row} key={skill.category}><dt>{skill.category}</dt><dd>{skill.technologies.join(", ")}</dd></div>)}
      </dl>
    </section>
  );
}
