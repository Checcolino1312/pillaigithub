'use client';
import { useState } from 'react';
import { Reveal } from '@/components/ui/Reveal';
import { Icon } from '@/components/ui/Icon';
import { SITE } from '@/lib/site';
import styles from './Partecipa.module.css';

const PORTE = [
  {
    id: 'locale',
    domanda: 'Hai un locale sfitto nel centro storico?',
    testo: 'Prestalo per una stagione a un artigiano o a un creativo: con Botteghe Aperte la vetrina torna accesa.',
  },
  {
    id: 'creativo',
    domanda: 'Sei artigiano, artista o musicista?',
    testo: 'Cerchiamo chi vuole aprire una bottega temporanea, suonare in una corte o portare il proprio lavoro in strada.',
  },
  {
    id: 'volontario',
    domanda: 'Vuoi dare una mano?',
    testo: 'Allestimenti, accoglienza, comunicazione, una sera di festa da organizzare: ogni raggio conta.',
  },
];

const OPZIONI = {
  locale: 'Ho un locale sfitto',
  creativo: 'Sono artigiano, artista o musicista',
  volontario: 'Voglio dare una mano',
  altro: 'Altro',
};

export function Partecipa() {
  const [chi, setChi] = useState('locale');
  const [aperto, setAperto] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const nome = String(f.get('nome') || '').trim();
    const subject = `Partecipa: ${OPZIONI[chi]}${nome ? ` (${nome})` : ''}`;
    const body = [
      String(f.get('messaggio') || '').trim(),
      '',
      '---',
      `Nome: ${nome}`,
      `Email: ${String(f.get('email') || '').trim()}`,
      `Chi sono: ${OPZIONI[chi]}`,
    ].join('\n');
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setAperto(true);
  };

  return (
    <section id="partecipa" className={styles.section} aria-labelledby="partecipa-titolo">
      <div className={`wrap ${styles.grid}`}>
        <div>
          <Reveal>
            <h2 id="partecipa-titolo" className={`serif ${styles.title}`}>
              Il prossimo raggio puoi essere tu.
            </h2>
          </Reveal>

          <ul className={styles.porte}>
            {PORTE.map((p, i) => (
              <Reveal as="li" key={p.id} delay={i * 70}>
                <button
                  type="button"
                  className={`${styles.porta} ${chi === p.id ? styles.portaOn : ''}`}
                  aria-pressed={chi === p.id}
                  onClick={() => {
                    setChi(p.id);
                    document.getElementById('partecipa-nome')?.focus();
                  }}
                >
                  <span className={`serif ${styles.domanda}`}>{p.domanda}</span>
                  <span className={styles.portaTesto}>{p.testo}</span>
                </button>
              </Reveal>
            ))}
          </ul>
        </div>

        <Reveal delay={120} className={styles.formWrap}>
          <form className={styles.form} onSubmit={onSubmit}>
            <p className={styles.formHead}>Scrivici due righe: ti rispondiamo noi.</p>

            <label className={styles.field}>
              <span>Chi sei</span>
              <select name="chi" value={chi} onChange={(e) => setChi(e.target.value)}>
                {Object.entries(OPZIONI).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v}
                  </option>
                ))}
              </select>
            </label>

            <div className={styles.row}>
              <label className={styles.field}>
                <span>Nome</span>
                <input id="partecipa-nome" name="nome" type="text" autoComplete="name" required />
              </label>
              <label className={styles.field}>
                <span>Email</span>
                <input name="email" type="email" autoComplete="email" inputMode="email" required />
              </label>
            </div>

            <label className={styles.field}>
              <span>Raccontaci la tua idea</span>
              <textarea
                name="messaggio"
                rows={4}
                placeholder="Il locale, il talento o l'aiuto che vuoi portare…"
              />
            </label>

            <button type="submit" className={styles.submit}>
              Prepara la mail <Icon name="arrow" size={18} />
            </button>

            <p className={styles.hint} role="status">
              {aperto ? (
                <>
                  Abbiamo aperto il tuo programma di posta con il messaggio pronto: manca solo &quot;Invia&quot;. Se non si
                  è aperto, scrivici a{' '}
                  <a href={`mailto:${SITE.email}`} className="link">
                    {SITE.email}
                  </a>
                  .
                </>
              ) : (
                <>
                  Il modulo apre il tuo programma di posta. Oppure scrivi direttamente a{' '}
                  <a href={`mailto:${SITE.email}`} className="link">
                    {SITE.email}
                  </a>
                  .
                </>
              )}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
