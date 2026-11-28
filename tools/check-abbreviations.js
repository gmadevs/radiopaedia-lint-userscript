#!/usr/bin/env node
/* Runs the Abbreviations button's matcher, read straight out of the
 * userscript, on sentences written to catch what it must get right, against
 * the real `abbreviations.tsv`.
 *
 *     node tools/check-abbreviations.js
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const src = fs.readFileSync(path.join(ROOT, 'radiopaedia-lint.user.js'), 'utf8');
const START = '  // ————————————————————————————————————————————————————— the abbreviations\n';
const END = '  // ————————————————————————————————————————— the abbreviations, in the editor';
const a = src.indexOf(START), b = src.indexOf(END);
if (a < 0 || b < 0) throw new Error('the abbreviations module is not where it was in the userscript');

// The three helpers it borrows from the rest of the script.
const m = new Function(`
  const tidy = (v) => String(v ?? '').replace(/\\s+/g, ' ').trim();
  const fold = (s) => tidy(s);
  const LINK_SLUG = /^[a-z0-9][a-z0-9-]*$/;
  ${src.slice(a, b)}
  return { parseAbbreviations, abbrHits, abbrSpelledOut, abbrIsDefinition, abbrSpellOut, atSentenceStart };`)();

const index = m.parseAbbreviations(fs.readFileSync(path.join(ROOT, 'abbreviations.tsv'), 'utf8'));
const block = (text) => [{ text, out: [...text].map((_, i) => /\^/.test(text[i])) }];
const found = (text) => m.abbrHits(block(text), index).map((h) => h.word + (h.plural ? '+s' : ''));

let failed = 0;
function check(what, got, want) {
  const ok = JSON.stringify(got) === JSON.stringify(want);
  if (!ok) failed++;
  console.log(`${ok ? 'ok  ' : 'FAIL'}  ${what}${ok ? '' : `\n        got  ${JSON.stringify(got)}\n        want ${JSON.stringify(want)}`}`);
}

check('a hyphen and a plural', found('A CT-guided biopsy and two MRIs'), ['CT', 'MRI+s']);
check('a hyphenated run as a whole', found('PI-RADS 3 lesion'), ['PI-RADS']);
check('a slash between two', found('high on T1/T2'), ['T1', 'T2']);
check('Roman numerals that are numbers', found('Bosniak IV cyst, type II, stage IV'), []);
check('IV that is intravenous', found('given IV contrast'), ['IV']);
check('elements and shorthand are not abbreviations', found('As in the Ca and abs'), []);
check('lower case is not the abbreviation', found('the ct and mri'), []);
check('a heading looked for by its first word', found('CHILD syndrome'), ['CHILD']);
check('spelled out', m.abbrSpelledOut(['computed tomography (CT) is'], 'CT'), true);
check('spelled out in the plural', m.abbrSpelledOut(['arteriovenous malformations (AVMs) are'], 'AVM'), true);
check('not spelled out', m.abbrSpelledOut(['the CT scan'], 'CT'), false);
const t = 'computed tomography (CT) is';
check('the bracket itself', m.abbrIsDefinition(t, { from: t.indexOf('CT'), to: t.indexOf('CT') + 2 }), true);
check('the note in brackets is dropped', m.abbrSpellOut('ampere/amp (SI unit of current)', 'A', false), 'ampere/amp (A)');
check('a capital after a full stop', m.abbrSpellOut('computed tomography', 'CT', m.atSentenceStart('It is seen. ', 12, false)), 'Computed tomography (CT)');
check('no capital after a colon', m.atSentenceStart('features: ', 10, false), false);
check('no capital at the start of a list item', m.atSentenceStart('', 0, true), false);
check('a capital at the start of a paragraph', m.atSentenceStart('', 0, false), true);

console.log(`\n${index.size} abbreviations in the file; ${failed ? `${failed} failed` : 'all passed'}`);
process.exitCode = failed ? 1 : 0;
