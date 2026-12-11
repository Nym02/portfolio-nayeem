import Icon from "@/components/Icon";
import type { PortfolioData } from "@/utils/types";
import styles from "./Hero.module.scss";

export default function Hero({ profile }: { profile: PortfolioData["profile"] }) {
  return (
    <section className={styles.hero} aria-labelledby="name">
      <div>
        <p className={`eyebrow ${styles.eyebrow}`}>{profile.eyebrow}</p>
        <h1 id="name">{profile.name}</h1>
        <p className={styles.role}>{profile.title}</p>
        <p className={styles.bio}>{profile.bio}</p>
        <div className={styles.actions}>
          {profile.resume && <a className={styles.resume} href={profile.resume} target="_blank" rel="noopener noreferrer"><Icon name="document" />Resume</a>}
          {profile.github && <a className={styles.secondary} href={profile.github} target="_blank" rel="noopener noreferrer"><Icon name="github" />GitHub<Icon name="arrow" /></a>}
          {profile.whatsapp && <a className={styles.secondary} href={`https://wa.me/${profile.whatsapp}`} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" />WhatsApp<Icon name="arrow" /></a>}
        </div>
      </div>
      <aside className={styles.highlights} aria-label="Professional snapshot">
        {profile.highlights.map((item) => (
          <div className={styles.highlight} key={item.title}>
            <span className={styles.highlightIcon}><Icon name={item.icon} /></span>
            <div><strong>{item.title}</strong><p>{item.description}</p></div>
          </div>
        ))}
      </aside>
    </section>
  );
}
