// Calendario eventi Pillaai.
// Per aggiungere un evento: copia un oggetto, cambia i campi, rispetta il formato
// della data (AAAA-MM-GG). La pagina decide da sola cosa è "prossimo" e cosa è archivio.
//
// formato: 'botteghe' | 'musica' | 'strada'  (collega l'evento alla sezione "Cosa facciamo")

export const FORMATI = {
  botteghe: 'Botteghe Aperte',
  musica: 'Musica nei luoghi nascosti',
  strada: 'Feste di strada',
};

export const EVENTI = [
  // ---- Stagione 2027: in preparazione. Aggiungere qui le nuove date. ----

  // ---- Stagione 2026 ----
  {
    id: '2026-06-02-vicoli',
    titolo: 'Tra Vicoli e Meraviglie',
    sottotitolo: "Auto d'epoca, artigianato, street food e musica",
    data: '2026-06-02',
    ora: '11:00',
    luogo: 'Scalinata Astore',
    organizzatore: 'Pillaai ETS',
    formato: 'strada',
  },
  {
    id: '2026-07-02-botteghe',
    titolo: 'Inaugurazione di Botteghe Aperte',
    sottotitolo: 'Oria Pop Up Shops. Con DJ MissPia (vintage DJ), cibo e molto altro',
    data: '2026-07-02',
    ora: '20:30',
    luogo: 'Via Roma',
    organizzatore: 'Pillaai ETS',
    formato: 'botteghe',
  },
  {
    id: '2026-07-09-tavolata',
    titolo: 'La Tavolata nel Vicolo',
    sottotitolo: 'Musica dal vivo con la Napule e Corde Band. Posti limitati, su prenotazione',
    data: '2026-07-09',
    ora: '20:30',
    luogo: 'Via San Giovanni Piccolo',
    organizzatore: 'Pillaai ETS e Pascaredda Eventi in Natura',
    formato: 'strada',
  },
  {
    id: '2026-08-12-corte',
    titolo: 'Corte in Festa',
    sottotitolo: 'Una serata jazz con la Hill Valley Band. Posti limitati, su prenotazione',
    data: '2026-08-12',
    ora: '21:00',
    luogo: 'Corte Scarciglia, centro storico',
    organizzatore: 'Pillaai ETS e Pascaredda Eventi in Natura',
    formato: 'musica',
  },
  {
    id: '2026-08-16-ahpero',
    titolo: 'Ahperò, seconda edizione',
    sottotitolo: "Il grande aperitivo di Botteghe Aperte. Con DJ Wep e Aldo Caldo",
    data: '2026-08-16',
    ora: '21:00',
    luogo: 'Via Roma',
    organizzatore: 'Pillaai ETS',
    formato: 'botteghe',
  },
  {
    id: '2026-08-22-tutta',
    titolo: "Tutta un'altra musica, terza edizione",
    sottotitolo: 'Il centro storico sotto una luce diversa',
    data: '2026-08-22',
    ora: '21:00',
    luogo: 'Quartiere Ebraico',
    organizzatore: 'Pillaai ETS',
    formato: 'musica',
  },
  {
    id: '2026-08-27-pianoforte',
    titolo: 'Pianoforte al chiaro di luna',
    sottotitolo: 'Un concerto per pianoforte sotto le stelle',
    data: '2026-08-27',
    ora: '20:30',
    luogo: 'Chiostro di Parco Montalbano',
    organizzatore: 'Pillaai ETS',
    formato: 'musica',
  },
  {
    id: '2026-09-20-natravota',
    titolo: "Pillaai n'atra vota",
    sottotitolo: "Pillaai un'altra volta: Via Roma in festa. Con DJ Mister Ciccio Marinelli",
    data: '2026-09-20',
    ora: '20:00',
    luogo: 'Via Roma',
    organizzatore: 'Pillaai ETS',
    formato: 'strada',
  },
];

const MESI = ['gen', 'feb', 'mar', 'apr', 'mag', 'giu', 'lug', 'ago', 'set', 'ott', 'nov', 'dic'];
const GIORNI = ['dom', 'lun', 'mar', 'mer', 'gio', 'ven', 'sab'];

/** Data locale (senza fuso) da 'AAAA-MM-GG'. */
export function parseData(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function formatData(iso) {
  const dt = parseData(iso);
  return {
    giorno: dt.getDate(),
    mese: MESI[dt.getMonth()],
    settimana: GIORNI[dt.getDay()],
    anno: dt.getFullYear(),
  };
}

/** Divide gli eventi in prossimi (da oggi in poi) e passati (dal più recente). */
export function dividiEventi(oggi = new Date()) {
  const zero = new Date(oggi);
  zero.setHours(0, 0, 0, 0);
  const ordinati = [...EVENTI].sort((a, b) => a.data.localeCompare(b.data));
  const prossimi = ordinati.filter((e) => parseData(e.data) >= zero);
  const passati = ordinati.filter((e) => parseData(e.data) < zero);
  return { prossimi, passati };
}

export function eventiPerFormato(formato) {
  return EVENTI.filter((e) => e.formato === formato && e.data.startsWith('2026'));
}
