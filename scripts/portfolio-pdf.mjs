import { writeFileSync, readFileSync } from 'node:fs';
import {
  profile,
  about,
  experience,
  projects,
  education,
  certifications,
  skills,
  contact,
} from '../src/data/content.js';

/* Dependency-free PDF writer: A4, Helvetica, embedded JPEG photo,
   dynamic pages, clickable CONTENTS page + outline bookmarks. */

const COLORS = {
  ink: [0.17, 0.15, 0.21],
  gray: [0.4, 0.38, 0.46],
  soft: [0.58, 0.55, 0.65],
  accent: [0.545, 0.435, 0.847],
  lav: [0.88, 0.85, 0.96],
};

const clean = (s) =>
  String(s ?? '')
    .replace(/\*\*/g, '')
    .replace(/日本語/g, '')
    .replace(/[\u2014]/g, ' - ')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2192\u2190]/g, ' to ')
    .replace(/[^\x20-\x7E\xA0-\xFF]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

const esc = (s) => s.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');

/* read JPEG dimensions + keep raw bytes for embedding */
function jpegInfo(buf) {
  let i = 2;
  while (i < buf.length - 9) {
    if (buf[i] !== 0xff) {
      i++;
      continue;
    }
    const m = buf[i + 1];
    if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) {
      return { h: buf.readUInt16BE(i + 5), w: buf.readUInt16BE(i + 7) };
    }
    i += 2 + buf.readUInt16BE(i + 2);
  }
  return { w: 400, h: 500 };
}

let photoBuf = null;
let photoDims = { w: 400, h: 500 };
try {
  photoBuf = readFileSync('public/profile.jpg');
  photoDims = jpegInfo(photoBuf);
} catch {
  console.log('profile.jpg not found - PDF will skip the photo');
}

const W = 595;
const M = 50;
const CW = W - M * 2;

/* object ids: 1 catalog, 2 page tree, 3-5 fonts, 6 image (optional), 7+ pages */
let nextId = photoBuf ? 7 : 6;

/* ------------------------- page flow ------------------------- */
const pagesList = [];
const toc = []; // { title, page, y } — filled by sectionLabel
const annotsByPage = new Map();
const getAnnots = (page) => {
  if (!annotsByPage.has(page.pid)) annotsByPage.set(page.pid, []);
  return annotsByPage.get(page.pid);
};
let cur = null;
let cy = 0;

const rect = (page, [x, y, w, h], c) =>
  page.ops.push(`${c[0]} ${c[1]} ${c[2]} rg ${x} ${y} ${w} ${h} re f`);

const text = (page, str, x, y, { font = 'F1', size = 10, color = COLORS.ink } = {}) =>
  page.ops.push(
    `BT ${color[0]} ${color[1]} ${color[2]} rg /${font} ${size} Tf ${x} ${y} Td (${esc(clean(str))}) Tj ET`
  );

const wrap = (str, size, width) => {
  const maxChars = Math.floor(width / (size * 0.52));
  const out = [];
  let line = '';
  for (const word of clean(str).split(' ')) {
    if ((line + ' ' + word).trim().length > maxChars) {
      if (line) out.push(line.trim());
      line = word;
    } else {
      line = (line + ' ' + word).trim();
    }
  }
  if (line) out.push(line);
  return out;
};

function newPage() {
  cur = { ops: [], pid: nextId++, cid: nextId++ };
  pagesList.push(cur);
  rect(cur, [0, 806, W, 36], COLORS.lav);
  text(cur, profile.name + ' - Portfolio', M, 818, { font: 'F2', size: 10, color: COLORS.ink });
  cy = 762;
  return cur;
}

function ensure(needed) {
  if (cy - needed < 70) newPage();
}

function sectionLabel(label) {
  ensure(40);
  toc.push({ title: label, page: cur, y: cy });
  text(cur, label, M, cy, { font: 'F2', size: 12, color: COLORS.accent });
  cy -= 18;
}

function para(str, x, size, width, lh, opts) {
  for (const line of wrap(str, size, width)) {
    text(cur, line, x, cy, opts);
    cy -= lh;
  }
}

