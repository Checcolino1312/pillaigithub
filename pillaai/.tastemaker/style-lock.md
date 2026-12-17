# Style lock: Pillaai

Direzione: "il manifesto di Via Roma". Un programma di festa di paese stampato, di notte, sulla
pietra leccese. Fonte visiva: logo Pillaai (wordmark a pennello + sole a puntini) e foto notturne
della stagione 2026 (Oraspot, Debora Mele).

Mood: warm, brand-locked (colori estratti dal logo, non generati).
Aesthetic mode: nessuno.

## Palette (estratta da public/assets/logos/pillaai-lockup.png)
| Token | Hex | Ruolo |
|---|---|---|
| notte | #1d3f77 | blu del wordmark, titoli su chiaro, pulsanti secondari |
| notte-900 | #142c55 | sfondi scuri: header pieno, Sole, Galleria, footer |
| rosso | #c81147 | azione principale, accenti su chiaro, sfondo Partecipa |
| lanterna | #f2cf63 | accento SOLO su notte/notte-900 |
| pietra | #f4ede1 | sfondo chiaro principale |
| carta | #ffffff | superfici, testo su scuro |
| inchiostro | #17191f | testo |
| grigio | #5b5a55 | testo secondario su chiaro |
| nebbia | #c9d3e6 | testo secondario su scuro |
| filo | #d9cfbd | filetti decorativi |

## Color contract (check_contrast.py --matrix + coppie singole)
- Testo ammesso: inchiostro/pietra 15.10, inchiostro/carta 17.57, notte/carta 10.35, notte/pietra 8.89,
  carta/rosso 5.79, rosso/pietra 4.98, rosso/carta 5.79, grigio/pietra 5.94, grigio/carta 6.91,
  lanterna/notte-900 9.12, lanterna/notte 6.84, nebbia/notte-900 9.17, carta/notte-900 13.80,
  placeholder #6a675f/pietra 4.85.
- UI (>=3): bordo campi #8a7f6c/pietra 3.38.
- VIETATO: rosso su notte/notte-900 (2.38), inchiostro su notte (1.70). Sul blu l'accento è la lanterna.

## Tipografia
- Titoli: Fraunces (SOFT 100, WONK 0, opsz auto), peso 500, interlinea 0.95-1.05, tracking -0.02em.
- Testo e dati: Instrument Sans; cifre tabellari nelle date.
- Niente Caveat o finto pennello: l'unica voce a pennello è il logo.

## Forme e spazi
- Raggio 3px ovunque. Niente ombre sulle card. Filetti sottili come separatori.
- Scala spazi da 4px (--s-1..--s-9); sezioni clamp(5rem..9.5rem), sezioni "tight" clamp(4rem..6.5rem).
- Nessuna linea diagonale accanto alle foto: ha senso solo con foto tagliate in diagonale (rifiutata dall'utente il 2026-12-17). Unico elemento grafico: il sole SVG.

## Movimento
- Reveal: opacità + 12px, 450ms, ease-out, una volta. Hero: foto 1.05->1 (1.4s) e righe sfalsate al caricamento.
- Sole: anello che si traccia (900ms) poi puntini in senso orario. Hover solo con pointer fine, max 300ms.
- prefers-reduced-motion: regola globale in globals.css.

## Asset cast
- Hero: stagione-2026/galleria-04.jpg (Via Roma dall'alto). Silenzio: apertura.jpg.
- Formati: cap2-1 (vetrina), galleria-09 (pianoforte), galleria-05 (festa).
- Galleria: 14 foto (12 Oraspot + 2 Debora Mele). Loghi: logo.png (wordmark bianco), pill.png (footer), logo2.png (Tutta un'altra musica).
- Illustrazioni: nessuna (scelta: foto reali + sole SVG del brand).
