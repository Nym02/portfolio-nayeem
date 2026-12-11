import Icon from "@/components/Icon";
import type { PortfolioData } from "@/utils/types";
import styles from "./Contact.module.scss";

function displayUrl(url: string) {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

export default function Contact({ profile, contact }: { profile: PortfolioData["profile"]; contact: PortfolioData["contact"] }) {
  return (
    <footer className={`section ${styles.contact}`} id="contact">
      <div><p className="eyebrow">{contact.eyebrow}</p><h2>{contact.heading}</h2></div>
      <div className={styles.links}>
        {profile.email && <a href={`mailto:${profile.email}`}><Icon name="email" />{profile.email}</a>}
        {profile.whatsapp && <a href={`https://wa.me/${profile.whatsapp}`} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" />WhatsApp: +{profile.whatsapp}</a>}
        {profile.github && <a href={profile.github} target="_blank" rel="noopener noreferrer"><Icon name="github" />{displayUrl(profile.github)}</a>}
        {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noopener noreferrer"><Icon name="linkedin" />{displayUrl(profile.linkedin)}</a>}
      </div>
    </footer>
  );
}
