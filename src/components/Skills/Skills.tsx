import Icon from "../Icon";
import type { PortfolioData, SectionContent } from "@/utils/types";
import styles from "./Skills.module.scss";

type SkillsProps = {
  skills: PortfolioData["skills"];
  section: SectionContent;
  leetcode: string;
};

export default function Skills({ skills, section, leetcode }: SkillsProps) {
  return (
    <section className="section" id="skills" aria-labelledby="skills-heading">
      <p className="eyebrow">{section.eyebrow}</p><h2 id="skills-heading">{section.heading}</h2>
      <dl className={styles.list}>
        {skills.map((skill) => (
          <div className={styles.row} key={skill.category}>
            <dt>{skill.category}</dt>
            <dd>
              {skill.technologies.map((item, index) => (
                <span key={item}>
                  {index > 0 && ", "}
                  {leetcode && item.includes("LeetCode") ? (
                    <a className={styles.profileLink} href={leetcode} target="_blank" rel="noopener noreferrer">
                      {item} <Icon name="arrow" />
                    </a>
                  ) : item}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