/* ------------------------- page 1: cover ------------------------- */
const cover = { ops: [], pid: nextId++, cid: nextId++ };
pagesList.push(cover);

rect(cover, [0, 742, W, 100], COLORS.lav);
const PHOTO_H0 = 88;
let PHOTO_W = PHOTO_H0 * (photoDims.w / photoDims.h);
let PHOTO_H = PHOTO_H0;
if (PHOTO_W > 76) {
  PHOTO_W = 76;
  PHOTO_H = PHOTO_W * (photoDims.h / photoDims.w);
}
const PHOTO_X = W - M - PHOTO_W;
if (photoBuf) {
  cover.ops.push(`q ${PHOTO_W} 0 0 ${PHOTO_H} ${PHOTO_X} 748 cm /Im1 Do Q`);
}

text(cover, profile.name, M, 814, { font: 'F2', size: 23, color: COLORS.ink });
text(cover, (profile.role || '').toUpperCase(), M, 792, { font: 'F1', size: 10.5, color: COLORS.accent });
text(cover, clean(profile.availability), M, 774, { font: 'F3', size: 9.5, color: COLORS.gray });
text(cover, `${profile.email}  |  ${profile.location}`, M, 758, { size: 9.5, color: COLORS.gray });

/* the zone y 440-700 stays free for now — the CONTENTS list is drawn there
   after all sections render (jump destinations must be known first).
   PROFILE then starts right below it, so page 1 has no dead space. */
cur = cover;
cy = 440;

/* ------------------------- profile ------------------------- */
sectionLabel('PROFILE');
para(about.paragraphs[0] ?? '', M, 9.5, CW, 14, { color: COLORS.ink });
cy -= 8;

/* ------------------------- experience (ALL entries) ------------------------- */
sectionLabel('EXPERIENCE');
for (const job of experience) {
  const pts = (job.points ?? job.contributions ?? []).map((p) => '- ' + p);
  const lineCount = pts.reduce((n, p) => n + wrap(p, 9.5, CW - 6).length, 0);
  ensure(45 + lineCount * 13 + 14);
  text(cur, `${job.role} - ${job.company}`, M, cy, { font: 'F2', size: 11, color: COLORS.ink });
  text(cur, clean(job.period ?? ''), W - M - 118, cy, { size: 9, color: COLORS.gray });
  cy -= 14;
  for (const p of pts) {
    para(p, M + 2, 9.5, CW - 6, 13, { color: COLORS.gray });
    cy -= 2;
  }
  cy -= 10;
}

/* ------------------------- projects ------------------------- */
sectionLabel('FEATURED PROJECTS');
for (const pr of projects) {
  const descLines = wrap(pr.description ?? '', 9, CW).length;
  ensure(20 + descLines * 12 + 28);
  text(cur, `${pr.name}${pr.period ? '  (' + clean(pr.period) + ')' : ''}`, M, cy, {
    font: 'F2',
    size: 10.5,
    color: COLORS.ink,
  });
  cy -= 13;
  para(pr.description ?? '', M, 9, CW, 12, { color: COLORS.gray });
  text(cur, 'Stack: ' + (pr.stack ?? []).join(', '), M, cy, { size: 8.5, color: COLORS.soft });
  cy -= 18;
}

/* ------------------------- education & languages ------------------------- */
/* whole block must fit — otherwise it splits and leaves a sparse page */
ensure(190);
sectionLabel('EDUCATION & LANGUAGES');
text(cur, `${education.major} - ${education.institution ?? ''}`, M, cy, {
  font: 'F2',
  size: 10.5,
  color: COLORS.ink,
});
cy -= 13;
text(cur, clean(education.status ?? education.level ?? ''), M, cy, { size: 9, color: COLORS.gray });
cy -= 16;
for (const lang of education.languages ?? []) {
  ensure(17);
  text(cur, `${lang.name}: ${lang.note ?? ''}${lang.tag ? '  [' + clean(lang.tag) + ']' : ''}`, M, cy, {
    size: 9.5,
    color: COLORS.ink,
  });
  cy -= 13;
}
ensure(17);
text(cur, `ITPEC: preparing IP & FE engineer examinations (path: ${(education.itpec ?? []).join(' - ')})`, M, cy, {
  size: 9.5,
  color: COLORS.ink,
});
cy -= 24;

