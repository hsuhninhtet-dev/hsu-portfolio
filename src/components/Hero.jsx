import { useEffect, useRef, useState } from 'react';
import Icon from './Icon.jsx';
import Reveal from './Reveal.jsx';
import { useContent } from '../i18n/LanguageContext.jsx';
import './Hero.css';

/* Syntax-highlighted "about-me.jsx" card — pure decoration, always dark. */
const CODE_LINES = [
  [['cm', '// nice to meet you']],
  [['kw', 'const'], ['id', ' developer'], ['pn', ' = {']],
  [['pr', '  name:'], ['st', " 'Hsu Hnin Htet'"], ['pn', ',']],
  [['pr', '  role:'], ['st', " 'Web Developer'"], ['pn', ',']],
  [['pr', '  experience:'], ['st', " '3+ years'"], ['pn', ',']],
  [['pr', '  location:'], ['st', " 'Mandalay, Myanmar'"], ['pn', ',']],
  [['pr', '  stack:'], ['pn', ' ['], ['st', "'React', 'Node.js', 'MobX'"], ['pn', '],']],
  [['pr', '  focus:'], ['st', " 'web apps · clean UI'"], ['pn', ',']],
  [['pr', '  openTo:'], ['pn', ' ['], ['st', "'remote', 'Japan', 'freelance'"], ['pn', '],']],
  [['pn', '};']],
  [],
  [['kw', 'export'], ['kw', ' default'], ['id', ' developer'], ['pn', ';']],
];

function CodeCard() {
  return (
    <div className="code-card">
      <div className="code-card__bar">
        <span className="code-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="code-card__tab">about-me.jsx</span>
      </div>
      <pre className="code-card__body">
        <code>
          {CODE_LINES.map((line, i) => (
            <span key={i} className="code-line">
              {line.map(([cls, text], j) =>
                cls ? (
                  <span key={j} className={`tok-${cls}`}>
                    {text}
                  </span>
                ) : (
                  text
                )
              )}
              {'\n'}
            </span>
          ))}
          <span className="code-cursor" aria-hidden="true" />
        </code>
      </pre>
    </div>
  );
}

export default function Hero() {
  const { t } = useContent();
  const [dlOpen, setDlOpen] = useState(false);
  const dlRef = useRef(null);

  useEffect(() => {
    if (!dlOpen) return undefined;
    const onOutside = (e) => {
      if (dlRef.current && !dlRef.current.contains(e.target)) setDlOpen(false);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') setDlOpen(false);
    };
    document.addEventListener('mousedown', onOutside);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onOutside);
      document.removeEventListener('keydown', onKey);
    };
  }, [dlOpen]);

  return (
    <section className="hero" id="top" aria-label="Introduction">
      <div className="hero__bg" aria-hidden="true">
        <span className="blob blob--lavender" />
        <span className="blob blob--pink" />
        <span className="hero__dots" />
        <span className="hero__ring" />
      </div>

      <div className="container hero__grid">
        <div className="hero__content">
          <Reveal as="p" className="hero__badge">
            <span className="pulse-dot" aria-hidden="true" />
            {t.profile.availability}
          </Reveal>

          <Reveal as="h1" className="hero__title" delay={90}>
            {t.ui.heroHi}{' '}
            <span className="hero__name">
              {t.profile.name}.
              <svg
                className="hero__squiggle"
                viewBox="0 0 220 16"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M4 11 C 40 4, 80 14, 116 8 S 180 5, 216 10"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </Reveal>

          <Reveal as="p" className="hero__role" delay={160}>
            {t.hero.role}
          </Reveal>

          <Reveal as="ul" className="hero__meta" delay={200}>
            {t.hero.meta.map((item) => (
              <li key={item.text}>
                <Icon name={item.icon} size={14} />
                {item.text}
              </li>
            ))}
          </Reveal>

          <Reveal as="p" className="hero__lead" delay={240}>
            {t.hero.lead}
          </Reveal>

          <Reveal className="hero__cta" delay={300}>
            <a className="btn btn--primary" href="#projects">
              {t.ui.viewProjects} <Icon name="arrowRight" size={17} />
            </a>
            <a className="btn btn--ghost" href="#contact">
              <Icon name="mail" size={17} /> {t.ui.contactMe}
            </a>
            <div className="dl" ref={dlRef}>
              <button
                type="button"
                className="btn btn--ghost dl__btn"
                onClick={() => setDlOpen((v) => !v)}
                aria-haspopup="menu"
                aria-expanded={dlOpen}
              >
                <Icon name="download" size={17} /> {t.ui.downloadCv}
                <Icon name="chevronDown" size={15} />
              </button>
              {dlOpen ? (
                <div className="dl__menu" role="menu">
                  <a
                    role="menuitem"
                    href="/cv.pdf"
                    download="Hsu-Hnin-Htet-CV.pdf"
                    onClick={() => setDlOpen(false)}
                  >
                    <Icon name="download" size={15} /> {t.ui.downloadCvPdf}
                  </a>
                  <a
                    role="menuitem"
                    href="/portfolio.pdf"
                    download="Hsu-Hnin-Htet-Portfolio.pdf"
                    onClick={() => setDlOpen(false)}
                  >
                    <Icon name="layout" size={15} /> {t.ui.downloadPortfolioPdf}
                  </a>
                </div>
              ) : null}
            </div>
          </Reveal>

          <Reveal as="ul" className="hero__chips" delay={380} aria-label="Main technologies">
            {t.hero.chips.map((chip) => (
              <li key={chip} className="chip">
                {chip}
              </li>
            ))}
          </Reveal>

          <Reveal className="hero__stats" delay={460}>
            {t.hero.stats.map((stat) => (
              <div key={stat.label} className="stat">
                <span className="stat__value">{stat.value}</span>
                <span className="stat__label">{stat.label}</span>
              </div>
            ))}
          </Reveal>
        </div>

        <div className="hero__visual">
          <Reveal delay={200} className="hero__visual-inner">
            <CodeCard />
            <span className="float-chip float-chip--react">
              <Icon name="code" size={14} /> React
            </span>
            <span className="float-chip float-chip--mobx">
              <Icon name="layers" size={14} /> MobX
            </span>
            <span className="float-chip float-chip--mui">
              <Icon name="layout" size={14} /> Material UI
            </span>
            <span className="float-chip float-chip--node">
              <Icon name="server" size={14} /> Node.js
            </span>
          </Reveal>
        </div>
      </div>

      <a className="hero__scroll" href="#about" aria-label="Scroll to the About section">
        <span className="hero__scroll-line" aria-hidden="true" />
        scroll
      </a>
    </section>
  );
}
