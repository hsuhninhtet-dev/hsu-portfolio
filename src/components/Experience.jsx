import Icon from './Icon.jsx';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';
import { useContent } from '../i18n/LanguageContext.jsx';
import './Experience.css';

export default function Experience() {
  const { t } = useContent();
  return (
    <section id="experience" className="section experience" aria-labelledby="experience-title">
      <div className="container">
        <SectionHeading
          id="experience-title"
          index="03"
          eyebrow={t.headings.experience.eyebrow}
          title={t.headings.experience.title}
          lead={t.headings.experience.lead}
        />

        <div className="exp-rows">
          {t.experience.map((job, i) => (
            <Reveal
              key={`${job.period}-${job.role}`}
              delay={i * 90}
              className={`exp-row${job.current ? ' exp-row--current' : ''}`}
            >
              <article className={`exp-card${job.placeholder ? ' exp-card--placeholder' : ''}`}>
                <div className="exp-card__head">
                  <div className="exp-card__titles">
                    <h3 className="exp-card__role">{job.role}</h3>
                    <p className="exp-card__company">
                      <Icon name="mapPin" size={14} />
                      {job.company}
                      {job.location ? ` · ${job.location}` : ''}
                    </p>
                  </div>
                  <div className="exp-card__badges">
                    {job.placeholder ? (
                      <span className="exp-card__flag">placeholder</span>
                    ) : null}
                    <span className="exp-card__period">
                      {job.current ? <span className="pulse-dot" aria-hidden="true" /> : null}
                      {job.period}
                    </span>
                  </div>
                </div>

                <p className="exp-card__label">My responsibilities — step by step</p>
                <ol className="exp-card__steps">
                  {job.points.map((point, j) => (
                    <li key={point} className="exp-card__step">
                      <span className="exp-card__step-num" aria-hidden="true">
                        {String(j + 1).padStart(2, '0')}
                      </span>
                      <p className="exp-card__step-text">{point}</p>
                    </li>
                  ))}
                </ol>

                <ul className="exp-card__stack" aria-label="Technologies used">
                  {job.stack.map((tech) => (
                    <li key={tech} className="chip">
                      {tech}
                    </li>
                  ))}
                </ul>

                {job.note ? (
                  <p className="exp-card__note">
                    <Icon name="info" size={14} />
                    {job.note}
                  </p>
                ) : null}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

