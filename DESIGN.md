---
name: Minha Cozinha
description: A one-person cooking course drawn as Brazilian enamelware, with pale speckled enamel, a double bottle-green rim and tomato red for the one thing to do next.
colors:
  enamel-ground: "#eef2ec"
  enamel-surface: "#fbfdf9"
  enamel-chip: "#dfe7de"
  enamel-rule: "#c3cfc4"
  stroke: "#6f8677"
  ink: "#14241c"
  muted-ink: "#4c5f54"
  bottle-green: "#1d5a42"
  on-bottle-green: "#f4f8f2"
  tomato: "#c2321f"
  on-tomato: "#ffffff"
  tomato-text: "#a82816"
  caution-amber: "#7a5200"
  flame: "#d4501c"
  night-ground: "#0f1f19"
  night-surface: "#172b23"
  night-chip: "#213a30"
  night-rule: "#35513f"
  night-stroke: "#6a8574"
  night-ink: "#edf2ea"
  night-muted: "#a6b8ab"
  lifted-green: "#86cfa9"
  on-lifted-green: "#0f1f19"
  lifted-tomato: "#ff7d66"
  on-lifted-tomato: "#2b0903"
  lifted-tomato-text: "#ff8f7b"
  night-amber: "#f0c060"
  night-flame: "#ffb547"
typography:
  display:
    fontFamily: "Young Serif, Georgia, Times New Roman, serif"
    fontSize: "clamp(28px, 5vw, 38px)"
    fontWeight: 400
    lineHeight: 1.1
  headline:
    fontFamily: "Young Serif, Georgia, Times New Roman, serif"
    fontSize: "21px"
    fontWeight: 400
    lineHeight: 1.2
  figure:
    fontFamily: "Young Serif, Georgia, Times New Roman, serif"
    fontSize: "30px"
    fontWeight: 400
    lineHeight: 1.1
    fontFeature: "tnum"
  cook-step:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(22px, 4.6vw, 32px)"
    fontWeight: 500
    lineHeight: 1.3
  title:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 600
    lineHeight: 1.5
  body:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
  meta:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.5
  meta-line:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.5
  lead-title:
    fontFamily: "Young Serif, Georgia, Times New Roman, serif"
    fontSize: "clamp(26px, 4.6vw, 34px)"
    fontWeight: 400
    lineHeight: 1.1
  nav-label:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: 1.2
  label:
    fontFamily: "Figtree, ui-sans-serif, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 700
    lineHeight: 1.5
    letterSpacing: "0.06em"
rounded:
  control: "12px"
  toast: "14px"
  tab: "18px"
  panel: "16px"
  dialog: "20px"
  rim: "22px"
  pill: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
components:
  button-primary:
    backgroundColor: "{colors.tomato}"
    textColor: "{colors.on-tomato}"
    rounded: "{rounded.pill}"
    padding: "10px 18px"
    height: "44px"
  button-soft:
    backgroundColor: "{colors.enamel-chip}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "10px 18px"
    height: "44px"
  button-outline:
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "10px 18px"
    height: "44px"
  button-cook:
    backgroundColor: "{colors.tomato}"
    textColor: "{colors.on-tomato}"
    rounded: "{rounded.pill}"
    padding: "10px 18px"
    height: "60px"
  icon-button:
    backgroundColor: "{colors.enamel-chip}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    size: "44px"
  nav-item:
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "8px 12px"
  nav-item-active:
    backgroundColor: "{colors.bottle-green}"
    textColor: "{colors.on-bottle-green}"
    rounded: "{rounded.pill}"
    padding: "8px 12px"
  input-field:
    backgroundColor: "{colors.enamel-surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "10px 12px"
    height: "44px"
  tag:
    backgroundColor: "{colors.enamel-chip}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "3px 10px"
  rim-card:
    backgroundColor: "{colors.enamel-surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.rim}"
    padding: "24px"
  list:
    backgroundColor: "{colors.enamel-surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
  list-row:
    textColor: "{colors.ink}"
    padding: "12px 16px"
    height: "56px"
  timer-pill:
    backgroundColor: "{colors.enamel-surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "2px 2px 2px 18px"
    height: "52px"
  home-card:
    backgroundColor: "{colors.bottle-green}"
    textColor: "{colors.on-bottle-green}"
    rounded: "{rounded.rim}"
    padding: "22px 24px"
  timer-done:
    backgroundColor: "{colors.tomato}"
    textColor: "{colors.on-tomato}"
    rounded: "{rounded.dialog}"
    padding: "8px 2px 8px 18px"
