import React from 'react';
import { Share2, CheckCircle, Sparkles, X } from 'lucide-react';
import { TRANSLATIONS } from '../data/translations.js';

export default function InsightCardModal({ cardData, onClose, onSaveToHistory, lang }) {
  if (!cardData) return null;
  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;
  const { guide, hexagram, userCommitment, keyQuote } = cardData;
  const isCn = lang === 'cn';

  const quoteToDisplay = isCn ? (hexagram.quote_cn || keyQuote) : keyQuote;

  const handleSave = () => {
    onSaveToHistory({
      ...cardData,
      id: Date.now(),
      date: new Date().toLocaleDateString(isCn ? 'zh-CN' : 'en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    });
    alert(isCn ? "运势心印卡已成功保存至你的历史四季时光轴！" : "Insight Card saved to your Personal Seasons timeline!");
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `Project Oracle: ${isCn ? hexagram.name_cn : hexagram.name_en}`,
        text: `${isCn ? '我的 7 天行动承诺' : 'My I-Ching reflection'}: "${userCommitment}"`,
        url: window.location.href
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(`[Project Oracle] ${isCn ? hexagram.name_cn : hexagram.name_en}: ${userCommitment}`);
      alert(isCn ? "心印卡摘要已复制到剪贴板！" : "Insight text copied to clipboard!");
    }
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(5, 7, 12, 0.88)',
      backdropFilter: 'blur(20px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 200,
      padding: '20px'
    }}>
      <div style={{ maxWidth: '440px', width: '100%', position: 'relative' }}>
        <button 
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '-16px',
            right: '-16px',
            background: 'rgba(255,255,255,0.1)',
            border: '1px solid rgba(255,255,255,0.2)',
            color: '#FFF',
            borderRadius: '50%',
            width: '36px',
            height: '36px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 10
          }}
        >
          <X size={20} />
        </button>

        <div style={{
          background: 'linear-gradient(165deg, #0D131F 0%, #07090E 100%)',
          border: '2px solid #D4AF37',
          borderRadius: '24px',
          padding: '32px 28px',
          boxShadow: '0 20px 60px rgba(212, 175, 55, 0.25), inset 0 0 30px rgba(212, 175, 55, 0.05)',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{
            position: 'absolute',
            top: '8px',
            left: '8px',
            right: '8px',
            bottom: '8px',
            border: '1px solid rgba(212, 175, 55, 0.3)',
            borderRadius: '18px',
            pointerEvents: 'none'
          }} />

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', letterSpacing: '2px', textTransform: 'uppercase' }}>
              {t.cardTag}
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--gold-primary)', fontWeight: 600 }}>
              #CARD-064
            </div>
          </div>

          <div style={{ textAlign: 'center', marginBottom: '24px' }}>
            <div style={{ fontSize: '3.5rem', marginBottom: '8px', filter: 'drop-shadow(0 0 16px rgba(245, 208, 97, 0.5))' }}>
              {hexagram.symbol}
            </div>
            <h2 style={{ fontFamily: 'Cinzel, serif', fontSize: '1.5rem', color: '#FFF', marginBottom: '4px' }}>
              {isCn ? `第 ${hexagram.number} 卦：${hexagram.name_cn}` : `HEXAGRAM ${hexagram.number}: ${hexagram.name_en}`}
            </h2>
            <div style={{ fontSize: '1rem', color: 'var(--gold-primary)', fontWeight: 600 }}>
              {isCn ? (hexagram.title_cn || hexagram.title) : hexagram.title}
            </div>
          </div>

          <div style={{
            background: guide.accent,
            border: `1px solid ${guide.color}`,
            borderRadius: '14px',
            padding: '16px',
            marginBottom: '20px',
            fontSize: '0.88rem',
            color: 'var(--text-main)',
            lineHeight: '1.5'
          }}>
            <div style={{ fontSize: '0.75rem', color: guide.color, fontWeight: 700, marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span>{guide.avatar_emoji}</span> {t.cardSays.replace('{name}', isCn ? guide.name_cn : guide.name_en.toUpperCase())}
            </div>
            "{quoteToDisplay}"
          </div>

          <div style={{
            background: 'rgba(46, 229, 214, 0.08)',
            border: '1px solid rgba(46, 229, 214, 0.3)',
            borderRadius: '14px',
            padding: '16px',
            marginBottom: '24px'
          }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--cyan-glow)', fontWeight: 700, marginBottom: '4px' }}>
              {t.commitmentTitle}
            </div>
            <div style={{ fontSize: '0.95rem', fontWeight: 600, color: '#FFF' }}>
              "{userCommitment}"
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid rgba(212, 175, 55, 0.2)', paddingTop: '16px' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              {isCn ? '复盘回访：7 天后' : 'Return Check-in: 7 Days'}
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--gold-primary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Sparkles size={14} /> Gacha Sealed
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
          <button 
            onClick={handleSave}
            className="btn-primary" 
            style={{ flex: 1, justifyContent: 'center' }}
          >
            <CheckCircle size={18} /> {t.btnSaveSeasons}
          </button>
          <button 
            onClick={handleShare}
            className="btn-outline" 
            style={{ flex: 1, justifyContent: 'center' }}
          >
            <Share2 size={18} /> {t.btnShareCard}
          </button>
        </div>
      </div>
    </div>
  );
}
