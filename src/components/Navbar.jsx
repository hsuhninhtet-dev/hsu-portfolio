import { useEffect, useState } from 'react';
import Icon from './Icon.jsx';
import useScrollSpy from '../hooks/useScrollSpy.js';
import { useContent } from '../i18n/LanguageContext.jsx';
import './Navbar.css';

export default function Navbar({ theme, onToggleTheme }) {
  const { t, lang, setLang } = useContent();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useScrollSpy(['top', ...t.navLinks.map((l) => l.id)]);
  const isDark = theme === 'dark';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('no-scroll', menuOpen);
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.classList.remove('no-scroll');
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="nav__inner container">
        <a href="#top" className="nav__brand" aria-label={`${t.profile.name} — back to top`}>
          <span className="nav__mark" aria-hidden="true">
            H
          </span>
          <span className="nav__name">
            hsu<span className="nav__name-accent">.dev</span>
          </span>
        </a>

        <nav className="nav__links" aria-label="Primary navigation">
          {t.navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={active === link.id ? 'is-active' : ''}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="lang-switch" role="group" aria-label="Language">
          {[['en', 'EN'], ['mm', 'မြန်မာ'], ['jp', '日本語']].map(([code, label]) => (
            <button
              key={code}
              type="button"
              className={`lang-switch__btn${lang === code ? ' is-active' : ''}`}
              onClick={() => setLang(code)}
              aria-pressed={lang === code}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="nav__actions">
          <button
            type="button"
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            aria-pressed={isDark}
          >
            <Icon name="sun" size={18} className="theme-toggle__sun" />
            <Icon name="moon" size={17} className="theme-toggle__moon" />
          </button>

          <button
            type="button"
            className="nav__burger"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            <Icon name={menuOpen ? 'close' : 'menu'} size={22} />
          </button>
        </div>
      </div>

      <div id="mobile-menu" className={`nav__mobile ${menuOpen ? 'is-open' : ''}`}>
        <nav className="nav__mobile-links" aria-label="Mobile navigation">
          {t.navLinks.map((link, i) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={closeMenu}
              className={active === link.id ? 'is-active' : ''}
              style={{ transitionDelay: `${i * 45}ms` }}
            >
              <span className="nav__mobile-num" aria-hidden="true">
                0{i + 1}
              </span>
              {link.label}
            </a>
          ))}
        </nav>
        <a className="nav__mobile-cta" href={`mailto:${t.profile.email}`} onClick={closeMenu}>
          <Icon name="mail" size={16} /> {t.ui.sayHello}
        </a>
      </div>
    </header>
  );
}
