#!/usr/bin/env python3
"""Builds the product pages and their subpages from index.html.

Run from this folder after changing the header or footer in index.html:

    python3 build-pages.py

It writes:
  cms/index.html, trix/index.html, lief/index.html        product pages: 600px hero, sub-navigation bar, and one content
                                                          section per sub-navigation item (#overview, #features,
                                                          #solutions, #customer-stories, #switching on CMS and
                                                          Lief, #pricing), swapped by script.js
  cms.html, trix.html, lief.html                          redirects from the old product page addresses
"""
from pathlib import Path

HERE = Path(__file__).resolve().parent
LOREM = ("Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et "
         "dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip "
         "ex ea commodo consequat.")

PRODUCTS = [
    # folder, product name, benefit-led H1, extra sub-navigation sections (added before Pricing), colour theme (styles.css .theme-<name>; None = OneTouch purple)
    ("cms", "OneTouch CMS", "Spend less time on paperwork and more time on care", ["switching"], None),
    ("trix", "Tri.x", "Keep every procedure current, without the chasing", [], None),
    ("lief", "Lief", "Give every child a record that tells their whole story", ["switching"], "lief"),
]
SECTIONS = [
    # URL hash, sub-navigation label, section headline ({name} = the product name). Every product gets these, in this order.
    ("overview", "Overview", "{name} overview"),   # first, so it shows when the page opens with no hash
    ("features", "Features", "{name} features"),
    ("solutions", "Solutions", "{name} solutions"),
    ("customer-stories", "Customer stories", "{name} customer stories"),
    ("pricing", "Pricing", "{name} pricing"),
]
EXTRA_SECTIONS = {
    # Only for the products that list them in PRODUCTS; placed just before Pricing
    "switching": ("switching", "Switching", "{name} switching"),
}
SWAPPED_SECTIONS = {
    # Per product: a section replaced by another in the same place
    "trix": {"solutions": ("our-experts", "Our experts", "Our {name} experts")},
}
ROW_HEADINGS = ["Lorem ipsum dolor sit amet", "Consectetur adipiscing elit", "Sed do eiusmod tempor"]
LOREM_2 = ("Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. "
           "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.")

def sections_for(folder, extras):
    swaps = SWAPPED_SECTIONS.get(folder, {})
    secs = [swaps.get(s[0], s) for s in SECTIONS]
    at = [s[0] for s in secs].index("pricing")
    return secs[:at] + [EXTRA_SECTIONS[e] for e in extras] + secs[at:]

def must_replace(s, old, new):
    assert s.count(old) == 1, f"expected exactly one {old!r} in index.html"
    return s.replace(old, new)

def page(template, root, title, main_html):
    """index.html with paths made relative to `root` (e.g. "../../") and `main_html` after the header."""
    s = template
    s = must_replace(s, '<html lang="en-GB">', f'<html lang="en-GB" data-root="{root}">')
    s = must_replace(s, '<title>OneTouch meganav</title>', f'<title>{title} | OneTouch meganav</title>')
    s = must_replace(s, 'href="styles.css', f'href="{root}styles.css')
    s = must_replace(s, 'src="script.js', f'src="{root}script.js')
    s = must_replace(s, '<a class="logo" href="#"', f'<a class="logo" href="{root}index.html"')
    s = must_replace(s, '<a class="flogo" href="#"', f'<a class="flogo" href="{root}index.html"')
    s = must_replace(s, '<li class="ver"><a href="#" aria-current="page">Recommended</a></li>',
                     f'<li class="ver"><a href="{root}index.html" aria-current="page">Recommended</a></li>')
    s = must_replace(s, 'href="index-alt.html"', f'href="{root}index-alt.html"')
    s = must_replace(s, 'href="sitemap.html#uk"', f'href="{root}sitemap.html#uk"')
    for folder, *_ in PRODUCTS:
        s = must_replace(s, f'href="{folder}/"', f'href="{root}{folder}/"')
    s = must_replace(s, '<div class="shade" id="shade"></div>', '<div class="shade" id="shade"></div>\n\n' + main_html)
    return s

def subnav(name, secs):
    items = "\n".join(f'      <li><a href="#{slug}">{label}</a></li>' for slug, label, _ in secs)
    return f'''  <!-- Sub-navigation bar: sticks to the top of the window once scrolled to -->
  <nav class="subnav" aria-label="{name}">
    <span class="subnav-name">{name}</span>
    <ul>
{items}
    </ul>
  </nav>'''

def panels(name, secs):
    # One section per sub-navigation item. script.js shows the one named in the URL hash (#features etc.) and hides the rest;
    # with no hash, the first. The ids are prefixed "panel-" so following a hash link doesn't scroll the page.
    # Each: an intro (headline and copy), then three rows of placeholder text on the left and a grey box on the right.
    out = []
    for i, (slug, label, word) in enumerate(secs):
        hidden = "" if i == 0 else " hidden"
        rows = "\n".join(f'''    <div class="pp-row">
      <div class="tx">
        <h3>{h}</h3>
        <p>{LOREM}</p>
        <p>{LOREM_2}</p>
      </div>
      <div class="box" aria-hidden="true"></div>
    </div>''' for h in ROW_HEADINGS)
        out.append(f'''  <section class="ppanel" id="panel-{slug}" data-panel="{slug}" aria-labelledby="pp-{slug}"{hidden}>
    <div class="pp-intro"><div>
      <h2 id="pp-{slug}">{word.format(name=name)}</h2>
      <p class="lead">{LOREM}</p>
      <p>{LOREM_2}</p>
    </div></div>
{rows}
  </section>''')
    return "\n".join(out)

def with_sublogo(html, src, alt):
    """Header: put a product logo beside the OneTouch logo, with a thin divider (used on the Lief page)."""
    start = html.index('<a class="logo"')
    end = html.index("</a>", start) + len("</a>")
    return (html[:start] + '<div class="brand">' + html[start:end]
            + f'<span class="brand-sep" aria-hidden="true"></span><img class="sublogo" src="{src}" alt="{alt}" width="567" height="265">'
            + "</div>" + html[end:])

def product_main(name, h1, secs, theme=None):
    hashes = ", ".join("#" + s[0] for s in secs)
    cls = f' class="theme-{theme}"' if theme else ""
    return f'''<!-- Product page: the hero (eyebrow, benefit-led H1, subtitle) and the sub-navigation bar stay the same; the content below the bar changes with the sub-navigation ({hashes}) -->
<main{cls}>
  <section class="phero" aria-labelledby="ph-title">
    <div class="phero-in">
      <div class="phero-tx">
        <p class="eyebrow">{name}</p>
        <h1 id="ph-title">{h1}</h1>
        <p class="sub">{LOREM}</p>
      </div>
    </div>
  </section>
{subnav(name, secs)}
{panels(name, secs)}
</main>'''

def redirect(target):
    return f'''<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<title>Moved</title>
<meta http-equiv="refresh" content="0; url={target}">
<link rel="canonical" href="{target}">
</head>
<body><p>This page has moved to <a href="{target}">{target}</a>.</p></body>
</html>
'''

def write(rel, text):
    path = HERE / rel
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(text)
    print("wrote", rel)

def main():
    template = (HERE / "index.html").read_text()
    for folder, name, h1, extras, theme in PRODUCTS:
        html = page(template, "../", name, product_main(name, h1, sections_for(folder, extras), theme))
        if folder == "lief":
            html = with_sublogo(html, "../img/lief-logo.png", "Lief, part of OneTouch")
        write(f"{folder}/index.html", html)
        write(f"{folder}.html", redirect(f"{folder}/index.html"))

if __name__ == "__main__":
    main()
