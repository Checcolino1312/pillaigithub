'use client';
import React from 'react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';

const EVENTS = [
  {
    id: '51',
    titolo: "Tra Vicoli e Meraviglie – auto d'epoca, artigianato, street food e musica",
    data_inizio: '2026-06-02',
    ora: '11:00',
    luogo: 'Scalinata Astore',
    organizzatore: 'ETS Pillaai',
    descrizione: "Esposizione di auto d'epoca, artigianato locale, street food e musica",
  },
  {
    id: '77',
    titolo: 'INAUGURAZIONE Botteghe Aperte – Oria Pop Up Shops',
    data_inizio: '2026-07-02',
    ora: '20:30',
    luogo: 'Via Roma',
    organizzatore: 'ETS Pillaai',
    descrizione: 'Inaugurazione della rassegna Botteghe Aperte – Oria Pop Up Shops. DJ MissPia (Vintage DJ), food and more',
  },
  {
    id: '80',
    titolo: 'La Tavolata nel Vicolo',
    data_inizio: '2026-07-09',
    ora: '20:30',
    luogo: 'Via S. Giovanni Piccolo',
    organizzatore: 'ETS Pillaai / Pascaredda Eventi in Natura',
    descrizione: 'Musica dal vivo con la Napule e Corde Band. Prenotazione obbligatoria, posti limitati',
  },
  {
    id: '136',
    titolo: 'Corte in Festa',
    data_inizio: '2026-08-12',
    ora: '21:00',
    luogo: 'Centro Storico, Corte Scarciglia',
    organizzatore: 'ETS Pillaai / Pascaredda Eventi in Natura',
    descrizione: 'Serata di musica jazz con la Hill Valley Band. Prenotazione obbligatoria, posti limitati',
  },
  {
    id: '138',
    titolo: 'AHPERÒ – il grande aperitivo di Botteghe Aperte, II Ed.',
    data_inizio: '2026-08-16',
    ora: '21:00',
    luogo: 'Via Roma',
    organizzatore: 'ETS Pillaai',
    descrizione: 'Seconda edizione di Ahperò. DJ Wep & Aldo Caldo',
  },
  {
    id: '141',
    titolo: "TUTTA UN'ALTRA MUSICA – III Ed.",
    data_inizio: '2026-08-22',
    ora: '21:00',
    luogo: 'Quartiere Ebraico',
    organizzatore: 'ETS Pillaai',
    descrizione: 'Terza edizione nel suggestivo Quartiere Ebraico',
  },
  {
    id: '143',
    titolo: 'Pianoforte al chiaro di luna',
    data_inizio: '2026-08-27',
    ora: '20:30',
    luogo: 'Chiostro Parco Montalbano',
    organizzatore: 'ETS Pillaai',
    descrizione: 'Concerto di pianoforte sotto le stelle nel Chiostro di Parco Montalbano',
  },
  {
    id: '152',
    titolo: "PILLAAI N'ATRA VOTA",
    data_inizio: '2026-09-20',
    ora: '20:00',
    luogo: 'Via Roma',
    organizzatore: 'ETS Pillaai',
    descrizione: "Pillaai un'altra volta – Via Roma con musica e festa. DJ Mister Ciccio Marinelli",
  },
];

const MON_SHORT = ['Gen', 'Feb', 'Mar', 'Apr', 'Mag', 'Giu', 'Lug', 'Ago', 'Set', 'Ott', 'Nov', 'Dic'];
const MON_FULL = ['Gennaio', 'Febbraio', 'Marzo', 'Aprile', 'Maggio', 'Giugno', 'Luglio', 'Agosto', 'Settembre', 'Ottobre', 'Novembre', 'Dicembre'];
const ACCENTS = ['#fb333d', '#004fc0', '#f28743', '#5c113c'];

