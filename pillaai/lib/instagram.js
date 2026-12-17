// Ultimi post Instagram tramite Behold.so (https://behold.so), lo stesso sistema
// dei siti Ruggieri e Marianna Interiors.
//
// Configurazione: su behold.so si collega il profilo Instagram di Pillaai, si crea
// un feed JSON e il suo ID va nella variabile d'ambiente BEHOLD_FEED_ID
// (.env.local in locale, variabili d'ambiente sull'hosting).
// Senza ID, o se Behold non risponde, la funzione restituisce [] e la sezione
// mostra solo il link al profilo.

const MAX_POSTS = 6;

/** Prima riga utile della didascalia: niente hashtag, massimo 110 caratteri. */
function primaRiga(testo) {
  const riga =
    String(testo || '')
      .split('\n')
      .map((l) => l.trim())
      .find((l) => l && !l.startsWith('#')) || '';
  const pulita = riga.replace(/\s#\S+/g, '').trim();
  return pulita.length > 110 ? pulita.slice(0, 107).trimEnd() + '...' : pulita;
}

/** Trasforma la risposta di Behold nei post che servono alla pagina. Prima i reel. */
export function mappaPostBehold(data) {
  const posts = Array.isArray(data) ? data : (data && data.posts) || [];
  const isVideo = (p) => p.isReel === true || p.mediaType === 'VIDEO';
  const ordinati = [...posts.filter(isVideo), ...posts.filter((p) => !isVideo(p))];

  return ordinati
    .map((p) => {
      const size = p.sizes?.large ?? p.sizes?.full ?? p.sizes?.medium;
      if (!p.id || !p.permalink || !size?.mediaUrl || !size.width || !size.height) return null;
      return {
        id: String(p.id),
        permalink: p.permalink,
        caption: primaRiga(p.prunedCaption ?? p.caption),
        isVideo: isVideo(p),
        image: { src: size.mediaUrl, width: size.width, height: size.height },
      };
    })
    .filter(Boolean)
    .slice(0, MAX_POSTS);
}

/**
 * Accetta sia l'ID ("895BD46QUvJffHo9qSS7") sia l'indirizzo completo del feed
 * ("https://feeds.behold.so/895BD46QUvJffHo9qSS7"), con spazi o virgolette di troppo.
 */
export function idFeedBehold(valore) {
  const pulito = String(valore || '').trim().replace(/^["']|["']$/g, '').trim();
  if (!pulito) return '';
  return pulito.replace(/^https?:\/\/feeds\.behold\.so\//i, '').split(/[/?#]/)[0];
}

export async function getInstagramPosts() {
  const feedId = idFeedBehold(process.env.BEHOLD_FEED_ID);
  if (!feedId) {
    console.warn('[instagram] BEHOLD_FEED_ID non impostata: mostro solo il link al profilo.');
    return [];
  }
  try {
    const res = await fetch(`https://feeds.behold.so/${encodeURIComponent(feedId)}`, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) {
      console.warn(`[instagram] Behold ha risposto ${res.status} per il feed ${feedId}.`);
      return [];
    }
    const posts = mappaPostBehold(await res.json());
    if (!posts.length) console.warn(`[instagram] Il feed ${feedId} non contiene post utilizzabili.`);
    return posts;
  } catch (err) {
    console.warn(`[instagram] Feed Behold non raggiungibile: ${err?.message || err}`);
    return [];
  }
}
