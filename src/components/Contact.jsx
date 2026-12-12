import { useState } from 'react';
import Icon from './Icon.jsx';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';
import { useContent } from '../i18n/LanguageContext.jsx';
import './Contact.css';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const emptyForm = { name: '', email: '', subject: '', message: '' };

export default function Contact() {
  const { t } = useContent();
  const [values, setValues] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const onChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    setErrors((er) => ({ ...er, [name]: undefined }));
    setSent(false);
  };

  const validate = () => {
    const er = {};
    if (!values.name.trim()) er.name = t.ui.form.errName;
    if (!values.email.trim()) er.email = t.ui.form.errEmail;
    else if (!EMAIL_RE.test(values.email.trim()))
      er.email = t.ui.form.errEmailBad;
    if (!values.subject.trim()) er.subject = t.ui.form.errSubject;
    if (values.message.trim().length < 10)
      er.message = t.ui.form.errMessage;
    return er;
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const er = validate();
    setErrors(er);
    const first = Object.keys(er)[0];
    if (first) {
      const el = document.getElementById(`contact-${first}`);
      if (el) el.focus();
      return;
    }
    const subject = encodeURIComponent(
      values.subject.trim() || `Hello Hsu — from ${values.name.trim()} (portfolio)`
    );
    const body = encodeURIComponent(
      `${values.message.trim()}\n\n— ${values.name.trim()} (${values.email.trim()})`
    );
    window.location.href = `mailto:${t.profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const fieldError = (name) =>
    errors[name] ? (
      <p className="field__error" id={`contact-${name}-error`}>
        {errors[name]}
      </p>
    ) : null;

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container">
        <SectionHeading
          id="contact-title"
          index="06"
          eyebrow={t.headings.contact.eyebrow}
          title={t.headings.contact.title}
          lead={t.contact.intro}
        />

        <div className="contact__grid">
          <div className="contact__info">
            <Reveal className="contact-card-wrap">
              <a className="contact-card" href={`mailto:${t.profile.email}`}>
                <span className="contact-card__icon">
                  <Icon name="mail" size={20} />
                </span>
                <span>
                  <span className="contact-card__label">Email</span>
                  <span className="contact-card__value">{t.profile.email}</span>
                </span>
                <Icon name="arrowUpRight" size={16} className="contact-card__go" />
              </a>
              <a
                className="contact-card contact-card--pink"
                href={t.profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="contact-card__icon">
                  <Icon name="linkedin" size={20} />
                </span>
                <span>
                  <span className="contact-card__label">LinkedIn</span>
                  <span className="contact-card__value">in/hsu-hnin-htet-412612345</span>
                </span>
                <Icon name="arrowUpRight" size={16} className="contact-card__go" />
              </a>
              <a
                className="contact-card contact-card--blue"
                href={t.profile.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="contact-card__icon">
                  <Icon name="github" size={20} />
                </span>
                <span>
                  <span className="contact-card__label">GitHub</span>
                  <span className="contact-card__value">github.com/hsuhninhtet-dev</span>
                </span>
                <Icon name="arrowUpRight" size={16} className="contact-card__go" />
              </a>
            </Reveal>
            <Reveal as="p" delay={120} className="contact__status">
              <span className="pulse-dot" aria-hidden="true" />
              {t.contact.status}
            </Reveal>
          </div>

          <Reveal delay={140} className="contact__form-wrap">
            <form className="form" onSubmit={onSubmit} noValidate>
              <div className="form__row">
                <div className={`field${errors.name ? ' field--error' : ''}`}>
                  <label htmlFor="contact-name">
                    Name <span className="req" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder={t.ui.form.phName}
                    value={values.name}
                    onChange={onChange}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  />
                  {fieldError('name')}
                </div>
                <div className={`field${errors.email ? ' field--error' : ''}`}>
                  <label htmlFor="contact-email">
                    Email <span className="req" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder={t.ui.form.phEmail}
                    value={values.email}
                    onChange={onChange}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  />
                  {fieldError('email')}
                </div>
              </div>

              <div className={`field${errors.subject ? ' field--error' : ''}`}>
                <label htmlFor="contact-subject">
                  Subject <span className="req" aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  placeholder={t.ui.form.phSubject}
                  value={values.subject}
                  onChange={onChange}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                />
                {fieldError('subject')}
              </div>

              <div className={`field${errors.message ? ' field--error' : ''}`}>
                <label htmlFor="contact-message">
                  Message <span className="req" aria-hidden="true">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  placeholder={t.ui.form.phMessage}
                  value={values.message}
                  onChange={onChange}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                />
                {fieldError('message')}
              </div>

              <button type="submit" className="btn btn--primary form__submit">
                {t.ui.send} <Icon name="send" size={16} />
              </button>

              <p className="form__note">
                <Icon name="info" size={14} />
                {t.contact.note}
              </p>

              {sent && (
                <p className="form__status" role="status">
                  <Icon name="check" size={16} />
                  <span>
                    {t.ui.form.sentThanks} {values.name.trim().split(' ')[0]}! {t.ui.form.sentBody} {t.profile.email}.
                  </span>
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