function buildMonths() {
  const oggi = new Date();
  oggi.setHours(0, 0, 0, 0);

  const parsed = EVENTS.map((r, i) => {
    const [y, m, d] = r.data_inizio.split('-').map(Number);
    const date = new Date(y, m - 1, d);
    return {
      id: r.id, date, monIdx: m - 1, year: y,
      weekday: date.toLocaleDateString('it-IT', { weekday: 'short' }).replace('.', ''),
      day: String(d),
      mon: MON_SHORT[m - 1],
      title: r.titolo,
      place: r.luogo,
      time: 'ore ' + r.ora,
      org: r.organizzatore,
      desc: r.descrizione,
      accent: ACCENTS[i % ACCENTS.length],
      opacity: 1, status: null, chipBg: '', chipFg: '',
    };
  });

  const nextIdx = parsed.findIndex(e => e.date.getTime() >= oggi.getTime());
  parsed.forEach((e, i) => {
    if (e.date.getTime() < oggi.getTime()) {
      e.opacity = 0.55;
      e.status = 'Concluso'; e.chipBg = 'var(--gray-200)'; e.chipFg = 'var(--gray-700)';
    } else if (e.date.getTime() === oggi.getTime()) {
      e.status = 'Oggi'; e.chipBg = '#fb333d'; e.chipFg = '#ffffff';
    } else if (i === nextIdx) {
      e.status = 'Prossimo'; e.chipBg = 'var(--blue-100)'; e.chipFg = 'var(--blue)';
    }
  });

  const mesi = [];
  parsed.forEach(e => {
    let g = mesi[mesi.length - 1];
    if (!g || g.monIdx !== e.monIdx) {
      g = { monIdx: e.monIdx, label: MON_FULL[e.monIdx] + ' ' + e.year, eventi: [] };
      mesi.push(g);
    }
    g.eventi.push(e);
  });
  return mesi;
}

