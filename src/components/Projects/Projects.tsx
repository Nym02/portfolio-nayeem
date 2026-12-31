import Icon from "@/components/Icon";
import type { PortfolioData, SectionContent } from "@/utils/types";
import styles from "./Projects.module.scss";

export default function Projects({ projects, section }: { projects: PortfolioData["projects"]; section: SectionContent }) {
  return (
    <section className="section" id="projects" aria-labelledby="projects-heading">
      <p className="eyebrow">{section.eyebrow}</p><h2 id="projects-heading">{section.heading}</h2>
      {(["Professional", "Personal"] as const).map((type) => {
        const group = projects.filter((project) => project.type === type);
        if (!group.length) return null;
        return (
          <section className={styles.group} key={type} aria-labelledby={`${type.toLowerCase()}-projects-heading`}>
            <h3 className={styles.heading} id={`${type.toLowerCase()}-projects-heading`}>{type} Projects</h3>
            {group.map((project) => (
              <article className={styles.project} key={project.name}>
                <div><h4>{project.name}</h4><p>{project.technologies.join(" \u00b7 ")}</p></div>
                <p className={styles.description}>{project.description}</p>
                {(project.url || project.repository) && (
                  <a
                    className={styles.link}
                    href={project.url || project.repository}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={project.url ? `View ${project.name}` : `View ${project.name} code on GitHub`}
                  >
                    <Icon name={project.url ? "arrow" : "github"} />
                  </a>
                )}
              </article>
            ))}
          </section>
        );
      })}
    </section>
  );
}
