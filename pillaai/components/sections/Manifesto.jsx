import Image from 'next/image';
import { Reveal } from '@/components/ui/Reveal';
import { SunMark } from '@/components/ui/SunMark';
import { PHOTOS } from '@/lib/site';
import styles from './Manifesto.module.css';

const RETE = ['professionisti', 'artisti', 'artigiani', 'commercianti', 'musicisti', 'volontari', 'sognatori'];

export function Manifesto() {
  const p = PHOTOS.apertura;
  return (
    <>
      {/* ---- Il silenzio: il problema ---- */}
      <section id="chi-siamo" className={styles.silenzio} aria-labelledby="silenzio-titolo">
        <div className={`wrap ${styles.silenzioGrid}`}>
          <Reveal className={styles.silenzioCopy}>
            <h2 id="silenzio-titolo" className={`serif ${styles.big}`}>
              Per anni il cuore di Oria è rimasto in silenzio.
            </h2>
            <div className={styles.twoSilences}>
              <p>
                <strong>Silenzio economico.</strong> Vetrine abbassate lungo Via Roma, botteghe storiche chiuse,
                locali sfitti da anni.
              </p>
              <p>
                <strong>Silenzio sonoro.</strong> Sere d&apos;estate senza musica, vicoli e corti dove non passava
                più nessuno.
              </p>
            </div>
            <p className={styles.lead}>
              Pillaai è un&apos;associazione del Terzo Settore nata a Oria per restituire voce e luce a questi luoghi,
              una sera alla volta, insieme alle persone che nel centro storico vivono e lavorano.
            </p>
          </Reveal>

          <Reveal as="figure" delay={120} className={styles.photo}>
            <Image src={p.src} alt={p.alt} width={p.w} height={p.h} sizes="(max-width: 900px) 100vw, 48vw" />
            <figcaption>Via Roma durante Botteghe Aperte, estate 2026.</figcaption>
          </Reveal>
        </div>
      </section>

      {/* ---- Il sole: la risposta ---- */}
      <section className={`${styles.sole} on-night`} aria-labelledby="sole-titolo">
        <div className={`wrap ${styles.soleGrid}`}>
          <Reveal className={styles.sunWrap}>
            <SunMark title="Il sole di Pillaai: un anello circondato da puntini" />
          </Reveal>

          <div className={styles.soleCopy}>
            <Reveal>
              <h2 id="sole-titolo" className={`serif ${styles.big}`}>
                Ogni raggio del sole è una persona.
              </h2>
              <p className={styles.lead}>
                Il sole del nostro logo è quello che illumina i vicoli del centro storico. I puntini che lo circondano
                sono i suoi raggi: il contributo di ognuno. Presi uno per uno sono piccoli. In cerchio, fanno luce.
              </p>
            </Reveal>

            <Reveal delay={100}>
              <p className={styles.reteLabel}>La rete di Pillaai è fatta di</p>
              <ul className={`serif ${styles.rete}`}>
                {RETE.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={160}>
              <p className={styles.note}>
                Per noi rigenerare un luogo vuol dire prima di tutto rigenerare le relazioni: rimettere al centro la
                comunità, il territorio e una bellezza che a Oria c&apos;è già, e aspetta solo di essere vista.
              </p>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