export function Events() {
  // Status chips depend on "today": compute after mount so SSR and client agree
  const [mesi, setMesi] = React.useState(null);
  const [openId, setOpenId] = React.useState(null);

  React.useEffect(() => { setMesi(buildMonths()); }, []);

  const toggle = (id) => setOpenId(o => (o === id ? null : id));

  return (
    <section id="eventi" style={{ background: 'var(--cream)', padding: 'var(--section-y) 0' }}>
      <div style={{ maxWidth: 980, margin: '0 auto', padding: '0 var(--container-pad)' }}>
        <Reveal>
          <SectionHeading eyebrow="Calendario" title="Eventi 2026"
            lead="Otto appuntamenti tra vicoli, corti e scalinate del centro storico di Oria. Ingresso libero, energia garantita." />
        </Reveal>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 44, marginTop: 48 }}>
          {(mesi || []).map((mese, mi) => (
            <Reveal key={mese.label} delay={mi * 60} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <p style={{
                fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 13,
                letterSpacing: 'var(--tracking-eyebrow)', textTransform: 'uppercase',
                color: 'var(--text-eyebrow)', margin: 0, display: 'flex', alignItems: 'center', gap: 14,
              }}>
                {mese.label}
                <span style={{ flex: 1, height: 1, background: 'var(--gray-300)', display: 'block' }} />
              </p>
              {mese.eventi.map(ev => {
                const open = openId === ev.id;
                return (
                  <article key={ev.id} className="pa-event-card"
                    role="button" tabIndex={0} aria-expanded={open}
                    onClick={() => toggle(ev.id)}
                    onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(ev.id); } }}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 22, flexWrap: 'wrap',
                      background: 'var(--white)', borderRadius: 'var(--radius-md)',
                      padding: '16px 22px 16px 16px', boxShadow: 'var(--shadow-sm)',
                      border: '1px solid var(--border-subtle)', opacity: ev.opacity,
                      cursor: 'pointer',
                    }}>
                    <div style={{
                      width: 84, minWidth: 84, alignSelf: 'stretch', display: 'flex', flexDirection: 'column',
                      alignItems: 'center', justifyContent: 'center', gap: 1,
                      background: ev.accent, color: '#ffffff', borderRadius: 10, padding: '12px 6px',
                    }}>
                      <span style={{ fontFamily: 'var(--font-body)', fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.08em', opacity: 0.85 }}>{ev.weekday}</span>
                      <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 32, lineHeight: 1 }}>{ev.day}</span>
                      <span style={{ fontFamily: 'var(--font-body)', fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.12em' }}>{ev.mon}</span>
                    </div>
                    <div style={{ flex: 1, minWidth: 240, display: 'flex', flexDirection: 'column', gap: 7 }}>
                      <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.25rem', lineHeight: 1.25, color: 'var(--text-heading)', margin: 0 }}>{ev.title}</h3>
                      <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.92rem', color: 'var(--text-body)', margin: 0, display: 'flex', alignItems: 'center', gap: 18, flexWrap: 'wrap' }}>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}><i className="bi bi-geo-alt" style={{ color: 'var(--red)' }} />{ev.place}</span>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}><i className="bi bi-clock" style={{ color: 'var(--red)' }} />{ev.time}</span>
                      </p>
                    </div>
                    <div className="pa-event-side" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 8, textAlign: 'right' }}>
                      {ev.status && (
                        <span style={{
                          fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 12,
                          textTransform: 'uppercase', letterSpacing: '0.1em',
                          background: ev.chipBg, color: ev.chipFg, borderRadius: 999, padding: '5px 14px',
                        }}>{ev.status}</span>
                      )}
                      <span style={{ fontFamily: 'var(--font-body)', fontSize: 12.5, color: 'var(--text-muted)' }}>{ev.org}</span>
                    </div>
                    <i className="bi bi-chevron-down" aria-hidden style={{
                      color: 'var(--text-muted)', fontSize: 16,
                      transform: open ? 'rotate(180deg)' : 'none',
                      transition: 'transform var(--dur-base) var(--ease-out)',
                    }} />
                    {open && (
                      <div style={{
                        flexBasis: '100%', borderTop: '1px dashed var(--border-subtle)',
                        paddingTop: 16,
                      }}>
                        <p style={{
                          fontFamily: 'var(--font-body)', fontSize: '1rem', lineHeight: 1.65,
                          color: 'var(--text-body)', margin: 0,
                        }}>{ev.desc}</p>
                      </div>
                    )}
                  </article>
                );
              })}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function InEvidenza({ onNav }) {
  return (
    <section id="in-evidenza" style={{ background: 'var(--white)', padding: 'var(--section-y) 0' }}>
      <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '0 var(--container-pad)' }}>
        <div className="pa-about-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 56, alignItems: 'center' }}>
          <Reveal style={{ position: 'relative' }}>
            <img src="/img/botteghe.jpeg" alt="Botteghe Aperte"
              style={{ width: '100%', borderRadius: 'var(--radius-lg)', display: 'block', boxShadow: 'var(--shadow-md)' }} />
            <div style={{ position: 'absolute', top: 18, left: 18 }}>
              <Badge tone="red">Dal 2 luglio 2026</Badge>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <SectionHeading eyebrow="In evidenza"
              title="Botteghe Aperte — Oria Pop Up Shops" titleTone="ink" />
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '1.05rem', lineHeight: 1.7, color: 'var(--text-body)', margin: '20px 0 16px' }}>
              Artigiani e commercianti danno nuova vita ai locali sfitti con temporary shops,
              installazioni e piccole magie quotidiane. Un progetto di rigenerazione urbana e
              sociale firmato PILLAAI.
            </p>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '1.05rem', lineHeight: 1.7, color: 'var(--text-body)', margin: '0 0 28px' }}>
              Cura del verde, valorizzazione di Via Roma, eventi musicali e degustazioni:
              un&apos;azione corale per restituire bellezza a uno dei luoghi più amati di Oria.
            </p>
            <Button variant="secondary" size="lg" as="a" href="#contatti"
              onClick={(e) => { e.preventDefault(); onNav('contatti'); }}>Voglio partecipare</Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
