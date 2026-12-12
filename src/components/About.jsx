import Icon from './Icon.jsx';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';
import { useContent } from '../i18n/LanguageContext.jsx';
import './About.css';

/** Renders **bold** markers inside a plain string as <strong>. */
function renderRich(text) {
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
    i % 2 === 1 ? <strong key={i}>{part}</strong> : part
  );
}

export default function About() {
  const { t } = useContent();
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container">
        <div className="about__grid">
          <Reveal className="profile-card">
            <span className="profile-card__deco profile-card__deco--circle" aria-hidden="true" />
            <span className="profile-card__deco profile-card__deco--dots" aria-hidden="true" />
            <div className="profile-card__top">
              <div className="profile-card__intro">
                <p className="profile-card__name">{t.profile.name}</p>
                <p className="profile-card__role">{t.profile.role}</p>
              </div>
              <div className="profile-card__avatar" aria-hidden="true">
                <img
                  className="profile-card__avatar-img"
                  src="/profile.jpg"
                  alt=""
                  loading="eager"
                />
              </div>
            </div>
            <ul className="profile-card__facts">
              {t.about.facts.map((fact) => (
                <li key={fact.label} className="fact">
                  <span className="fact__icon">
                    <Icon name={fact.icon} size={17} />
                  </span>
                  <span>
                    <span className="fact__label">{fact.label}</span>
                    <span className="fact__value">{fact.value}</span>
                  </span>
                </li>
              ))}
            </ul>
            <div className="profile-card__socials">
              <a
                href={t.profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Hsu on GitHub"
                title="GitHub"
              >
                <Icon name="github" size={17} />
              </a>
              <a
                href={t.profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Hsu on LinkedIn"
                title="LinkedIn"
              >
                <Icon name="linkedin" size={17} />
              </a>
              <a href={`mailto:${t.profile.email}`} aria-label="Email Hsu" title="Email">
                <Icon name="mail" size={17} />
              </a>
            </div>
          </Reveal>

          <div className="about__content">
            <SectionHeading
              id="about-title"
              index="01"
              eyebrow={t.headings.about.eyebrow}
              title={t.headings.about.title}
            />
            <div className="about__text">
              {t.about.paragraphs.map((paragraph, i) => (
                <Reveal as="p" key={i} delay={i * 90}>
                  {renderRich(paragraph)}
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        <Reveal className="about__approach" delay={140}>
          {t.about.approach.map((item) => (
            <article key={item.title} className={`approach-card approach-card--${item.tint}`}>
              <span className="approach-card__icon">
                <Icon name={item.icon} size={17} />
              </span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
