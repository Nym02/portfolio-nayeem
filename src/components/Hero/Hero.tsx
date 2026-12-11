import Icon from "@/components/Icon";
import type { PortfolioData } from "@/utils/types";
import styles from "./Hero.module.scss";

export default function Hero({ profile }: { profile: PortfolioData["profile"] }) {
  const socials = [
    { label: "GitHub", url: profile.github },
    { label: "LinkedIn", url: profile.linkedin },
    { label: "Gmail", url: profile.email ? `mailto:${profile.email}` : "" },
    { label: "WhatsApp", url: profile.whatsapp ? `https://wa.me/${profile.whatsapp}` : "" },
    { label: "Resume", url: profile.resume },
  ].filter((link) => link.url);

  return (
    <section className={styles.hero} aria-labelledby="name">
      <div>
        <p className={`eyebrow ${styles.eyebrow}`}>{profile.eyebrow}</p>
        <h1 id="name">{profile.name}</h1>
        <p className={styles.role}>{profile.title}</p>
        <p className={styles.bio}>{profile.bio}</p>
        <div className={styles.socials}>
          {socials.map((link) => <a href={link.url} key={link.label}>{link.label}<Icon name="arrow" /></a>)}
        </div>
      </div>
      <aside className={styles.highlights} aria-label="Professional snapshot">
        {profile.highlights.map((item) => (
          <div className={styles.highlight} key={item.title}>
            <Icon name={item.icon} />
            <div><strong>{item.title}</strong><p>{item.description}</p></div>
          </div>
        ))}
      </aside>
    </section>
  );
}