---

# Design System: Minha Cozinha

## Overview

**Creative North Star: "A Louça de Ágata"**

The app is a piece of ágata, the enamelled tin plates and mugs of Northeastern Brazilian kitchens. The ground is pale enamel with a faint speckle. The rim is bottle green, drawn as a double line the way an enamel plate's edge is. Tomato red is the one hot colour, and it marks the thing to do next: the next lesson, the primary button, "Próximo" at the stove.

It is a tool used at the counter with busy hands, so its controls are large and sure: wide, filled, obvious targets that can be hit with a wet or floury hand. Screens are one reading column with plain ruled lists; nothing floats and almost nothing casts a shadow. A serif with a little warmth sets titles and numbers, and a plain sans carries everything a person reads while cooking.

It must never look like its sibling apps. Central is near-black with yellow, Estudos is night blue with marigold, Minhas Finanças is flyer yellow with royal blue. Cozinha stays green, tomato and enamel. What it shares with them is their sense of motion, drawn in its own colours.

Motion is quick and settling: a view rises in, block after block, in a short stagger (each block 12px up and from transparent, 0.4s on `cubic-bezier(.2,.8,.2,1)`, 40ms apart, capped at 0.24s); the counts on Início run up from zero in 0.6s; the progress bar grows from the left and the week columns rise from the floor; the chosen navigation icon and the chosen tab give one small pop; dialogs rise and their scrim fades; toasts slide up. On Início the drawn pot keeps a slow, quiet loop: three wisps of steam rising and fading (2.4s, staggered) over flames that flicker.

**The Motion Rule.** Motion plays only when the view or the tab actually changes (the view carries a `vin` class for 900ms), never when the same screen re-renders after a tap or when data arrives. Everything sits inside `prefers-reduced-motion: no-preference`; under reduced motion nothing moves and the counts show their final value. Cooking mode has no entrance motion: it is the screen used with dirty hands.

**Key Characteristics:**
- Pale speckled enamel ground in the light theme, dark bottle green in the dark theme.
- A filled green home card with a drawn pot, steaming, at the top of Início.
- The double green rim on the top bar and on the one lead card of a screen.
- Tomato red reserved for the next action.
- The flame indicator (one, two or three lit flames) on every step that goes on the heat.
- Large, sure controls: 44px minimum, 60px in cooking mode.
- Flat surfaces separated by 1px rules; pills for anything pressable.
- The sibling apps' motion: staggered rise-in, counting figures, growing bars, small pops, only on a change of view.

## Colors

Two greens-and-enamel grounds, one hot red, and an amber held back for "repeat this".

### Primary
- **Tomato** (tomato): the next action. Primary buttons, "Próximo" and "Terminei" in cooking mode, the next-lesson marker in the course list, the focus ring, and a finished timer. Lifts to **Lifted Tomato** (lifted-tomato, text on it on-lifted-tomato) in the dark theme. As text on the ground (the "Cozinha" half of the wordmark, error and "próxima" tags) it is the darker **Tomato Text** (tomato-text / lifted-tomato-text).

