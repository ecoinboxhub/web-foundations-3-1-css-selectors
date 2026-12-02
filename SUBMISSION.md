# CSS Assignment Submission
Name: Ibrahim
Assignment number: 3.1 — Style an HTML Page and Prove Your Selectors
GitHub repository URL: https://github.com/ecoinboxhub/web-foundations-3-1-css-selectors
Live preview URL: https://ecoinboxhub.github.io/web-foundations-3-1-css-selectors/
Compulsory platform: X (assignment 3.1 requirement). Note: the course Social Posting Policy also asks for one public post on each of X, LinkedIn, Instagram, Facebook and TikTok plus two final launch posts; only X is graded for THIS assignment.
Direct social post URL: PENDING — I cannot post to X from this environment (no X credentials / no X tool). Ready-to-post draft + images below; student publishes and pastes the DIRECT post URL here. Public X account acceptable; no personal identification required. Provided X accounts: https://x.com/ecoinboxhub , https://x.com/profgospelinc (suggested for this project: @ecoinboxhub). Other provided accounts: LinkedIn https://www.linkedin.com/company/eco-inbox-hub , Instagram https://www.instagram.com/ecoinboxhub , TikTok https://www.tiktok.com/@ecoinboxhub . NOTE: account profile URLs are NOT post URLs; a DIRECT post URL is still required.

## What I built

A page from my Module 02 HTML work (DiGiHub Tech Solutions home page, originally plain HTML) transformed into a presentable single page with a **single external `style.css`** (no inline styles, no JavaScript). Styled: page **background**, **headings** (h1–h4), **body text**, **lists** (nav, unordered, ordered, nested, product list), **links** (`:link`, `:visited`, `:hover`, `:focus-visible`, `a[aria-current]`), **images** (`max-width: 100%`, `height: auto`, borders, figures), **buttons** (base, `:hover`, `:active`, `:focus-visible`, `:disabled`), and **overall spacing** (margins, padding, `max-width`, section rhythm, `:root` spacing scale). Responsive (`@media max-width`, `auto-fit` grid) and `prefers-reduced-motion` supported.

**Products section** (`#products`): three products — **Laptop**, **Keyboard**, **Mouse** — one **featured** product (Laptop), one **disabled** button (Mouse). Required selectors written in `style.css` and listed in `ANSWERS.md`:

- all products `.product-list .product`
- titles `.product .product-title`
- prices `.product .product-price`
- featured product `.product.featured`
- featured product's button `.product.featured button`
- disabled button `button:disabled`
- first item `.product-list > .product:first-child`
- last item `.product-list > .product:last-child`
- hovered buttons `button:hover`
- title first letters `.product-title::first-letter`

No unnecessary classes were added solely to avoid learning selectors.

**Deliverables:** `index.html`, `style.css`, `ANSWERS.md`, `screenshots/before.png`, `screenshots/after.png`, `evidence/css-diner-completion.png`, `evidence/css-diner-progress.json`, this `SUBMISSION.md`, GitHub repository, live preview, (X post pending).

**CSS Diner:** completed https://flukeout.github.io/ — all 32 levels; final "You did it! You rock at CSS." Evidence + script in `evidence/`. Short explanation of element / class / ID / descendant / child / pseudo-class selectors in `ANSWERS.md`.

## What I learned (at least three points)

1. **Selectors, not classes, do the targeting.** `:first-child`, `:last-child`, `:disabled`, `:hover`, `::first-letter`, descendant vs child (`A B` vs `A > B`), element vs class vs ID — adding a `.first`/`.last`/`.featured-...` class just to skip learning a selector defeats the purpose. Semantic classes like `.product` / `.featured` are fine; dodging classes are not.
2. **An external stylesheet keeps HTML clean.** One `<link rel="stylesheet">`, zero inline styles; structure and presentation separate, so the same HTML is portable and the CSS is reviewable in one place.
3. **Cascade, specificity and inheritance.** `body` styles inherit to children; `#id` beats `.class` beats element; order breaks ties; `button:hover` + `.product.featured button:hover` need care; `button:disabled` must override `button:hover`. Verify with computed styles, not just visual glances.
4. **Accessible interaction states matter.** `:focus-visible`, `:disabled`, `aria-current`, `prefers-reduced-motion`, and real `<button>` semantics make a styled page still usable; `disabled` must use the attribute, not just a class.
5. **`::first-letter` and pseudo-elements vs pseudo-classes.** `:hover`/`:disabled`/`:first-child` match element state/position; `::first-letter`/`::before`/`::after` target a piece generated from the element.

## Biggest problem and how I fixed it

Two recurring issues:

1. **Live preview / GitHub Pages path.** Case-sensitive filenames, relative `images/`/`media/` paths, and the `&` in the local folder name break links. Fixed by keeping a clean repo root, consistent lowercase filenames, and verifying every image loads (programmatic check: no failed requests; all `naturalWidth > 0`).
2. **Selector correctness.** Verified not by eye but by querying `document.querySelectorAll(...)` and reading `getComputedStyle`, `::first-letter`, and `:hover` results; cross-checked against CSS Diner. The first automated CSS Diner run hit a race (entering before `loadLevel()`'s 1000 ms delay); fixed by waiting for `currentLevel` **and** the level to render before submitting, after which all 32 levels passed on the game's own checks.

## Evidence

- Screenshots: `screenshots/before.png`, `screenshots/after.png`. X post (pending user publication) must show before-and-after screenshots.
- Required exercise/game proof: `evidence/css-diner-completion.png`, `evidence/css-diner-progress.json`, `evidence/css-diner-automation.mjs`.
- Relevant report file: `ANSWERS.md`, this `SUBMISSION.md`, `README.md`.

## Ready-to-post X draft (student publishes; paste direct post URL above)

Attach `screenshots/before.png` and `screenshots/after.png` (before = original Module 02 HTML, after = styled with external CSS).

Text:
> Assignment 3.1 (Module 03, Web & Developer Foundations): transformed my Module 02 HTML page into a presentable site with a single external `style.css`. Added a products section (Laptop, Keyboard, Mouse), a featured product, a disabled button, and selectors for :first-child / :last-child / :hover / :disabled / ::first-letter. Completed CSS Diner 32/32. Work: https://ecoinboxhub.github.io/web-foundations-3-1-css-selectors/  Repo: https://github.com/ecoinboxhub/web-foundations-3-1-css-selectors
>
> Three things I learned:
> 1) Selectors, not extra classes, should do targeting (:first-child, :last-child, :disabled, :hover, ::first-letter; descendant `A B` vs child `A > B`; element vs class vs ID).
> 2) External stylesheet + no inline styles keeps HTML clean; cascade + specificity decides what wins.
> 3) Real `<button>`, `disabled`, `:focus-visible`, `aria-current` and `prefers-reduced-motion` keep a styled page accessible.

No passwords, API keys, private addresses, personal phone numbers or third-party data. Original work; publicly viewable.
