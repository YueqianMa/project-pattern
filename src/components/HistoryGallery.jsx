import React from 'react';
import { Calendar, CheckCircle2, Sparkles } from 'lucide-react';
import { TRANSLATIONS } from '../data/translations.js';

export default function HistoryGallery({ history, onNewReading, lang }) {
  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '32px 20px' }}>
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1 style={{ fontFamily: 'Cinzel, serif', fontSize: '2.4rem', marginBottom: '8px' }} className="gold-text">
          {t.historyTitle}
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1rem', maxWidth: '600px', margin: '0 auto' }}>
          {t.historySub}
        </p>
      </div>

      {history.length === 0 ? (
        <div className="glass-panel" style={{ padding: '48px 24px', textAlign: 'center' }}>
          <div style={{ fontSize: '3rem', marginBottom: '16px' }}>📜</div>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 600, marginBottom: '8px' }}>
            {t.noHistoryTitle}
          </h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '24px' }}>
            {t.noHistorySub}
          </p>
          <button onClick={onNewReading} className="btn-primary">
            <Sparkles size={18} /> {t.btnFirstReading}
          </button>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
          {history.map((item) => (
            <div key={item.id} className="glass-panel" style={{ padding: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--cyan-glow)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Calendar size={14} /> {item.date}
                </div>
                <div style={{ fontSize: '1.5rem' }}>{item.hexagram.symbol}</div>
              </div>

              <h3 style={{ fontFamily: 'Cinzel, serif', fontSize: '1.1rem', color: 'var(--gold-primary)', marginBottom: '4px' }}>
                HEX {item.hexagram.number}: {item.hexagram.name_en}
              </h3>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '16px' }}>
                {item.hexagram.name_cn} — {lang === 'cn' ? item.guide.name_cn : item.guide.name_en}
              </div>

              <div style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(212, 175, 55, 0.2)',
                padding: '12px',
                borderRadius: '8px',
                fontSize: '0.85rem',
                marginBottom: '16px',
                color: 'var(--text-main)'
              }}>
                <strong>{lang === 'cn' ? '行动承诺：' : 'Commitment:'}</strong> "{item.userCommitment}"
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                <span style={{ color: 'var(--cyan-glow)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <CheckCircle2 size={14} /> Verified Reflection
                </span>
                <span>{lang === 'cn' ? '7天内回访' : 'Return in 7d'}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
