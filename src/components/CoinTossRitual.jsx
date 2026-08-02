import React, { useState } from 'react';
import { Sparkles, CheckCircle2 } from 'lucide-react';
import { tossCoins, calculateHexagram } from '../engine/ichingEngine.js';
import { TRANSLATIONS } from '../data/translations.js';

const LINE_LABELS_CN = ["初爻", "二爻", "三爻", "四爻", "五爻", "上爻"];

export default function CoinTossRitual({ onRitualComplete, onBack, lang }) {
  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;
  const isCn = lang === 'cn';

  const [lines, setLines] = useState([]);
  const [isFlipping, setIsFlipping] = useState(false);
  const [currentCoins, setCurrentCoins] = useState([3, 3, 3]);

  const handleToss = () => {
    if (lines.length >= 6 || isFlipping) return;

    setIsFlipping(true);
    const result = tossCoins();
    setCurrentCoins(result.coins);

    setTimeout(() => {
      const newLines = [...lines, result];
      setLines(newLines);
      setIsFlipping(false);

      if (newLines.length === 6) {
        const hexResult = calculateHexagram(newLines);
        setTimeout(() => {
          onRitualComplete(hexResult);
        }, 1200);
      }
    }, 800);
  };

  const handleInstantCast = () => {
    let generatedLines = [];
    for (let i = 0; i < 6; i++) {
      generatedLines.push(tossCoins());
    }
    setLines(generatedLines);
    const hexResult = calculateHexagram(generatedLines);
    setTimeout(() => {
      onRitualComplete(hexResult);
    }, 600);
  };

  const getLineLabelDisplay = (idx) => {
    return isCn ? LINE_LABELS_CN[idx] : `L${idx + 1}`;
  };

  const getLineTypeDisplay = (lineData) => {
    const val = lineData.value;
    if (isCn) {
      if (val === 6) return '老阴 (6)';
      if (val === 7) return '少阳 (7)';
      if (val === 8) return '少阴 (8)';
      return '老阳 (9)';
    }
    return lineData.label.split(' ')[0];
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '32px 20px' }}>
      <div style={{ textAlign: 'center', marginBottom: '32px' }}>
        <h2 style={{ fontFamily: 'Cinzel, serif', fontSize: '2rem', marginBottom: '8px' }} className="gold-text">
          {t.ritualTitle}
        </h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
          {t.ritualSub}
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px', alignItems: 'center' }}>
        {/* Left: Coin Controller */}
        <div className="glass-panel" style={{ padding: '32px', textAlign: 'center' }}>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '24px', letterSpacing: '1px' }}>
            {t.castCount.replace('{count}', lines.length)}
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', marginBottom: '32px' }}>
            {currentCoins.map((coinVal, idx) => (
              <div 
                key={idx}
                className={isFlipping ? 'coin-flipping' : ''}
                style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '50%',
                  background: coinVal === 3 
                    ? 'radial-gradient(circle, #FFF5D0 0%, #D4AF37 70%, #996515 100%)' 
                    : 'radial-gradient(circle, #E2E8F0 0%, #64748B 70%, #334155 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 700,
                  color: '#07090e',
                  fontSize: '0.9rem',
                  boxShadow: '0 4px 15px rgba(0,0,0,0.5)',
                  border: '2px solid rgba(255,255,255,0.4)',
                  fontFamily: 'Cinzel, serif'
                }}
              >
                {coinVal === 3 ? '阳 (3)' : '阴 (2)'}
              </div>
            ))}
          </div>

          {lines.length < 6 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'center' }}>
              <button 
                onClick={handleToss}
                disabled={isFlipping}
                className="btn-primary"
                style={{ width: '100%', justifyContent: 'center', fontSize: '1.05rem' }}
              >
                <Sparkles size={18} /> {isFlipping ? t.btnCasting : t.btnCast.replace('{line}', getLineLabelDisplay(lines.length))}
              </button>
              
              <button 
                onClick={handleInstantCast}
                className="btn-outline"
                style={{ fontSize: '0.8rem', padding: '6px 16px', opacity: 0.8 }}
              >
                {t.btnInstantCast}
              </button>
            </div>
          ) : (
            <div style={{ color: 'var(--cyan-glow)', fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
              <CheckCircle2 size={20} /> {t.hexComplete}
            </div>
          )}
        </div>

        {/* Right: Hexagram Visualizer */}
        <div className="glass-panel" style={{ padding: '32px' }}>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '20px', letterSpacing: '1px', textAlign: 'center' }}>
            {isCn ? '卦象构建中（从下至上：初爻至上爻）' : 'HEXAGRAM BUILDING (LINE 6 TO 1)'}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', minHeight: '220px', justifyContent: 'center' }}>
            {[5, 4, 3, 2, 1, 0].map((slotIdx) => {
              const lineData = lines[slotIdx];

              if (!lineData) {
                return (
                  <div key={slotIdx} style={{ display: 'flex', alignItems: 'center', gap: '12px', opacity: 0.3 }}>
                    <div style={{ fontSize: '0.75rem', width: '45px', color: 'var(--text-muted)' }}>{getLineLabelDisplay(slotIdx)}</div>
                    <div style={{ flex: 1, height: '10px', borderRadius: '4px', border: '1px dashed var(--border-gold)' }} />
                  </div>
                );
              }

              const isYang = lineData.isYang;
              const isChanging = lineData.isChanging;

              return (
                <div key={slotIdx} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ fontSize: '0.75rem', width: '45px', color: isChanging ? 'var(--cyan-glow)' : 'var(--gold-primary)', fontWeight: 600 }}>
                    {getLineLabelDisplay(slotIdx)} {isChanging ? '⚡' : ''}
                  </div>
                  
                  <div style={{ flex: 1 }}>
                    {isYang ? (
                      <div className={`hex-line ${isChanging ? 'changing' : ''}`} />
                    ) : (
                      <div className={`hex-line yin ${isChanging ? 'changing' : ''}`}>
                        <div className="segment" />
                        <div className="segment" />
                      </div>
                    )}
                  </div>

                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', width: '70px', textAlign: 'right' }}>
                    {getLineTypeDisplay(lineData)}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