### Secondary
- **Bottle Green** (bottle-green): the rim and everything settled. The double rule under the top bar, the lead card's double border, section heads, the active navigation item, done marks, progress fill, step numbers, checkbox accent, and the outline of the "pronto quando" box, the dialog and timer pills; the fill of the home card, the week columns, the ring around today's column and the streak number. Lifts to **Lifted Green** (lifted-green, text on it on-lifted-green) in the dark theme.

### Tertiary
- **Flame** (flame / night-flame): the lit flames of the heat indicator, and nothing else. In the dark theme it leans amber (night-flame) so it never reads as the lifted tomato of "Próximo" beside it. Unlit flames take the rule colour. The pot on the home card draws its flames in on-bottle-green, not flame.
- **Caution Amber** (caution-amber / night-amber): a lesson on the repeat list: its mark, its tag and the left rule of its history note.

### Neutral
- **Enamel Ground** (enamel-ground / night-ground): the page, with the speckle on top.
- **Enamel Surface** (enamel-surface / night-surface): the top bar, lists, the lead card, inputs, dialogs.
- **Enamel Chip** (enamel-chip / night-chip): soft buttons, tags, icon buttons, the tab track, hover on rows, the local-mode notice, Claude's chat bubbles.
- **Enamel Rule** (enamel-rule / night-rule): 1px row dividers and table rules. Dividers only.
- **Stroke** (stroke / night-stroke): any line that carries meaning: input borders, the outline button's inset stroke, the empty lesson-mark ring, the "Como ficou?" choice rows and the unlit flames. It holds at least 3:1 against the ground, the surface and the chip in both themes.
- **Ink** (ink / night-ink): text, and the fill of the neutral dark button and the toast.
- **Muted Ink** (muted-ink / night-muted): meta lines, notes, uppercase labels, and the placeholder text of every field (so an example never looks already filled in, and it holds 4.5:1 in both themes).

### Named Rules
**The Next Action Rule.** A filled tomato control means "this is what you do now". One per view. Tomato is never decoration and never a status colour other than a finished timer.

**The Flame Colour Rule.** Orange belongs to the flame indicator only. Nothing else in the interface is orange.

**The Stroke Is Not A Rule Rule.** A line someone has to see to use the app (a field edge, an unlit flame, an empty ring) takes the stroke colour. The enamel-rule colour is for dividers, which may fade.

**The Not The Neighbours Rule.** No near-black with yellow (Central), no night blue with marigold (Estudos) and no flyer yellow with royal blue (Minhas Finanças). This app is green, tomato and enamel in both themes.

**The No Tomato In Charts Rule.** Charts and counts are green. Today, a record or a streak is marked with a ring, weight or position, never with tomato, which stays on the next action.

## Typography

**Display Font:** Young Serif (with Georgia, Times New Roman, serif)
**Body Font:** Figtree (with ui-sans-serif, system-ui, sans-serif)

**Character:** A sturdy, slightly warm serif for names and numbers, against a round, open sans that stays legible at arm's length. Both load from Google Fonts; Young Serif has one weight, so emphasis in titles comes from size and colour, never from bold.

### Hierarchy
- **Display** (400, clamp(28px, 5vw, 38px), 1.1): the page or lesson title, one per view; on Início it is the greeting inside the home card ("Boa tarde! Vamos cozinhar?"). Inside the lead card it runs clamp(26px, 4.6vw, 34px).
- **Headline** (400, 21px, 1.2, bottle green): section heads ("A ideia", "Ingredientes", "Passos"), the wordmark, and step numbers. Dialog titles run 22px in ink.
- **Figure** (400, 30px, 1.1, tabular): the three counts on Início.
- **Cook Step** (Figtree 500, clamp(22px, 4.6vw, 32px), 1.3): the step text in cooking mode, the largest running text in the app.
- **Title** (600, 16px): a row's name in a list.
- **Body** (400, 16px, 1.5): lesson prose and recipe steps, capped at 62ch where it is prose. Cooking-mode lists and the "pronto quando" box run 18px.
- **Meta** (400, 14px, muted): row meta, notes, step extras.
- **Meta Line** (400, 15px, muted): the line under a title that says where it belongs ("Módulo 4: Refogado e arroz", "Próxima aula · Ovos · 20 min", "Sua receita · Ver a receita original"). On the home card it carries the date in sentence case ("Terça, 24 de novembro"), 600, on-green at 85%.
- **Label** (700, 13px, 0.06em, uppercase, muted): table heads and the "Pronto quando" label inside its box. Tags use the same size and weight without uppercase or tracking.

