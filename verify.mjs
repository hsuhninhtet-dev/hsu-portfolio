import { createServer } from 'vite';
import fs from 'node:fs';
import React from 'react';
import { renderToString } from 'react-dom/server';

const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' });
const errors = [];
const origError = console.error;
console.error = (...a) => errors.push(a.join(' '));

let fail = 0;
const ok = (label, pass) => {
  console.log((pass ? 'PASS' : 'FAIL') + '  ' + label);
  if (!pass) fail += 1;
};

try {
  /* 1. SSR render — catches any runtime crash */
  const mod = await server.ssrLoadModule('/src/App.jsx');
  const html = renderToString(React.createElement(mod.default));
  ok('SSR full-page render (no crash)', html.length > 5000);

  /* content checks in default (EN) render */
  for (const c of ['Hsu Hnin Htet', 'Kumo Solutions', 'NxMap', 'NxStart', 'Blue Onion', 'NxPlan', 'Yadanabon University', 'Web Developer']) {
    ok('renders: ' + c, html.includes(c));
  }

  /* 2. Language packs — load + structure parity EN/MM/JP */
  const en = await server.ssrLoadModule('/src/data/content.js');
  const mm = await server.ssrLoadModule('/src/data/content.mm.js');
  const jp = await server.ssrLoadModule('/src/data/content.jp.js');
  const packE = en.default ?? en;
  const packM = mm.default ?? mm;
  const packJ = jp.default ?? jp;

  const keyPaths = (o, p = '') =>
    Object.entries(o ?? {}).flatMap(([k, v]) =>
      v && typeof v === 'object' && !Array.isArray(v) ? keyPaths(v, p + k + '.') : [p + k]
    );
  const eK = new Set(keyPaths(packE));
  const mK = new Set(keyPaths(packM));
  const jK = new Set(keyPaths(packJ));
  const diff = (a, b, la, lb) => [...a].filter((x) => !b.has(x));
  const mOnly = diff(mK, eK), eOnly = diff(eK, mK), jOnly = diff(jK, eK), eOnlyJ = diff(eK, jK);
  ok('MM pack structure matches EN', mOnly.length === 0 && eOnly.length === 0);
  ok('JP pack structure matches EN', jOnly.length === 0 && eOnlyJ.length === 0);
  if (mOnly.length) console.log('   MM-only:', mOnly.slice(0, 6).join(', '));
  if (eOnly.length) console.log('   EN-only (missing in MM):', eOnly.slice(0, 6).join(', '));
  if (jOnly.length) console.log('   JP-only:', jOnly.slice(0, 6).join(', '));
  if (eOnlyJ.length) console.log('   EN-only (missing in JP):', eOnlyJ.slice(0, 6).join(', '));

  /* 3. Dates — no future 2027 anywhere in packs */
  const allText = JSON.stringify([packE, packM, packJ]);
  ok('no stale "2027" dates', !allText.includes('2027'));

  /* 4. MM pack — no transliterations left */
  const badMM = ['ယူဇာ', 'အင်တာဖေ့စ်', 'အပလီကေးရှင်း', 'ဒီဇိုင်း', 'ဒစ်ဂျစ်တယ်', 'ဒီဗေလောပါ', 'မက်ဆေ့ချ်', 'အီးမေးလ်', 'ဒေါင်းလုဒ်'];
  ok('MM pack: English tech terms kept (no transliterations)', !badMM.some((w) => JSON.stringify(packM).includes(w)));

  /* 5. i18n contract — all packs have same top-level sections */
  const sections = ['profile', 'navLinks', 'hero', 'about', 'skills', 'experience', 'projects', 'education', 'certifications', 'contact', 'ui', 'headings'];
  ok('all i18n sections present in all packs', sections.every((s) => packE[s] && packM[s] && packJ[s]));

  /* 6. captured console.error during render */
  ok('no React warnings/errors during render', errors.length === 0);
  if (errors.length) console.log('   captured:', errors.slice(0, 3).join(' | ').slice(0, 300));
} catch (err) {
  ok('SSR render crashed: ' + (err?.message ?? err), false);
}

await server.close();

/* 7. assets on disk */
const assets = ['public/cv.pdf', 'public/portfolio.pdf', 'public/profile.jpg', 'public/favicon.svg', 'public/projects/nxmap.png', 'public/projects/nxstart.png', 'public/projects/nxplan.png', 'public/projects/blueonion.png'];
const missing = assets.filter((a) => !fs.existsSync(a));
ok('all public assets present', missing.length === 0);
if (missing.length) console.log('   missing:', missing.join(', '));

console.log(fail === 0 ? '\nALL CHECKS PASSED ✓' : '\n' + fail + ' CHECK(S) FAILED ✗');
process.exit(fail === 0 ? 0 : 1);
