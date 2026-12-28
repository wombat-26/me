---
title: "manni: When docs have to prove they're still right"
description: "A CLI toolkit for testable software documentation: metadata against JSON Schema, sentences against source lines, pages against axe-core."
author: Matthias Eckardt
layout: post
lang: en
about_manni: true
alternate_de: /me/blog/manni-blogbeitrag-v3.html
published_on: "2026-09-14"
published_text: "14 September 2026"
modified_on: "2026-12-28"
topics: [manni, docs-as-code, software documentation, testing documentation, JSON Schema, axe-core, accessibility, CI/CD]
summary: "manni is an open source npm package with command line tools for testable documentation. meta validates metadata against JSON Schemas, cite ties sentences in the docs to lines of source code and flags changes, a11y checks accessibility with axe-core, and key manages the key for confidential source references. The toolkit is still young and growing fast, and meta is the best place to start."
---

# When docs have to prove they're still right

> **In short:** manni is an open source npm package with command line tools for testable documentation. `meta` validates metadata against JSON Schemas, `cite` ties sentences in the docs to lines of source code and flags changes, `a11y` checks accessibility with axe-core, and `key` manages the key for confidential source references. The toolkit is still young and growing fast, and `meta` is the best place to start.

*Updated on 23 December 2026 for version 4.35. When it was published in September, this post described version 2.1 with four tools.*

