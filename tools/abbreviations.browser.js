/* Writes `abbreviations.tsv`, what the Abbreviations button shows when you
 * point at one.
 *
 * The source is Radiopaedia's own list, "Medical abbreviations and acronyms",
 * one article per letter (A … Z and "miscellaneous"). radiopaedia.org answers
 * curl and node with a bot check instead of the article, so this runs in the
 * browser, on the site:
 *
 *   1. open any page on https://radiopaedia.org in a normal tab;
 *   2. open the console (Cmd + Option + J), paste this whole file, Enter;
 *   3. wait. The pages are fetched one at a time, six seconds apart, so the
 *      whole run takes about three minutes and asks the site for 27 pages;
 *   4. the browser saves `abbreviations.tsv`. Put it at the root of the
 *      repository in place of the old one and commit it. If the browser
 *      will not save it, `copy(__abbreviations)` in the same console puts it
 *      on the clipboard instead.
 *
 * The console prints what it could not read: an entry whose sublist has no
 * abbreviation above it, a line with no "ABBR: meaning" shape. Those are
 * mistakes on the Radiopaedia page itself and are left out here; fix the
 * article and run this again.
 *
 * The file is one line per meaning:
 *
 *     ABBR <tab> meaning <tab> slug of the article the meaning links to <tab> list
 *
 * `list` is the page it came from, `a` … `z` or `misc`. An abbreviation with three meanings is three lines. Nothing is merged or
 * dropped here; what the userscript matches and how is decided in the
 * userscript (`parseAbbreviations`).
 */
(async () => {
  const LETTERS = 'abcdefgh'.split('').concat(['i-1'], 'jklmnopqrstuvwxyz'.split(''), ['miscellaneous-1']);
  const PAGES = LETTERS.map((s) => ({
    slug: `medical-abbreviations-and-acronyms-${s}`,
    list: s.replace(/-1$/, '').replace('miscellaneous', 'misc'),
  }));
  const WAIT = 6000;

  const tidy = (s) => String(s ?? '').replace(/[\u200b-\u200d\u2060\ufeff]/g, '').replace(/\s+/g, ' ').trim();
  const clean = (s) => tidy(s).replace(/\t/g, ' ');

  /* The words of one list item without its sublist, and the first link to
   * another article in them. A red link ("new-internal") is an article that
   * does not exist, and is no link. */
  function own(li) {
    const node = li.querySelector(':scope > p') || li;
    const copy = node.cloneNode(true);
    copy.querySelectorAll('ul, ol').forEach((u) => u.remove());
    const a = node.querySelector(':scope a.internal[href^="/articles/"]');
    const slug = a ? a.getAttribute('href').replace(/^\/articles\//, '').replace(/[?#].*$/, '') : '';
    return { text: tidy(copy.textContent), slug };
  }

  /* "D1, D2, D3, D4" and "MDF / MDF alcohol" are several abbreviations with
   * one meaning. A comma inside a name ("FC Rad Diag(SA)" has none, but some
   * might) is only split when every piece is a single word. */
  function keysOf(raw) {
    const commas = raw.split(/\s*,\s*/).map(tidy).filter(Boolean);
    if (commas.length > 1 && commas.every((p) => !/\s/.test(p))) return commas;
    const slashes = raw.split(/\s+\/\s+/).map(tidy).filter(Boolean);
    return slashes.length > 1 ? slashes : [raw];
  }

  /* Both shapes the pages use:
   *
   *     <li><p>AAL: anterior axillary line</p></li>
   *     <li><p>AA</p><ul><li><p>alcoholics anonymous</p></li>…</ul></li>
   */
  function parse(body, list, trouble) {
    const rows = [];
    const push = (key, meaning, slug) => {
      for (const k of keysOf(key)) if (k && meaning) rows.push([clean(k), clean(meaning), slug, list]);
    };
    for (const li of body.querySelectorAll(':scope > ul > li, :scope > ol > li')) {
      const head = own(li);
      const sub = li.querySelector(':scope > ul, :scope > ol');
      const colon = head.text.indexOf(': ');
      if (sub && colon < 0) {
        for (const m of sub.querySelectorAll(':scope > li')) {
          const o = own(m);
          push(head.text, o.text, o.slug);
        }
      } else if (colon > 0) {
        push(head.text.slice(0, colon), head.text.slice(colon + 2), head.slug);
        if (sub) trouble.push(`${list}: "${head.text}" has a sublist with no abbreviation of its own above it`);
      } else {
        trouble.push(`${list}: "${head.text}" is not "ABBR: meaning"`);
      }
    }
    return rows;
  }

  const rows = [], trouble = [];
  for (const [i, page] of PAGES.entries()) {
    if (i) await new Promise((r) => setTimeout(r, WAIT));
    // British spelling: what an article is written in, and what a spell-out writes.
    const res = await fetch(`/articles/${page.slug}?lang=gb`, { credentials: 'same-origin' });
    const doc = new DOMParser().parseFromString(await res.text(), 'text/html');
    const body = doc.querySelector('.body.user-generated-content');
    if (!res.ok || !body) { trouble.push(`${page.slug}: ${res.status}, no article body`); continue; }
    const got = parse(body, page.list, trouble);
    rows.push(...got);
    console.log(`${page.slug}: ${got.length}`);
  }

  const day = new Date().toISOString().slice(0, 10);
  const head = [
    `# Radiopaedia's "Medical abbreviations and acronyms" (A-Z and miscellaneous),`,
    `# read on ${day} by tools/abbreviations.browser.js. Do not edit by hand: fix the article`,
    `# on radiopaedia.org and run the tool again.`,
    `#`,
    `# abbreviation <tab> meaning <tab> article the meaning links to <tab> list`,
  ];
  const text = head.concat(rows.map((r) => r.join('\t'))).join('\n') + '\n';
  if (trouble.length) console.warn(`Left out:\n${trouble.join('\n')}`);
  console.log(`${rows.length} lines`);
  window.__abbreviations = text;

  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type: 'text/tab-separated-values' }));
  a.download = 'abbreviations.tsv';
  document.body.appendChild(a);
  a.click();
  a.remove();
})();
