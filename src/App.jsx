import { useEffect, useMemo, useState } from "react";
import BackgroundScene from "./BackgroundScene";
import { translations } from "./i18n";
import heroPhoto from "../img/CesarRodrigues.jpg";

function useReducedMotion() {
  return useMemo(() => {
    if (typeof window === "undefined" || !window.matchMedia) return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);
}

export default function App() {
  const [lang, setLang] = useState("pt-BR");
  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") return "dark";
    const saved = window.localStorage.getItem("site-theme");
    if (saved === "dark" || saved === "light") return saved;
    return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  });
  const t = translations[lang];
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    window.localStorage.setItem("site-theme", theme);
  }, [theme]);

  return (
    <div className="app-shell" id="top">
      <BackgroundScene reducedMotion={reducedMotion} theme={theme} />
      <header className="top-nav">
        <div className="top-nav-inner">
          <div className="brand">{t.name}</div>
          <nav>
            <a href="#about">{t.navAbout}</a>
            <a href="#experience">{t.navExperience}</a>
            <a href="#cases">{t.navCases}</a>
            <a href="#skills">{t.navSkills}</a>
            <a href="#contact">{t.navContact}</a>
          </nav>
          <div className="top-actions">
            <button className="theme-switch" onClick={() => setTheme((prev) => (prev === "dark" ? "light" : "dark"))}>
              {theme === "dark" ? t.themeLight : t.themeDark}
            </button>
            <button className="lang-switch" onClick={() => setLang((prev) => (prev === "pt-BR" ? "en" : "pt-BR"))}>
              {lang === "pt-BR" ? "EN" : "PT-BR"}
            </button>
          </div>
        </div>
      </header>

      <main>
        <section className="hero glass">
          <div className="hero-layout">
            <div className="hero-copy">
              <p className="hero-tag">{t.heroTag}</p>
              <h1>{t.heroTitle}</h1>
              <p className="hero-text">{t.heroText}</p>
              <div className="hero-meta">{t.role}</div>
              <p className="hero-location">{t.location}</p>
              <div className="hero-links">
                <a href="https://www.linkedin.com/in/cesarrodriguesdesousa/" target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
                <span>•</span>
                <a href="https://github.com/RodriguesCesar" target="_blank" rel="noreferrer">
                  GitHub
                </a>
              </div>
              <div className="cta-row">
                <a href="#contact" className="btn">
                  {t.ctaPrimary}
                </a>
                <a href="#projects" className="btn ghost">
                  {t.ctaSecondary}
                </a>
                <a href="/cv/Cesar-Rodrigues-CV.pdf" download className="btn ghost">
                  {t.ctaResume}
                </a>
              </div>
              <div className="stats-row">
                {t.heroHighlights.map((item) => (
                  <article key={item.label} className="stat-card">
                    <span>{item.label}</span>
                    <strong>{item.value}</strong>
                  </article>
                ))}
              </div>
            </div>
            <div className="hero-photo-wrap">
              <img src={heroPhoto} alt={t.heroPhotoAlt} className="hero-photo" />
            </div>
          </div>
          <a href="#experience" className="hero-scroll">
            {t.heroScroll}
          </a>
        </section>

        <section id="about" className="content-block glass">
          <h2>{t.aboutTitle}</h2>
          <p className="section-subtitle">{t.aboutSubtitle}</p>
          <div className="stacked-text">
            {t.aboutParagraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </section>

        <section id="experience" className="content-block glass">
          <h2>{t.experienceTitle}</h2>
          <p className="section-subtitle">{t.experienceSubtitle}</p>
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
                  {item.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
                <div className="tech-pills">
                  {item.tech.map((tech) => (
                    <span key={tech} className="keyword-pill">
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="cases" className="content-block glass">
          <h2>{t.caseStudiesTitle}</h2>
          <p className="section-subtitle">{t.caseStudiesSubtitle}</p>
          <div className="case-grid">
            {t.caseStudies.map((item) => (
              <article key={item.title} className="about-panel">
                <h3>{item.title}</h3>
                <p>
                  <strong>{t.caseContextLabel}:</strong> {item.context}
                </p>
                <p>
                  <strong>{t.caseChallengeLabel}:</strong> {item.challenge}
                </p>
                <div>
                  <strong>{t.caseContributionLabel}:</strong>
                  <ul>
                    {item.contribution.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <strong>{t.caseOutcomeLabel}:</strong>
                  <ul>
                    {item.outcome.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="content-block glass">
          <h2>{t.projectsTitle}</h2>
          <div className="cards">
            {t.projects.map((project) => (
              <a className="card" key={project.title} href={project.href} target="_blank" rel="noreferrer">
                <span className="badge">{project.badge}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </a>
            ))}
          </div>
        </section>

        <section id="skills" className="content-block glass">
          <h2>{t.skillsTitle}</h2>
          <p className="section-subtitle">{t.skillsSubtitle}</p>
          <div className="skill-grid">
            {t.skillGroups.map((group) => (
              <article key={group.title} className="about-panel">
                <h3>{group.title}</h3>
                <div className="keywords-list">
                  {group.items.map((skill) => (
                    <span key={skill} className="keyword-pill">
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="content-block glass">
          <h2>{t.impactTitle}</h2>
          <p className="section-subtitle">{t.impactSubtitle}</p>
          <ul className="impact-list">
            {t.impactItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="content-block glass">
          <h2>{t.educationTitle}</h2>
          <ul className="impact-list">
            {t.educationItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section id="contact" className="content-block glass contact">
          <h2>{t.contactTitle}</h2>
          <p className="section-subtitle">{t.contactSubtitle}</p>
          <p>{t.contactText}</p>
          <div className="keywords-list">
            {t.contactPoints.map((point) => (
              <span key={point} className="keyword-pill">
                {point}
              </span>
            ))}
          </div>
          <div className="cta-row">
            <a href="mailto:cesarsousa783@gmail.com" className="btn">
              {t.ctaEmail}
            </a>
            <a href="https://www.linkedin.com/in/cesarrodriguesdesousa/" target="_blank" rel="noreferrer" className="btn ghost">
              {t.ctaLinkedin}
            </a>
            <a href="https://github.com/RodriguesCesar" target="_blank" rel="noreferrer" className="btn ghost">
              {t.ctaGithub}
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
