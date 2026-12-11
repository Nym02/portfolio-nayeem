import Icon from "@/components/Icon";
import type { PortfolioData } from "@/utils/types";
import styles from "./Header.module.scss";

export default function Header({ site }: { site: PortfolioData["site"] }) {
  return (
    <header className={styles.header}>
      <a className={styles.brand} href="#">{site.brand.endsWith(".") ? <>{site.brand.slice(0, -1)}<span className={styles.brandDot}>.</span></> : site.brand}</a>
      <div className={styles.right}>
        <nav className={styles.nav} aria-label="Main navigation">
          {site.navigation.map((item) => <a key={item.target} href={`#${item.target}`}>{item.label}</a>)}
        </nav>
        <label className="theme-toggle" htmlFor="dark-mode" title="Toggle dark mode">
          <span className="moon"><Icon name="moon" /></span>
          <span className="sun"><Icon name="sun" /></span>
        </label>
      </div>
    </header>
  );
}