### Named Rules
**The Title First Rule.** Nothing sits above a heading. Context about a title (its module, its status, its time) goes in the meta line under it.

**The Arm's Length Rule.** Anything read while cooking is at least 18px, and the step itself at least 22px: the preparation intro, the "Deu problema?" symptoms, fixes and safety notes included; the step counter in the cooking header is 16px. Lesson reading can be 16px; the stove cannot.

**The Serif Names Rule.** Young Serif names things and counts things: titles, section heads, step numbers, figures. Sentences, buttons and labels are always Figtree.

## Layout

One reading column, 860px of content inside a 892px wrapper, under a sticky top bar whose inner width is 980px. Side gutters are 16px minimum and respect safe-area insets. A view stacks its blocks with a 24px gap; inside a section the gap is 12px.

Lists are ruled, not carded: one bordered container (16px radius) holding rows of at least 56px, divided by 1px rules, with the mark on the left, the name and meta in the middle and a tag on the right. Início stacks, in order: the home card, the current lead card (the cook in progress, else the next lesson), notices (a dish waiting for its rating, the progress-copy reminder), "Esta semana", "O que você já sabe", "Para repetir" and "Seu progresso". Receitas puts a full-width search field between the title and the tabs; while it holds a query, one result list (his recipes, then lesson dishes, then the book) replaces the tabs. A recipe splits ingredients and utensils into two columns (1.3fr / 1fr, 24px gutter) that stack under 640px.

A recipe page opens with its title (the favourite as a star icon button beside it), the meta lines, then only "Cozinhar agora" and "Pôr na lista de compras"; portions, ingredients and steps follow, and the rest ("Enviar a receita", "Adaptar", "Tirar uma dúvida", and for his own recipes "Editar" and "Apagar") sit in a "Mais opções" section after the steps. A lesson puts its action row ("Cozinhar agora", "Pôr na lista", "Tirar uma dúvida") right under the header, before "A ideia", so the way to the stove is never below the fold; recording how it went stays at the end.

Under 760px the five sections leave the top bar and become a fixed bottom bar on the surface colour with a 2px green top rule; each item takes an equal share of the width, icon above a 12px label, 48px tall.

Cooking mode drops the top bar and the navigation and narrows to 760px. It is a full-height column: a header with only close, recipe name and step count; a stack of timers, one per row; the step; and a sticky footer in the thumb zone with two rows: "Ingredientes" and "Deu problema?" (44px, soft), then "Anterior" and "Próximo" (60px). Swiping across the step or pressing the arrow keys changes step; neither can finish the recipe.

## Elevation & Depth

Flat. Surfaces sit on the ground separated by 1px rules and by the step from ground to surface colour. The system's depth device is the rim, which is print, not shadow: a 2px green border with a second line drawn inside it.

### Shadow Vocabulary
- **Double rim, card** (`box-shadow: inset 0 0 0 3px var(--surface), inset 0 0 0 4.5px var(--verde)` over a 2px green border): the lead card.
- **Double rim, bar** (`box-shadow: 0 5px 0 -3px var(--surface), 0 6px 0 -3px var(--verde)` under a 2px green bottom border): the top bar.
- **Selected tab** (`box-shadow: 0 1px 3px rgba(0,0,0,.14)`): the active tab lifting off its track.
- **Toast** (`box-shadow: 0 6px 20px rgba(0,0,0,.25)`): the only floating element.

