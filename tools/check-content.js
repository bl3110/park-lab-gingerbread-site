#!/usr/bin/env node
/*
 * Checks js/content.js and tells you what is still left to fill in.
 *
 * Run it from the main folder of the project:
 *     node tools/check-content.js
 *
 * It reports:
 *   - a typing mistake in js/content.js (with the line number)
 *   - PROBLEMS that would show up on the site: a photo file that doesn't exist,
 *     a credits photo pointing at a notebook entry that doesn't exist, two
 *     entries with the same id, a part of the brain that doesn't match the
 *     drawing, or a title in index.html that differs from js/content.js
 *   - TO DO: every [placeholder] still in the text, photos not added yet, and
 *     photos with no alt text (the description read aloud by screen readers)
 */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.join(__dirname, '..');
const contentFile = path.join(root, 'js', 'content.js');

const sandbox = { window: {} };
try {
  vm.runInNewContext(fs.readFileSync(contentFile, 'utf8'), sandbox, { filename: 'js/content.js' });
} catch (err) {
  console.error('\njs/content.js has a typing mistake, so the site cannot read it:\n');
  console.error(String(err.stack || err).split('\n').slice(0, 6).join('\n'));
  console.error('\nLook for a missing comma or quote on or just before that line.\n');
  process.exit(1);
}

const C = sandbox.window.SITE_CONTENT;
if (!C) {
  console.error('js/content.js ran, but it no longer sets window.SITE_CONTENT. Check the first lines of the file.');
  process.exit(1);
}

const problems = [];
const todo = [];

// 1. Placeholders: any text with [square brackets]
(function walk(value, where) {
  if (typeof value === 'string') {
    if (/\[[^\]]+\]/.test(value)) todo.push(`${where}: ${value}`);
  } else if (Array.isArray(value)) {
    value.forEach((v, i) => walk(v, `${where}[${i}]`));
  } else if (value && typeof value === 'object') {
    Object.keys(value).forEach((k) => walk(value[k], where ? `${where}.${k}` : k));
  }
})(C, '');

// 2. Photos
function checkPhoto(p, where) {
  if (typeof p === 'string') p = { src: p };
  if (!p || !p.src) {
    todo.push(`${where}: no photo yet (src is empty)`);
    return;
  }
  if (/^https?:\/\//.test(p.src)) return; // a web address: not checked
  const file = path.join(root, p.src);
  if (!fs.existsSync(file)) {
    problems.push(`${where}: the file "${p.src}" does not exist (check the spelling, folder and .jpg/.jpeg)`);
  } else {
    const kb = Math.round(fs.statSync(file).size / 1024);
    if (kb > 800) todo.push(`${where}: "${p.src}" is ${kb} KB; shrink it to under ~400 KB so it loads fast on phones`);
  }
  if (!p.alt) todo.push(`${where}: add alt text (a short description of "${p.src}")`);
}

const entries = (C.notebook && C.notebook.entries) || [];
const ids = new Set();
entries.forEach((e, i) => {
  const id = String(e.id);
  if (ids.has(id)) problems.push(`notebook.entries[${i}]: the id "${id}" is used by two entries`);
  ids.add(id);
  (e.photos || []).forEach((p, k) => checkPhoto(p, `notebook entry ${id}, photo ${k + 1}`));
});

const creditPhotos = (C.credits && C.credits.photos) || [];
creditPhotos.forEach((p, i) => {
  checkPhoto(p, `credits photo ${i + 1}`);
  if (p && p.entry != null && !ids.has(String(p.entry))) {
    problems.push(`credits photo ${i + 1}: entry "${p.entry}" does not match any notebook entry id`);
  }
});

// 3. The brain: every part of the drawing needs its text, and the other way round
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const drawn = Array.from(html.matchAll(/<g [^>]*data-lobe="([^"]+)"/g), (m) => m[1]);
const lobes = (C.brain && C.brain.lobes) || [];
const lobeIds = lobes.map((b) => String(b.id));
lobes.forEach((b, i) => {
  if (!drawn.includes(lobeIds[i])) {
    problems.push(`brain.lobes[${i}]: the id "${b.id}" is not on the drawing (use one of: ${drawn.join(', ')})`);
  } else if (lobeIds.indexOf(lobeIds[i]) !== i) {
    problems.push(`brain.lobes[${i}]: the id "${b.id}" is used twice`);
  }
  (b.photos || []).forEach((p, k) => checkPhoto(p, `brain, ${b.name || b.id}, photo ${k + 1}`));
});
if (lobes.length) {
  drawn.filter((id) => !lobeIds.includes(id)).forEach((id) => {
    problems.push(`brain: "${id}" is on the drawing but has no text in brain.lobes, so tapping it does nothing`);
  });
}

// 4. The title is also written in index.html, for link previews
const title = C.site && C.site.title;
const inTag = (html.match(/<title>([^<]*)<\/title>/) || [])[1] || '';
const inPreview = (html.match(/property="og:title" content="([^"]*)"/) || [])[1] || '';
if (title && !inTag.includes(title)) problems.push(`index.html: the <title> line says "${inTag}", but site.title is "${title}"`);
if (title && !inPreview.includes(title)) problems.push(`index.html: the og:title line says "${inPreview}", but site.title is "${title}"`);

// 5. Report
const photoCount = (list) => list.reduce((n, e) => n + (e.photos || []).length, 0);
const line = '-'.repeat(60);
console.log(`\n${line}\nContent check: js/content.js\n${line}`);
console.log(`Credits: ${creditPhotos.length} photos · Notebook: ${entries.length} entries, ` +
  `${photoCount(entries)} photos · Brain: ${lobes.length} parts, ${photoCount(lobes)} photos`);

if (problems.length) {
  console.log(`\nPROBLEMS (${problems.length}): fix these first`);
  problems.forEach((m) => console.log('  ✗ ' + m));
}
if (todo.length) {
  console.log(`\nTO DO (${todo.length})`);
  todo.forEach((m) => console.log('  · ' + m));
}
if (!problems.length && !todo.length) {
  console.log('\nAll filled in. Nothing left to do here.');
}
console.log('');
process.exit(problems.length ? 1 : 0);
