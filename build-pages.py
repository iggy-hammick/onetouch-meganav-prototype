#!/usr/bin/env python3
"""Builds the product pages and their subpages from index.html.

Run from this folder after changing the header or footer in index.html:

    python3 build-pages.py

It writes:
  cms/index.html, trix/index.html, lief/index.html        product pages (600px hero + sub-navigation)
  <product>/<section>/index.html                          12 subpages: features, solutions, customer-stories, pricing
  cms.html, trix.html, lief.html                          redirects from the old product page addresses
"""
from pathlib import Path

HERE = Path(__file__).resolve().parent
LOREM = ("Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et "
         "dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip "
         "ex ea commodo consequat.")

PRODUCTS = [
    # folder, product name, benefit-led H1
    ("cms", "OneTouch CMS", "Spend less time on paperwork and more time on care"),
    ("trix", "Tri.x", "Keep every procedure current, without the chasing"),
    ("lief", "Lief", "Give every child a record that tells their whole story"),
]
SECTIONS = [
    # folder, sub-navigation label, headline word
    ("features", "Features", "features"),
    ("solutions", "Solutions", "solutions"),
    ("customer-stories", "Customer stories", "customer stories"),
    ("pricing", "Pricing", "pricing"),
]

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
    for folder, _, _ in PRODUCTS:
        s = must_replace(s, f'href="{folder}/"', f'href="{root}{folder}/"')
    s = must_replace(s, '<div class="shade" id="shade"></div>', '<div class="shade" id="shade"></div>\n\n' + main_html)
    return s

def subnav(name, prefix, current=None):
    cur = ' aria-current="page"'
    items = "\n".join(
        f'        <li><a href="{prefix}{slug}/"{cur if slug == current else ""}>{label}</a></li>'
        for slug, label, _ in SECTIONS)
    return f'''    <nav class="subnav" aria-label="{name}">
      <ul>
{items}
      </ul>
    </nav>'''

def product_main(name, h1):
    return f'''<!-- Product page hero: eyebrow (product name), benefit-led H1 and subtitle, then the product sub-navigation in a bar along the bottom -->
<main>
  <section class="phero" aria-labelledby="ph-title">
    <div class="phero-in">
      <div class="phero-tx">
        <p class="eyebrow">{name}</p>
        <h1 id="ph-title">{h1}</h1>
        <p class="sub">{LOREM}</p>
      </div>
    </div>
{subnav(name, "")}
  </section>
</main>'''

def section_main(name, label, word, slug):
    return f'''<!-- Product subpage hero: breadcrumb eyebrow back to the product page, the headline, then the product sub-navigation with this page underlined -->
<main>
  <section class="phero phero-sm" aria-labelledby="ph-title">
    <div class="phero-in">
      <div class="phero-tx">
        <p class="eyebrow"><a href="../">{name}</a><span class="crumb-sep" aria-hidden="true">/</span>{label}</p>
        <h1 id="ph-title">{name} {word}</h1>
      </div>
    </div>
{subnav(name, "../", slug)}
  </section>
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
    for folder, name, h1 in PRODUCTS:
        write(f"{folder}/index.html", page(template, "../", name, product_main(name, h1)))
        for slug, label, word in SECTIONS:
            write(f"{folder}/{slug}/index.html",
                  page(template, "../../", f"{label} | {name}", section_main(name, label, word, slug)))
        write(f"{folder}.html", redirect(f"{folder}/index.html"))

if __name__ == "__main__":
    main()
