# Pillaai, energia creAttiva

Sito di **Pillaai ETS**, l'associazione che riporta gente, musica e botteghe nel centro storico
di **Oria** (BR): Botteghe Aperte in Via Roma, concerti nel Quartiere Ebraico e nelle corti,
feste nei vicoli. Identità visiva: Oraspot creative factory.

## Stack

- **Next.js 14** (App Router) + **React 18**, nessuna altra dipendenza
- Stili: token in `app/globals.css` + **CSS Modules** per sezione
- Font: **Fraunces** (titoli) e **Instrument Sans** (testo) via `next/font`, ospitati dal sito
- Icone: SVG in linea (`components/ui/Icon.jsx`)

## Sviluppo

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build di produzione
npm run start    # serve la build
```

## Dove si cambiano i contenuti

| Cosa | File |
|---|---|
| Eventi (prossimi e archivio) | `lib/eventi.js` |
| Email, Instagram, Facebook, partner, foto e didascalie, selezione ADI | `lib/site.js` |
| Testi delle sezioni | `components/sections/*.jsx` |

**Eventi.** Si aggiunge un oggetto all'array `EVENTI` in `lib/eventi.js`. La pagina decide da sola
cosa mostrare: gli eventi da oggi in poi vanno in "Prossimi appuntamenti"; se non ce ne sono
compare "La stagione 2027 è in preparazione". Gli eventi 2026 restano come archivio.

**Social.** In `lib/site.js` ci sono i profili Instagram (@pillaai_ets) e Facebook. Se un campo è `null`,
il suo link non compare.

## SEO, anteprime dei link e AI

- **Titolo, descrizione, testi dell'anteprima e dati strutturati** (organizzazione, sito, eventi): `lib/seo.js`.
  Gli eventi nei dati strutturati e in `/llms.txt` si prendono da soli da `lib/eventi.js`.
- **Immagine di anteprima** (WhatsApp, Facebook, X, LinkedIn): `public/img/og-pillaai.jpg`, 1200x630 e
  sotto i 300 KB, perché WhatsApp non mostra immagini troppo pesanti.
- **File generati da Next:** `/robots.txt` (aperto anche ai crawler delle AI), `/sitemap.xml`,
  `/manifest.webmanifest`, `/llms.txt` (presentazione in testo semplice per ChatGPT, Claude, Perplexity).
- **Dopo un deploy** si controlla l'anteprima con il Facebook Sharing Debugger
  (developers.facebook.com/tools/debug, "Scrape again" per aggiornare la cache).

## Feed Instagram (Behold.so)

Gli ultimi post Instagram arrivano da [Behold.so](https://behold.so), lo stesso sistema dei siti
Ruggieri e Marianna Interiors.

1. Su behold.so collegare il profilo Instagram di Pillaai e creare un feed di tipo **JSON**.
2. Copiare l'ID del feed.
3. In locale: copiare `.env.local.example` in `.env.local` e scrivere `BEHOLD_FEED_ID=<id>`.
   Sull'hosting: aggiungere la stessa variabile d'ambiente.
4. Handle e URL dei profili sono in `lib/site.js` (`SITE.instagram`, `SITE.facebook`).

La sezione mostra fino a 6 post (prima i reel) e si aggiorna al massimo una volta l'ora.
Senza feed mostra solo il link al profilo; senza profilo non compare.

## Modulo "Partecipa"

Il modulo non ha un server: all'invio apre il programma di posta del visitatore con un messaggio
già compilato per `info@pillaai.it`. Per un invio diretto servirà un endpoint
(es. `app/api/contact/route.js`) o un servizio esterno.

## Struttura

```
app/
  layout.js        # font, metadata, JSON-LD
  page.js          # composizione della pagina (componente server)
  globals.css      # token: colori del logo, tipografia, spazi, movimento
components/
  sections/        # Header, Hero, Manifesto, Formats, Selezione (ADI), Stagione, Gallery, Instagram, Partecipa, Footer
  ui/              # Button, Reveal, Icon, SunMark
lib/               # eventi.js, site.js, instagram.js
public/img/        # logo, foto (stagione-2026/ = foto Oraspot)
_legacy/           # vecchio sito statico HTML/Bootstrap (archiviato)
.tastemaker/       # memoria di design: palette, contrasti, decisioni
```