/* ------------------------- certifications ------------------------- */
sectionLabel('CERTIFICATIONS');
for (const c of certifications) {
  ensure(36);
  text(cur, c.title, M, cy, { font: 'F2', size: 10, color: COLORS.ink });
  cy -= 12;
  text(cur, `${c.issuer ?? ''}${c.year ? '  -  ' + clean(c.year) : ''}`, M, cy, {
    size: 9,
    color: COLORS.gray,
  });
  cy -= 16;
}

/* ------------------------- skills ------------------------- */
sectionLabel('CORE SKILLS');
for (const s of skills) {
  const lines = wrap((s.items ?? []).join(', '), 9, CW - 12).length;
  ensure(14 + lines * 12 + 6);
  text(cur, s.title, M, cy, { font: 'F2', size: 9.5, color: COLORS.ink });
  cy -= 12;
  para((s.items ?? []).join(', '), M + 12, 9, CW - 12, 12, { color: COLORS.gray });
  cy -= 6;
}

/* ------------------------- how i work ------------------------- */
if (about.approach && about.approach.length) {
  sectionLabel('HOW I WORK');
  for (const a of about.approach) {
    const lines = wrap(a.text, 9, CW - 12).length;
    ensure(14 + lines * 12 + 6);
    text(cur, a.title, M, cy, { font: 'F2', size: 10, color: COLORS.ink });
    cy -= 12;
    para(a.text, M + 12, 9, CW - 12, 12, { color: COLORS.gray });
    cy -= 6;
  }
}

/* ------------------------- contact ------------------------- */
ensure(130);
sectionLabel('CONTACT');
para(contact.intro ?? 'Open to new opportunities - let us talk.', M, 9.5, CW, 14, {
  color: COLORS.ink,
});
cy -= 6;
const rows = [
  ['Email', profile.email, 'mailto:' + profile.email],
  ['GitHub', profile.github, profile.github],
  ['LinkedIn', profile.linkedin, profile.linkedin],
  ['Location', profile.location, null],
];
for (const [label, value, uri] of rows) {
  ensure(18);
  text(cur, label, M, cy, { font: 'F2', size: 10, color: COLORS.ink });
  const valStr = clean(value);
  text(cur, valStr, M + 110, cy, { size: 9.5, color: COLORS.accent });
  if (uri) {
    const vw = valStr.length * 9.5 * 0.52;
    getAnnots(cur).push(
      `<< /Type /Annot /Subtype /Link /Rect [${M + 108} ${cy - 4} ${M + 110 + vw + 4} ${cy + 12}] /Border [0 0 0] /A << /S /URI /URI (${esc(uri)}) >> >>`
    );
  }
  cy -= 15;
}

text(cur, 'Generated from the portfolio site - ' + profile.github, M, 54, {
  size: 8,
  color: COLORS.soft,
});

/* ------------------------- draw CONTENTS on the cover ------------------------- */
{
  let ty = 706;
  text(cover, 'CONTENTS', M, ty, { font: 'F2', size: 15, color: COLORS.accent });
  ty -= 38;
  const tocAnnots = [];
  for (const entry of toc) {
    const num = pagesList.indexOf(entry.page) + 1;
    const titleStr = clean(entry.title);
    text(cover, titleStr, M, ty, { font: 'F2', size: 11, color: COLORS.ink });
    const titleW = titleStr.length * 11 * 0.52;
    const dotsCount = Math.max(3, Math.floor((W - M * 2 - 26 - titleW) / (9 * 0.4)));
    text(cover, '.'.repeat(dotsCount), M + titleW + 10, ty, { size: 9, color: COLORS.soft });
    text(cover, String(num), W - M, ty, { font: 'F2', size: 11, color: COLORS.gray });
    tocAnnots.push(
      `<< /Type /Annot /Subtype /Link /Rect [${M - 4} ${ty - 5} ${W - M} ${ty + 12}] /Border [0 0 0] /Dest [${entry.page.pid} 0 R /XYZ 0 ${entry.y + 8} null] >>`
    );
    ty -= 26;
  }
  annotsByPage.set(cover.pid, tocAnnots);
}

