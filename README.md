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

Each product has its own folder, so the URLs show the page hierarchy:

| | OneTouch CMS | Tri.x | Lief |
|---|---|---|---|
| Product page | `cms/` | `trix/` | `lief/` |
| Features | `cms/features/` | `trix/features/` | `lief/features/` |
| Solutions | `cms/solutions/` | `trix/solutions/` | `lief/solutions/` |
| Customer stories | `cms/customer-stories/` | `trix/customer-stories/` | `lief/customer-stories/` |
| Pricing | `cms/pricing/` | `trix/pricing/` | `lief/pricing/` |

- **Product page:** a 600px hero with an eyebrow (the product name), a benefit-led H1 and a lorem ipsum subtitle, then a purple bar along the bottom with the sub-navigation.
- **Subpages:** a 400px hero with a breadcrumb (product name / section, the product name links back) and a headline such as "OneTouch CMS features". The current page is underlined in the sub-navigation.
- The menu links come from `PAGES` in `script.js`, matched by product name. Tri.x appears under both Adult care and Children’s care, and both go to `trix/`. The footer's OneTouch CMS, Lief and Tri.x links point at the product pages too.
- `cms.html`, `trix.html` and `lief.html` only redirect old links to the new folders.
- Opened from disk rather than online, folder links go to the folder's `index.html` (handled at the end of `script.js`).

**These pages are generated.** Their header and footer are copies of `index.html`. After changing the header or footer, or the product headlines, run:

```
python3 build-pages.py
```

Product names, headlines and sections are listed at the top of `build-pages.py`. Hero and sub-navigation styles are at the end of `styles.css` (`.phero`, `.subnav`).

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
