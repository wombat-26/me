---
title: "Ihre Doku hat einen neuen Leser: Was Unternehmen 2027 von Technical Writern brauchen"
description: "KI-Assistenten lesen Ihre Doku mit, Docs-as-Code mit AsciiDoc wird Standard, EU-Recht verlangt gepflegte digitale Anleitungen. Welches Profil Sie 2027 suchen sollten."
author: Matthias Eckardt
layout: post
lang: de
alternate_en: /me/blog/software-documentation-2027-en.html
published_on: "2026-12-20"
published_text: "20. Dezember 2026"
modified_on: "2026-12-28"
topics: [Softwaredokumentation, Technical Writer, KI, Docs-as-Code, AsciiDoc, MCP, EU-Maschinenverordnung, Cyber Resilience Act, Migration, MadCap Flare]
about: [Softwaredokumentation, Technical Writing, Docs-as-Code]
summary: "KI-Assistenten lesen Dokumentation für Kunden mit und übernehmen jeden Fehler. KI schreibt schneller, aber nicht richtiger, deshalb wird Faktenprüfung wichtiger. Docs-as-Code mit AsciiDoc wird Standard, und ab 2027 verlangen EU-Maschinenverordnung und Cyber Resilience Act gepflegte digitale Doku. Unternehmen sollten Technical Writer suchen, die Doku als System bauen: Informationsarchitektur, Docs-as-Code, Prüfung von KI-Entwürfen und Migration aus Altsystemen."
---

# Ihre Doku hat einen neuen Leser: Was Unternehmen 2027 von Technical Writern brauchen

Ihre Kunden lesen Ihre Dokumentation nicht mehr nur selbst. Immer öfter fragt ein KI-Assistent für sie nach, und der glaubt jedem Satz, auch dem veralteten. Was das für Ihre Doku bedeutet und welches Profil Sie dafür suchen sollten, fasse ich hier zusammen.

## Doku entscheidet mit über den Kauf

88 % der Befragten im [State of Docs Report 2026](https://www.stateofdocs.com/2026/ai-and-documentation-creation) halten Dokumentation für wichtig bei Kaufentscheidungen. Gleichzeitig holen sich Coding-Assistenten wie Claude Code, Cursor oder Codex Anleitungen direkt aus Ihrer Doku. Bei GitBook hat sich die Zahl der Organisationen, deren Doku KI-Agenten über das Model Context Protocol (MCP) abfragen, von Juli bis Oktober 2026 fast verelffacht ([GitBook Research](https://www.gitbook.com/research/mcp-adoption-grows-11x)). Ein Fehler in der Doku landet so ungefiltert im Code Ihrer Kunden.

## KI schreibt schneller, aber nicht richtiger

76 % der Doku-Teams nutzen KI regelmäßig. Doch 43 % verbringen seitdem mehr Zeit mit Faktenprüfung, und Halluzinationen sind mit 62 % die größte Sorge. KI ersetzt also nicht die Person, die weiß, ob ein Satz stimmt. Sie macht diese Person wichtiger.

## Docs-as-Code mit AsciiDoc wird zum Standard

Doku, die wie Code in Git liegt, per Pull Request geprüft und automatisch gebaut wird, lässt sich testen, versionieren und an Menschen wie Maschinen ausliefern. AsciiDoc eignet sich dafür besonders: Es kennt Variablen, Includes und bedingte Inhalte, erzeugt aus einer Quelle HTML und PDF und bindet Sie an kein Werkzeug. Viele Teams stecken aber noch in proprietären Help-Authoring-Tools wie MadCap Flare fest, 45 % laut State of Docs.

## Gesetze verlangen digitale, gepflegte Doku

Ab 20. Januar 2027 erlaubt die EU-Maschinenverordnung digitale Betriebsanleitungen, wenn sie mindestens zehn Jahre online, druckbar und in der Landessprache verfügbar sind ([Ebner Stolz](https://www.ebnerstolz.de/de/unser-angebot/leistungen/rechtsberatung/produktsicherheit-und-produkthaftung/digitale-betriebsanleitungen-nach-der-neuen-eu-maschinenverordnung-113022.html)). Ab 11. Dezember 2027 verlangt der Cyber Resilience Act für Produkte mit Software technische Dokumentation, Anleitungen und Sicherheitsinformationen für Nutzer ([IHK Rostock](https://www.ihk.de/rostock/fachkraeftesicherung-und-digitalisierung/digitalisierung/digitalisierungsgesetze/cyber-resilience-act-7123706)). Mit versionierter Doku in Git ist das gut zu leisten, mit verstreuten Word-Dateien kaum.

## Was das für Ihre Stellenausschreibung heißt

Suchen Sie keine reine Schreibkraft. Suchen Sie jemanden, der Doku als komplexes System versteht und baut:

- **Informationsarchitektur:** kurze, in sich geschlossene Themen, die Menschen und KI-Agenten gleich gut verstehen.
- **Docs-as-Code:** AsciiDoc oder Markdown, Git, CI/CD und automatische Prüfungen.
- **Prüfen statt nur Schreiben:** KI-Entwürfe gegen Code und Produkt abgleichen. Warum [gute Dokumentation vor dem Schreiben beginnt](/me/blog/gute-dokumentation.html), beschreibe ich in einem eigenen Beitrag.
- **Migration:** bestehende Inhalte aus Altsystemen übernehmen, ohne Variablen und Varianten zu verlieren.

## Was ich davon heute schon liefere

- **Migration nach AsciiDoc:** Mein [MadCap Converter](https://madcapflare.netlify.app) wandelt komplette Flare-Projekte und Word-DOCX in AsciiDoc-Bücher oder Writerside-Hilfen um, mit TOC, Variablen, Snippets, Bedingungen und Targets. Asciidoctor prüft das Ergebnis. So läuft der [Umstieg von MadCap Flare nach AsciiDoc](/de/flare-nach-asciidoc/).
- **Doku gegen Code prüfen:** Mit [manni](/me/blog/manni-blogbeitrag-v3.html) gleiche ich Sätze der Doku automatisch mit dem Quellcode ab, damit geänderte Standardwerte nicht unbemerkt veralten.
- **Docs-as-Code im Alltag:** AsciiDoc, Markdown und Writerside, Prüfung mit [Vale](https://vale.sh/), Veröffentlichung mit Git und GitHub Actions, API-Doku mit OpenAPI.
- **Doku für KI-Leser:** strukturierte Themen mit klaren Überschriften und Metadaten. Diese Website hat selbst eine [llms.txt](/llms.txt), die KI-Assistenten zu allen Seiten auf Deutsch und Englisch führt.

Wenn Sie Ihre Doku für 2027 aufstellen wollen, [sprechen Sie mich an](/de/#contact).