### Named Rules
**The One Plate Rule.** The double rim appears on the top bar and on one lead card per view. A second rimmed card on the same screen makes neither of them the plate. The green home card is a filled block, not a plate, and never takes the rim.

## Shapes

Round, like enamelware: no sharp corner anywhere. Anything pressable is a full pill (buttons, tags, tabs, navigation items, timers) or a circle (icon buttons, lesson marks). Containers step up in radius with importance: inputs 12px, lists and panels 16px, the dialog 20px, the rimmed lead card 22px.

Borders carry meaning by weight: 1px rule colour divides, 1.5px rule colour outlines an input, and 2px bottle green marks something that belongs to the rim family (lead card, top bar, dialog, "pronto quando" box, timer pill, bottom bar).

Week columns are 38px at most, with 8px top corners and 4px bottom corners; an empty day is a 3px rule-coloured line. The pot on the home card is the one illustration: lid, handles and body in on-bottle-green, three wisps of steam above, three small flames below, about 120px wide at the bottom right of the card, its title and date held clear of it.

The flame is the one drawn form: a teardrop with a notch, 14 by 18px in a recipe and 24 by 30px in cooking mode, always in a row of three.

## Components

Large and sure: wide, filled, obvious targets made for a wet or floury hand.

### Buttons
- **Shape:** full pill (999px), 44px minimum height, Figtree 700 at 15px, 10px 18px padding.
- **Primary:** tomato fill with white text (lifted tomato with dark text in the dark theme).
- **Soft:** enamel-chip fill, ink text. Every secondary action.
- **Outline:** transparent, ink text, 2px inset stroke-colour line. For recording, skipping and the step's timer.
- **Cook:** the same styles at 60px height and 18px text, each taking half the footer in cooking mode.
- **Icon:** a 44px enamel-chip circle (theme toggle, close, portion steppers).
- **Text link:** bottle green, 600, underlined with a 3px offset, for in-flow navigation ("← Curso", lesson links). 12px of vertical padding gives it a 44px hit area without changing the line.
- **Press / Focus / Disabled:** press scales to 0.97 in 120ms; focus is a 3px tomato outline offset 2px; disabled drops to 45% opacity.

### Chips
- **Style:** enamel-chip pill, 13px 700, 3px 10px padding.
- **State:** text colour carries state: bottle green for done and favourite, amber for repeat, tomato text for "próxima", ink for neutral (time, technique names).

### Cards / Containers
- **Lead card:** surface fill, 22px radius, 24px padding, the double rim. One per view: the next lesson on Início.
- **List:** surface fill, 1px rule border, 16px radius, rows divided by 1px rules.
- **Panel:** the same border and radius with 16px padding, for a short notice with an action.
- **Empty state:** surface fill with a 1px dashed rule border and muted text saying what will appear and how.
- **History note:** no box, a 4px left rule in bottle green (amber when the lesson is on the repeat list).

### Inputs / Fields
- **Style:** surface fill, 1.5px stroke border, 12px radius, 44px height, 16px text. Labels sit above in 14px 600 muted.
- **Choice rows:** the "Como ficou?" options are 52px rows with a 2px stroke border and 14px radius; the checked one takes a bottle-green border and chip fill. None is checked when the dialog opens; saving without a choice shows an inline error.
- **Checkboxes:** 22px in the shopping list, 24px in cooking mode, bottle-green accent; a checked item is struck through and muted.
- **Focus:** the 3px tomato outline.

