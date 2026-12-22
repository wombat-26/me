# Matthias Eckardt – Senior Technical Writer, Munich

[![CV](https://img.shields.io/badge/CV-English-1f3a68?style=for-the-badge)](https://quelltext-klartext.de/me/cv-english.html)
[![Lebenslauf](https://img.shields.io/badge/Lebenslauf-Deutsch-1f3a68?style=for-the-badge)](https://quelltext-klartext.de/me/)
[![Portfolio](https://img.shields.io/badge/Portfolio-Writing%20samples-1f3a68?style=for-the-badge)](https://quelltext-klartext.de/me/portfolio-page.html)
[![Website](https://img.shields.io/badge/Website-quelltext--klartext.de-1f3a68?style=for-the-badge)](https://quelltext-klartext.de)

CV, portfolio and blog of a senior technical writer with more than 12 years in software documentation.
Available at short notice for a permanent position.

This repository is the `/me/` part of [quelltext-klartext.de](https://quelltext-klartext.de) (DE/EN).
The main website, with projects, FAQs and contact, lives in
[wombat-26.github.io](https://github.com/wombat-26/wombat-26.github.io).

## Pages

| Page | English | German |
|------|---------|--------|
| CV | [cv-english.html](https://quelltext-klartext.de/me/cv-english.html) | [Lebenslauf](https://quelltext-klartext.de/me/) |
| Portfolio | [Writing samples and software projects](https://quelltext-klartext.de/me/portfolio-page.html) | [Arbeitsproben](https://quelltext-klartext.de/me/arbeitsproben.html) |
| Blog, December 2026 | [Your docs have a new reader: what companies need from technical writers in 2027](https://quelltext-klartext.de/me/blog/software-documentation-2027-en.html) | [Ihre Doku hat einen neuen Leser](https://quelltext-klartext.de/me/blog/softwaredokumentation-2027.html) |
| Blog, September 2026 | [manni: When docs have to prove they're still right](https://quelltext-klartext.de/me/blog/manni-blog-post-en.html) | [manni: Wenn die Doku beweisen muss, dass sie noch stimmt](https://quelltext-klartext.de/me/blog/manni-blogbeitrag-v3.html) |

Old addresses below `wombat-26.github.io/resume/` redirect to these pages.

## Focus

- Software and API documentation, developer docs
- Docs-as-code with AsciiDoc and Markdown, builds and checks in CI/CD
- Structure for large documentation sets, migrations from MadCap Flare
  ([MadCap Converter](https://github.com/wombat-26/madcap-converter))
- UX copy reviews in the product team, localization
- Documentation that AI assistants can read

## How the pages are built

- Static HTML for the CVs and the portfolio, Markdown posts rendered by GitHub Pages (Jekyll) with
  `_layouts/post.html`
- Fonts served from this repository (`fonts/`, licenses included), nothing loaded from Google
- Contact details are not in the source as plain text; `contact.js` assembles them in the browser
- Schema.org JSON-LD (Person, BlogPosting), Open Graph cards, canonical addresses on quelltext-klartext.de,
  `sitemap.xml` for these pages
- Print layout for the CVs

## Repository structure

```text
index.html            German CV
cv-english.html       English CV
portfolio-page.html   writing samples and software projects (English)
arbeitsproben.html    the same in German
blog/                 posts (Markdown, German and English)
_layouts/post.html    layout of the posts
site-nav.css          navigation shared with the main website
post.css              post styles
contact.js            assembles the contact details
fonts/                local web fonts with licenses
sitemap.xml           sitemap of /me/
```
