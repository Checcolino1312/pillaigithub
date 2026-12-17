// /llms.txt: presentazione di Pillaai in testo semplice per ChatGPT, Claude, Perplexity e simili
// (formato https://llmstxt.org). Si genera dai dati del sito, quindi resta allineata alla pagina.

import { ADI, PARTNERS, SITE } from '@/lib/site';
import { EVENTI, FORMATI, formatData } from '@/lib/eventi';
import { SEO } from '@/lib/seo';

export const dynamic = 'force-static';

const MESI = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];

function dataEstesa(iso) {
  const d = formatData(iso);
  const m = MESI[Number(iso.slice(5, 7)) - 1];
  return `${d.giorno} ${m} ${d.anno}`;
}

function testo() {
  const anni = [...new Set(EVENTI.map((e) => e.data.slice(0, 4)))].sort().reverse();
  const programma = anni
    .map((anno) => {
      const righe = EVENTI.filter((e) => e.data.startsWith(anno))
        .sort((a, b) => a.data.localeCompare(b.data))
        .map(
          (e) =>
            `- ${dataEstesa(e.data)}, ore ${e.ora}: ${e.titolo} (${FORMATI[e.formato]}). ${e.sottotitolo}. Luogo: ${e.luogo}, Oria. Organizza: ${e.organizzatore}.`,
        );
      return `### Stagione ${anno}\n\n${righe.join('\n')}`;
    })
    .join('\n\n');

  const social = [
    SITE.instagram && `- Instagram: [@${SITE.instagram.handle}](${SITE.instagram.url})`,
    SITE.facebook && `- Facebook: [Pillaai](${SITE.facebook})`,
  ]
    .filter(Boolean)
    .join('\n');

  return `# ${SITE.legalName}

> ${SEO.description}

Pillaai è un'associazione del terzo settore (ETS) di Oria, in provincia di Brindisi, in Puglia. Il nome viene da "Pillaai!", esclamazione del dialetto oritano che si dice davanti a qualcosa che non ti aspettavi (stupore, incredulità): è quello che l'associazione vuole sentir dire in ogni vicolo del centro storico. Per anni il centro di Oria è rimasto in silenzio: vetrine sfitte e sere vuote. Pillaai mette insieme professionisti, artisti, artigiani, commercianti, musicisti e volontari per riaccenderlo. Il motto è "energia creAttiva".

## Cosa fa

- **${FORMATI.botteghe}** (Oria Pop Up Shops): d'estate artigiani, creativi e commercianti aprono i locali sfitti di Via Roma come botteghe temporanee.
- **${FORMATI.musica}**: concerti nel Quartiere Ebraico, nelle corti e nel chiostro di Parco Montalbano. Ne fa parte "Tutta un'altra musica", arrivata nel 2026 alla terza edizione.
- **${FORMATI.strada}**: tavolate nei vicoli, DJ set in Via Roma, auto d'epoca sulla Scalinata Astore, e Ahperò, il grande aperitivo in strada di Botteghe Aperte.

## Riconoscimenti

- ${ADI.progetto} è stato selezionato nell'ADI Design Index ${ADI.anno}, categoria ${ADI.categoria}. L'ADI Design Index è la preselezione annuale dell'Associazione per il Disegno Industriale per il Premio Compasso d'Oro.

## Programma

${programma}

## Contatti

- Sito: ${SITE.url}
- Email: ${SITE.email}
- Sede: ${SITE.city}, Puglia, Italia
${social}

## Chi lo sostiene

${PARTNERS.map((p) => `- ${p.name}`).join('\n')}

## Crediti

- Identità visiva, comunicazione e sito: [Oraspot creative factory](https://www.oraspot.it/portfolio/pillaai/)
- Foto: Oraspot e Debora Mele
`;
}

export function GET() {
  return new Response(testo(), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  });
}
