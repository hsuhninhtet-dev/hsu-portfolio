import Icon from './Icon.jsx';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';
import { useContent } from '../i18n/LanguageContext.jsx';
import './Education.css';

export default function Education() {
  const { t } = useContent();
  return (
    <section id="education" className="section education" aria-labelledby="education-title">
      <div className="container">
        <SectionHeading
          id="education-title"
          index="04"
          eyebrow={t.headings.education.eyebrow}
          title={t.headings.education.title}
          lead={t.headings.education.lead}
        />

        <div className="education__grid">
          {/* -- Education & Languages ------------------------------------- */}
          <Reveal className="edu-card">
            <div className="edu-card__head">
              <span className="edu-card__icon">
                <Icon name="bookOpen" size={20} />
              </span>
              <h3 className="edu-card__title">Education &amp; Languages</h3>
            </div>

            <ul className="edu-list">
              <li className="edu-entry edu-entry--study">
                <span className="edu-entry__icon">
                  <Icon name="award" size={17} />
                </span>
                <div className="edu-entry__body">
                  <p className="edu-entry__title">{t.education.major}</p>
                  <p className="edu-entry__school">
                    <Icon name="mapPin" size={13} />
                    {t.education.institution}
                  </p>
                  <span className="edu-entry__period">{t.education.status}</span>
                </div>
              </li>
            </ul>

            {t.education.details && t.education.details.length > 0 ? (
              <div className="edu-details">
                {t.education.details.map((detail) => (
                  <div key={detail.label} className="edu-details__row">
                    <span className="edu-details__label">{detail.label}</span>
                    <span className="edu-details__value">{detail.value}</span>
                  </div>
                ))}
              </div>
            ) : null}

            <p className="edu-subhead">Languages</p>
            <ul className="edu-list edu-list--langs">
              {t.education.languages.map((language) => (
                <li key={language.name} className="edu-entry edu-entry--lang">
                  <span className="edu-entry__icon edu-entry__icon--lavender">
                    <Icon name="globe" size={17} />
                  </span>
                  <div className="edu-entry__body">
                    <p className="edu-entry__title">{language.name}</p>
                    {language.note ? (
                      <p className="edu-entry__note">{language.note}</p>
                    ) : null}
                  </div>
                  {language.tag ? <span className="chip">{language.tag}</span> : null}
                </li>
              ))}
            </ul>


        <p className="edu-subhead">Japanese learning path</p>
        <div className="jlpt">
          {t.education.jlpt.map((level) => (
            <div key={level} className="jlpt__node-wrap">
              <span
                className={`jlpt__node${
                  level === t.education.jlptExam ? ' is-exam' : ''
                }${level === t.education.jlptStudying ? ' is-now' : ''}`}
              >
                {level}
              </span>
              {level === t.education.jlptExam ? (
                <span className="jlpt__node-label">exam taken</span>
              ) : null}
              {level === t.education.jlptStudying ? (
                <span className="jlpt__node-label jlpt__node-label--now">
                  studying now
                </span>
              ) : null}
            </div>
          ))}
        </div>

        <p className="edu-subhead">ITPEC engineer path</p>
        <div className="jlpt">
          {t.education.itpec.map((level) => (
            <div key={level} className="jlpt__node-wrap">
              <span
                className={`jlpt__node${
                  t.education.itpecPreparing.includes(level) ? ' is-now' : ''
                }`}
              >
                {level}
              </span>
              {t.education.itpecPreparing.includes(level) ? (
                <span className="jlpt__node-label jlpt__node-label--now">
                  preparing
                </span>
              ) : null}
            </div>
          ))}
        </div>
            <p className="edu-card__foot">
              <Icon name="sparkles" size={14} />
              Preparing for opportunities in Japan.
            </p>
          </Reveal>

          {/* -- Professional Certifications ------------------------------ */}
          <Reveal delay={110} className="edu-card">
            <div className="edu-card__head">
              <span className="edu-card__icon edu-card__icon--pink">
                <Icon name="award" size={20} />
              </span>
              <h3 className="edu-card__title">Professional Certifications</h3>
            </div>

            <ul className="edu-list">
              {t.certifications.map((cert) => {
                const hasProof = Boolean(cert.link || cert.image || cert.credential);
                return (
                  <li
                    key={`${cert.title} · ${cert.year}`}
                    className={`edu-entry edu-entry--cert${
                      hasProof ? '' : ' edu-entry--placeholder'
                    }`}
                  >
                    <span className="edu-entry__icon">
                      <Icon name="award" size={17} />
                    </span>
                    <div className="edu-entry__body">
                      <p className="edu-entry__title">{cert.title}</p>
                      <p className="edu-entry__school">{cert.issuer}</p>
                      <div className="cert__meta">
                        <span className="edu-entry__period">{cert.year}</span>
                        {cert.link ? (
                          <a
                            className="cert__link"
                            href={cert.link}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            View certificate <Icon name="arrowUpRight" size={13} />
                          </a>
                        ) : null}
                      </div>
                      {cert.credential ? (
                        <p className="cert__credential">
                          Credential ID · {cert.credential}
                        </p>
                      ) : null}
                    </div>
                    {cert.image ? (
                      <img
                        className="cert__image"
                        src={cert.image}
                        alt={`${cert.title} — certificate issued by ${cert.issuer}`}
                        loading="lazy"
                      />
                    ) : null}
                  </li>
                );
              })}
            </ul>

            <p className="edu-card__foot">
              <Icon name="info" size={14} />
              {t.ui.credentialHint}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
