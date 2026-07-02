'use client';
import React from 'react';

const ftHead = { fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 13, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--cream)', margin: '0 0 16px' };
const ftLink = { display: 'block', fontFamily: 'var(--font-body)', fontSize: 15, color: 'rgba(248,236,220,0.82)', textDecoration: 'none', padding: '6px 0' };

export function Footer({ onNav }) {
  return (
    <footer style={{ background: 'var(--ink)', color: 'var(--cream)', padding: '56px 0 40px' }}>
      <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '0 var(--container-pad)' }}>
        <div className="pa-footer-grid" style={{
          display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr', gap: 40, alignItems: 'start',
          paddingBottom: 36, borderBottom: '1px solid rgba(248,236,220,0.18)',
        }}>
          <div>
            <img src="/img/pill.png" alt="PILLAAI" style={{ width: 170, height: 'auto', marginBottom: 14 }} />
            <p style={{ fontFamily: 'var(--font-script)', fontWeight: 700, color: 'var(--red)', fontSize: 26, margin: '0 0 10px', lineHeight: 1 }}>
              energia creAttiva
            </p>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: 14, lineHeight: 1.6, color: 'rgba(248,236,220,0.78)', maxWidth: 320, margin: 0 }}>
              Un progetto culturale e di rigenerazione urbana per il centro storico di Oria.
            </p>
          </div>
          <div>
            <h4 style={ftHead}>Esplora</h4>
            {[['about','Chi siamo'],['eventi','Eventi 2026'],['galleria','Galleria'],['contatti','Contatti']].map(([id,l]) => (
              <a key={id} href={'#'+id} onClick={(e)=>{e.preventDefault();onNav(id);}} style={ftLink}>{l}</a>
            ))}
          </div>
          <div>
            <h4 style={ftHead}>Contatti</h4>
            <a href="mailto:info@pillaai.it" style={ftLink}><i className="bi bi-envelope" style={{marginRight:8}} />info@pillaai.it</a>
            <span style={ftLink}><i className="bi bi-geo-alt" style={{marginRight:8}} />Oria (BR), Puglia</span>
            <div style={{ display: 'flex', gap: 12, marginTop: 14 }}>
              {[['instagram','https://www.instagram.com'],['facebook','https://www.facebook.com'],['youtube','https://www.youtube.com']].map(([s,url]) => (
                <a key={s} href={url} target="_blank" rel="noreferrer" aria-label={s} style={{
                  width: 38, height: 38, borderRadius: '50%', display: 'flex', alignItems: 'center',
                  justifyContent: 'center', background: 'rgba(248,236,220,0.12)', color: 'var(--cream)', fontSize: 16,
                  textDecoration: 'none',
                }}><i className={'bi bi-'+s} /></a>
              ))}
            </div>
          </div>
        </div>
        <p style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: 'rgba(248,236,220,0.6)', margin: '24px 0 0', textAlign: 'center' }}>
          © 2026 PILLAAI — Energia creAttiva. Progetto realizzato con passione.
        </p>
      </div>
    </footer>
  );
}