/* ------------------------- outline bookmarks ------------------------- */
const map = new Map();
const outlineId = nextId++;
const itemIds = toc.map(() => nextId++);
map.set(outlineId, [
  `<< /Type /Outlines /First ${itemIds[0]} 0 R /Last ${itemIds[itemIds.length - 1]} 0 R /Count ${toc.length} >>`,
]);
toc.forEach((entry, i) => {
  const parts = [
    `<< /Title (${esc(clean(entry.title))}) /Parent ${outlineId} 0 R /Dest [${entry.page.pid} 0 R /XYZ 0 ${entry.y + 8} null]`,
  ];
  if (i > 0) parts.push(` /Prev ${itemIds[i - 1]} 0 R`);
  if (i < toc.length - 1) parts.push(` /Next ${itemIds[i + 1]} 0 R`);
  parts.push(' >>');
  map.set(itemIds[i], parts);
});

/* ------------------------- assemble ------------------------- */
map.set(1, [`<< /Type /Catalog /Pages 2 0 R /Outlines ${outlineId} 0 R >>`]);
const pageIds = pagesList.map((p) => p.pid);
const kids = pageIds.map((id) => `${id} 0 R`).join(' ');
map.set(2, [`<< /Type /Pages /Kids [${kids}] /Count ${pagesList.length} >>`]);
map.set(3, ['<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>']);
map.set(4, ['<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>']);
map.set(5, ['<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Oblique /Encoding /WinAnsiEncoding >>']);
if (photoBuf) {
  map.set(6, [
    `<< /Type /XObject /Subtype /Image /Width ${photoDims.w} /Height ${photoDims.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${photoBuf.length} >>\nstream\n`,
    photoBuf,
    '\nendstream',
  ]);
}
const xobjRes = photoBuf ? ' /XObject << /Im1 6 0 R >>' : '';
pagesList.forEach((pg) => {
  const ops = pg.ops.join('\n');
  const annots = annotsByPage.get(pg.pid);
  const annotsStr = annots ? ` /Annots [${annots.join(' ')}]` : '';
  map.set(pg.pid, [
    `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R /F3 5 0 R >>${xobjRes} >> /Contents ${pg.cid} 0 R${annotsStr} >>`,
  ]);
  map.set(pg.cid, [`<< /Length ${Buffer.byteLength(ops, 'latin1')} >>\nstream\n${ops}\nendstream`]);
});

const chunks = [];
let offset = 0;
const push = (s) => {
  const buf = typeof s === 'string' ? Buffer.from(s, 'latin1') : s;
  chunks.push(buf);
  offset += buf.length;
};

const maxId = Math.max(...map.keys());
push('%PDF-1.4\n');
const offsets = [];
for (let i = 1; i <= maxId; i++) {
  const pieces = map.get(i);
  offsets[i] = offset;
  push(`${i} 0 obj\n`);
  for (const piece of pieces ?? []) push(piece);
  push('\nendobj\n');
}
const xref = offset;
push(`xref\n0 ${maxId + 1}\n0000000000 65535 f \n`);
for (let i = 1; i <= maxId; i++) {
  push(`${String(offsets[i] ?? 0).padStart(10, '0')} 00000 n \n`);
}
push(`trailer\n<< /Size ${maxId + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`);

writeFileSync('public/portfolio.pdf', Buffer.concat(chunks));
console.log(
  'public/portfolio.pdf written (' +
    offset +
    ' bytes, ' +
    pagesList.length +
    ' pages, ' +
    toc.length +
    ' TOC links' +
    (photoBuf ? ', photo embedded' : '') +
    ')'
);
console.log(
  'page fill:',
  pagesList.map((p, i) => `p${i + 1}:${p.ops.length} ops`).join('  ')
);

