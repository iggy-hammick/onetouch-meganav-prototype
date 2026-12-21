# OneTouch meganav prototype

A prototype of the OneTouch website's main navigation and footer only (no page content). Plain HTML/CSS with a small script; open `index.html` in a browser (it opens on the Recommended version), no build step.

Both prototype versions live in this one folder. The **Recommended** (Version 2) and **Alternate** (Version 1) links in the footer, next to Cookie settings, move between them; the one you are on is underlined.

| | Recommended (Version 2) | Alternate (Version 1) |
|---|---|---|
| Page | `index.html` | `index-alt.html` |
| Styles | `styles.css` | `styles-alt.css` |
| Menu content and behaviour | `script.js` | `script-alt.js` |
| Sitemap (linked from the footer) | `sitemap.html` | `sitemap-alt.html` |

`logo.svg` is shared by both sitemaps.

## Product pages (Recommended only)

One page per product: `cms/`, `trix/` and `lief/`.

- **Hero:** 600px, with an eyebrow (the product name), a benefit-led H1 and a lorem ipsum subtitle, then a purple bar along the bottom: the product name on the left, the sub-navigation on the right. The bar sticks to the top of the window as you scroll down.
- **Sub-navigation:** Overview, Features, Solutions, Customer stories, Pricing. OneTouch CMS and Lief also have Switching, before Pricing. On Tri.x, Our experts (`#our-experts`) takes the place of Solutions. Both are set per product in `build-pages.py`.
- **Content below the bar:** the hero and bar stay the same; the sub-navigation swaps the section underneath without leaving the page. The URL hash names the section, for example `cms/#overview`, `cms/#features`, `cms/#solutions`, `cms/#customer-stories`, `cms/#pricing`. Overview is the product's landing section: it shows when the page opens with no hash. The section showing is underlined in the bar, and the browser's back and forward buttons move between sections. Switching section while scrolled down brings the new section's top up to just under the bar. This is handled at the end of `script.js`.
- **Colours:** OneTouch CMS and Tri.x use OneTouch purple. Lief uses the greens from lief.care (hero, eyebrow, bar, headings and placeholder boxes), set as `.theme-lief` at the end of `styles.css` and switched on per product in `build-pages.py`.
- **Lief logo:** on the Lief page only, the Lief logo (`img/lief-logo.png`) sits beside the OneTouch logo in the header, with a thin divider. Added by `build-pages.py`.
- **Section content (placeholder):** a headline and two paragraphs, then three rows of text on the left and a grey box on the right, so there is enough to scroll.
- The menu links come from `PAGES` in `script.js`, matched by product name. Tri.x appears under both Adult care and Children’s care, and both go to `trix/`. The footer's OneTouch CMS, Lief and Tri.x links point at the product pages too.
- `cms.html`, `trix.html` and `lief.html` only redirect old links to the new folders.
- Opened from disk rather than online, folder links go to the folder's `index.html` (also handled in `script.js`).

**These pages are generated.** Their header and footer are copies of `index.html`. After changing the header or footer, or the product headlines, run:

```
python3 build-pages.py
```

Product names, headlines and sections are listed at the top of `build-pages.py`. Hero, sub-navigation and section styles are at the end of `styles.css` (`.phero`, `.subnav`, `.ppanel`).

## What Recommended (Version 2) changes

Version 2 applies client feedback and the labels from the "OneTouch nav terminology keyword evidence" sheet (Dec 2026):

- UK dropdowns: Adult care, Children's care, Who we are, Resources.
- Ireland and Australia: one care dropdown, "Our care platform". Its "Who we work with" list starts with Home care (Ireland) or Aged care & disability (Australia).
- A thin top bar with "Already a OneTouch customer? Sign in", Support and the country selector.
- A 12-column layout grid. Press **G** to show or hide it.

## Prototype notes in the dropdowns (Recommended only)

A small "?" next to the **Platform**, **Products** (Children’s care), **Who we work with** and **How we help** column headings, and next to **Pricing** in the top nav, explains the thinking behind that section. It shows on hover or keyboard focus, wherever those headings appear in the desktop dropdowns (UK, Ireland and Australia). It is hidden in the mobile menu. The wording is in `TIPS` in `script.js`, matched by heading text, so adding a note to another heading is one line there.

## Where the content lives (in each script)

- **`C`**: country-specific items for UK, Ireland and Australia.
- **`M`**: the dropdowns, built with `col(heading, items)` (and `plist(heading, items)` in Version 2).

## Design rules

- Inter throughout
- Straight edges, no rounded corners
- Clean and pared back
- OneTouch purple `#5a3fe0`

Merged on 21 December 2026 from the separate `onetouch-meganav-v2` (Version 1) and `onetouch-meganav-v3` (Version 2) folders, which were left as they were.