### Navigation
- **Desktop:** pills in the top bar, 600 at 15px with an 18px stroke icon; hover fills chip; the active item is a bottle-green pill with light text.
- **Phone:** the bottom bar described in Layout. The active item keeps the green pill, as a 12px-radius block.
- **Tabs:** a chip-coloured pill track with 4px padding and 44px tabs; the selected tab is a surface-coloured pill with the selected-tab shadow and a 1.5px inset stroke-colour edge, so it reads in the dark theme too. Each tab carries its count in a muted span. Under 520px the track spans the width, the five tabs share it equally and the count drops under the name (52px tabs; 13px labels under 380px), so nothing scrolls sideways. Arrow keys move between tabs. In Receitas the order is Abertas, Favoritas, Minhas, RU UFRN, Próximas: the course's own book leads, the university book comes after his own recipes, and what is not yet open comes last. The RU UFRN tab shows its three groups (Pratos, Lanches e pães, Doces) as collapsed rows with a count, one open at a time, so the 60 recipes never become one long roll; outside that tab its recipes carry a small "RU" tag. A recipe that takes hours or starts the day before says so in a chip-coloured bold line under the title, in its list row and again on the preparation screen.

### Lesson Mark
A 26px circle at the left of every lesson row. Empty with a stroke-colour ring: not done. Filled bottle green with a check: done. Green ring with a green check: already knew it. Amber ring with a turn arrow: repeat. Tomato ring with a tomato dot: the next lesson.

### Flame Indicator (signature)
Three flames in a row, lit from the left: one for fogo baixo, two for médio, three for alto, followed by the level in words (13px 700; 17px in cooking mode). Lit flames are flame orange, unlit ones the rule colour. It appears on every step that goes on the heat, in the recipe, in cooking mode and in the Técnicas reference, and never on a step that does not.

### Cooking Step (signature)
The full-screen step: the flame indicator, the step in Cook Step type, then a "Pronto quando" box (surface fill, 2px green border, 16px radius, uppercase label above 18px text) giving the sign that the step is done, then an outline button to start the step's timer.

