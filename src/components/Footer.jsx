import Icon from './Icon.jsx';
import { useContent } from '../i18n/LanguageContext.jsx';
import './Footer.css';

export default function Footer() {
  const { t } = useContent();
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="footer__mark" aria-hidden="true">
            H
          </span>
          <div>
            <p className="footer__name">{t.profile.name}</p>
            <p className="footer__tag">
              {t.profile.role} · {t.profile.location}
            </p>
          </div>
        </div>

        <nav className="footer__links" aria-label="Footer navigation">
          {t.navLinks.map((link) => (
            <a key={link.id} href={`#${link.id}`}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="footer__social">
          <a
            href={`mailto:${t.profile.email}`}
            aria-label="Email Hsu"
            title="Email"
          >
            <Icon name="mail" size={17} />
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
          <a
            href={t.profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Hsu on GitHub"
            title="GitHub"
          >
            <Icon name="github" size={17} />
          </a>
        </div>
      </div>

      <div className="container footer__bottom">
        <p>
          © {year} {t.profile.name} — {t.ui.footerText}
        </p>
        <a className="to-top" href="#top" aria-label="Back to top">
          <Icon name="chevronUp" size={16} />
        </a>
      </div>
    </footer>
  );
}
