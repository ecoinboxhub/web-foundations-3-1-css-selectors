# Assignment 3.1 — Selector Answers

Module: Web & Developer Foundations, Module 03 — CSS and selectors
Page styled: `index.html` (transformed from my Module 02 HTML work, DiGiHub Tech Solutions home page)
Stylesheet: external `style.css`, linked with `<link rel="stylesheet" href="style.css">`. No inline `style` attributes.

## Required product section

Three products in a semantic list. No classes were added only to dodge selectors; `first-child`, `last-child`, `:disabled`, `:hover` and `::first-letter` do the structural work.

```html
<section id="products" class="products" aria-labelledby="products-heading">
  <h2 id="products-heading">Products</h2>
  <ul class="product-list">
    <li class="product featured">
      <img src="images/laptop.svg" alt="Laptop" width="240" height="160">
      <h3 class="product-title">Laptop</h3>
      <p class="product-price">$899.00</p>
      <button type="button">Add to cart</button>
      <span class="badge">Featured</span>
    </li>
    <li class="product">
      <img src="images/keyboard.svg" alt="Keyboard" width="240" height="160">
      <h3 class="product-title">Keyboard</h3>
      <p class="product-price">$79.00</p>
      <button type="button">Add to cart</button>
    </li>
    <li class="product">
      <img src="images/mouse.svg" alt="Mouse" width="240" height="160">
      <h3 class="product-title">Mouse</h3>
      <p class="product-price">$29.00</p>
      <button type="button" disabled>Sold out</button>
    </li>
  </ul>
</section>
```

Products: **Laptop** ($899.00, featured), **Keyboard** ($79.00), **Mouse** ($29.00, disabled button).

## Selector answers (as used in `style.css`)

| Required target | Selector | Notes |
|---|---|---|
| All products | `.product-list .product` | Every `<li class="product">` inside `.product-list`. Also valid: `.product-list > .product`, `.product-list li`. |
| Product titles | `.product .product-title` | The `<h3>`. Structural equivalent: `.product h3`. |
| Product prices | `.product .product-price` | The `<p>`. Structural equivalent: `.product p`. |
| Featured product | `.product.featured` | `<li class="product featured">`. No element name needed: `.featured`. |
| Featured product's button | `.product.featured button` | Button inside the featured `<li>`. |
| Disabled button | `button:disabled` | The `disabled` attribute on the Mouse button. |
| First item | `.product-list > .product:first-child` | Laptop. |
| Last item | `.product-list > .product:last-child` | Mouse. |
| Hovered buttons | `button:hover` | Also `button:focus-visible`, `button:active`. Featured override: `.product.featured button:hover`. |
| Title first letters | `.product-title::first-letter` | `::first-letter` pseudo-element; first letter of Laptop/Keyboard/Mouse is recoloured and enlarged. |

Other styling selectors in `style.css`: `:root`, `*`, `*::before`, `*::after`, `html`, `body`, `h1`–`h6`, `p`, `strong`, `small`, `figcaption`, `time`, `ul`, `ol`, `li`, `li:last-child`, `ul ul`, `nav ul`, `nav li`, `a`, `a:hover`, `a:visited`, `a:focus-visible`, `a[aria-current="page"]`, `h1 a`, `img`, `figure`, `figure img`, `h1 img`, `audio`, `address`, `button`, `button:hover`, `button:active`, `button:focus-visible`, `button:disabled`, `button:disabled:hover`, `section`, `article`, `aside`, `#what-we-do ol`, `#what-we-do ol li`, `footer ul`, `footer p`, `.products .product-list`, `.product-list > .product`, `.product-list > .product img`, `.product button`, `.product.featured .badge`, `#products`, plus `@media` rules.

## CSS Diner practice

Completed **CSS Diner** (https://flukeout.github.io/) — all **32 levels**, final state **"You did it! You rock at CSS."**, 32/32 levels marked completed, `currentLevel` = 32.

Evidence: `evidence/css-diner-completion.png` (screenshot), `evidence/css-diner-progress.json` (saved `localStorage` progress). The completion run was scripted with Playwright; a copy of the script is in `evidence/css-diner-automation.mjs`. The level answers come from the game itself; nothing was faked — each level advanced only after the game accepted the selector.

## Short explanation of selector types

- **Element (type) selector** — `p { }`, `h1 { }`, `button { }`. Selects every element of that tag name, anywhere in the document, regardless of class or id. Example here: `button { background-color: ... }` styles every button.
- **Class selector** — `.name { }`. Selects every element whose `class` attribute contains that token; a class can be reused on many elements and one element can have several classes. Example: `.product { }`, `.product.featured { }`. Classes are for reusable styling hooks, not for dodging structural selectors.
- **ID selector** — `#name { }`. Selects the single element with that `id`. An `id` must be unique per page; it is the strongest ordinary selector. Example: `#products { }`. Prefer classes for styling; reserve IDs for unique anchors and page structure.
- **Descendant selector** — `A B { }` (space). Selects any `B` inside `A`, at any depth. Example: `.product-list .product-title { }`, `.product.featured button { }`.
- **Child selector** — `A > B { }`. Selects `B` only when it is a **direct** child of `A`, not deeper. Example: `.product-list > .product { }`, `nav ul > li { }`. Compare `.product-list .product-title` (descendant, any depth) with `.product-list > .product` (direct child).
- **Pseudo-class selector** — `A:state { }`. Selects an element based on its state, position or relationship, not its tag/class/id. Examples: `:hover`, `:focus-visible`, `:disabled`, `:first-child`, `:last-child`, `:nth-child()`, `:first-of-type`, `:last-of-type`, `:not()`, `:empty`, attribute states like `a[aria-current="page"]`. **Pseudo-element** `::first-letter`, `::before`, `::after` targets a generated/first-letter piece of an element rather than the element itself.
