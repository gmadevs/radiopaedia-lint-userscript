<div align="center">

<img src="docs/logo.png" alt="" width="128">

# Radiopaedia Lint

**A `Lint` button next to the title of any [radiopaedia.org](https://radiopaedia.org) article.**

Click it and the findings come back lit up *on the text itself* in the editor — coloured by
severity, with the message alongside, and keys to walk through them one at a time. Turn its
**auto** switch on and it does not wait to be clicked: every article you open goes to the
[radiopaedia.work lint API](https://radiopaedia.work/api/v1/lint?article=epilepsy) and the button
takes the colour of what came back, so you know before clicking.

The `↻` beside it is for after you have fixed something: the linter answers from what it last
read, and that press makes it **read the article again** before answering.

And in the grey margin beside the text, the sections **this kind of article is supposed to have
and has not got** — each one beside the heading it would go under. The `⚑` next to the switch
turns that off.

Two of the linter's checks never reach you at all: the proper nouns that may open a list item and
the acronyms that need no spelling out are **[two shared lists](#proper-nouns-and-acronyms)** in
this repository, and <kbd>p</kbd> proposes the next one to them.

And beside every reference in the editor, a **`Lint citation`** chip: one press asks
[radiopaedia.work/cite](https://radiopaedia.work/cite) what that reference should say, and
[tells you what differs](#linting-the-references) — down to the word.

[![Install](https://img.shields.io/badge/Install-userscript-2ea44f?style=for-the-badge&logo=tampermonkey&logoColor=white)](https://raw.githubusercontent.com/gmadevs/radiopaedia-lint-userscript/main/radiopaedia-lint.user.js)
[![Greasy Fork](https://img.shields.io/badge/or%20from-Greasy%20Fork-670000?style=for-the-badge)](https://greasyfork.org/en/scripts/592112-radiopaedia-lint)

[![Version](https://img.shields.io/github/v/release/gmadevs/radiopaedia-lint-userscript?color=blue)](https://github.com/gmadevs/radiopaedia-lint-userscript/releases/latest)
[![License: MIT](https://img.shields.io/badge/license-MIT-black)](LICENSE)
[![Userscript](https://img.shields.io/badge/userscript-Tampermonkey-00485B?logo=tampermonkey&logoColor=white)](https://www.tampermonkey.net/)
[![No build step](https://img.shields.io/badge/dependencies-none-lightgrey)](radiopaedia-lint.user.js)
[![One file](https://img.shields.io/github/size/gmadevs/radiopaedia-lint-userscript/radiopaedia-lint.user.js?label=one%20file&color=lightgrey)](radiopaedia-lint.user.js)
[![Installs](https://img.shields.io/greasyfork/dt/592112?label=greasy%20fork%20installs&color=670000)](https://greasyfork.org/en/scripts/592112-radiopaedia-lint)
[![Last commit](https://img.shields.io/github/last-commit/gmadevs/radiopaedia-lint-userscript?color=blue)](https://github.com/gmadevs/radiopaedia-lint-userscript/commits/main)

<img src="docs/lint-and-sections.png" alt="A Radiopaedia article with the Lint button, the auto switch and the structure flag beside its title, all red for an article with errors, and four missing sections listed down the left margin" width="900">

</div>

```
page opens   auto  →  radiopaedia.work/api/v1/lint  →  the button takes the colour of the worst
                                                       🔴 error 🟠 warning 🔵 suggestion ⚪ none

click              →  that same answer, from the cache  ┬─  nothing to fix  →  a banner, you stay
                      (or the first one, in manual)     └─  findings        →  /edit, on the text

same answer's       →  what kind of article this is  →  the sections its kind must have
article_type                                            └─  the ones missing, in the left margin
```

---

## Contents

- [Installing](#installing)
- [The colour of the button](#the-colour-of-the-button)
- [Nothing to lint](#nothing-to-lint)
- [Working through the findings](#working-through-the-findings)
- [The ones with one right answer](#the-ones-with-one-right-answer)
  - [Which twenty](#which-twenty)
  - [Spelling out an acronym](#spelling-out-an-acronym)
  - [The four about the markup](#the-four-about-the-markup)
  - [What it will not do](#what-it-will-not-do)
- [Proper nouns and acronyms](#proper-nouns-and-acronyms)
  - [Adding one](#adding-one)
- [When the rule is the problem](#when-the-rule-is-the-problem)
  - [What a record holds](#what-a-record-holds)
  - [Getting it out](#getting-it-out)
- [Linting the references](#linting-the-references)
- [Has it been retracted?](#has-it-been-retracted)
- [Links to other articles](#links-to-other-articles)
  - [The list of names](#the-list-of-names)
- [The sections that are missing](#the-sections-that-are-missing)
  - [In the editor](#in-the-editor)
  - [What the clipboard carries](#what-the-clipboard-carries)
  - [Required and offered](#required-and-offered)
  - [Above it, or inside it](#above-it-or-inside-it)
  - [When the sections are out of order](#when-the-sections-are-out-of-order)
  - [A chip is beside a heading or it is nowhere](#a-chip-is-beside-a-heading-or-it-is-nowhere)
  - [Sections with only old citations](#sections-with-only-old-citations)
  - [The canon itself](docs/canon.md)
- [Abbreviations](#abbreviations)
  - [The list of abbreviations](#the-list-of-abbreviations)
- [How it works](#how-it-works)
- [Troubleshooting](#troubleshooting)
- [License](#license)

---

## Installing

This is a **userscript**, not an extension. You install a userscript manager once — every major
browser has one, Safari included — and from then on the script updates itself from this repository
and the manager stays out of the way. That is also why there is nothing to install per browser
here: it is the same one file everywhere.

**1. Install a userscript manager.**

<div align="center">

[![Chrome](https://img.shields.io/badge/Chrome-Tampermonkey-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](https://chromewebstore.google.com/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo)
[![Edge](https://img.shields.io/badge/Edge-Tampermonkey-0078D7?style=for-the-badge&logo=microsoftedge&logoColor=white)](https://microsoftedge.microsoft.com/addons/detail/tampermonkey/iikmkjmpaadaobahmlepeloendndfphd)
[![Firefox](https://img.shields.io/badge/Firefox-Tampermonkey-FF7139?style=for-the-badge&logo=firefoxbrowser&logoColor=white)](https://addons.mozilla.org/firefox/addon/tampermonkey/)
[![Safari](https://img.shields.io/badge/Safari-Userscripts-1B9AF7?style=for-the-badge&logo=safari&logoColor=white)](https://apps.apple.com/app/userscripts/id1463298887)

</div>

| browser | what to install | worth knowing |
| :-- | :-- | :-- |
| Chrome | [Tampermonkey](https://chromewebstore.google.com/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo) | needs step 3 |
| Edge | [Tampermonkey](https://microsoftedge.microsoft.com/addons/detail/tampermonkey/iikmkjmpaadaobahmlepeloendndfphd) | needs step 3 |
| Firefox | [Tampermonkey](https://addons.mozilla.org/firefox/addon/tampermonkey/) | nothing extra |
| Safari | [Userscripts](https://apps.apple.com/app/userscripts/id1463298887) — free, macOS and iOS | enable it in Safari → Settings → Extensions, and give it permission on `radiopaedia.org` |

[Violentmonkey](https://violentmonkey.github.io/) works just as well on the first three, and
Safari also has [Tampermonkey Classic](https://apps.apple.com/app/tampermonkey/id1482490089) if
you would rather stay with the same name everywhere. Nothing in this script is particular to one
of them: it asks for `GM_xmlhttpRequest` and `GM_addStyle` and nothing else.

**2. Open [`radiopaedia-lint.user.js`](https://raw.githubusercontent.com/gmadevs/radiopaedia-lint-userscript/main/radiopaedia-lint.user.js).**
The manager recognises any URL ending in `.user.js` and offers to install it; from then on it
checks the same URL for updates on its own. Failing that: Dashboard → **+** (new script) → paste
the file → save.

The [Greasy Fork page](https://greasyfork.org/en/scripts/592112-radiopaedia-lint) installs the same file — it syncs from this
repository, so the two are never different versions of anything. Take whichever you prefer.

**3. Chrome and Edge only — turn on user scripts.**

> [!IMPORTANT]
> Open `chrome://extensions` (or `edge://extensions`), find Tampermonkey, and turn on
> **Allow user scripts** — on some versions it is **Developer mode** instead. Without it,
> Tampermonkey lists the script as enabled and runs nothing, silently.

**4. Reload an article page.** The console should carry one line:

```text
[Radiopaedia Lint] active · /articles/epilepsy · slug: epilepsy · mode: automatic · button: next to the title
```

That line is the quickest answer to *"why is there no button"*: if it is missing, the script is
not running at all, and nothing about where the button gets placed matters yet.

> [!NOTE]
> You need to be signed in to Radiopaedia with edit rights, since the whole point is the editor.

---

## The colour of the button

Next to the button there is a switch:

| | |
| :-- | :-- |
| **auto**, filled | every article you open is sent to the linter and the button colours itself |
| **auto**, hollow | manual: nothing is asked until you press `Lint`, the way it worked before |

The choice is remembered across sessions — one `rlx-auto` key in `localStorage`, nothing else
persists — and switching back to automatic asks about the article you are on straight away
rather than waiting for the next page.

In automatic mode, opening an article asks the linter about it and the button says the answer in
the colour of the worst thing in there — the same colours the highlights use in the editor, so it reads as the same
thing seen from further away. Hovering it gives you the count.

| | The button | The article |
| :-: | :-- | :-- |
| 🔴 | red | at least one `error` |
| 🟠 | amber | no errors, at least one `warning` |
| 🔵 | blue | only `suggestion`s |
| ⚪ | grey | nothing to fix |
| | pale, half-faded | still asking |

The answer is kept for the session, so the click that follows costs no second request — and on a
grey button it does not even need the editor: the *nothing to lint* banner comes back instantly.

> [!IMPORTANT]
> Automatic mode is one request per article page you open, where it used to be one per click,
> and the linter reads the article from Radiopaedia to answer it. It is kept to the article page
> itself (not its revisions, not the editor), it waits for a tab you are actually looking at
> rather than one the browser opened on a guess, it never retries, and it fails silently — a
> button that could not ask looks exactly like one that has not been asked. The switch turns it
> off for good; `PREVIEW_ON_LOAD` at the top of the script decides what a browser that has never
> touched the switch does.

---

## Reading it again

The linter answers from what it last read. Fix an article, save it, press **Lint** again, and the
same findings can come straight back — out of the copy the linter is answering from, not out of
the text you just changed.

The `↻` next to the button is what clears that. It asks the API with `cache=refresh`, which has
the linter read the article from Radiopaedia again before it answers, and keeps what comes back —
so the findings redrawn on the text in the editor, or the new colour of the button on the article
page, are the new answer and not the old one. It costs about a second more than an ordinary press,
and one read of the article, which is why the script never presses it for you.

**Re-lint**, in the bar at the bottom of the editor, does the same thing. Before `cache=refresh` it
skipped only this tab's copy, so re-linting an article you had just saved could come straight back
with the findings you had fixed.

> [!NOTE]
> Up to 3.20.1 this took two requests and the file's only POST, because the parameter did not
> exist. The `⟳` on the linter's own page was a Livewire action rather than a link, so the script
> did what pressing it does: read that page, take the CSRF token and the state of its `lint`
> component out of the HTML, and post them straight back. That page is now behind a login —
> `/lint/linter?slug=…` answers `302` to `/login` — so from some point in 2026 the script was
> reading a login form, finding no component state in it, and refusing the press with an alert. The
> alert was right: it never let you believe the article had been read again. Nothing in the file
> reads somebody else's HTML to make this work any more.

---

## Nothing to lint

The button asks the linter **before** it takes you anywhere. An article the linter has nothing to
say about no longer costs you the trip to the edit page and the trip back: a banner says so, and
you stay where you are. **Re-lint** answers the same way — once the last finding is gone the bar
closes and the banner takes its place.

This is not an extra request. It is the same one, made a moment earlier: the answer is kept in
`sessionStorage`, and the edit page reads it from there instead of asking again.

> [!NOTE]
> Zero findings means zero findings. The answer is JSON, and anything that is not a lint result —
> a Cloudflare check, an error, an article the linter cannot read — is refused before it gets
> anywhere near the banner, so *"nothing to lint"* is never something a broken reader says by
> mistake.

---

## Working through the findings

<div align="center">
  <img src="docs/findings-in-editor.png" alt="A warning highlighted in the editor, its message in a note beside it, and the Lint bar along the bottom" width="900">
</div>

Findings are underlined in place, in the colour of their severity: a thicker line on the current
one, a fainter one on the rest. An underline rather than a wash over the words, so that red on the
text itself only ever means what **Fix** would take out. One finding is always current, and the
bar keeps the count.
The walk takes the errors first, then the warnings, then the suggestions; within each severity it
goes through the article from top to bottom.

### Keyboard

While you are typing in the editor those letters have to stay letters — so there, the shortcuts
move to <kbd>Alt</kbd>, the same letter each time.

Not the arrows: <kbd>Alt</kbd> + <kbd>→</kbd> is how you move a word at a time on macOS and
<kbd>Alt</kbd> + <kbd>Backspace</kbd> is how you delete one, and those are the last two keys a
linter should take from you while you are rewriting the sentence it is complaining about.

| Action | On the page | While typing in the editor |
| :-- | :-- | :-- |
| Next finding | <kbd>j</kbd> | <kbd>Alt</kbd> + <kbd>j</kbd> |
| Previous finding | <kbd>k</kbd> | <kbd>Alt</kbd> + <kbd>k</kbd> |
| Mark done | <kbd>s</kbd> | <kbd>Alt</kbd> + <kbd>s</kbd> (or <kbd>Alt</kbd> + <kbd>Enter</kbd>) |
| Ignore | <kbd>x</kbd> | <kbd>Alt</kbd> + <kbd>x</kbd> |
| Undo the last verdict | <kbd>u</kbd> | — |
| Copy the message | <kbd>c</kbd> | — |
| Write the correction in | <kbd>f</kbd> | <kbd>Alt</kbd> + <kbd>f</kbd> |
| Add a name or an acronym | <kbd>p</kbd> | — |
| Say what an acronym stands for | <kbd>e</kbd> | <kbd>Alt</kbd> + <kbd>e</kbd> |
| Copy a prompt for rewriting this | <kbd>r</kbd> | <kbd>Alt</kbd> + <kbd>r</kbd> |
| Write down that the rule is wrong | <kbd>d</kbd> | <kbd>Alt</kbd> + <kbd>d</kbd> |
| Move the bar to the other edge | <kbd>t</kbd> | — |
| Close | <kbd>Esc</kbd> | — |

Everything is on the bottom bar too, including **Re-lint** to ask the linter again after you have
saved. Nothing on this list happens by itself: editing the text can close a finding, but only
these move you to another one.

### It looks like the page it is on

The button beside the title has copied Radiopaedia's own **Edit article** since it was written —
`.btn.btn-flat`, down to the numbers read off it. Everything that *floats* now does too: the bar,
the note, the all-clear banner and the two panels are white surfaces with a hairline border and
the site's own drop shadow, Open Sans at 12px on an 18px line, and corners of one or two pixels.
The word **Lint** on the bar is the purple of their headings.

Two things are deliberately not theirs, and both are about floating. Their hairline border is for
things that sit *in* the page, where the page around them does the separating; ours float over an
article and have to draw their own edge, so the border is darker than theirs and the shadow under
a panel is deeper than the one under a button. And the type on them is a point over their body
copy — 13px, which is one of their own sizes, the one their **Submit** button uses — because 12px
is right for a column of prose and small for a row of controls.

The bar is louder than the rest of it again, and deliberately: it is the one thing that is always
there while you work, over somebody's article, so it has to be findable at a glance rather than
merely separated from the page. A darker edge, a deeper shadow, and a three-pixel line of their
heading purple along the top — the colour of the word **Lint** at the other end of the bar.

That applies only to what floats. The button by the title, the structure rail, the citation chips
and the heading marker all sit in the page among Radiopaedia's own furniture and keep the site's
sizes exactly: the Lint button is thirty-two pixels tall because **Edit article** beside it is.

Two button faces, and which is which matters. The one by the title sits among Radiopaedia's own
article buttons and wears their flat grey, like **Edit article** beside it. Everything on the bar
and in the panels is an action of ours and wears their *other* one — `.btn.btn-default`, #333 and
white with a 1px corner, which is what RadioUpdater's **Check all references** is. Only the hover
is not theirs: their dark button does not light up, and a bar you press a hundred times an
afternoon has to answer when you point at it.

Two colours are not theirs, and on purpose. The severities — red, amber, blue — and the green a
finding turns when it is answered are this script's own language, and they mean something: the
same green is on the highlight, on the note and on the **Done** button. Radiopaedia's primary
purple is used where there is no verdict to state, as on **Record it** in the log.

There is no dark mode any more. The site is light and has none, and all of this sits on the site:
a dark panel over a white article is the thing that looks out of place, whatever the browser has
been told to prefer.

### The bar keeps out of the way

When the grey margin to the left of the page is wide enough (the same 200px the note needs), the
bar stands at the top of that margin as a column of blocks: the title, the count and × on the
first row; `‹ Done ›` on the second, with Done filling the space between the arrows; Ignore and
Undo side by side; then the tools two to a row (Fix, Copy, Prompt, Log, Name, Meaning); and Re-lint,
↻, ❝ and ⊘ small at the foot. Done and, when it has something to write, Fix are the only filled
buttons; the rest are drawn in outline. The note moves up and down the same column below it. In a
narrower window the bar goes back to the bottom edge, as described next.

In the editor the box with the **Lint** button stands in the same place before you press it: at
the top of that margin, as wide as the bar, with **Lint** across most of it and ↻, ❝ and ⊘ small
at the end. It has no `auto` and no `⚑` there, because the automatic preview and the rail work on
the article page only. Pressing **Lint** turns the box into the bar in the same spot, with ↻, ❝ and
⊘ moved to the foot of the bar, and closing the bar turns it back. In a window too narrow for the
margin, the box goes back to the top right corner.

It measures what is under it before it settles: a sticky promo strip, the Tags field, anything the
page has pinned to the bottom edge — the bar sits **above** it rather than on top of it, and
re-measures as you scroll and resize. When the automatic answer is wrong, <kbd>t</kbd> moves it to
the top edge instead, where it does the same thing under the site's header, and it stays where you
put it.

The count reads in the colours the highlights already use — `3/12 · 🔴 1 · 🟠 3 · 🔵 8` — and a
severity with nothing left in it simply disappears. When the last finding is reviewed the numbers
give way to `All reviewed`, and what you did is said beside them: `9 fixed · 3 ignored`.

**Every button is on the bar at all times**, greyed where it does not apply, and the bar is one
width whatever is going on. It used to be the other way round — each button appeared exactly when
it would work — and that is unusable in practice: the row changed size a dozen times a minute, the
bar is centred, so half of it slid sideways under the pointer, and the button you were reaching for
was somewhere else by the time you got there. Done is always in the same place now. A greyed button
says why in its tooltip: *No automatic fix for this one*, *Nothing else is open*. The counting and
the message share the one elastic part of the bar, on the left; everything to their right holds
still.

### Severity

| | Severity | Colour |
| :-: | :-- | :-- |
| 🔴 | `error` | red |
| 🟠 | `warning` | amber |
| 🔵 | `suggestion` | blue |

One table, two places: these are the colours of the lines under the words, of the note beside them, and of
the button before you ever click it.

### The note stays out of the way

When the grey margin to the left of the page is at least 200px wide, the note goes there, level
with the highlighted words, and covers no text. When you scroll the words out of sight, the note
stays at the edge they went past with an arrow on it, `▲ The words are further up` or `▼ … further
down`, and a click on the arrow scrolls back to them. In a narrower window it goes below the words, or
above, or to the side, whichever lands clear. It never repeats the snippet, because you are
already looking at it.

When a finding is so tall that nothing fits beside it, reach the note with the pointer: it fades
**and stops catching the mouse**, so you can select the text underneath as if it were not there.
Its own message is a keystroke away either way — <kbd>c</kbd>, or **Copy** on the bar.

---

## The ones with one right answer

Most findings need you. A few do not: `post-biopsy` loses its hyphen, `68Ga` becomes `Ga-68`,
`aka` becomes `a.k.a.`, a comma goes in before the last `and`, italics come off a word that
should not have them. There is nothing to decide in those, only typing to do, and **✎ Fix** on
the bar — <kbd>f</kbd> — does the typing.

The text shows what it would write before you press it, the way radioUpdater shows citations
about to be renumbered: the characters the fix takes out are struck through in red where they
stand, and what it puts in is on a green tag just after them, raised half a line. A pure insertion,
such as the Oxford comma, also gets a thin green rule at the point where it goes in. All of this is
drawn above the editor, not in it, so the article does not change until you press **Fix**.

The note shows it too. **Point at Fix** and the one line becomes
two: the words as they stand with what goes lit red, and the words as they would stand with what
arrives lit green — *tissue,* ~~citrate~~ *and polyamine* against *tissue,* **citrate,** *and
polyamine*. It is the same comparison the citation chips draw, off the same word diff, for the
same reason: printing both forms and leaving you to find the difference is printing the problem
twice. The other three markup rules have no comparison to draw, because taking the italics off a word
changes no words at all. Nothing happens until you do, nothing is
saved, and <kbd>Ctrl</kbd> + <kbd>Z</kbd> in the editor takes it back: the change goes in through
the editor's own insert command, so it lands on the editor's undo stack exactly as though you had
typed it, and the form knows it has been edited. The finding is marked done once it is written;
<kbd>u</kbd> reopens the finding, which is a different thing from undoing the text.

Two rules are worth knowing because they are what keeps this from guessing.

**It reads the editor, not the linter.** The linter quotes the article as published, and the text
in front of you has moved on — somebody edited the paragraph, or you did, a minute ago. So the
correction is built from the characters actually under the highlight. Where those characters
already read the way the rule asks, no fix is offered at all.

**It writes the smallest change that does it.** Not the phrase, the comma. "reduced tissue,
citrate and polyamine levels" with a link on *tissue* comes back with the link intact, because
the only thing selected and replaced was one character of punctuation. A change that would have
to cross a tag — the hyphen of `post<em>-</em>biopsy`, say — is refused in so many words rather
than flattened into plain text.

### Which fifty-five

Of the eighty-odd checks the linter runs, fifty-five have an answer here. They came from two
places, and the difference matters enough to say.

**Twenty-seven were read off output** — fifty articles' worth of findings, with the shape of each
rule's `matched` taken from what actually arrived rather than from what a rule looked like it
would send. **Twenty-eight were read off the linter's own listing of its checks**, which gives
every rule's tokens, exceptions and message. The listing is the better source for *what a check
means*; the findings are the better source for *what it sends*, and where the two disagree the
findings win. Three of these are narrower than their definition for exactly that reason.

The listing is also what says which checks cannot be answered at all. A rule whose message is
"check this against the style guide" has not said what to write, whatever its tokens catch.

#### The twenty-two read off findings

| Check | What it writes |
| :-- | :-- |
| Oxford Comma | the comma, before the last `and` / `or` / `nor` |
| Inline EG | the brackets off: `deep location (e.g. thalamus)` → `deep location, e.g. thalamus` |
| Adjectival Hyphens | the hyphen out: `post-biopsy` → `postbiopsy` |
| Prefix Hyphens | the same: `extra-gastrointestinal` → `extragastrointestinal` |
| List Caps | the first letter down: `Balthazar score` → `balthazar score` |
| EG List And | the trailing `and` / `or` out, keeping the comma the list needs |
| Latin | the form the message names: `aka` → `a.k.a.`, `vs.` → `vs` |
| Isotope Notation | `68Ga` → `Ga-68` |
| Quotes | the comma or full stop outside: `"washout."` → `"washout".` |
| Citation Syntax | two references in a row are a list: `1-2` → `1,2`, `1-2,4,5` → `1,2,4,5` |
| List Punctuation | the full stop off the end of a list item |
| Eponym Apostrophe | the possessive off: `Crohn's disease` → `Crohn disease` |
| Ranges | the word off: `between 10-17` → `10-17` |
| Spacing | the missing space after a full stop |
| En Dash | `–` → `-` |
| Acronyms | the expansion at the first use — see [below](#spelling-out-an-acronym) |
| Number Spacing | the spaces out of a range: `50 - 60` → `50-60` |
| Colons | the first word after a colon down: `: This article` → `: this article` |
| Heterogeneous Spelling | the form the message names, keeping the article's capital: `Homogenous` → `Homogeneous` |
| Uncomparables | the word that cannot qualify: `more complete` → `complete` |
| Units | the space between a number and its unit: `5mm` → `5 mm` |
| Headings Spacing | the space off either end of a heading: `Practical points ` → `Practical points` |

#### The twenty-eight read off the check listing

Nine of them are **substitution** checks, which carry a table of swaps in the linter and name the
swap they chose in the message they send — `'sulfate' rather than 'sulphate'`, `'do not' in place
of 'don't'`. All nine are answered by reading that phrase, rather than by keeping nine copies of
the linter's tables here where they could drift out of step with it:

| Check | What it writes |
| :-- | :-- |
| Sulfur Spelling | `sulphate` → `sulfate`, and the fourteen others in its table |
| Fetus Spelling | `foetus` → `fetus`, `foetal` → `fetal` |
| Disc Spelling | `diskitis` → `discitis`, `diskogenic` → `discogenic` |
| Grey Spelling | `gray` → `grey`, leaving the unit of absorbed dose alone |
| Medical Misspellings | `azygous` → `azygos`, `septae` → `septa` |
| Words We Never Use | `artefact` → `artifact`, `gall bladder` → `gallbladder` |
| Heterogeneous Spelling | `Homogenous` → `Homogeneous` |
| Contractions | `don't` → `do not` |
| Greater Less Than Equal To | `>=` → `≥`, `<=` → `≤` |

The capital stays the article's: the words are quoted in the message the way a dictionary writes
them, not the way a sentence starts. And which of the two quoted words is the answer is not taken
on trust — the second has to be the text under the highlight before the first is written, so a
message built the other way round offers no fix at all rather than writing the mistake back in.

The other nineteen are their own:

| Check | What it writes |
| :-- | :-- |
| Approximation Spacing | the space out: `~ 15` → `~15` |
| Number Comparisons | the same after `<` and `>`: `< 5` → `<5` |
| Colon Spacing | the space before a colon out: `ratio :` → `ratio:` |
| Spinal Level Spacing | the spaces out of a level: `T4 - 5` → `T4-5` |
| Spinal Level Format | the repeated letter out: `T2-T3` → `T2-3` |
| Optional Plurals | the brackets off the plural: `tear(s)` → `tears` |
| Periods | the stops out of an initialism: `M.R.I.` → `MRI` |
| Personal Names | the stops off a title or initials: `Dr.` → `Dr`, `R.F.` → `R F` |
| Hybrid Imaging Slash | the hyphen that says *combination*: `PET/CT` → `PET-CT` |
| Cele Suffix | `meningocoele` → `meningocele` |
| Between And | `between 3 to 5` → `between 3 and 5` |
| Em Dash | `—` → a hyphen-minus with a space on either side |
| Ampersand | ` & ` → ` and ` |
| Exclamation | the mark that ends the sentence: `redundant!` → `redundant.` |
| Heading Punctuation | the stop or colon off the end of a heading |
| Numbers Over 10000 | the separators in: `12000` → `12,000` |
| AM PM | the space and the capitals: `4pm` → `4 PM` |
| Unit Capitalisation | `3 Tesla` → `3 tesla`, and `50 ml` → `50 mL` |
| Number Formatting | `½` → `1/2`, and the leading zero: `.5` → `0.5` |
| Accepted Abbreviations | `X-ray` → `x-ray` mid-sentence, `et.c.` → `etc.` |

Three of those are deliberately narrower than the check that feeds them, and each one is a case
the sample settled:

**Number Formatting** catches a dot with digits after it and nothing numeric in front. That is a
decimal missing its zero — and it is also `c.2023`. The one finding of this check in fifty
articles was exactly that, in "in common usage (c.2023)", where `0.2023` would be worse than
anything the linter was complaining about. So the zero goes in only where a *letter* is not
standing in front of the dot, which is read out of the editor rather than out of the quoted line,
because a line may hold several of them.

**Accepted Abbreviations** covers several forms under one message that says only to check the
style guide. Three of its tokens say what is wrong on their own and are answered; `XRAY` is not,
because whether it should come back as `x-ray` or `X-ray` depends on whether it begins the
sentence, and the finding does not say. `c.2023` is not either, for the reason above.

**Spinal Level Format** drops the repeated letter only where it *is* the same letter. `T12-L1`
crosses from the thoracic spine to the lumbar and every character of it is carrying weight.

**Litotes** is the substitution check left out altogether. It is a swap in the same shape —
"Consider using 'lack(s)' instead of 'not have'" — but a swap of meaning rather than of spelling,
and the sentence it lands in decides whether it is right. The three findings in the sample make
the case on their own: writing in `lack(s)` would trip Optional Plurals, which forbids exactly
that, on the next run. It already has a home — it is one of the five checks that go out as a
rewrite prompt instead, where something reads the sentence first.

And one puts a space in front of a reference marker — `intramural<sup>11</sup>` →
`intramural <sup>11</sup>` — which is a place rather than a change to any word. Only where the
marker is a reference: `<sup>-6</sup>` is an exponent, the article says 10⁻⁶, and a space there
would be wrong, and neither is `cm<sup>3</sup>` — that is cubic centimetres, and three of the six
findings of this kind in the sample were exactly that. A space there would make *cm 3* out of a
volume, so a plain 2 or 3 sitting on a unit symbol is left alone.

And only where the thing in front of the marker is **text**: a citation sitting straight against a
tag, `…</a><sup>4</sup>`, is left alone, because every way of putting a space into that gap either
tucks it inside the link or rewrites the space after the marker into a non-breaking one. Four ways
were measured; the comment in `spaceBeforeCitation` lists them. That one goes in with `insertHTML` rather than `insertText`, because measured
rather than assumed: `insertText` with a space at the end of a run of text writes a
*non-breaking* space, the browser being helpful about a space that would otherwise collapse. The
value passed is that one character and nothing else.

Units was the first rule here written from the check's own definition rather than from findings —
it fires rarely enough not to appear in fifty articles of lint output, so there was nothing to
read it off — and the twenty-eight above followed it. Its tokens say what counts as a unit — `ns`, `ms`, `min`, `h`, `d`, `y`, `s`, `mm`, `cm`,
`km`, `m`, `mL`, `L` — and the unit has to end where it ends: `30minutes` is a word and not thirty
minutes, `5mmHg` is a unit of its own, and both are left alone. The space goes in at the first
join, so the wider shape the check can quote comes out right too: `3mm-thick` → `3 mm-thick`.

Citation Syntax leaves a real range alone — `1-5` is a range, `1-2` is two references written
with a hyphen, whether alone or as one piece of a longer list (`1-2,4-8` → `1,2,4-8`). Inline EG only acts where the brackets end the paragraph or list item, which all
twenty-five in the sample did: `X (e.g. Y) is common` would come out as `X, e.g. Y is common`,
where the comma that should close the aside has nowhere to go. Brackets inside the brackets are
left alone.

Inline EG is also the one rule that needs **two** changes rather than one — the bracket at each
end — and eight of the twenty-five have a link between them. Two separate one-character edits in
two different text nodes get there without the link being selected; a single replacement would
have flattened it. Where a fix takes two edits it takes two presses of <kbd>Ctrl</kbd> +
<kbd>Z</kbd> to undo. Every other rule is one of each.

One more guard belongs with the other two, and it was measured rather than guessed. An edit
covering the **whole** text of an inline tag is refused. `<a>PSMA</a>` with the whole of PSMA
replaced is, to the browser, a link whose contents have all been deleted, and it removes the link
along with them — the right words, with the link gone out of the article. Changing *part* of a
tag's text is fine, which is what nearly every rule does: the comma, the hyphen, the first letter
of a linked list item.

List Caps refuses an item that begins with an acronym, because `MRI findings` would come back as
`mRI findings`. It cannot tell you whether `Balthazar` is a name — but <kbd>p</kbd> is on the bar
beside it, and that is the other answer.

Latin reads the replacement out of the linter's own message rather than keeping a table of its
own, which is why it cannot drift away from what the linter is asking for.

### Spelling out an acronym

`'EGFR' has no definition. Spell it out if it's unfamiliar to the audience.` is the commonest
finding the linter has — about a third of everything it reports — and the one thing a script
cannot work out for itself is what the letters stand for.

[`acronym-expansions.txt`](acronym-expansions.txt) is where it is told. One per line:

```
EGFR = epidermal growth factor receptor
```

With that line in the file, pressing <kbd>f</kbd> on the **first** use of EGFR in an article
writes `epidermal growth factor receptor (EGFR)` in its place.

The first use, and no other. The check reports every occurrence: of 141 acronym findings across
twenty-six articles, 76 were a repeat of one already reported higher up the same article, and one
article said `PSMA` eight times. Spelling it out at the fifth would have the article define a
word it has been using for three paragraphs. Written at the first, the rest answer themselves.

It starts with twenty-six entries, every one of them taken from a finding the linter actually
reported across twenty-six articles and that `acronyms.txt` does not already hide — PSMA, TB,
NMOSD, SPIO, PSIR, ARIA-E and the rest. With the fourteen names moved into `acronyms.txt` where
they belong, 76 acronym findings still reach the walk in that sample and 45 of them are a first
use — the only place a fix is offered — and these entries answer 28 of those, in eleven of the
eighteen articles. The spelling is Radiopaedia's own, taken from how the articles
write the words: *oedema*, *haemosiderin*, *tumour*, *standardised*.

**An acronym that means two things gets two lines.**

```
RV = right ventricle
RV = residual volume
```

Then <kbd>f</kbd> asks which one before it writes anything, and each choice shows the sentence it
would put in — *right ventricle (RV)*, *residual volume (RV)*. <kbd>1</kbd> to <kbd>9</kbd> pick
one, <kbd>Esc</kbd> leaves it alone, and leaving it alone writes nothing. Nothing is guessed from
the article: the thing that would have to be read to guess is the sentence, and a file cannot see
it, which is the whole reason it asks. <kbd>u</kbd> reopens the finding and asks again rather
than reusing the answer.

Two lines are better than none, but not better than one right one. Add the second meaning when
the acronym really is used both ways in Radiopaedia articles, not to cover every reading a
dictionary gives — each one is a question to answer every time that acronym comes up.

**To add one, press <kbd>e</kbd>** on the finding. `RV = ` goes to the clipboard and the file
opens on GitHub, where you finish the line and propose the change — the same gesture as
<kbd>p</kbd> beside it, and the other answer to the same finding: <kbd>p</kbd> says this acronym
needs no spelling out at all, <kbd>e</kbd> says here is what it spells out to. What you proposed
is remembered, so the same acronym is not offered again on the next article while the pull request
is open.

**Nothing goes in that is not certain.** The expansion is written into somebody's article word for
word, so an acronym whose expansion depends on which article it is in is left out: `RV` is the
right ventricle in one and the residual volume in another, `ACC` is the American College of
Cardiology in one and adenoid cystic carcinoma in another, `AP` is anteroposterior or acute
pancreatitis. Those stay findings to answer by hand, which is what they were before.

Names do not go in either. A score, a society, a trial or a reporting system is not an
abbreviation with an expansion to write into a sentence; it is a name nobody spells out, and it
belongs in `acronyms.txt` so the finding is not shown at all. Fourteen of the fifty-six uncovered
acronyms in the sample were that — APACHE, AIR, APPEND, ERICA, ASIA, WFNS, WASOG, RSNA, UICC,
BI-RADS, PI-RADS, PRI-MUS, NINCDS-ADRDA and the `NOW` of cIMPACT-NOW — and they are in
`acronyms.txt` now, beside NIHSS, TOAST and BT-RADS, which were already there.

This is not `acronyms.txt`, and the two are opposite sets: that file holds the acronyms that need
no spelling out at all, and a word in there never reaches the walk. This one is for the ones that
do.

### The four about the markup

The other four change the tags rather than the words:

| Check | What it does |
| :-- | :-- |
| Emphasis | takes the italics off: `<em>TERT</em>` → `TERT` |
| Strong | takes the bold off: `<strong>ovarian torsion</strong>` → `ovarian torsion` |
| Strong List Colon Position | moves the colon out: `<strong>T2:</strong> variable` → `<strong>T2</strong>: variable` |
| Citation Punctuation Sup | moves the punctuation out of the citation: `<sup>1.</sup>` → `<sup>1</sup>.` |

There is no corrected text to show for these — `TERT` reads the same with the italics as without
— so the note describes what would happen instead of quoting a phrase back at you. The citation
one is the exception in the text: the punctuation is struck through in red inside the superscript,
and the same punctuation sits on a green tag just after it.

They go in through the editor's own **bold** and **italic** commands, which *toggle*. That is the
whole difficulty: run italic over a selection that is half italicised and all of it comes out
italic, which is the opposite of what was asked. So most of the work is in making sure the
selection is exactly the formatted run, and in refusing when it cannot be:

- The words have to sit inside **one** `<em>` or `<strong>`. A third of the Emphasis findings
  quote two of them with prose in between — `<em>Neu</em> or receptor tyrosine-protein kinase
  <em>erbB-2</em>` — and a toggle across that would italicise the words between them.
- That element has to hold **exactly** the words the linter quoted. This is what tells
  `<strong>ovarian torsion</strong>` from the stray `<strong> </strong>` in the middle of a
  sentence, which the same check also reports and which needs removing rather than unbolding.
- The whole element goes, not just the highlighted part of it, because the trailing space inside
  `<em>Tityus trinitatis </em>` is italic too and leaving it as `<em> </em>` would swap one
  finding for another.
- An element with tags inside it is refused. `<em>Buthus quinquestriatus <sup>31</sup></em>`
  comes back from the browser's command with an empty `style` attribute on the `<sup>`, and an
  attribute the script did not mean to add is not something to publish into an article.

The colon rule takes the colon **and the space after it** where there is one, so
`<strong>DWI: </strong>intratumoural` becomes `<strong>DWI</strong>: intratumoural` and not a
bold space. A colon in the middle of a bold run is somebody's prose rather than an intro, and is
left alone.

The citation rule turns the superscript off over the punctuation alone, the same way the bold
comes off a colon. Measured on TinyMCE in Chrome, that gives `<sup>1</sup>.` at the end of a
paragraph, before a space, after a link and after `12,13` alike; writing the citation out again
with `insertHTML` instead turned the space after it into a non-breaking one, or wrapped both
halves in a span carrying the editor's font. The finding is narrowed onto the citation rather than
onto the same characters in the prose (a `type 1.` in the same paragraph), and where the
highlight did not land in a citation, the fix looks for the one citation in the paragraph that
ends in punctuation and reads what the finding quoted. If there are two, it offers nothing.

### What it will not do

Everything else, which is most of it. Headings need moving, and moving a heading means moving what
is under it, which no editing command does reliably.

Five checks ask for the sentence to be written again — **Semicolons** (48 findings in the
sample), **There Is** (10), **Commas** (8), **Parentheses** (4) and **Litotes** (2) — and not one
of them has an answer a rule could write. <kbd>r</kbd> builds the question instead and puts it on
the clipboard: the paragraph, the check, the linter's own words, and the things a Radiopaedia
sentence must not lose on the way through somebody else's model.

Three of those instructions are not style advice, they are ways these sentences get broken. The
reference markers come first and matter most: in the editor's text a citation is a bare number —
*…in adults 41.* — and a model reading that sees a typo and tidies it away, which silently takes
the evidence out of a sentence in a medical article. Then: change nothing but the wording, because
a rewrite that reads better and says something slightly different is worse than the sentence that
tripped the check. Then British spelling and plain prose, about as long as it was.

**The tags do not travel.** A paragraph that leaves as plain text comes back as plain text, and
everything that was not a word is gone — the reference markers above all, which are `<sup>41</sup>`
in the editor and a bare `41` once the tags are off. Paste that back and the article has lost its
evidence. So each piece of markup is replaced by a marker before the paragraph goes out:

```
CT pulmonary angiography (CTPA) will show ⟦1⟧filling defects⟦/1⟧ within the
pulmonary vasculature; acute emboli are seen ⟦2⟧.
```

A reference is one marker on its own and is opaque: it may move with the clause it belongs to,
and nothing about it may change. A link or an emphasis is a **pair** around its own words — those
words are prose and may be rewritten, and the tag that goes back around them afterwards is the one
that was there before, `href` and all. The prompt says which marker is which.

Pressing <kbd>r</kbd> copies the question and opens a box to paste the answer into. It counts the
markers as you paste: every one back exactly once, in order, or it says what is missing and the
button stays dark. Then it shows the red/green comparison, and **Write it in** replaces the
paragraph.

That gives one property worth stating plainly: **no tag a model wrote ever reaches the article.**
What comes back is read as text; every element in what gets written is a clone of an element that
was already in that paragraph. A `<script>` typed into that box arrives in the article as the
seven characters `<script`.

**Nothing is sent, unless you start the bridge.** There is no model at the other end of this
script and no key in it — this is a clipboard, a form of words and a box, and where the question
goes is your business. The whole prompt is written out in `the ones that need a sentence`, in
order, where it can be read and argued with.

If carrying it by hand gets tiresome, [`tools/claude-bridge.py`](tools/claude-bridge.py) will do
the carrying:

```bash
python3 tools/claude-bridge.py
```

It prints one address. Paste it into the box once and **Ask Claude** fills the answer in, which
you then read and write in exactly as before. It is a loopback server with one route that runs the
`claude` CLI you are already logged in to, with the prompt on its standard input — no API key,
nothing stored, nothing logged, and one rewrite of your usage allowance per press.

It is small on purpose, because it is a thing that runs a program when something asks it to. It
binds `127.0.0.1` and nothing else; every request must carry a key that is made fresh on each
start; it sends no CORS headers, so a page in your browser cannot read a reply from it even if it
guesses the key; the prompt goes to the CLI on stdin with a fixed argument list, so no shell and
nothing in the text that could become a command; one request at a time, with a size cap and a
timeout. The key travels as the `#fragment` of that address, which is the part a browser never
sends in a request — the script splits it off and puts it in a header.

The script's side of it refuses any address that is not `127.0.0.1` or `localhost`, whatever you
paste, and the two are the only hosts `@connect` will allow it to reach. Nothing about the answer
is trusted any more than before: the markers are counted, the comparison is drawn, and nothing
reaches the article until you press the button.

Headings Case is one for [the log](#when-the-rule-is-the-problem): it asks for sentence-style
capitalisation on headings like `MR spectroscopy` that already have it.

Number Spacing used to be in this paragraph too, left out because the only examples to hand were
`<sup>-6</sup>` read as prose — the article says 10⁻⁶ and the rule saw a space that is not in the
text. Fifty articles later there are real ones, `50 - 60`, and the false ones turn out to refuse
themselves: in the editor there is nothing between the `10` and the `-6` to take out, so the fix
gives back what it was given and nothing is offered.

Headings Spacing — the stray space at either end of a heading — was left out at first, because no
command aimed at the space itself removes it: measured on TinyMCE in Chrome, `delete` eats the
letter before it, `insertText` over the last word and the space writes a non-breaking space back,
and `forwardDelete` pulls the next paragraph up into the heading. What does work is selecting the
whole text of the heading and writing it again without the space. So that is what **Fix** does,
and only where the heading's text is one plain run: a heading with a link or a bold word in it
stays a thing to fix by hand, because writing a tag's whole text again is how a link goes missing.
The space takes no room on screen, so the text shows it as a red `␣` tag at the end of the heading.

Optional Plurals (`tear(s)`), Accepted Abbreviations and Number Formatting are left out because
the message does not say what the answer is — `tear` or `tears` depends on what the sentence
means, and "check against the style guide" is not an instruction a script can follow.

---

## Proper nouns and acronyms

Two of the linter's checks are right about the rule and blind to the exception, and both are
answered by a file in this repository rather than shown to you.

*"In general, we don't start a list item with a capital letter. Exceptions are proper nouns."* On
a radiology article a good half of those capitals **are** proper nouns — Alvarado, Meckel,
Langerhans, the British Thoracic Society — and the linter has no way to know which.
[`proper-nouns.txt`](proper-nouns.txt) is the list of them, one name per line, matched by
**prefix**: `Alvarado` covers "Alvarado score" and every other item that opens with it.

*"'ELISA' has no definition. Spell it out if it's unfamiliar to the audience."* A good few are not
unfamiliar to anybody reading the article, and others are not abbreviations to expand at all but
the name of a trial or a scoring system — YEARS, PERC, PIOPED, RANO.
[`acronyms.txt`](acronyms.txt) is the list of those, matched by **whole word**: `PE` covers "PE"
and nothing else, so "PET" and "PE-RADS" each need their own line.

Radiopaedia's own exception mechanism exists but is open to their editors only, so this is the
second best thing. Either way the finding is not shown at all, and the bar says how many were set
aside — `1/18 · 1 error · 3 warning · 14 other · 2 known names · 1 known acronym` — because a
decision to hide something belongs next to the numbers it changed, not behind them.

### Adding one

When the word is **not** in its file yet, the note says so and <kbd>p</kbd> starts it off. **You do
not need write access to this repository, a fork of it, or git.** GitHub does that part itself; the
whole thing is a paste and two buttons:

1. <kbd>p</kbd> puts the word on your clipboard and opens the right file — `proper-nouns.txt` or
   `acronyms.txt` — in GitHub's own editor, in a new tab.
2. **Paste it on a line of its own**, in the group it belongs to. The file is a list with comments
   in it and the comments say what goes where; order does not matter beyond that, and neither does
   case.
3. Press **Commit changes**. Since you cannot write here, GitHub offers to *"create a new branch
   and start a pull request"* instead — that is the fork, made for you, and the button that
   follows says **Propose changes**.
4. **Create pull request**, with a sentence about what the word is if it is not obvious. That is
   the end of your part.

Once it is merged everybody running the script has it, within about five minutes — see the caching
note below. Words you have proposed are remembered locally, so the same one is not offered again
on the next article while the pull request is still open.

<img src="docs/proper-nouns.png" alt="proper-nouns.txt open on GitHub: a comment block explaining that the file lists names which may legitimately start a list item, how matching works by prefix at a word boundary, and how to add one by pressing p; below it the first entries, Kniest, Chiari, Baló, Bickerstaff, Alvarado, American College of Chest Physicians." width="900">

The file explains itself at the top, which is deliberate: it is read by somebody in the middle of
fixing an article, in a browser, and a format with a syntax to get wrong would be a second thing
to get right.

> [!IMPORTANT]
> An entry hides that finding for **everybody** running the script. The bar for `acronyms.txt` is
> "no radiologist reading this article needs it spelled out", not "I know what it means" — and an
> acronym that means two things depending on the sentence (ER, US, GE, NB, TX) belongs nowhere
> near it. On those the linter is doing its job.

The lists are read once per tab and cached; **Re-lint** asks for them again. On top of that
GitHub's raw CDN keeps its own copy for about five minutes, so a word that has just been merged
takes a few minutes to arrive. If a file cannot be read at all, nothing is hidden and nothing is
offered for it — an unreadable list is not an empty one, and the findings come through exactly as
the linter sent them.

> [!NOTE]
> These and [the canon](#the-sections-that-are-missing) are the only reasons the script talks to
> a second host, `raw.githubusercontent.com`, and it only ever reads. Nothing is sent there: what
> reaches the repository is what you type into GitHub yourself. Every request the script makes,
> and everything it stores, is written out in [SECURITY-NOTES.md](SECURITY-NOTES.md).

---

## When the rule is the problem

Some findings are not mistakes in the article. `<em>TERT</em>` is caught by Emphasis, where
italicising a gene symbol is the convention rather than a lapse. `YEARS` and `PERC` are caught by
Acronyms, and they are the names of trials: they expand to nothing. `'10 -6'` is caught by Number
Spacing, and the article says 10⁻⁶ — what the rule read was `<sup>-6</sup>`.

<kbd>x</kbd> makes those go away for the afternoon. It does not make them go away next month, on
the next article, for everybody. The mechanism that would is the linter's own: every finding the
API sends carries `supportsExceptions`, and registering one is for Radiopaedia's own editors.
What is left to the rest of us is the argument for a rule being changed or an exception being
granted — and one case is a judgement call, while nine cases of Emphasis against nine gene symbols
is a rule with a clause missing.

**⚑ Log** on the bar, or <kbd>d</kbd>, is where you collect them. It opens on the finding you are
standing on, with the rule, the words and the line already filled in, and asks you for the one
thing it cannot know: why it does not hold here. There is a second field for what the rule should
do instead, which is optional and worth filling in anyway — "treat trial names as proper nouns" is
a proposal, "this is wrong" is a complaint.

Recording one also takes it out of the walk, the same way <kbd>x</kbd> would: saying the rule is
wrong *is* skipping the finding. It does not move you on — the note turns and waits where the
words are, like a fix does — and <kbd>u</kbd> puts the finding back if you change your mind. The
record stays either way, because it is a note about the rule rather than about this finding.

Press <kbd>d</kbd> on the same finding again and you get what you wrote, to correct.

### What a record holds

Mostly things you did not type:

| | |
| :-- | :-- |
| the rule | `Radiopaedia.Emphasis` — the condition as the API names it, which is what an exception would be registered against |
| the article | its slug and its URL |
| where | the line and column the linter gave |
| the words | what it flagged |
| the line they are on | the sentence, as plain text |
| what the linter said | the message, word for word |
| why it does not hold | yours |
| what the rule should do | yours, if you filled it in |

The panel shows all of it before you write anything. A record you would have to reconstruct from
memory in a month is no use to the person who has to decide whether the rule changes.

### Getting it out

**Copy Markdown** puts the whole log on the clipboard, grouped by rule and commonest rule first,
with a heading per case and the article link under it. That is the shape the argument has to be in
to be read: paste it into whatever you were going to write to the editorial team anyway.

**Download CSV** gives the same records a column each, for a spreadsheet.

**Clear the log** empties it, and asks once before it does. Individual entries come out with the
× beside them, which also asks once.

The log lives in `localStorage` under `rlx-disputes` and never leaves the browser — the two
buttons above are the only ways out of it, and both of them go through you. It is per browser and
per profile, so it does not follow you to another machine.

---

## Linting the references

The linter checks the prose. Nothing checks the reference list at the bottom, which is where a
journal gets abbreviated the wrong way, a year is off by one, three authors appear where the style
wants *et al*, and two references end up numbered 2.

There is a tool that knows: **[radiopaedia.work/cite](https://radiopaedia.work/cite)** takes a
reference, works out what to look up in it — a DOI, a PMID, an ISBN, a URL — asks Crossref or
PubMed or Google Books, and gives back the canonical form. The edit page keeps each reference in
a box of its own with a **Format citation** link under it, and the chip goes right there, beside
it:

<img src="docs/citation-lint.png" alt="The references section of the Radiopaedia editor, each reference in its own box with a Lint citation chip beside its Format citation link. The first chip is green and reads a tick and citation; a panel below it says MATCHES, REFERENCE 1, word for word what the citation tool returns for it, with buttons to copy it as 1, open it in cite, or close." width="900">

The chip carries the verdict once it has one:

| | |
| :-- | :-- |
| `✓ citation` | word for word what the tool returns |
| `≠ citation` | it differs — or the number in front of it does |
| `? citation` | nothing in there to look up |

Where it differs, the two forms are shown one under the other with **the words that changed lit
up** — a reference is eighty words long and what is wrong with it is usually one of them — and
**`Copy as 4.`** puts the corrected line on the clipboard **as source**, `<a href>` tags and all,
which is what the box holds and what pasting into it needs; the number is the one the reference
ought to have, taken from where it actually stands in the list. You paste it over the old one
yourself: a reference is eighty words of somebody's work, and the one place this script writes
into the editor is [a correction with a single right answer](#the-ones-with-one-right-answer),
which a citation is not. <kbd>Esc</kbd>
closes the panel; the `❝` beside the **Lint** button turns the chips off.

The number gets its own verdict. A reference whose text is perfect but which is numbered `2` in
third place sends every `2` marker in the article to the wrong paper, and that is worth saying out
loud rather than burying in a diff.

> [!NOTE]
> **One press, one lookup.** The tool asks somebody else's API at the far end of it — Crossref,
> PubMed, Google Books — so nothing here is ever asked for on its own initiative: no lookup on
> page load, none for the references you did not press. What came back is kept for the tab, so
> pressing the same chip twice costs nothing.

> [!WARNING]
> **This one is scraping, and it is the only part of the script that is.** `/cite` has no JSON API
> yet, so the answer is read out of the `wire:snapshot` attribute Livewire leaves in the page it
> renders for `?search=…`. Four field names behind one attribute is a great deal better than the
> Tailwind classes this script used to read the findings out of before v1.5.0 — but it is still a
> thing that can change without warning, and when it does the chip will say so rather than lie.
> A `GET /api/v1/cite?search=…` alongside the lint API would retire this caveat.

---

## Has it been retracted?

A reference can be word for word right and still be the wrong thing to cite, because the paper
behind it has been withdrawn. The citation check above cannot see that: it compares the words in
the box against the words a database returns for that identifier, and a retracted paper's words do
not change. The retraction is a second record, pointing at the first.

The `⊘` beside the **Lint** button asks that other question, about every reference at once. One
press, and the few that need saying get a chip of their own:

| | |
| :-- | :-- |
| `⊘ retracted` | the paper has been withdrawn |
| `⚠ concern` | a journal has published an expression of concern about it |
| `↺ reinstated` | it was retracted, and the retraction was itself withdrawn |

The clean ones get nothing. Forty green chips are what teaches a person to stop reading the one
red one, so the count lives in the toolbar — `⊘ 0` is a sweep that ran and found nothing, which
is not the same thing as a sweep nobody ran — and a chip on the page means a paper to look at.
Pressing one opens the notice: journal, date, its own DOI and PMID, and a button that goes there.

Two places are asked, because they are wrong in opposite directions.

**The Retraction Watch database**, which reaches past PubMed into journals PubMed does not index.
It is 68 MB of CSV and not a thing to hand to an editor, so
[`tools/retraction-index.py`](tools/retraction-index.py) reduces it to the four columns that
answer this question — identifier, what happened, when, and the notice — and
[`retraction-index.txt`](retraction-index.txt) is what the script reads: 95,563 entries, one per
DOI and one per PubMed ID, the identifier at the start of its line so that a lookup is one
`indexOf` over a string rather than a table of ninety-five thousand objects in memory. It costs
one fetch for the whole article and no round trip per reference. It is also exactly as current
as the day it was last regenerated, and the panel prints that date rather than letting you
assume it.

**PubMed, live**, which is never stale, and which is the one that says what the notice actually
is. It is asked through the E-utilities, and the whole reference list goes in two requests —
`esearch` takes the OR of every identifier found in the boxes, DOIs as `[aid]` and PubMed IDs as
`[uid]`, and `efetch` returns all the records at once in MEDLINE, where `PT - Retracted
Publication` says the paper was withdrawn and `RIN` is the notice that withdrew it. A
thirty-reference article costs the same as a two-reference one.

Neither alone would do, and the panel always prints what each one said. PubMed does not index
every journal that retracts things. An index in a file is a photograph of a moving target. And
PubMed tags a retraction some weeks after the notice appears, so **either source flagging it is
enough** — the more serious of the two names the chip, and where they disagree the disagreement is
printed rather than resolved out of sight.

> [!WARNING]
> **This is a warning, never a verdict and never a block.** Citing a retracted paper is sometimes
> exactly what an article means to do — the history of a sign, a fabrication that mattered. So
> nothing is corrected, nothing is written into the editor from here, and the chip says what was
> found and where it was found. The decision stays with the person who pressed it.

> [!NOTE]
> **Nothing is asked until you press it.** This one reaches two databases, and an article being
> opened is not a reason to ask them anything. NCBI are sent a tool name, as they ask, and no
> address: the person pressing this is an editor on somebody else's site, and their address is not
> ours to hand to a third party.

### Keeping the index current

It keeps itself. [`.github/workflows/retraction-index.yml`](.github/workflows/retraction-index.yml)
runs every Monday, fetches the current database from Crossref, rebuilds the index and commits it if
it moved — and because the script reads the index from `main` rather than from a release, that
commit *is* the update: every installed copy has it on the next press, with no new version to
install. The Actions tab has a **Run workflow** button for when you want it now.

By hand, which is the same two steps the workflow runs:

```bash
python3 tools/retraction-index.py --download
```

The database is CC BY 4.0 and the file carries that attribution in its header. The CSV itself is
in `.gitignore`: 68 MB that regenerates in one command does not belong in a repository.

A weekly commit of a 4.6 MB file sounds expensive and is not — the file is sorted, so a week lands
as a hundred or so inserted lines in three or four hunks, and git stores it as a delta. Thirteen
revisions measured 12 kB more than one.

The generator would rather write nothing than write something wrong, which matters when it runs
unattended and a commit is published to everybody. It refuses an index that has lost entries
against the one already there, one built from fewer records than the database has ever held, one
whose columns have been renamed under it, and one that has somehow forgotten three papers that
have been retracted for years. `--force` overrides the first of those; the rest are not
negotiable. A refusal fails the workflow loudly and changes nothing, and a week of staleness costs
far less than a broken index — which is also the second reason PubMed is asked live.

A download that stops early is a different thing from a download of the wrong file, and is treated
as one. The database arrives chunked, with no length to check the end against, so it is checked
another way — it has to begin with the database's header and end with a newline — and a read
that stops short is retried three times before the job gives up. The first unattended run of
this met exactly that, a connection that closed after 659 kB of 68 MB. An error page served in its place is
not retried: it will be served again.

---

## Links to other articles

Four buttons in the editor's toolbar answer four questions about the text: which words could be
links ([this section](#links-to-other-articles)), which sections are missing ([In the
editor](#in-the-editor)), which sections cite nothing recent ([Sections with only old
citations](#sections-with-only-old-citations)), and what an abbreviation stands for
([Abbreviations](#abbreviations)). They work the way
[RadioUpdater](https://github.com/drjermy/radioUpdater)'s Lint button works in the same editor, so
that the editor has one way of showing things:

- press a button and what it found is marked on the text, and a red count appears on the button;
- point at a mark and a box opens under it, with a green button that does the thing and a grey one
  that leaves it as it is; `‹ ›` in the box go to the previous and next;
- press the button again, or Esc, to close it. One of them is open at a time.

While one is open it follows the text: after every change it looks again, so a mark follows its
words, and what you have just done takes its mark away. The box then moves on to the next one.
Nothing is looked at until you press a button. The marks are drawn over the page, like the lint
highlights, and nothing is put inside the editor except what a green button writes.

The buttons stand in the row with the headings. With RadioUpdater installed they come after that
extension's citation button (the quotation mark) and its Ω; without it, after H3. The toolbar is
found the way RadioUpdater finds it, by walking up from the text to the row of controls above it,
rather than by class names that nothing promises. Each button is a copy of the control beside it
with that control's attributes taken off, so it has the toolbar's size and hover, and the click is
handled by the script, not by the editor. When the editor redraws its toolbar the script puts the
buttons back. On a page where no toolbar is found they appear as `link`, `sections`, `dates` and
`abbr` in the box by the title.

The links button is a link with a magnifying glass. It marks, in light blue, the words that are
the title of another Radiopaedia article and are not linked to it.

| | |
| :-- | :-- |
| **Link** (green) | puts a link to that article on exactly those words |
| **Link to …** | the same words, a different article with the same name ("trident sign" is three) |
| **Leave** | leaves the words as they are: not offered again in this article |
| **Never** | not offered again in any article |

The rules are the house rule: one link per target article, at the first place its name occurs.

- An article the text already links to anywhere, even further down, is not offered. A link to one
  of the slugs that redirect to it counts.
- The first occurrence in running text is the one offered. Headings, the text of links already
  there, reference markers and bold are not running text — on Radiopaedia the bold is the
  article's own name and its synonyms in the first sentence.
- The longest name wins. "Abducens nerve palsy" is one candidate, and the "abducens nerve" inside
  it is not offered as well.
- The article you are editing is never offered.
- Plurals are the same word ("meningiomas", "thalami"), so are British and American spellings
  ("oedema", "edema"), a hyphen and a space ("T2-weighted"), and a name with or without its
  possessive ("Wernicke's"). An abbreviation keeps its case: "CSF" is offered, "csf" is not.

**Link** writes through the editor's own `createLink` command, so the editor marks the form as
changed and Ctrl + Z takes the link out again. The address is the full one,
`https://radiopaedia.org/articles/<slug>`, which Radiopaedia renders as a link to its own article.
Where the words cross other markup — half of them in italics, say — it refuses and says so rather
than decide how to wrap a link round the tag.

The box shows `linked/mentioned`: of the articles that name this one, how many link to it, counted
on a copy of Radiopaedia (see below). "Meningioma" is 196/219; "brain" is 72/1020 and "white
matter" 40/428. Names linked less than one time in seven, out of at least five, are marked in a
paler blue and left out of the count. They are not hidden, because whether an article should link
"brain" is an editorial decision and not a threshold.

**Leave** and **Never** are kept in this browser's `localStorage`. The foot of the box says how
many you have left alone and offers them all again.

> [!NOTE]
> It knows the articles in its list and no others. The list today is the Central Nervous System
> export, 2,970 articles, so a word naming a chest or abdominal article is not found.

### The list of names

[`article-links.tsv`](article-links.tsv) is read from `main`, like the word lists, once per tab.
One line per article:

```
slug[ redirect …] <TAB> title <TAB> linked/mentioned <TAB> name <TAB> name …
```

[`tools/article-links.js`](tools/article-links.js) writes it from Radiopaedia's search export (the
CSV with Title, URL, Systems, Sections). Several exports can be given and are merged, so the list
can grow one system at a time:

```bash
node tools/article-links.js ~/Downloads/search.csv
node tools/article-links.js cns.csv chest.csv --book ../neuropedia/.cache/book.db
```

From the title alone it takes the qualifier in brackets off ("Salt and pepper sign (skull)" is
looked for as "salt and pepper sign"), takes an abbreviation in brackets as a name of its own
("Endovascular clot retrieval (ECR)" is also "ECR"), and leaves out mnemonics, disambiguation
pages, summaries, approaches and radiograph views. A qualifier is kept when what would be left is
another article's title: "Tuberous sclerosis complex (diagnostic criteria)" is not looked for as
"tuberous sclerosis complex".

`--book` is a local copy of the articles (neuropedia's `book.db`, opened read only). With it the
file also gets the slugs that redirect to each article, the `linked/mentioned` numbers, and the
other names articles already link with — "CSF" for cerebrospinal fluid, "skull base" for base of
the skull. One of those is kept when at least three articles use it, at least three quarters of
the links made with those words go to this article, and the words are linked at least a fifth of
the times they appear; that last test is what keeps "internal" (nineteen links to the internal
carotid artery, in a thousand articles that use the word) out of the list.

Measured on that copy, with every link to a listed article taken out of each of its 5,704
articles: the button finds 86% of them again, and 93% of those at the place the link was. Most of
the rest are names that mean different articles in different places ("epidermoid cyst" for the
intracranial one, the spinal one, the skin one), which no list of names can settle.

The matcher is the same code in both places: the tool reads it out of the userscript, as
`check-structure.js` does, and `node tools/check-links.js` runs it on seventeen sentences written
to catch what it must get right.

---

## The sections that are missing

The linter checks the headings that **are** there. `Radiopaedia.HeadingsValid` says when one is
not recognised for that article type — *"Osteology" is not a recognised heading for this article
type* — and it never says anything about the heading that should be there and is not. This is the
other half, and the two do not overlap.

So: in the grey margin to the left of the text, one chip for each section the article has not got
— the ones Radiopaedia requires to begin with, its suggestions a click away — sitting **beside the
heading it would go under**. Miss `Pathology` and the chip lands next to `Radiographic features`,
because that is where the section goes. Miss something with nothing after it, and it lands at the
end of the text, because that is where *that* goes.

A **subsection** goes beside its parent instead, and that is not the same rule. What identifies
`Complications` is not what comes after it, it is what it sits inside: under `Clinical
presentation` it is the complication of the disease, under `Treatment and prognosis` it is the
complication of the treatment. Anchored by what the canon names next it would land against
`Pathology` and read as though it belonged there — and `Risk factors`, whose parent is
`Epidemiology`, would line up against `Clinical presentation`. The missing modality is this same
rule rather than a case of its own: its parent is `Radiographic features`.

```
      ┌──────────────────────┐
      │ 4  sections missing ×│   CSF overdrainage
      │ Disease           ▾  │   ────────────────
      │ + show 9 optional    │   CSF overdrainage, also known as overshunting, is …
      └──────────────────────┘
      ┌──────────────────────┐
      │ Epidemiology       × │   Clinical presentation
      └──────────────────────┘   Classically, patients present with headaches …
      ┌──────────────────────┐
      │ Pathology          × │   Radiographic features
      ├──────────────────────┤   Typical features of chronic overdrainage include:
      │ ‹any imaging modal…› │     • small "slit-like" ventricles
      └──────────────────────┘     • pachymeningeal thickening
```

The header sits level with the title, on the same line as the `Lint` button — it is the same kind
of thing, something about the article as a whole. That is also what makes the first chips land
right: every chip is kept below the header, and a header standing on the opening paragraph pushed
`Terminology` and `Usage` down past `Epidemiology`, which is the section they go above.

It stays for as long as there is anything to say, and *"there are nineteen optional ones you are
not looking at"* counts. Every control the rail has lives in that header, so a header that leaves
takes them with it — and on an article whose only missing sections were optional, hiding them
would have hidden the button that brings them back. The badge goes grey and reads `0` when nothing
required is missing: the rail is the one thing that has looked, so it says so.

Click a chip and the heading is on your clipboard, ready to paste into the editor. The `×` on it
says *this article does not need that one*, and it is remembered for that article; the `↺` in the
header brings them all back.

### In the editor

The same question has a button in the editor's toolbar, right after the links button (lines with an
empty one in the middle and a plus). It reads the headings from the text in the editor rather than
from the published page, so a section you typed a minute ago already counts. Each missing section is
an amber line across the text where it goes, labelled with its name: above the heading it comes
before, at the end of the section it belongs under for a subsection, or at the end of the article.
The red count is the number of required ones missing.

| | |
| :-- | :-- |
| **Add heading** (green) | writes the heading into the text there, at its level |
| **Not needed** | the chip's `×`: not asked for in this article again |

**Add heading** uses the editor's own means: Enter to make a new line (at the start of the heading
it goes above, or at the end of the text), the toolbar's own H1, H2 or H3 for the level, and the
words typed in. So it is the editor's change, the form counts as changed, and Ctrl + Z takes it out
a step at a time. Then it checks: if the heading is not there afterwards, the words go on the
clipboard as a heading and the amber line marks where to paste them, which is what the chips on the
article page have always done.

Under every box are the rail header's controls: the kind of article, `show N optional`, and the
ones you set aside. When nothing required is missing the box stays open under the button with those
controls, because the optional ones are then the only thing left to ask for. All of it is the
rail's own state, so a section set aside in the editor is set aside on the article page too.

The kind of article comes from the lint answer, as it does for the rail. That answer is kept for the
session, so it is usually there already; when it is not, pressing the button is what asks the
linter for it, and if the linter cannot be reached the title decides.

### What the clipboard carries

Two things, because the gesture only finishes in the editor and the rail cannot follow you there.

**The level.** The clipboard gets the words *and* one tag of HTML — `<h4>`, `<h5>` or `<h6>`, which
is what Radiopaedia's toolbar calls *H1*, *H2* and *H3*. The editor is a WYSIWYG and pastes what it
is given, so the heading arrives as a heading of the right level rather than as a paragraph you
then promote by hand.

**The place.** The chip also writes down the heading it was standing beside. Go to the edit page
and the marker is waiting on the text itself: an amber rule where the new heading goes, labelled
with what you copied and where it belongs — *above "Radiographic features"*, *inside* it, or *at the
end of the article*. The marker writes nothing into the editor; the rule is drawn over it, like
the highlights. It goes when you paste, when you press its `×`, or after an hour.

<sub>If the heading it was measured against is not in the editor text at all — you deleted it, or
you are on a different draft — the marker says so and stands at the end of the text rather than
guessing.</sub>

### Required and offered

Two things are being said, and they are two different axes, so they get two different signals.
**Whether Radiopaedia asks for it** is the left edge and the weight of the ink — amber and bold
for a section it requires, grey and light for one it merely offers. **Where it sits** is the
indent: a subsection is stepped in under the section it belongs to.

```
┃ ↑ Epidemiology       ×     amber, bold      Radiopaedia requires it
┃ ↑ Terminology        ×     grey, light      Radiopaedia offers it
    ┃ ↳ Genetics       ×     indented         a subsection, under a section that is there
```

### Above it, or inside it

A chip beside `Clinical presentation` that means *above this* and one beside `Epidemiology` that
means *inside this* were sitting in the same place and looking the same. Position cannot tell them
apart, so the chip says which:

| | |
| :-- | :-- |
| `↑` | goes **above** the heading it is beside |
| `↳` | goes **inside** it, as a subsection |
| `↓` | goes at the **end** of the article — there is nothing after it to come before |

Position also stops being an answer the moment the stack pushes a chip away from its heading,
which on a dense article is most of them. So put the pointer on a chip and a thread is drawn to
the heading itself, down the corridor between the margin and the text: it lands on the **top** of
the heading for a section — the line the new one would take — and on its **bottom** for a
subsection, where that section's own text begins. One at a time, because twenty threads across the
margin would be a worse answer than none.

Only the required ones are shown to begin with — `+ show 8 optional` in the header brings the rest,
and it stays on until you turn it off. The optional ones are filtered, or they would arrive thirty
at a time: a **subsection is only offered once the section it belongs under is there**, because
`Pathology/Genetics` on an article with no `Pathology` is the leaf before the branch. The nine
modalities are held back too — they are all children of `Radiographic features`, so on any article
with that section they would come nine at once, and what Radiopaedia asks for there is *one*,
which is already a required row of its own. A sub-modality like `Dual-energy CT` is not held back:
it appears only on an article that has a `CT` section, one at a time.

An article Radiopaedia asks nothing of — a sign, a device, a comparison — is offered nothing
either. Its canon is the standard one and reading the whole of it out as suggestions would be the
noise the requirement rules were written to avoid.

### When the sections are out of order

A missing heading is placed beside the sections it comes *before* — so "before" has to survive an
article whose sections are not in the canon's order. It is worked out from **the page, not the
canon**: of all the sections the canon puts after the missing one, the anchor is whichever is
highest on the page.

The two are the same answer on an article in order, and they part company on one that is not. Take
an article running `Radiographic features` and then `Clinical presentation`, and a missing
`Epidemiology`. The canon names Clinical presentation first — so anchoring by the canon puts the
chip *below* Radiographic features, beside the second of the two sections it is supposed to come
before. Epidemiology goes above both, so the anchor is whichever the reader meets first.

When any section is out of the canon's order the header says so, with `⇅`. The linter reports the
wrong-parent half of this itself, as `HeadingsValid`; what it costs here is that the placements on
that article are approximate, and that is worth saying where the placements are.

### One canon per kind of article, and which one

Radiopaedia does not have one structure, it has **twenty-three**: an anatomy article wants `Gross
anatomy` and `Variant anatomy` and has no business being asked for `Epidemiology`. All of them are
in [`article-structure.json`](article-structure.json) — 331 headings, their levels and their
parents, and which of them each kind of article is actually required to have. They are
**Radiopaedia's recommendations, not ours**, transcribed from their own article-structure pages.

Which one an article is measured against comes from `article_type` in the lint answer, and — since
that only separates a few kinds — from an ordered list of rules on the title for the rest. It gets
things wrong, and it is meant to: the menu in the rail header overrides it, and what you choose is
remembered for that article.

The whole of it — what is in the file, how the kind is decided and where each rule comes from, and
how to regenerate the file when Radiopaedia changes theirs — is in **[docs/canon.md](docs/canon.md)**.

### It costs no request of its own

`article_type` arrives in the lint answer, which is already cached for the session — so the rail
rides along on a request that was going to be made anyway, and appears **when a lint answer for
that article exists**: on load with **auto** on, on the click without it. Drawing it any earlier
would mean guessing the kind of article from the title alone, and the title alone cannot tell an
anatomy article from a disease. Six wrong chips are worse than none.

The `⚑` next to **auto** turns the whole thing off, and it stays off.

### When there is no margin

Radiopaedia centres a fixed 612px column, so the grey margin is whatever the window has left over:
about 490px at 1920, 250 at 1440, 175 at 1280, and nothing at all once the layout folds to one
column. Twenty of those pixels are the corridor the thread runs down and six are the breathing
room at the window's edge; what is left is the chip.

| window | chip |
| --: | --: |
| 1920 | 200px — the cap |
| 1440 | 200px |
| 1366 | 191px |
| 1280 | 148px |
| 1248 | 132px — the last one with words in it |
| below | **slim** |

Slim is a coloured tab against the edge of the text with the heading in its tooltip. Letting the
chips overlap the article would be lying about the space; saying less is not.

The article's own DOM is never touched, exactly as with the highlights. The chips are a layer over
the page, placed from the headings' own rectangles and moved on every frame that scrolls.

### A chip is beside a heading or it is nowhere

Scroll past a heading and its chip goes with it; reach the bottom of the window and the rest wait
their turn. Neither is a limitation worked around — it is what a margin note is. The first version
clamped every chip into the space under the header instead, so scrolling down a long article swept
them into a pile at the top left, twenty headings stacked against a paragraph none of them had
anything to do with; and on a short article with the optional ones showing, the stack ran off the
bottom of the window and kept going.

The header says how many are off screen in each direction — `↕ 3 above, 2 below` — and the count
badge's tooltip lists all of them, so nothing disappears without being counted.

### Sections with only old citations

The rail also marks each heading whose newest citation is more than five years old. A blue chip
beside the heading reads `Newest citation 2014`, and the header counts them: `1 with old citations`.
The tooltip gives the age and lists the section's references, newest first. The `×` on a chip means
this section can keep its older citations; it is remembered for that article, and the `↺` in the
header brings it back.

The check works in whole years, because most references give nothing finer. In 2026, a section whose
newest citation is from 2021 passes and one from 2020 gets a chip. It reads the numbers in the
superscripts and the years in the reference list at the foot of the page, so it makes no request of
its own, and the chips appear when the rest of the rail does.

Each heading answers for the text between it and the next heading of any level. `Radiographic
features` and `MRI` under it are judged separately, so a fresh `MRI` does not excuse an old sentence
above it.

No chip appears in these cases:

- The section cites nothing, so there is no date to report. The same goes for the text above the
  first heading.
- One of its citations has no readable year, or points at a number the list does not have, because
  that one could be the newest.
- The heading is `History and etymology`, which is meant to cite old sources.

A year is read from the reference text with its links removed. It looks for `2018;38(7)` first, then
`(2012)`, then any other year, and takes the last match of the first form it finds, so a year in a
title does not count.

#### In the editor

The third button in the toolbar, a calendar, asks the same question of the text in the editor and
the reference boxes under it, so a citation you added a minute ago already counts. Each section
whose newest citation is more than five years old has its heading marked in blue, and the box lists
that section's references, newest first. The red count is the number of such sections.

| | |
| :-- | :-- |
| **Search PubMed** (green) | opens PubMed in a new tab: the article's title and the section, last five years, newest first |
| **Leave** | this section can keep its older citations, here and on the article page |

The reference numbers are the ones at the start of each box, or a box's place in the list when it
has none. The years are read the same way as on the article page, with the links taken out first.

---

## Abbreviations

On the article page, for whoever is reading it, every abbreviation in the text that Radiopaedia's
list knows has a dotted violet underline. Point at one, or tap it, and a box says what it stands
for. When the article spells it out with one of the list's meanings, that one comes first as
"In this article"; when it spells it out some other way, the box quotes the words in front of the
bracket. The other meanings follow, each linked to its article when the list links it. Every use
is underlined, not only the first, because a reader who jumped to the middle of the article has
missed the place it was spelled out. Superscripts, the "On this page" panel and the promoted
articles are left alone. This is the one place the script puts elements into the page, a `span`
round each abbreviation; the editor's text is never touched this way.

In the editor, the fourth button in the toolbar, two capitals over a dotted line, marks in violet every
abbreviation in the text that Radiopaedia's
[Medical abbreviations and acronyms](https://radiopaedia.org/articles/medical-abbreviations-and-acronyms-a)
list knows. Point at one and the box lists what it can stand for, each meaning linked to its
article when the list links it, and says whether the article spells it out anywhere. The first use
of each abbreviation is marked brighter; later uses, and the one inside the brackets of its
spelling-out, are paler. The red count is the number of different abbreviations.

| | |
| :-- | :-- |
| **Spell out** | beside each meaning, at the first use of an abbreviation the article does not spell out anywhere: writes `computed tomography (CT)` in place of `CT` |

It is green when there is only one meaning, or on the meaning [`acronym-expansions.txt`](#spelling-out-an-acronym)
gives, which is listed first and tagged. Otherwise you choose. What it writes is the meaning without
the note in brackets the list adds for the reader ("ampere/amp (SI unit of current)" writes
"ampere/amp (A)"), with a capital when the abbreviation starts a sentence. Not after a colon or at
the start of a list item, which Radiopaedia writes in lower case. It goes in through the editor's
`insertText`, so Ctrl + Z takes it out. Plurals are not offered, because the meaning would have to
be made plural too.

The button does not decide whether an abbreviation needs spelling out. That is the linter's
Acronyms check, and [`acronyms.txt`](#proper-nouns-and-acronyms) for the ones it gets wrong; when
an abbreviation is on that list, the box says so.

What is looked for:

- the case as the list has it: `CT` is found, `ct` is not;
- only what looks like an abbreviation, which is two capitals at least (`CT`, `IgA`, `mRNA`,
  `HMG-CoA`) or a capital and a digit (`T2`, `D1`). The list also has `Ca`, `As` and `In`, chemical
  elements that are ordinary words at the start of a sentence, and shorthand like `abs`; those are
  left out;
- a hyphenated run as a whole first (`PI-RADS`), then its pieces (`CT-guided` finds `CT`,
  `T1/T2` finds both);
- the plural with an `s`, as Radiopaedia writes it (`MRIs`);
- a Roman numeral after a counting word or a name is a number and is skipped (`type II`,
  `stage IV`, `Bosniak III`, `CN VI`), while `IV` anywhere else (`given IV contrast`) is looked up;
- superscripts (the reference markers), subscripts and code are not looked in.

### The list of abbreviations

[`abbreviations.tsv`](abbreviations.tsv) is read from `main` once per tab, like the other lists.
One line per meaning, so an abbreviation with ten meanings is ten lines:

```
abbreviation <TAB> meaning <TAB> slug of the article the meaning links to <TAB> page (a-z, misc)
```

It is the 27 pages of the Radiopaedia list, read in British spelling. radiopaedia.org answers curl
and node with a bot check, so [`tools/abbreviations.browser.js`](tools/abbreviations.browser.js)
runs in the browser: open any page on radiopaedia.org, paste the file into the console, and wait
about three minutes. It fetches one page every six seconds and then saves `abbreviations.tsv`
(or, if the browser will not save it, `copy(__abbreviations)` puts it on the clipboard). Replace
the file in the repository with it and commit.

The console also lists the entries it could not read, which are mistakes on the Radiopaedia pages.
They are left out until the page is fixed and the tool is run again.

`node tools/check-abbreviations.js` runs the matcher, read out of the userscript, on seventeen
cases against the file.

---

## How it works

<details>
<summary><strong>Where the findings come from</strong></summary>

<br>

One `GET`, no key, JSON back. The `article` parameter takes a slug, an rID, or a whole
Radiopaedia URL:

```text
GET https://radiopaedia.work/api/v1/lint?article=pneumothorax
```

Two other parameters exist. `cache=refresh` has the linter read the article from Radiopaedia again
instead of answering from its copy, and is what the `↻` sends. `type` names the article type to
check the headings against, instead of letting the linter work it out from the headings themselves
— the script does not send it, and [why not](#the-type-parameter-and-why-it-is-not-sent) is below.

```jsonc
{
  "slug": "pneumothorax",
  "article_type": "general",
  "counts": { "error": 3, "warning": 12, "suggestion": 5 },
  "lints": [
    {
      "condition": "Radiopaedia.OxfordComma",   // the check → "Oxford Comma"
      "severity":  "suggestion",                // the colour
      "message":   "Use the Oxford comma in …", // the note beside the highlight
      "trimmed":   "Presentation is variable…", // the line as plain text → what is searched for
      "matched":   "deterioration, hypoxaemia and circulatory",   // → what is lit
      "line": 12,
      "position": 276                           // → which copy of it along that line
    }
  ]
}
```

`fromApi()` turns one entry into one finding, and that is the whole reading of the answer: seven
fields, named. Up to v1.4.2 there was no API and the findings had to be scraped out of the
linter's [rendered page](https://radiopaedia.work/lint/linter?slug=pneumothorax) — same findings,
but read through Tailwind classes that were never meant as an interface, at 400 kB and ~1.9 s a
click instead of 14 kB and ~0.6 s.

That page now wants a login, so the API is not merely the better interface, it is the only one
left. The script wants the findings one at a time anyway, in article order, with the offending
words marked — which is what the API gives.

<h4 id="the-type-parameter-and-why-it-is-not-sent">The <code>type</code> parameter, and why it is not sent</h4>

`type` overrides the type the linter detects, and only the heading checks read it — the prose rules
run the same either way. Sending it can only help if you know the type better than the linter does,
and the linter works it out from the article's own headings, which is better evidence than anything
this script has. Measured on `brachial-plexus`:

| sent | `article_type` back | findings |
|---|---|---|
| nothing | `anatomy_general` | 16 |
| `type=general` | `general` | 18 — two heading warnings that are wrong |
| `type=anatomy_general` | `anatomy_general` | 16, identical to sending nothing |
| `type=bogus_xyz` | `bogus_xyz` | 16, identical again |

So a wrong type invents findings, a right one changes nothing, and a type the linter does not know
is ignored for the checks but echoed back in `article_type` as though it had been accepted. There
is one case where the script does know better — the kind of article *you* picked in the rail, which
`profileFor()` already prefers over `article_type`. Carrying that choice back to the linter would
make its heading findings agree with the sections listed in the margin, which today they need not.
That wants a profile → type map in `article-structure.json`, which has the reverse of it for two
types out of twenty, and nine of the script's profiles (`sign`, `device`, `comparison`, `mnemonic`,
`summary`, `anatomy-muscle`, `anatomy-joint`, `anatomy-space`, `other`) have no type to map to.

</details>

<details>
<summary><strong>The highlight never touches the text</strong></summary>

<br>

The highlight is a layer of rectangles laid over the page, drawn from the `getClientRects()` of
the ranges and redrawn on every scroll. **Not a single tag goes into the editor content.**
Wrapping the snippets in `<mark>` would have been simpler and would have published those `<mark>`
elements inside the article the first time you hit save.

<kbd>f</kbd> is the one thing that does write to the editor, and it writes characters rather than
tags: the smallest edit that applies the rule, through the editor's own insert command, on the
finding you are standing on and only when you press it. [The ones with one right
answer](#the-ones-with-one-right-answer) says what it will and will not touch.

One box per line of text, though, not one per rectangle: a range is cut wherever it crosses a
tag, so a phrase with a link in the middle comes back in three pieces, and three outlined boxes
side by side read as three findings with borders running through the words. Rectangles sharing a
line are merged into one; a phrase that wraps keeps one box per line, which is what it looks
like.

</details>

<details>
<summary><strong>The anchor is the snippet, not the line</strong></summary>

<br>

`line:column` shifts the moment anyone adds a paragraph above, and the editor's lines are not the
linter's lines anyway. So the quoted snippet is searched for in the text instead — ignoring
spacing, case, curly quotes, and **zero-width spaces**, which Radiopaedia articles are full of.
The linter quotes the "Radiographic features" heading with a U+200B stuck to the front, and `\s`
in JavaScript does not cover that character: one invisible thing, and the snippet is never found.

Once the snippet is located, the highlight tightens onto the offending words themselves — the API
names them in `matched`, and `position` says which copy of them along the line, so on a sentence
with six commas in it the sixth is the one that lights up.

**Reference markers are not prose.** The commas inside `<sup>2,4,6,11,12</sup>` are commas on the
page and nothing else, and they are skipped when counting and when choosing what to light. Where
the linter's own position lands inside one — *"more than 5 commas in a single sentence"* is
reported against a comma of the citation — nothing is narrowed at all and the whole sentence
stays lit, which is what the message is about anyway. A rule that really is about citations, like
the spacing before one, still gets its highlight: those are skipped only while there is prose to
prefer.

**Where the fix is a character that is not there yet**, a highlight cannot say it. *"Use the
Oxford comma in 'patchy, reticulonodular or mixed'"* lights the phrase, and the phrase is not the
answer — the answer is one point inside it. Where **Fix** can write it, that point gets the green
rule and tag described above. Where it cannot, the finding gets a caret drawn between the two
characters the comma belongs between, with the comma itself hanging under it. Either way the note
prints the phrase the way it should read:

```text
patchy, reticulonodular, or mixed
``` One lit acronym is worth more than a
paragraph washed in colour. On the `epilepsy` article that is 11 findings out of 11 anchored, all
11 narrowed to the exact words; across `pneumothorax`, `meningioma`, `appendicitis`,
`glioblastoma-idh-wildtype` and `striatocapsular-infarct`, 148 out of 148 anchored and 146
narrowed — the two that stay wide are `<strong> </strong>`, an empty bold tag, which is nothing
to point at once the markup is gone.

</details>

<details>
<summary><strong>"Done" is a word you say</strong></summary>

<br>

The linter lints the **published** article, not what is sitting in your form: the findings are a
snapshot of how things were before you started, and they do not recompute while you fix them.
What can be checked for free is checked — the moment a snippet can no longer be found in the
text, its finding closes itself, which is also how you see that a fix landed. <kbd>u</kbd>
reopens it.

**Closing it does not move you.** The note stays on the paragraph you are working on, turns green
and says *✓ fixed*; the highlight goes, the count drops, and nothing scrolls. Going to the next
finding is a key you press — <kbd>Alt</kbd> + <kbd>j</kbd> while you are typing — never something
your typing does to you.

Verdicts are **not kept**: close the tab and they are gone. That is deliberate rather than
missing. This button is for the short loop — *"I am on this article, show me what is wrong with
it"* — and a second memory of verdicts that never talks to the first one is worse than one.

</details>

<details>
<summary><strong>One request here is one request there</strong></summary>

<br>

The linter reads the article from Radiopaedia on your behalf, so a request to the API is a
request to them. Since the button colours itself on load, that is now one request per article
page you open rather than one per click — a real change, and the reason for every guard listed
[above](#the-colour-of-the-button): the article page only, a visible tab only, one answer per
article per session, no retry.

Everything downstream still reads that one answer. The edit page finds it in `sessionStorage`
instead of asking again, and so does the check that happens before the jump to the editor: the
article page asks, everything after it remembers.

The API itself is unauthenticated and rate-limited at 60 requests a minute — a number a person
reading articles will never come near, and a number a loop would reach in seconds.

> [!WARNING]
> Please do not wrap this in anything that clicks by itself.

</details>

---

## Troubleshooting

| Symptom | Likely cause | Fix |
| :-- | :-- | :-- |
| No button, and no `[Radiopaedia Lint] active` line in the console | The script is not running | Chrome/Edge: turn on **Allow user scripts** for Tampermonkey (step 3 above) |
| Button is there, no findings come back | The API's field names changed, or it is answering an error | See *What can break it* below |
| Findings come back, nothing is highlighted | A different editor, or a snippet that cannot be found in the text | See `EDITOR_SELECTORS` below |
| *"Article not found"*, or *"nothing in it to lint"* | The API's own answer (404 / 422) for that article | Check the slug in the URL; a stub with no text has nothing to lint |
| *"Cloudflare bot check"* | radiopaedia.work wants a human first | Open [radiopaedia.work](https://radiopaedia.work/) in a tab, clear the check, click again |
| No chips in the margin | No lint answer for that article yet | Turn **auto** on, or click **Lint** — the rail rides on that answer and asks for nothing of its own |
| No chips, and the linter has answered | Nothing required is missing, or the article is a kind Radiopaedia asks nothing of | Signs, devices, comparisons and biographies have no required sections; that is Radiopaedia's doing |
| The wrong sections are being asked for | The kind of article was guessed wrong | Change it in the menu in the rail header; it is remembered for that article |
| Chips are thin coloured tabs | The window is too narrow for words in the margin | Widen it past ~1250px, or read the headings from the tooltips |
| Fewer chips than the count says | Their headings are off screen | `↕ N above, M below` in the header says which way to scroll; the count badge's tooltip lists them all |
| `⇅` in the header | Some sections are not in the canon's order | The placements are approximate on that article; the linter reports the wrong-parent half of it separately |
| Only two or three chips, and you wanted more | Optional headings are hidden by default | `+ show N optional` in the header; it stays on |

<details>
<summary><strong>What can break it</strong></summary>

<br>

**The API's field names.** `fromApi()` reads `lints[]` and, in each entry, `condition`,
`severity`, `message`, `trimmed`, `matched`, `line` and `position`. A renamed field is what would
stop it — where the previous versions read the findings off the linter's HTML page, through
Tailwind classes that were never an API, and a new stylesheet was enough to break them silently.

**The editor selectors**, in `EDITOR_SELECTORS` near the top: TinyMCE in an iframe and plain
contenteditables are covered. A different editor gets added there.

**How Radiopaedia renders a heading.** The rail reads the article's sections off the page, and
the page spells an editor *Heading 1* as `<h4 class="section-title">`, a *Heading 2* as `<h5>`, a
*Heading 3* as `<h6>` — the page's own `<h1>` is the article title and its `<h2>`s belong to the
furniture (the "On this page" panel, References, Promoted articles). That mapping is
`ARTICLE_BODY`, `SECTION_SEL` and `TAG_LEVEL`, and if Radiopaedia ever changes the tags the rail
finds no sections at all and shows every required heading as missing — loudly wrong rather than
quietly, which is the way round it should be.

**`article_type`.** Drop that field from the lint answer and the rail stops guessing anatomy
correctly; it does not stop, it gets worse, which is harder to notice. It is read in one place,
in `findingsFor`.

**The title**, which has broken it once already. Signed in, the page carries two `h1` elements,
and the one belonging to the user menu (`media-heading user-menu-name`, zero by zero) comes first
in the document. `querySelector` with a list of selectors returns the first matching *element*,
not the first matching *selector*, so the button was being mounted inside something invisible —
and signed out, where that `h1` does not exist, everything looked fine. `visibleTitle()` now
skips anything that takes up no room, and after mounting, the button's own rectangle is measured:
if it comes back zero, it moves to the top right corner. An ugly button you can see beats a
well-placed one you cannot.

</details>

---

## License

[MIT](LICENSE) © Giorgio Maria Agazzi

Not affiliated with Radiopaedia.org. The linting itself is done by
[radiopaedia.work](https://radiopaedia.work/); this script is the button, the highlighting and
the walk-through.
