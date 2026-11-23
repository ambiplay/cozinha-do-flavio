# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

One user: Flavio, who builds and uses the app himself. He had never cooked a dish on his own when the course started (2026-11-16): he knows how to operate the stove, oven, airfryer, microwave and pans, and has helped his mother in the kitchen, but only with the manual work, never leading a dish. He cooks for three people, himself included.

He uses the app mostly on his phone at the kitchen counter, while cooking, with busy or dirty hands. The computer is for reading a lesson beforehand.

## Product Purpose

**Cozinha do Flavio** (`cozinha-do-flavio.html`) is a cooking course that takes one person from zero to cooking alone, then opens up to different recipes. What it teaches is judgment, not strength or equipment: reading the recipe first, setting up the counter, controlling the heat, knowing when something is done and what to do when it goes wrong.

Success means Flavio cooks a complete lunch by himself, with nobody leading, and can pick up a new recipe and execute it without fear.

## Positioning

A fixed, ordered curriculum written into the app, with Claude inside the tool as support rather than as the teacher. The sequence and the lesson quality never depend on Claude; Claude answers a doubt in the middle of a step, adapts a recipe to what is at home, writes new recipes limited to techniques already completed, and diagnoses what went wrong. Progress saves to Flavio's own claude.ai account.

## Operating Context

- Installed on his Android phone as an offline app (since 2026-11-23): https://ambiplay.github.io/cozinha-do-flavio-app/. He wanted to use the course outside claude.ai and without internet. There, an Ajudante built only from the course's own text replaces Claude: it answers from lessons, swaps checked ingredients and equipment, points to existing recipes for what he has at home, and lists a lesson's common mistakes. It never invents recipes. Progress moves between versions with a copy (export/import).
- Published as a private claude.ai artifact: https://claude.ai/artifact/UGZkCadv3AYCXj9rGknRyS. Progress persists through `window.claude` capabilities (`db` and `sample`). Outside Claude the app runs in local mode: progress stays in that browser's localStorage and the Claude features are hidden.
- The kitchen: stove, oven, airfryer, microwave, ordinary pans and a pressure cooker.
- The ritual: open the app, see the next lesson, read the idea and what to watch for, put the ingredients on the shopping list, cook in cooking mode one step at a time, then record how it turned out.
- Brazilian home cooking and Brazilian measures: xícara (240 ml), colher de sopa, colher de chá, grams, and three heat levels (baixo, médio, alto).

## Capabilities and Constraints

- One self-contained HTML file: inline CSS and JS, no build step, no framework. External scripts only from the artifact's approved CDNs; fonts only from Google Fonts.
- Interface, code identifiers and comments are in Brazilian Portuguese.
- Five sections: Início, Curso, Receitas, Compras, Técnicas, plus a full-screen cooking mode. On the phone the navigation is a bottom bar.
- The course: 11 modules, 33 lessons, 33 techniques. Each lesson has the idea, what to watch for, a recipe, what to do if it goes wrong, and a record of how it turned out ("ficou bom" completes it; anything else puts it on the repeat list).
- Lesson order is recommended, never enforced: a lesson can be skipped with "Já sei fazer isso", and a locked recipe can still be cooked.
- The recipe book: 24 fixed recipes, each tagged with the techniques it requires; a recipe opens when the lessons for those techniques are done. Recipes written by Claude join the same book.
- Cooking mode: one step per screen, heat level per step, timers that keep the end time (so a backgrounded tab does not delay them), screen wake lock where the browser allows, and resume at the step where he stopped.
- Shopping list built from a lesson's or recipe's ingredients, summing repeated items.
- **No pork or pork products** in any lesson, fixed recipe or Claude request (porco, bacon, linguiça de porco, presunto, calabresa, banha). This is taste, not allergy or religion. Recipes returned by Claude are rejected if they contain pork, use a technique not yet completed, or are incomplete.
- Default serving is 3, adjustable from 1 to 6.
- The course content is a constant in the code, between `/*CONTEUDO-INI*/` and `/*CONTEUDO-FIM*/`. `verificar-conteudo.mjs` checks it (run with `node verificar-conteudo.mjs` before publishing).
- Out of scope for now: calories and nutrition, a weekly meal calendar, videos and photos of dishes, other users, sharing.

## Brand Commitments

- Name: Cozinha do Flavio.
- Voice: direct, friendly, short Brazilian Portuguese, speaking to Flavio by name ("Bom dia, Flavio"). The same voice as his other apps.
- It does not share a look with his other apps (Estudos, Minhas Finanças); each has its own visual world. Visual decisions live in `DESIGN.md`.

## Evidence on Hand

- A working, published app with the full course written.
- Recipe times and quantities were written from general home-cooking knowledge and have not been tested in Flavio's kitchen. The "pronto quando" signs are the authority, not the clock.
- The Claude features (doubt, adapt, new recipe, diagnosis) had not been exercised in the published artifact as of 2026-11-16.
- No other users, testimonials or metrics exist; none should be invented.

## Product Principles

1. **The course wins.** When the course and the recipe book compete for space or attention, learning in order comes first. The book and Claude's recipes are reward and support.
2. **The counter first.** The phone at the stove is the main place of use. Anything needed while cooking must work one-handed, at a glance, with dirty hands; the desktop only has to be comfortable for reading.
3. **Teach the signs, not the clock.** Every step that matters says what to see, hear or smell. Times help; the signs decide.
4. **Locks never stop a meal.** Order is a recommendation. Nothing in the app may prevent him from cooking what he wants today.
5. **Claude supports, the curriculum teaches.** The whole course works without Claude, and Claude never goes beyond what he has learned or below a conservative food-safety line (chicken and ground meat fully cooked, pressure cooker opened only after the pin drops by itself).
6. **One person.** Built for Flavio alone: no onboarding, sign-up or copy aimed at strangers.

## Accessibility & Inclusion

The baseline shared with his other apps: WCAG AA contrast in both themes, touch targets of at least 44px on touch screens, no horizontal scroll at phone width, and respect for reduced motion. Cooking mode goes further: large step text and large previous/next buttons, readable from arm's length.
