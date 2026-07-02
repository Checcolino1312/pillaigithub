# PILLAAI — *energia creAttiva*

Sito ufficiale di **PILLAAI**, progetto culturale e di rigenerazione urbana per il
centro storico di **Oria** (Puglia). Migrato da un sito statico HTML/Bootstrap a
**Next.js**, implementando il **PILLAAI Design System**.

## Stack

- **Next.js 14** (App Router) + **React 18**
- Stili: CSS variables (design tokens) + inline styles dei componenti — nessun framework CSS
- Icone: [Bootstrap Icons](https://icons.getbootstrap.com/) via CDN
- Font: Zilla Slab (display), Bitter (testo), Caveat (accento brush) via Google Fonts

## Sviluppo

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build di produzione
npm run start    # serve la build
```

## Struttura

```
app/
  layout.js          # <html>, metadata SEO, link Bootstrap Icons
  page.js            # composizione homepage (gestisce scroll + smooth nav)
  globals.css        # design tokens (colori, tipografia, spaziatura, effetti) + base
components/
  ui/                # primitive del design system
    Button, Badge, Tag, Input, Card, SectionHeading, EventCard
  sections/          # sezioni della pagina
    Header, Hero, About, Events (PastEvents + NextEvent), Gallery, ContactCTA, Footer
public/
  img/               # fotografie e logo del brand
  assets/logos/      # lockup PILLAAI
_legacy/             # vecchio sito statico HTML/Bootstrap (archiviato)
```

## Design System

Implementa il progetto **PILLAAI Design System** (claude.ai/design,
id `5a157b6a-772a-4f30-bdac-6b1833bbc39d`): due primari (Pillaai Red `#fb333d`,
Pillaai Blue `#004fc0`), palette festival, superfici bianco/cream/ink, type slab-serif.

> **Nota font.** Le guideline indicano *Railla Sore* e *Mesveda Slab* (non liberi);
> qui sono sostituiti da Zilla Slab e Bitter. Per usare gli originali, sostituire
> l'`@import` in `app/globals.css` con regole `@font-face`.

## Contatti / form

Il form in `ContactCTA` mostra attualmente uno stato di conferma lato client
(nessun invio reale). Per inviare email collegare un endpoint API
(`app/api/contact/route.js`) o un servizio esterno.
