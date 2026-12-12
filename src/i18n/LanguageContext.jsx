import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import * as en from '../data/content.js';
import * as mm from '../data/content.mm.js';
import * as jp from '../data/content.jp.js';

const packs = { en, mm, jp };

const LanguageContext = createContext({ lang: 'en', setLang: () => {}, t: en });

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem('hh-lang');
      return packs[saved] ? saved : 'en';
    } catch {
      return 'en';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('hh-lang', lang);
    } catch {
      /* private mode */
    }
    document.documentElement.lang = lang === 'mm' ? 'my' : lang;
  }, [lang]);

  const value = useMemo(() => ({ lang, setLang, t: packs[lang] ?? en }), [lang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useContent() {
  return useContext(LanguageContext);
}
