---
title: "Good documentation starts before the writing"
description: "Why product knowledge, the right questions and teamwork decide the quality of software documentation, and why AI doesn’t make reviews obsolete."
author: Matthias Eckardt
layout: post
lang: en
alternate_de: /me/blog/gute-dokumentation.html
published_on: "2026-12-28"
published_text: "28 December 2026"
modified_on: "2026-12-28"
topics: [software documentation, technical writer, technical communication, product knowledge, collaboration, review, AI]
about: [software documentation, technical writing, quality assurance]
summary: "To document a product, you first need to understand it. Studies show that experts misjudge beginners and that content is a bigger problem than presentation. Good documentation therefore comes from trying things out, asking questions and working together, and AI-generated text still needs people to check it."
---

# Good documentation starts before the writing

To document a product, you first need to understand it: how it works, the problems it solves, and what users need to know to work with it effectively. That’s why curiosity and asking the right questions matter just as much as the ability to write. The [competence framework of tekom](https://www.tekom.de/fileadmin/tekom.de/user_upload/Kompetenzrahmen_UEberblick.pdf) (in German), the German association for technical communication, makes the same point. It lists seven phases, and creating content is only the fourth.

## Try it first, then explain it

People who know a product well easily forget what it feels like the first time. Stanford researcher Pamela Hinds asked salespeople to estimate how long beginners would need to master a new cell phone. They guessed less than 13 minutes. It actually took around 30 ([Psychology Today](https://www.psychologytoday.com/us/blog/choke/201103/the-curse-expertise)).

That’s why I try out what I describe. At censhare, black-box, usability and user acceptance testing were part of my job as a technical writer. At Uptempo, I tested features and API endpoints hands-on before release. Testing raises the questions users will have later: What do I need to know first? What happens if I enter something else here?

## Good documentation is a collaborative effort

Technical writers don’t work in isolation, or at least they shouldn’t have to. In a McGill University study, developers named ambiguous, incomplete and incorrect content as the most severe problems of API documentation. Fixing them takes deep knowledge of the implementation, and the people who have it are often busy with other work ([Uddin and Robillard 2015](https://www.cs.mcgill.ca/~martin/papers/ieeesw2015.pdf)).

So someone has to go and get that knowledge, and do it early. At censhare, I worked directly within the Scrum teams. At Uptempo, I planned the documentation for every release with product managers and developers. At Lobster DATA, I set up the style guide, the terminology base and a public glossary, so that documentation, product and support use the same terms.

## Checking remains a human job

Just because AI can generate content doesn’t mean the content is accurate, reliable, or ready to publish. I use it myself for drafts, translations and style checks. But only a test shows whether a step really works that way in the product. And the person most likely to notice that something important is missing is someone who knows both the product and its users. Yet according to the [State of Docs Report 2026](https://www.stateofdocs.com/2026/ai-and-documentation-creation), only 44% of respondents have formal or informal AI guidelines.

Tools can take over part of the checking: [manni](/me/blog/manni-blog-post-en.html), for example, reports when the line of code behind a sentence in the docs has changed. Why checking matters even more now that AI assistants read documentation too is the subject of [Your docs have a new reader](/me/blog/software-documentation-2027-en.html).

Before anything is published, three questions help me:

- **Is it true?** I have carried out the steps myself, or someone with expert knowledge has confirmed them.
- **Is anything missing?** Prerequisites, limits and error cases are covered.
- **Does it help?** Someone who doesn’t know the product can reach their goal with it.

Writing is the visible part of the work. Whether documentation is any good is decided before it, by understanding, and after it, by checking.

You can read more about my work in my [CV](/me/cv-english.html). If you are looking for someone who works this way, [get in touch](/#contact).
