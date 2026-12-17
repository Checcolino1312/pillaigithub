import Image from 'next/image';
import { Reveal } from '@/components/ui/Reveal';
import { ADI, PHOTOS } from '@/lib/site';
import { eventiPerFormato, formatData } from '@/lib/eventi';
import styles from './Formats.module.css';

const FORMATI = [
  {
    id: 'botteghe',
    nome: 'Botteghe Aperte',
    sotto: 'Oria Pop Up Shops',
    foto: PHOTOS.vetrina,
    adi: true,
    testo: [
      'Per l’estate, artigiani, creativi e commercianti aprono i locali sfitti di Via Roma come botteghe temporanee. Le vetrine si riaccendono e la strada torna a essere un posto dove fermarsi.',
      'Intorno alle botteghe: cura del verde, musica e degustazioni.',
    ],
  },
  {
    id: 'musica',
    nome: 'Musica nei luoghi nascosti',
    sotto: 'Concerti dove di solito non si suona',
    foto: PHOTOS.pianoforte,
    logo: { src: '/img/logo2.png', w: 2952, h: 1725, alt: "Logo di Tutta un'altra musica" },
    testo: [
      'Il Quartiere Ebraico, le corti, il chiostro di Parco Montalbano. Portiamo musicisti dove la pietra fa da cassa armonica e il pubblico ascolta a due passi da chi suona.',
      'Tutta un’altra musica, alla terza edizione, porta il centro storico sotto una luce diversa.',
    ],
  },
  {
    id: 'strada',
    nome: 'Feste di strada',
    sotto: 'Tavolate, DJ set, auto d’epoca',
    foto: PHOTOS.festa,
    logo: { src: '/img/logo-ahpero.png', w: 360, h: 537, alt: 'Logo di Ahperò, il grande aperitivo', verticale: true },
    testo: [
      'Una tavolata lunga quanto un vicolo, Via Roma che balla fino a tardi, le auto d’epoca sulla Scalinata Astore. Occasioni semplici per ritrovarsi fuori casa, tra vicini e con chi arriva da fuori.',
      'Ahperò è il grande aperitivo in strada di Botteghe Aperte: una sera d’agosto in Via Roma, con i DJ set. Nel 2026 è arrivato alla seconda edizione.',
    ],
  },
];

export function Formats() {
  return (
    <section id="cosa-facciamo" className={styles.section} aria-labelledby="formati-titolo">
      <div className="wrap">
        <Reveal className={styles.head}>
          <h2 id="formati-titolo" className={`serif ${styles.title}`}>
            Tre modi di accendere il centro storico.
          </h2>
          <p className={styles.intro}>
            Ogni formato nasce da un luogo preciso di Oria e dalle persone che lo animano. Insieme fanno la stagione
            di Pillaai.
          </p>
        </Reveal>

        <ol className={styles.list}>
          {FORMATI.map((f, i) => {
            const eventi = eventiPerFormato(f.id);
            return (
              <li key={f.id} className={`${styles.row} ${i % 2 ? styles.flip : ''}`}>
                <Reveal as="figure" className={styles.media}>
                  <Image
                    src={f.foto.src}
                    alt={f.foto.alt}
                    width={f.foto.w}
                    height={f.foto.h}
                    sizes="(max-width: 900px) 100vw, 55vw"
                  />
                </Reveal>

                <Reveal delay={100} className={styles.body}>
                  <p className={styles.num} aria-hidden>
                    {String(i + 1).padStart(2, '0')}
                  </p>
                  <h3 className={`serif ${styles.name}`}>{f.nome}</h3>
                  <p className={styles.sotto}>{f.sotto}</p>
                  {f.testo.map((t) => (
                    <p key={t} className={styles.text}>
                      {t}
                    </p>
                  ))}

                  {f.logo && (
                    <Image src={f.logo.src} alt={f.logo.alt} width={f.logo.w} height={f.logo.h} className={f.logo.verticale ? `${styles.logo} ${styles.logoVerticale}` : styles.logo} sizes="180px" />
                  )}

                  {f.adi && (
                    <a href="#selezione" className={styles.adi}>
                      <span className={styles.adiPlate}>
                        <Image src={ADI.logo.src} alt={ADI.logo.alt} width={ADI.logo.w} height={ADI.logo.h} sizes="96px" />
                      </span>
                      <span>
                        Selezione ADI Design Index {ADI.anno}
                        <span className={styles.adiCat}>{ADI.categoria}</span>
                      </span>
                    </a>
                  )}

                  {eventi.length > 0 && (
                    <div className={styles.past}>
                      <p className={styles.pastLabel}>Nel 2026</p>
                      <ul>
                        {eventi.map((e) => {
                          const d = formatData(e.data);
                          return (
                            <li key={e.id}>
                              <span className={styles.pastDate}>
                                {d.giorno} {d.mese}
                              </span>
                              <span>
                                {e.titolo}
                                <span className={styles.pastPlace}>, {e.luogo}</span>
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  )}
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
