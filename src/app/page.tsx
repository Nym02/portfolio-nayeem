import data from "@/utils/data.json";
import Icon from "@/components/Icon";

function displayUrl(url: string) {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

export default function Home() {
  const { site, profile, skills, projects, experience, contact, sections } = data;
  const socials = [
    { label: "GitHub", url: profile.github },
    { label: "LinkedIn", url: profile.linkedin },
    { label: "Gmail", url: profile.email ? `mailto:${profile.email}` : "" },
    { label: "WhatsApp", url: profile.whatsapp ? `https://wa.me/${profile.whatsapp}` : "" },
    { label: "Resume", url: profile.resume },
  ].filter((link) => link.url);

  return <>
    <input type="checkbox" id="dark-mode" className="theme-input" aria-label="Dark mode" defaultChecked />
    <div className="page">
      <a className="skip" href="#main">Skip to content</a>
      <div className="container">
        <header className="header">
          <a className="brand" href="#">{site.brand}</a>
          <div className="header-right">
            <nav aria-label="Main navigation">{site.navigation.map((item) => <a key={item.target} href={`#${item.target}`}>{item.label}</a>)}</nav>
            <label className="theme-toggle" htmlFor="dark-mode" title="Toggle dark mode"><span className="moon"><Icon name="moon" /></span><span className="sun"><Icon name="sun" /></span></label>
          </div>
        </header>
        <main id="main">
          <section className="hero" aria-labelledby="name">
            <div className="hero-copy">
              <p className="eyebrow">{profile.eyebrow}</p><h1 id="name">{profile.name}</h1>
              <p className="role">{profile.title}</p><p className="bio">{profile.bio}</p>
              <div className="socials">{socials.map((link) => <a href={link.url} key={link.label}>{link.label}<Icon name="arrow" /></a>)}</div>
            </div>
            <aside className="highlights" aria-label="Professional snapshot">{profile.highlights.map((item) => <div className="highlight" key={item.title}><Icon name={item.icon} /><div><strong>{item.title}</strong><p>{item.description}</p></div></div>)}</aside>
          </section>
          <section className="section" id="skills" aria-labelledby="skills-heading">
            <p className="eyebrow">{sections.skills.eyebrow}</p><h2 id="skills-heading">{sections.skills.heading}</h2>
            <dl className="skill-list">{skills.map((skill) => <div className="skill-row" key={skill.category}><dt>{skill.category}</dt><dd>{skill.technologies.join(", ")}</dd></div>)}</dl>
          </section>
          <section className="section" id="experience" aria-labelledby="experience-heading">
            <p className="eyebrow">{sections.experience.eyebrow}</p><h2 id="experience-heading">{sections.experience.heading}</h2>
            {experience.map((job) => <article className="job" key={`${job.company}-${job.role}`}><div><h3>{job.url ? <a href={job.url}>{job.company}</a> : job.company}</h3><p>{job.role}</p></div><p className="job-description">{job.description}</p><span className="period">{job.period}</span></article>)}
          </section>
          <section className="section" id="projects" aria-labelledby="projects-heading">
            <p className="eyebrow">{sections.projects.eyebrow}</p><h2 id="projects-heading">{sections.projects.heading}</h2>
            {(["Professional", "Personal"] as const).map((type) => {
              const group = projects.filter((project) => project.type === type);
              if (!group.length) return null;
              return <section className="project-group" key={type} aria-labelledby={`${type.toLowerCase()}-projects-heading`}>
                <h3 className="project-group-heading" id={`${type.toLowerCase()}-projects-heading`}>{type} Projects</h3>
                {group.map((project) => <article className="project" key={project.name}><div><h4>{project.name}</h4><p>{project.technologies.join(" \u00b7 ")}</p></div><p className="project-description">{project.description}</p>{(project.url || project.repository) && <a className="project-link" href={project.url || project.repository} aria-label={`View ${project.name}`}><Icon name="arrow" /></a>}</article>)}
              </section>;
            })}
          </section>
        </main>
        <footer className="contact section" id="contact">
          <div><p className="eyebrow">{contact.eyebrow}</p><h2>{contact.heading}</h2></div>
          <div className="contact-links">
            {profile.email && <a href={`mailto:${profile.email}`}><Icon name="email" />{profile.email}</a>}
            {profile.whatsapp && <a href={`https://wa.me/${profile.whatsapp}`}><Icon name="whatsapp" />WhatsApp: +{profile.whatsapp}</a>}
            {profile.github && <a href={profile.github}><Icon name="github" />{displayUrl(profile.github)}</a>}
            {profile.linkedin && <a href={profile.linkedin}><Icon name="linkedin" />{displayUrl(profile.linkedin)}</a>}
          </div>
        </footer>
      </div>
    </div>
  </>;
}

