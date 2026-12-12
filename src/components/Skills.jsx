import Icon from './Icon.jsx';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';
import { useContent } from '../i18n/LanguageContext.jsx';
import './Skills.css';

export default function Skills() {
  const { t } = useContent();
  const coreSkills = t.skills.filter((group) => !group.wide);
  const extraSkills = t.skills.filter((group) => group.wide);

  return (
    <section id="skills" className="section section--alt skills" aria-labelledby="skills-title">
      <div className="container">
        <SectionHeading
          id="skills-title"
          index="02"
          eyebrow={t.headings.skills.eyebrow}
          title={t.headings.skills.title}
          lead={t.headings.skills.lead}
        />

        <div className="skills__grid">
          {coreSkills.map((group, i) => (
            <Reveal
              key={group.title}
              delay={(i % 3) * 80}
              className={`skill-card skill-card--${group.tint}`}
            >
              <span className="skill-card__icon">
                <Icon name={group.icon} size={20} />
              </span>
              <div className="skill-card__top">
                <h3 className="skill-card__title">{group.title}</h3>
                <p className="skill-card__blurb">{group.blurb}</p>
              </div>
              <ul className="skill-card__list" aria-label={`${group.title} skills`}>
                {group.items.map((item) => (
                  <li key={item} className="chip">
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        {/* AI-Assisted Development + Coursework — one row, two cards side by side */}
        <div className="skills__extra">
          {extraSkills.map((group, i) => (
            <Reveal
              key={group.title}
              delay={i * 110}
              className={`skill-card skill-card--${group.tint}${
                group.learning ? ' skill-card--learning' : ''
              }`}
            >
              <span
                className={`skill-card__icon${
                  group.iconTint === 'blue' ? ' skill-card__icon--blue' : ''
                }`}
              >
                <Icon name={group.icon} size={20} />
              </span>
              <div className="skill-card__top">
                <h3 className="skill-card__title">{group.title}</h3>
                <p className="skill-card__blurb">{group.blurb}</p>
              </div>
              <ul className="skill-card__list" aria-label={`${group.title} skills`}>
                {group.items.map((item) => (
                  <li key={item} className="chip">
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
