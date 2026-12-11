import type { PortfolioData, SectionContent } from "@/utils/types";
import styles from "./Experience.module.scss";

export default function Experience({ experience, section }: { experience: PortfolioData["experience"]; section: SectionContent }) {
  return (
    <section className="section" id="experience" aria-labelledby="experience-heading">
      <p className="eyebrow">{section.eyebrow}</p><h2 id="experience-heading">{section.heading}</h2>
      {experience.map((job) => (
        <article className={styles.job} key={`${job.company}-${job.role}`}>
          <div><h3>{job.url ? <a href={job.url} target="_blank" rel="noopener noreferrer">{job.company}</a> : job.company}</h3><p>{job.role}</p></div>
          <p className={styles.description}>{job.description}</p><span className={styles.period}>{job.period}</span>
        </article>
      ))}
    </section>
  );
}