### Timer Pill
A surface pill with a 2px green border, 52px tall, one per row: "Passo N" over the first words of that step (the current step's own pill reads only "Este passo", since the step is already on screen), the remaining time in 22px tabular 700, and a 46px × that cancels with an undo toast. The pill itself is not a button, so a brushing finger cannot cancel it. While a step's timer runs, that step's timer button reads "Timer correndo" (the time lives only in the pill) and restarts only on a second tap within four seconds.

When the time is up it becomes a tomato tile (20px radius): "Passo N: acabou o tempo" at 15px, then "Confira:" and that step's done-sign at 18px, larger than the title because the sign is what he reads from arm's length, a "Ver o passo" button when he is on another step, a × to dismiss, and a second row, "Ainda não?" with "+1 min" and "+3 min", which put time back on the same timer instead of restarting it. If a dialog is open in cooking mode when a timer ends, the dialog closes so the tile is seen. A tomato ring spreads from its edge and fades every 1.2 seconds; the text never fades (no ring under reduced motion). Its buttons take a light (on-tomato) focus ring. The step's "Pronto quando" box takes a tomato border. Once he has moved past that step, the tile shrinks to one pill-shaped line, "Passo N: acabou", with "Ver o passo" and ×, and stops pulsing. The shrunk line is outline only (surface fill, tomato border and text, a tomato "Ver o passo"), so the step in front of him leads again and "Próximo" stays the only filled tomato. In cooking mode no toast repeats the tile; outside it a toast names the recipe and offers "Ver". The time tells him to look; the sign tells him whether it is done.

### Done-Sign Box
In cooking mode the "Pronto quando" box carries the lead card's double rim (2px green border, 3px surface gap, 1.5px inner green line, 18px radius): at the stove it is the piece that decides, so it gets the enamelware edge. When its step's timer has ended, both lines turn tomato.

### Dish Done
The first time a lesson is completed with "Ficou bom", a dialog replaces the toast: "Prato feito" (or "Seu primeiro prato"), "Você fez <prato>.", then quiet rows of muted label over 18px bold value: the techniques gained, the module completed, what opened in the book, and the next lesson. One tomato action, "Abrir a próxima aula", and "Fechar". No confetti, no badges: the rows are the reward. Repeating a lesson only confirms with a toast.

### Recipe Switch
Starting another recipe while one has progress or timers asks first: "Trocar de receita?", naming the recipe, the step and how many timers are running, with "Trocar de receita" as an outline button (it discards progress, so it never takes the next-action tomato) and "Manter <receita>". A recipe still on its preparation screen with no timers is replaced without asking.

### Dialog
Every dialog has a fixed header (title and a 44px × close) and a fixed footer; only the body between them scrolls, so closing is always in reach. A dialog that only shows information has one button, "Fechar". The app carries its own `[hidden]{display:none!important}`, since buttons set their own display and would otherwise override the attribute.

### Deu Problema? Sheet
The dialog opened from the cooking footer: the current step's done-sign, then "O que aconteceu?", a list of symptoms as collapsed rows, ordered so the ones sharing words with the current step come first, (48px, bold, a green + that turns into −) that each open to their fix; for a book recipe, those of the lessons that teach its techniques. Below them, "O que observar nesta aula" is one more collapsed row, then "Ponto seguro", always open and filtered to the recipe (meat doneness only when there is meat, the pressure cooker only when it is used, oil fire, oven, knife, and "desligue o fogo" when anything goes on the heat), and a question button ("Perguntar ao Claude" inside claude.ai, "Fazer uma pergunta" to the Ajudante everywhere else). He scans symptoms, not paragraphs. Help never requires leaving cooking mode.

### Ajudante (offline help)
When Claude is not available (the installed app, any browser outside claude.ai) the same four buttons open the Ajudante, which only repeats what the course already says. No screen names Claude in that mode.
- **Answer bubble:** the enamel-chip chat bubble, with a 14px muted source line under the answer: "Da aula: <título>" as a green underlined link that closes the dialog and opens the lesson. Up to two more matches sit under "Também pode ajudar:" as collapsed rows (44px, 600); a match whose question and answer are the same text is a plain line instead. When nothing matches, the bubble says so plainly and repeats the current step's done-sign.
- **Choice lists:** "Adaptar" and "O que deu errado?" use the existing row list (56px rows, title 600 over a 14px muted detail on its own line), grouped under small headings ("Não tenho…", "Quero fazer…"). Tapping a row acts at once and closes the dialog; there is no extra confirm.
- **Ingredient choices:** toggle pills (44px tall, 15px 600, enamel-chip with a rule border); pressed turns bottle green with on-green text. They sit above a free-text field, and the results ("Dá para fazer agora", then "Precisa aprender antes") appear under them inside the same dialog.

### Home Card (signature)
A bottle-green block (22px radius, 22px 24px padding, at least 150px tall), filled, never rimmed: the greeting as Display in on-bottle-green, the date under it, the steaming pot on the right. It replaces a plain page title on Início and carries no action; the lead card under it holds the one tomato action.

### Week Chart
"Esta semana" as a section head with the week's total on the right ("3 pratos"), then seven columns (seg … dom) 150px tall: the count above each column when there is one, a green column scaled to the busiest day (at least 10% tall), the day below in 13px muted. Today has a green ring (2px ground gap, 2px green) and a bold ink label. An empty week says "Nenhum prato registrado esta semana. Que tal cozinhar algo hoje?"; from two weeks in a row it adds "**N** semanas seguidas cozinhando" with the number green. The chart is one `role="img"` with every day spelled out for screen readers. It appears only once a dish has ever been registered; a skipped lesson is not a dish.

### Recipe Search
A full-width input (the standard field) between "Receitas" and the tabs, placeholder "Procurar receita ou ingrediente". Results are the usual ruled list under a muted count ("8 resultados"); a lesson dish is a row with the dish name, "Aula: <lesson> · time" in the meta and an "aula" tag, and opens the lesson. No result says so in the empty-state box, quoting the query.

### His Own Recipe
"Adicionar receita" (filled tomato, it is the next action on Criadas) opens a dialog form: Nome; Tempo total and Rende side by side; Ingredientes and Modo de fazer as tall text areas, one item per line; the optional link; a muted line saying a time in a step becomes a timer; errors in bad-colour text at the bottom, scrolled into view. On the recipe page its meta line reads "Sua receita · Ver a receita original" (green underlined link), "Editar" sits as an outline button before "Apagar", and its list tag reads "minha".

### Send Sheet
"Enviar a lista" and "Enviar a receita" open the phone's share menu. Where there is none (claude.ai), a dialog shows the text in a read-only text area with a soft "Copiar" button and a status line ("Copiado.").

### Notices on Início
Short panels (16px radius, 1px rule, text left and a soft action right): the dish waiting for "Como ficou?", and, in the installed app only, the progress-copy reminder ("Salvar cópia agora"). A recipe page shows the last note about that dish as a muted line under its meta: "Da última vez você anotou: “…”".

### Timer Strip
While a timer runs (or has just ended) and he is anywhere but cooking mode or Início, a slim pill floats above the bottom bar (above the screen's bottom edge on desktop): surface fill, 2px green border, "Timer do passo N · 4:59" with the time in 18px tabular, and a soft "Voltar ao fogão". When the time is up it turns tomato-edged, "Acabou o tempo do passo N", with a tomato "Ver". Toasts and the page's bottom padding move up while it shows.

### Favourite Star
A 44px chip circle with a 22px star outline beside a recipe title; pressed, the star fills bottle green. Its label says what pressing it does ("Favoritar" / "Tirar das favoritas").

### Dialog and Toast
The dialog is a surface sheet with a 2px green border and 20px radius, at most 560px wide, over a dark green scrim; actions sit bottom right, primary last. The toast is an ink pill-rectangle (14px radius) with ground-coloured text and an optional underlined action, bottom centre, above the phone navigation.

## Do's and Don'ts

### Do:
- **Do** keep one filled tomato control per view, on the thing to do next.
- **Do** show the flame indicator on every step that goes on the heat, with the level in words beside it.
- **Do** give every cooking-mode step its "Pronto quando" sign when the recipe has one.
- **Do** keep controls at 44px or more, and 60px in cooking mode.
- **Do** set anything read at the stove at 18px or more.
- **Do** separate rows with 1px rules inside one bordered list.
- **Do** keep help for when something goes wrong reachable from cooking mode.
- **Do** change both dark blocks together when a token changes (`prefers-color-scheme` and `[data-theme="dark"]`).
- **Do** keep every animation inside `prefers-reduced-motion: no-preference`, and play entrances only on a change of view.
- **Do** keep charts green and mark today with a ring and a bold label.

### Don't:
- **Don't** use near-black with yellow, night blue with marigold or flyer yellow with royal blue; those are Central, Estudos and Minhas Finanças.
- **Don't** replay an entrance animation when the same screen re-renders.
- **Don't** give the green home card the double rim, or put an action on it.
- **Don't** stack more than the two first actions above a recipe; the rest goes in "Mais opções" after the steps.
- **Don't** let a running timer disappear when he leaves cooking mode; the timer strip carries it.
- **Don't** put the double rim on more than one card in a view.
- **Don't** use orange for anything but lit flames.
- **Don't** add drop shadows to cards, lists or panels; only the toast and the selected tab lift.
- **Don't** set sentences, buttons or labels in Young Serif.
- **Don't** use a sharp corner; pressable things are pills or circles.
- **Don't** put a label above a heading; use the meta line under it.
- **Don't** use the enamel-rule colour for a line that carries meaning; use the stroke colour.
- **Don't** make a whole timer pill a button.
- **Don't** fade text to signal urgency; move a ring around it instead.
- **Don't** drop a recipe in progress without asking.
- **Don't** use chips for things that cannot be pressed; techniques a lesson teaches go in a meta line ("Você aprende: …").
- **Don't** show the same countdown twice on one screen.
