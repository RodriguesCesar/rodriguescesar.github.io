import { useMemo, useState } from "react";
import BackgroundScene from "./BackgroundScene";
import { projects, translations } from "./i18n";

function useReducedMotion() {
  return useMemo(() => {
    if (typeof window === "undefined" || !window.matchMedia) return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);
}

export default function App() {
  const [lang, setLang] = useState("pt-BR");
  const t = translations[lang];
  const reducedMotion = useReducedMotion();

  return (
    <div className="app-shell">
      <BackgroundScene reducedMotion={reducedMotion} />
      <header className="top-nav">
        <div className="brand">{t.name}</div>
        <nav>
          <a href="#about">{t.navAbout}</a>
          <a href="#experience">{t.navExperience}</a>
          <a href="#projects">{t.navProjects}</a>
          <a href="#contact">{t.navContact}</a>
        </nav>
        <button className="lang-switch" onClick={() => setLang((prev) => (prev === "pt-BR" ? "en" : "pt-BR"))}>
          {lang === "pt-BR" ? "EN" : "PT-BR"}
        </button>
      </header>

      <main>
        <section className="hero glass">
          <p className="hero-tag">{t.heroTag}</p>
          <h1>{t.heroTitle}</h1>
          <p className="hero-text">{t.heroText}</p>
          <div className="hero-meta">{t.role}</div>
          <div className="stats-row">
            {t.quickStats.map((stat) => (
              <div key={stat.label} className="stat-card">
                <span>{stat.label}</span>
                <strong>{stat.value}</strong>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="content-block glass">
          <h2>{t.projectsTitle}</h2>
          <div className="cards">
            {projects.map((project) => {
              const description = lang === "pt-BR" ? project.descriptionPt : project.descriptionEn;
              return (
                <a className="card" key={project.title} href={project.href} target="_blank" rel="noreferrer">
                  <span className="badge">{project.badge}</span>
                  <h3>{project.title}</h3>
                  <p>{description}</p>
                </a>
              );
            })}
          </div>
        </section>

        <section id="about" className="content-block glass">
          <h2>{t.aboutTitle}</h2>
          <p>{t.aboutText}</p>
          <div className="keywords-block">
            <h3>{t.keywordsTitle}</h3>
            <div className="keywords-list">
              {t.keywords.map((keyword) => (
                <span key={keyword} className="keyword-pill">
                  {keyword}
                </span>
              ))}
            </div>
          </div>
          <div className="about-grid">
            <article className="about-panel">
              <h3>{t.aboutHighlightsTitle}</h3>
              <ul>
                {t.aboutHighlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
            <article className="about-panel">
              <h3>{t.aboutInterviewTitle}</h3>
              <ul>
                {t.aboutInterviewPoints.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          </div>
          <div className="education-panel">
            <h3>{t.educationTitle}</h3>
            <ul>
              {t.educationItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section id="experience" className="content-block glass">
          <h2>{t.experienceTitle}</h2>
          <div className="experience-grid">
            {t.experienceItems.map((item) => (
              <article key={`${item.role}-${item.company}`} className="experience-card">
                <div className="experience-head">
                  <h3>{item.role}</h3>
                  <span>{item.period}</span>
                </div>
                <p className="experience-company">{item.company}</p>
                <p>{item.summary}</p>
                <ul>
                  {item.achievements.map((achievement) => (
                    <li key={achievement}>{achievement}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="content-block glass contact">
          <h2>{t.contactTitle}</h2>
          <p>{t.contactText}</p>
          <div className="contact-panel">
            <h3>{t.contactHighlightsTitle}</h3>
            <ul>
              {t.contactHighlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="cta-row">
            <a href="mailto:cesarsousa783@gmail.com" className="btn">
              {t.ctaEmail}
            </a>
            <a href="https://www.linkedin.com/in/cesarrodriguesdesousa/" target="_blank" rel="noreferrer" className="btn ghost">
              {t.ctaLinkedin}
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
