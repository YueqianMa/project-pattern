import React from 'react';
import { Mic, RefreshCw } from 'lucide-react';
import { getGuideById } from '../data/guidePersonas.js';
import { TRANSLATIONS } from '../data/translations.js';

export default function HexagramDisplay({ hexData, selectedGuideId, onStartLiveSession, onReset, lang }) {
  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;
  const guide = getGuideById(selectedGuideId);
  const orig = hexData.originalHexagram;
  const trans = hexData.transformedHexagram;
  const changingLines = hexData.changingLineIndices;

  const isCn = lang === 'cn';

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '32px 20px' }}>
      {/* Top Banner */}
      <div style={{ textAlign: 'center', marginBottom: '32px' }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          padding: '6px 16px',
          borderRadius: '20px',
          background: 'rgba(212, 175, 55, 0.1)',
          border: '1px solid rgba(212, 175, 55, 0.3)',
          color: 'var(--gold-primary)',
          fontSize: '0.8rem',
          letterSpacing: '1px',
          marginBottom: '12px'
        }}>
          {t.displayTag}
        </div>

        <h1 style={{ fontFamily: 'Cinzel, serif', fontSize: '2.4rem', marginBottom: '8px' }} className="gold-text">
          {isCn ? `第 ${orig.number} 卦：${orig.name_cn}` : `HEXAGRAM ${orig.number}: ${orig.name_en.toUpperCase()}`}
        </h1>
        <div style={{ fontSize: '1.2rem', color: 'var(--cyan-glow)', fontWeight: 600 }}>
          {isCn ? (orig.title_cn || orig.title) : (orig.title || orig.name_en)}
        </div>
      </div>

      {/* Main Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: trans ? '1fr 1fr' : '1fr', gap: '24px', marginBottom: '32px' }}>
        {/* Original Hexagram */}
        <div className="glass-panel" style={{ padding: '28px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>
              {t.primaryState}
            </div>
            <div style={{ fontSize: '1.8rem' }}>{orig.symbol}</div>
          </div>

          <div style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--gold-primary)', marginBottom: '12px', lineHeight: '1.4' }}>
            "{isCn ? (orig.judgement_cn || orig.judgement_en) : orig.judgement_en}"
          </div>

          <div style={{ background: 'rgba(255,255,255,0.03)', padding: '16px', borderRadius: '12px', marginBottom: '16px', fontSize: '0.9rem', color: 'var(--text-main)', lineHeight: '1.6' }}>
            <strong>{t.plainMeaning}</strong> {isCn ? (orig.plain_meaning_cn || orig.plain_meaning) : orig.plain_meaning}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {(isCn ? (orig.keywords_cn || orig.keywords) : orig.keywords).map((kw, i) => (
              <span key={i} style={{
                background: 'rgba(212, 175, 55, 0.15)',
                border: '1px solid rgba(212, 175, 55, 0.3)',
                color: 'var(--gold-primary)',
                padding: '4px 12px',
                borderRadius: '12px',
                fontSize: '0.75rem',
                fontWeight: 500
              }}>
                #{kw}
              </span>
            ))}
          </div>
        </div>

        {/* Transformed Hexagram */}
        {trans && (
          <div className="glass-panel" style={{ padding: '28px', borderColor: 'var(--cyan-glow)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <div style={{ fontSize: '0.8rem', color: 'var(--cyan-glow)', textTransform: 'uppercase', letterSpacing: '1px' }}>
                {t.transformedState} ({isCn ? `第 ${changingLines.join(', ')} 爻变` : `Line ${changingLines.join(', ')}`})
              </div>
              <div style={{ fontSize: '1.8rem' }}>{trans.symbol}</div>
            </div>

            <div style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--cyan-glow)', marginBottom: '12px', lineHeight: '1.4' }}>
              "{isCn ? (trans.judgement_cn || trans.judgement_en) : trans.judgement_en}"
            </div>

            <div style={{ background: 'rgba(46, 229, 214, 0.05)', padding: '16px', borderRadius: '12px', marginBottom: '16px', fontSize: '0.9rem', color: 'var(--text-main)', lineHeight: '1.6' }}>
              <strong>{t.futureDirection}</strong> {isCn ? (trans.plain_meaning_cn || trans.plain_meaning) : trans.plain_meaning}
            </div>

            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>
              "{isCn ? '变爻为你当下最核心的杠杆突破点' : 'Changing lines mark your immediate leverage points.'}"
            </div>
          </div>
        )}
      </div>

      {/* Guide Callout */}
      <div className="glass-panel" style={{ padding: '24px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ fontSize: '2.5rem' }}>{guide.avatar_emoji}</div>
          <div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>
              {t.readyVoice}
            </div>
            <div style={{ fontSize: '1.2rem', fontWeight: 700, color: guide.color }}>
              {isCn ? guide.name_cn : guide.name_en} ({isCn ? guide.name_en : guide.name_cn})
            </div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              {isCn ? (guide.voice_description_cn || guide.voice_description) : guide.voice_description}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
          <button onClick={onReset} className="btn-outline">
            <RefreshCw size={16} /> {t.btnNewReading}
          </button>
          <button 
            onClick={onStartLiveSession}
            className="btn-primary"
            style={{ padding: '14px 28px', fontSize: '1rem' }}
          >
            <Mic size={18} /> {t.btnStartVoice}
          </button>
        </div>
      </div>
    </div>
  );
}
