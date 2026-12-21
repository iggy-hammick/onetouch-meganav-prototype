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

`cms.html`, `trix.html` and `lief.html` show what a product page with its own sub-navigation would look like. Each has a 600px hero with an eyebrow (the product name), a benefit-led H1 and a lorem ipsum subtitle, then a purple bar along the bottom with the sub-navigation (Features, Solutions, Customer stories, Pricing; these don't go anywhere yet).

- The menu links come from `PAGES` in `script.js`, matched by product name. Tri.x appears under both Adult care and Children’s care, and both go to `trix.html`.
- The footer's OneTouch CMS, Lief and Tri.x links point at the pages too.
- Each product page is a copy of `index.html` with the hero added, so a change to the header or footer needs making in all four files.
- Hero and sub-navigation styles are at the end of `styles.css` (`.phero`, `.subnav`).

Each sitemap mirrors its version's menus, so update the pair together when the nav changes.

## What Recommended (Version 2) changes

Version 2 applies client feedback and the labels from the "OneTouch nav terminology keyword evidence" sheet (Dec 2026):

- UK dropdowns: Adult care, Children's care, Who we are, Resources.
- Ireland and Australia: one care dropdown, "Our care platform". Its "Who we work with" list starts with Home care (Ireland) or Aged care & disability (Australia).
- A thin top bar with "Already a OneTouch customer? Sign in", Support and the country selector.
- A 12-column layout grid. Press **G** to show or hide it.

## Where the content lives (in each script)

- **`C`**: country-specific items for UK, Ireland and Australia.
- **`M`**: the dropdowns, built with `col(heading, items)` (and `plist(heading, items)` in Version 2).

## Design rules

- Inter throughout
- Straight edges, no rounded corners
- Clean and pared back
- OneTouch purple `#5a3fe0`

Merged on 21 December 2026 from the separate `onetouch-meganav-v2` (Version 1) and `onetouch-meganav-v3` (Version 2) folders, which were left as they were.