Every docs-as-code pipeline I know has a blind spot. [Vale](https://vale.sh/) checks the language against a style guide. The link checker checks the links. The build checks that the page renders. [Doc Detective](https://docs.doc-detective.com/) checks that the product behaves the way the docs say it does. And none of them notices that the default fetch timeout went up from 10 to 30 seconds three sprints ago, while page 9 of the API docs still says 10.

This isn't a new problem, and it isn't just an anecdote. Software engineering research has been studying it for years as *code-comment inconsistency*. Wen et al. analysed 1.3 billion AST changes across the history of 1,500 systems and showed how rarely comments actually get updated along with the code they describe ([Wen et al. 2019](https://www.inf.usi.ch/faculty/lanza/PUBS/P/Wen2019a.pdf)). User documentation sits much further from the code than a comment right above a function. So its starting position is worse, not better.

That gap is why [manni](https://hawkeyexl.github.io/manni/) is worth a look.

## What does manni solve?

`manni` is a family of command line tools for documentation that needs to be tested. One npm package, one shared config file, one tool per job. Every call follows the same pattern:

```bash
npm install -D @hawkeyexl/manni
npx @hawkeyexl/manni meta validate docs/
```

The word after `manni` is the tool. This post covers the four that the package contained in mid-September: `meta`, `cite`, `a11y` and `key`. Nine more have joined since, [more on them below](#whats-new-since-september). Each one has its own subcommands, its own section in the docs and its own key in `manni.config.yaml` ([project overview](https://hawkeyexl.github.io/manni/)).

The project comes from Manny Silva, the developer behind [Doc Detective](https://docs.doc-detective.com/) and author of *Docs as Tests* ([Silva 2025](https://www.barnesandnoble.com/w/docs-as-tests-manny-silva/1147310716)). You can tell: every check is a CLI command with a defined exit code, built along the lines of [clig.dev](https://clig.dev/), and every check can fail a build. The package is [MIT licensed](https://github.com/hawkeyexl/manni/blob/main/LICENSE) and needs Node.js 24 or later ([README](https://github.com/hawkeyexl/manni#install)).

## meta: is the metadata there, and is it in the right format?

`manni meta` is the older member of the family. Up to version 4.13.1 it was published as `docmeta`, and it's still the same software under the new name. The old `docmeta` bin keeps working, and the old schema URLs are still served ([migration notes](https://github.com/hawkeyexl/manni#coming-from-docmeta)).

The tool reads the front matter or header of your source files and validates it against one or more [JSON Schemas](https://json-schema.org/). It checks presence and format: Is there a `type`? Is the timestamp really ISO 8601? Is the `resource` a URI? That's it. It doesn't judge your prose, check spelling or render anything ([tool overview](https://hawkeyexl.github.io/manni/meta/)).

```
✗ docs/intro.md
    (root)      must have required property 'type'         (line 1)  [google:okf:0.1]
    /timestamp  must match format "date-time"              (line 3)  [google:okf:0.1]
    (root)      must have required property 'description'  (line 1)  [manni:core:1.0.0]

1 file checked, 0 passed, 1 failed, 3 errors
```

What really stands out is the set of schemas it ships with. In version 4.35, `manni meta schemas` lists 69 entries, including several versions and strict variants of the same schemas. Besides manni's own vocabularies, they cover two different levels ([schema registry](https://hawkeyexl.github.io/manni/meta/reference/schemas/)). On the content level, you get vocabularies like the [Open Knowledge Format](https://github.com/GoogleCloudPlatform/knowledge-catalog/blob/main/okf/SPEC.md), [Diátaxis](https://diataxis.fr/), [The Good Docs Project](https://www.thegooddocsproject.dev/template) and the [Seven-Action Model](https://7act.org/). On the technical level, you get the front matter schemas of the site generators: [Hugo](https://gohugo.io/content-management/front-matter/), [Jekyll](https://jekyllrb.com/docs/front-matter/), [Docusaurus](https://docusaurus.io/docs/api/plugins/@docusaurus/plugin-content-docs#markdown-front-matter), [MkDocs Material](https://squidfunk.github.io/mkdocs-material/reference/), [Starlight](https://starlight.astro.build/reference/frontmatter/), [Antora](https://docs.antora.org/antora/latest/page/attributes/) and [Sphinx](https://www.sphinx-doc.org/en/master/usage/restructuredtext/field-lists.html).

So if you run an Antora site and want to know whether your page attributes are set consistently, you don't have to write your own schema. Supported formats are Markdown, MDX, AsciiDoc, reStructuredText, XML including [DITA](https://docs.oasis-open.org/dita/dita/v1.3/dita-v1.3-part0-overview.html) topics and maps, and HTML ([format reference](https://hawkeyexl.github.io/manni/meta/reference/formats/)).

The second command is `fill`, and it's the practical one: it asks a language model to suggest the missing fields and writes back whatever scores above a confidence threshold (0.7 by default). A suggestion also has to satisfy the subschema of its target field and keep the document valid after the merge. The provider is detected in this order: `ANTHROPIC_API_KEY`, `OPENAI_API_KEY`, a `claude` CLI, a local model. With `--local`, inference runs on your machine and a hosted provider named in the config is set aside ([fill reference](https://hawkeyexl.github.io/manni/meta/reference/cli/#meta-fill)).

If your company has a strict data egress policy, `--local` is the switch that matters. And one detail worth knowing for CI: without `--provider`, a runner that loses its API key falls back to the local model and downloads it. You get a warning, but the build doesn't turn red. So pin your provider.

## cite: the sentence and the line it stands on

`manni cite` is the part that really makes the project worth a look, and it's also the part that asks the most of you conceptually.

The idea: you tie a sentence in the docs to the source lines it's based on. A citation has two ends. One end is the claim, meaning the lines on the page plus a hash over them. The other end is the source, meaning the file, the line range, a hash and the commit it was read at ([citation reference](https://hawkeyexl.github.io/manni/cite/reference/citations/)).

```bash
npx @hawkeyexl/manni cite add docs/limits.md:9 lib/limits.ts:2 --id fetch-timeout
```

From then on, `manni cite check` checks both ends. If someone changes the timeout in the code, the run doesn't say "this page might be out of date". It says:

```
✗ docs/limits.md
    ✗ fetch-timeout   :19 current   lib/limits.ts:2 changed since d36abda, 1 commit
```

On the left is the state of the docs page, on the right the state of the source. The sentence is now on line 19, because the citation in the front matter pushed it down. It hasn't changed, but the source line has. So the finding points to exactly the line a human needs to touch: exit code 1, CI goes red, with an annotation right where it belongs ([finding states and exit codes](https://hawkeyexl.github.io/manni/cite/fix/)).

Three things decide whether a tool like this is useful or just creates alert noise:

**It runs on Git alone.** No model, no network, one hash per end. That means it's deterministic and reproducible, with no token budget and no rate limit in your pipeline. For a gate that runs on every pull request, that's not a nice extra, it's a must.

**Moved isn't changed.** If a line just got new neighbours above it, it counts as `moved`, and `manni cite update` fixes the pins. The build stays green, you only get a warning. A human only gets asked when the bytes themselves have changed. That's exactly the distinction most home-grown solutions get wrong.

**The sentence doesn't appear twice on the page.** The citation doesn't repeat the sentence in the front matter, it hashes its lines. So fixing a typo next to it doesn't trigger a false alarm. If you'd rather keep citations out of the page entirely, you can put them in a [sidecar manifest](https://hawkeyexl.github.io/manni/cite/set-up/citations-in-a-sidecar/). manni now recommends that itself: `meta validate` warns when citations sit in the front matter.

The docs are upfront about the limits: the tool doesn't judge whether the sentence was ever right, and it doesn't read the source for meaning. A `changed` is a question for a human, nothing more. The value is all in how precisely that question is framed.

## key: public docs on private code

`manni key` is the smallest tool in the family and exists for one case only: the docs are public, but the code isn't. A citation would then expose internal file paths and line numbers.

The way out is encrypted source references. `key` sets and rotates the key that `cite` uses to encrypt source paths and `meta` to encrypt individual field values ([key overview](https://hawkeyexl.github.io/manni/key/)). The citation stays checkable without revealing how your repository is structured ([Public docs, private code](https://hawkeyexl.github.io/manni/cite/set-up/public-docs-private-code/)). If your docs and code live in the same public repository anyway, you don't need this tool.

## a11y: axe-core across the whole site

`manni a11y check` takes a URL, crawls the site behind it and runs [axe-core](https://github.com/dequelabs/axe-core) against every page it reaches. It gets the list of pages from the sitemap first, then from the rendered links. You can configure tag filters (for example only `wcag2a` and `wcag2aa` per [WCAG 2.1](https://www.w3.org/TR/WCAG21/)), a minimum severity and a page limit, among other things ([a11y overview](https://hawkeyexl.github.io/manni/a11y/)).

Every page gets a score between 0 and 100:

```
score = round(100 × passes ÷ (passes + violations))
```

The docs explicitly warn you not to confuse this with a Lighthouse score. The [Lighthouse accessibility score](https://developer.chrome.com/docs/lighthouse/accessibility/scoring) is a weighted average, with weights based on axe's user impact ratings. With `manni a11y`, only the share of passed rules counts. A page with one violation and 30 passed rules scores 97 and still fails. The score shows a trend, the exit code is the verdict.

More important than the formula is what a green run doesn't prove. The axe-core repository itself says that on average it finds 57 percent of WCAG issues automatically, and it flags everything the engine can't decide as `incomplete` for manual review ([axe-core README](https://github.com/dequelabs/axe-core)). That number comes from a Deque study of around 13,000 pages from their own first-time audits ([Deque 2021](https://www.deque.com/automated-accessibility-coverage-report/)), and it measures the share of all issues found. The older, more cautious figure of 20 to 30 percent refers to the share of WCAG success criteria that can be fully tested by a machine at all. Both numbers are correct, they just answer different questions.

In Europe, that's more than an academic distinction. Since 28 June 2025, the [European Accessibility Act](https://eur-lex.europa.eu/eli/dir/2019/882/oj) applies across the EU; Germany implements it through the Barrierefreiheitsstärkungsgesetz (Accessibility Strengthening Act). For websites, the relevant standard is EN 301 549, which in turn points to WCAG 2.1 Level AA ([IHK Köln](https://www.ihk.de/koeln/hauptnavigation/recht-steuern/barrierefreiheit-von-webseiten-dienstleistungen-und-produkten-5921172)). Whether a documentation site is covered depends on whether a consumer service is provided through it. Purely B2B offerings are exempt. But if you show stakeholders a green `manni a11y` run as proof of compliance, you're showing them something you don't have.

There's no `--fix`, and the reason makes sense: the check only sees the rendered page, never the Markdown, the template or the component tree that produced it ([Fix a failing check](https://hawkeyexl.github.io/manni/a11y/fix/)). The browser doesn't come with the package install and needs to be set up once.

## What's new since September

Version 4.35 ships nine more tools. The descriptions follow the program's own help and haven't been tested in practice here:

| Tool | Job |
|---|---|
| `lint` | Checks the structure of a page against templates per document type |
| `term` | Checks terms and the references to them |
| `strategy` | Checks pages against audiences, personas and journeys |
| `test` | Runs the procedures in the docs as tests, through Doc Detective |
| `docevals` | Evaluates pages with fixed rules and with a language model |
| `tracevals` | Evaluates AI agent sessions against their instructions |
| `graph` | Builds a knowledge graph from page metadata and structure |
| `vector` | Builds and searches embeddings of the pages |
| `site` | Starts and builds the docs site |

More useful at first is a command that sits above them: `manni check` runs every check the repository has set up, which makes it a single gate for CI. `manni status` shows which ones those are.

## The alternative: include instead of cite

Before anyone starts pinning sentences, there's an alternative that's been around for years: don't describe the value, include it. AsciiDoc has [tagged include regions](https://docs.asciidoctor.org/asciidoc/latest/directives/include-tagged-regions/), Sphinx has [`literalinclude`](https://www.sphinx-doc.org/en/master/usage/restructuredtext/directives.html#directive-literalinclude) with `:start-after:` and `:end-before:`, and MkDocs has [snippets](https://facelessuser.github.io/pymdown-extensions/extensions/snippets/). What's included can't drift.

The limit of this approach is the sentence itself. You can include a code block. You can't include "The default is 10 seconds, because longer waits block the connection pool", because that statement isn't anywhere in the code. It only rests on a line. That's exactly what `cite` is for, and that's how the work splits up: includes for the literal, citations for the explanation. Mix them up, and you end up pinning things you should have included.

## Where it fits in the toolchain

The tools answer different questions, and none of them is already answered by the usual suspects:

| Question | Tool |
|---|---|
| Does the language follow the rules? | [Vale](https://vale.sh/) |
| Does the product behave as described? | [Doc Detective](https://docs.doc-detective.com/) |
| Does the page have all the metadata the pipeline needs? | [`manni meta`](https://hawkeyexl.github.io/manni/meta/) |
| Is the sentence about the code still true? | [`manni cite`](https://hawkeyexl.github.io/manni/cite/) |
| Is the published page accessible? | [`manni a11y`](https://hawkeyexl.github.io/manni/a11y/) |
| Do the source paths stay private? | [`manni key`](https://hawkeyexl.github.io/manni/key/) |

`meta` checks what a page claims about itself. `cite` checks what it claims about the code. That's a clean split, and the two work together: citations are written in the `manni:citations` vocabulary, `manni meta validate` checks that an entry is well formed, and only `manni cite check` can tell you whether it still holds.

## What it costs you

Three things to keep in mind before you put this into a production pipeline.

**Maturity.** The toolkit is new and moving fast. Between the first release on 6 September 2026 and mid-December, 96 versions appeared [on npm](https://www.npmjs.com/package/@hawkeyexl/manni), four of them major. Since version 3.0, even the default run asks for more fields than before. Only `meta`, as the former `docmeta`, has a longer history; the docs label `cite`, `key` and seven of the new tools as beta. The [repository](https://github.com/hawkeyexl/manni) still has a single maintainer. Development is clearly heavily agent-assisted, with a proposal document for each larger change. That's unusually well documented, but it's no substitute for real-world experience. Pin the version, don't build against `latest`, and read the release notes before every update.

**Maintenance.** A citation is a promise. Every pinned statement needs to be confirmed or re-pinned after every refactoring. Pin 800 sentences, and you have 800 potential findings. This only scales if you're selective: limits, defaults, error codes, version numbers, endpoint names. Conceptual prose doesn't belong on that list.

**Prerequisites.** The check needs access to the Git history of the source repo, so in CI you need a checkout with full history ([CI notes](https://hawkeyexl.github.io/manni/cite/ci/)). Separate repositories for code and docs are supported, but take some setup. And Node 24 is an extra hurdle for older build images.

## A realistic way to start

Don't start with `cite`, start with `meta`. It runs without any config against eleven built-in schemas. Only `type`, `title` and `description` are required, everything else is checked only when a page carries it. That quickly gives you a picture of your docset ([Get started](https://hawkeyexl.github.io/manni/meta/get-started/)).

For `cite`, I'd pick a pilot with a clear answer: the ten to twenty statements that were wrong most often over the past two years. Usually those are numbers. If after a quarter the real findings outnumber the pure pin repairs, it was worth the effort. If not, you delete twenty entries and you've lost nothing.

The real win isn't a tool anyway, it's a shift in the burden of proof. Until now, someone had to notice that the docs were wrong. With these new audit tools, the docs have to show that they're still right.

Why this matters now: AI assistants read your docs too, and they believe every sentence, including the outdated ones. More on that in [What companies need from technical writers in 2027](/me/blog/software-documentation-2027-en.html). What tools can’t do for you, understanding the product and asking the right questions, is the subject of [Good documentation starts before the writing](/me/blog/good-documentation.html).

---

## Sources

All URLs last checked on 23 December 2026. Package version checked: 4.35.0. The `meta` and `cite` output comes from test runs with this version, with the help text trimmed.

**Tool and documentation**

- manni, project documentation: <https://hawkeyexl.github.io/manni/>
- manni, source code and README (MIT licence): <https://github.com/hawkeyexl/manni>
- `@hawkeyexl/manni` on npm: <https://www.npmjs.com/package/@hawkeyexl/manni>
- Doc Detective, documentation: <https://docs.doc-detective.com/>
- Vale, documentation: <https://vale.sh/>
- axe-core, Deque Labs: <https://github.com/dequelabs/axe-core>

**Standards and vocabularies**

- JSON Schema: <https://json-schema.org/>
- W3C: *Web Content Accessibility Guidelines (WCAG) 2.1*, W3C Recommendation, 2018: <https://www.w3.org/TR/WCAG21/>
- Directive (EU) 2019/882 (European Accessibility Act): <https://eur-lex.europa.eu/eli/dir/2019/882/oj>
- IHK Köln: *Barrierefreie Websites, Dienstleistungen und Produkte* (overview of the BFSG and EN 301 549, in German): <https://www.ihk.de/koeln/hauptnavigation/recht-steuern/barrierefreiheit-von-webseiten-dienstleistungen-und-produkten-5921172>
- OASIS: *Darwin Information Typing Architecture (DITA) Version 1.3*: <https://docs.oasis-open.org/dita/dita/v1.3/dita-v1.3-part0-overview.html>
- Procida, Daniele: *Diátaxis. A systematic framework for technical documentation authoring*: <https://diataxis.fr/>
- The Good Docs Project, Templates: <https://www.thegooddocsproject.dev/template>
- Ferri Benedetti, Fabrizio: *Seven-Action Documentation Model*: <https://7act.org/>
- Google Cloud Platform: *Open Knowledge Format (OKF) Specification*: <https://github.com/GoogleCloudPlatform/knowledge-catalog/blob/main/okf/SPEC.md>
- *Command Line Interface Guidelines*: <https://clig.dev/>

**Cited in the text**

- Silva, Manny (2025): *Docs as Tests. A Strategy for Resilient Technical Documentation*. Boffin Education. ISBN 978-0-9941693-6-5.
- Wen, Fengcai; Nagy, Csaba; Bavota, Gabriele; Lanza, Michele (2019): *A Large-Scale Empirical Study on Code-Comment Inconsistencies*. In: Proceedings of the 27th International Conference on Program Comprehension (ICPC '19), pp. 53–64. DOI: [10.1109/ICPC.2019.00019](https://doi.org/10.1109/ICPC.2019.00019). Full text: <https://www.inf.usi.ch/faculty/lanza/PUBS/P/Wen2019a.pdf>
- Deque Systems (2021): *The Automated Accessibility Coverage Report*: <https://www.deque.com/automated-accessibility-coverage-report/>
- Google Chrome for Developers: *Lighthouse accessibility score*: <https://developer.chrome.com/docs/lighthouse/accessibility/scoring>

**Further reading**

- Tan, Lin; Yuan, Ding; Krishna, Gopal; Zhou, Yuanyuan (2007): *iComment: Bugs or Bad Comments?* In: Proceedings of the 21st ACM Symposium on Operating Systems Principles (SOSP '07), pp. 145–158. DOI: [10.1145/1294261.1294276](https://doi.org/10.1145/1294261.1294276)
- Fluri, Beat; Würsch, Michael; Giger, Emanuel; Gall, Harald C. (2009): *Analyzing the co-evolution of comments and source code*. In: Software Quality Journal 17 (4), pp. 367–394. DOI: [10.1007/s11219-009-9075-x](https://doi.org/10.1007/s11219-009-9075-x)

**Includes as an alternative**

- Asciidoctor: *Include Tagged Regions*: <https://docs.asciidoctor.org/asciidoc/latest/directives/include-tagged-regions/>
- Sphinx: *literalinclude directive*: <https://www.sphinx-doc.org/en/master/usage/restructuredtext/directives.html#directive-literalinclude>
- PyMdown Extensions: *Snippets*: <https://facelessuser.github.io/pymdown-extensions/extensions/snippets/>
