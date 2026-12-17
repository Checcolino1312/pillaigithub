// Dati del sito in un posto solo: contatti, social, partner, foto.

export const SITE = {
  name: 'Pillaai',
  legalName: 'Pillaai ETS',
  url: 'https://www.pillaai.it',
  email: 'info@pillaai.it',
  city: 'Oria (BR)',
  // Profili social. Se uno è null, il suo link non compare.
  instagram: { handle: 'pillaai_ets', url: 'https://www.instagram.com/pillaai_ets/' },
  facebook: 'https://www.facebook.com/profile.php?id=61574146438601',
};

// Selezione ADI Design Index 2026 (fonte: Oraspot, portfolio Pillaai).
// L'ADI Design Index è la preselezione annuale del Premio Compasso d'Oro ADI.
export const ADI = {
  anno: 2026,
  progetto: 'Botteghe Aperte, Oria Pop Up Shops',
  categoria: 'Design per il sociale',
  logo: { src: '/img/adi/adi-design-index.png', w: 635, h: 362, alt: "ADI Design Index, Selezione Compasso d'Oro" },
  url: 'https://www.adi-design.org/',
};

export const PARTNERS = [
  { name: 'Era Invest Italia', logo: '/img/erainvest.png', width: 2116, height: 388 },
  { name: "Ca' Nanà", logo: '/img/canana.png', width: 4500, height: 1104 },
];

const S = '/img/stagione-2026';

// Foto della stagione 2026. Le didascalie descrivono ciò che si vede, senza
// attribuire una foto a un evento preciso quando non è certo.
export const PHOTOS = {
  hero: { src: `${S}/galleria-04.jpg`, w: 2000, h: 1334, alt: 'Via Roma di sera, piena di gente sotto i fili di lampadine, durante Botteghe Aperte 2026' },
  apertura: { src: `${S}/apertura.jpg`, w: 2000, h: 1334, alt: 'Una signora balla tra la gente in Via Roma, davanti alle vetrine illuminate' },
  vetrina: { src: `${S}/cap2-1.jpg`, w: 2000, h: 1334, alt: 'La vetrina di una bottega pop-up con borse intrecciate e un cappotto leopardato' },
  bigiotteria: { src: `${S}/galleria-01.jpg`, w: 2000, h: 1334, alt: 'Una ragazza guarda collane e orecchini artigianali appesi in una bottega' },
  pianoforte: { src: `${S}/galleria-09.jpg`, w: 2000, h: 1334, alt: 'Una pianista suona un pianoforte a coda davanti a un muro di pietra illuminato di blu' },
  festa: { src: `${S}/galleria-05.jpg`, w: 2000, h: 1334, alt: 'La folla balla in strada, vista dall’alto, tra le luci della festa' },
};

export const GALLERY = [
  { src: `${S}/galleria-08.jpg`, w: 2000, h: 1334, alt: 'Una ragazza balla con le braccia alzate in mezzo alla folla nel vicolo' },
  { src: `${S}/galleria-02.jpg`, w: 2000, h: 1334, alt: 'Un’artista dipinge acquerelli su un tavolino in strada' },
  { src: `${S}/galleria-07.jpg`, w: 2000, h: 1334, alt: 'Un DJ alla consolle in un vicolo, sotto un balcone in ferro battuto' },
  { src: `${S}/galleria-11.jpg`, w: 2000, h: 1334, alt: 'Un duo di violino e tastiera suona davanti a un portone di legno' },
  { src: `${S}/cap2-2.jpg`, w: 2000, h: 1334, alt: 'Via Roma affollata, con i piatti decorati appesi al muro di una bottega' },
  { src: `${S}/galleria-12.jpg`, w: 2000, h: 1334, alt: 'Il pubblico seduto in una corte del centro storico' },
  { src: '/img/home_1.jpg', w: 2048, h: 1536, alt: 'Violino e contrabbasso suonano su una scalinata del centro storico', credit: 'Debora Mele' },
  { src: `${S}/galleria-06.jpg`, w: 2000, h: 1334, alt: 'Una coppia balla ridendo davanti a una bottega' },
  { src: `${S}/galleria-14.jpg`, w: 2000, h: 1334, alt: 'Una bottega di profumi e candele aperta di sera, piena di visitatori' },
  { src: `${S}/galleria-10.jpg`, w: 2000, h: 1334, alt: 'Persone sedute sui gradini di una scalinata, di sera' },
  { src: '/img/gallery/3.jpg', w: 2048, h: 1536, alt: 'Un decoro di luce gialla proiettato su un muro del Quartiere Ebraico', credit: 'Debora Mele' },
  { src: `${S}/galleria-03.jpg`, w: 2000, h: 1334, alt: 'Una signora seduta guarda il cortile dove la gente balla sotto un arco' },
  { src: `${S}/galleria-13.jpg`, w: 2000, h: 1334, alt: 'Gente in una corte con un’installazione di fili colorati appesa al muro' },
  { src: `${S}/galleria-15.jpg`, w: 2000, h: 1334, alt: 'Borse di stoffa esposte su un cavalletto in un vicolo' },
];
