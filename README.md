# DiGiHub Tech Solutions — Module 03 Assignment 3.1

**Assignment 3.1 — Style an HTML Page and Prove Your Selectors.** A page from my Module 02 HTML work (DiGiHub Tech Solutions home page) transformed into a presentable site with a single external stylesheet.

## Run it

Open `index.html` in a browser. No build step, no JavaScript, no frameworks. `style.css` is linked externally.

## Files

| File | Purpose |
|---|---|
| `index.html` | Transformed home page; links `style.css`; includes the products section. |
| `style.css` | External stylesheet: background, headings, body text, lists, links, images, buttons, spacing, responsive + reduced-motion. |
| `ANSWERS.md` | Selector answers + explanation of element / class / ID / descendant / child / pseudo-class selectors + CSS Diner notes. |
| `SUBMISSION.md` | Course submission template. |
| `screenshots/before.png` | Before (original Module 02 HTML, unstyled). |
| `screenshots/after.png` | After (styled). |
| `evidence/css-diner-completion.png` | CSS Diner completion screenshot (32/32). |
| `evidence/css-diner-progress.json` | Saved game progress. |
| `evidence/css-diner-automation.mjs` | Playwright script used to complete CSS Diner. |
| `images/` | Site images + `laptop.svg`, `keyboard.svg`, `mouse.svg`. |
| `about.html`, `services.html`, `blog.html`, `contact.html`, `pages/application.html` | Original Module 02 pages, kept for working navigation. |

## Products (Assignment requirement)

`<section id="products">` with three products — **Laptop**, **Keyboard**, **Mouse** — one **featured** product (Laptop) and one **disabled** button (Mouse, `Sold out`). See `ANSWERS.md` for every required selector.

## Notes

- No inline `style` attributes; styling is entirely in `style.css`.
- No extra classes added solely to avoid learning selectors.
