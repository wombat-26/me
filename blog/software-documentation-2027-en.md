---
title: "Your docs have a new reader: what companies need from technical writers in 2027"
description: "AI assistants read your docs too, docs-as-code with AsciiDoc becomes the standard, and EU law asks for maintained digital instructions. Who to hire in 2027."
author: Matthias Eckardt
layout: post
lang: en
alternate_de: /me/blog/softwaredokumentation-2027.html
published_on: "2026-12-20"
published_text: "20 December 2026"
modified_on: "2026-12-28"
topics: [software documentation, technical writer, AI, docs-as-code, AsciiDoc, MCP, EU Machinery Regulation, Cyber Resilience Act, migration, MadCap Flare]
about: [software documentation, technical writing, docs-as-code]
summary: "AI assistants read documentation on behalf of customers and pass on every error. AI writes faster but not more accurately, so fact checking matters more. Docs-as-code with AsciiDoc becomes the standard, and from 2027 the EU Machinery Regulation and the Cyber Resilience Act ask for maintained digital docs. Companies should hire technical writers who build documentation as a system: information architecture, docs-as-code, checking AI drafts and migrating out of legacy tools."
---

# Your docs have a new reader: what companies need from technical writers in 2027

Your customers no longer read your documentation only themselves. More and more often an AI assistant asks on their behalf, and it believes every sentence, including the outdated ones. Here is what that means for your docs and which profile you should hire for.

## Docs help decide the sale

88% of respondents in the [State of Docs Report 2026](https://www.stateofdocs.com/2026/ai-and-documentation-creation) say documentation matters in purchase decisions. At the same time, coding assistants such as Claude Code, Cursor and Codex pull instructions straight from your docs. At GitBook, the number of organizations whose docs AI agents query through the Model Context Protocol (MCP) grew almost elevenfold from July to October 2026 ([GitBook Research](https://www.gitbook.com/research/mcp-adoption-grows-11x)). An error in your docs goes straight into your customers’ code.

## AI writes faster, not more accurately

76% of documentation teams use AI regularly. Yet 43% now spend more time checking facts, and hallucinations are the top concern at 62%. AI does not replace the person who knows whether a sentence is true. It makes that person more important.

## Docs-as-code with AsciiDoc becomes the standard

Docs kept in Git like code, reviewed in pull requests and built automatically, can be tested, versioned and delivered to people and machines alike. AsciiDoc suits this well: it has variables, includes and conditional content, produces HTML and PDF from one source, and ties you to no tool. Many teams are still locked into proprietary help authoring tools such as MadCap Flare, 45% according to State of Docs.

## The law asks for digital, maintained docs

From 20 January 2027, the EU Machinery Regulation allows digital instructions if they stay online for at least ten years, can be printed and are available in the local language ([Ebner Stolz](https://www.ebnerstolz.de/de/unser-angebot/leistungen/rechtsberatung/produktsicherheit-und-produkthaftung/digitale-betriebsanleitungen-nach-der-neuen-eu-maschinenverordnung-113022.html), in German). From 11 December 2027, the Cyber Resilience Act requires technical documentation, instructions and security information for users of products with software ([IHK Rostock](https://www.ihk.de/rostock/fachkraeftesicherung-und-digitalisierung/digitalisierung/digitalisierungsgesetze/cyber-resilience-act-7123706), in German). Versioned docs in Git make this manageable; scattered Word files hardly do.

## What this means for your job ad

Don’t look for someone who only writes. Look for someone who understands documentation as a complex system and builds it as one:

- **Information architecture:** short, self-contained topics that people and AI agents understand equally well.
- **Docs-as-code:** AsciiDoc or Markdown, Git, CI/CD and automated checks.
- **Checking, not just writing:** comparing AI drafts against code and product. I explain why [good documentation starts before the writing](/me/blog/good-documentation.html) in a separate post.
- **Migration:** moving existing content out of legacy tools without losing variables and variants.

## What I already deliver today

- **Migration to AsciiDoc:** My [MadCap Converter](https://madcapflare.netlify.app) turns complete Flare projects and Word DOCX files into AsciiDoc books or Writerside help, with TOC, variables, snippets, conditions and targets. Asciidoctor validates the result. See how the [move from MadCap Flare to AsciiDoc](/flare-to-asciidoc/) works.
- **Checking docs against code:** With [manni](/me/blog/manni-blog-post-en.html) I automatically compare sentences in the docs with the source code, so changed default values don’t go stale unnoticed.
- **Docs-as-code every day:** AsciiDoc, Markdown and Writerside, checks with [Vale](https://vale.sh/), publishing with Git and GitHub Actions, API docs with OpenAPI.
- **Docs for AI readers:** structured topics with clear headings and metadata. This website has its own [llms.txt](/llms.txt), which guides AI assistants to every page in English and German.

If you want to get your docs ready for 2027, [get in touch](/#contact).
