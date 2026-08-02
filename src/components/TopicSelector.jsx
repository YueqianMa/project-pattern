import React from 'react';
import { Briefcase, Heart, Compass, ShieldCheck, ArrowRight } from 'lucide-react';
import { AI_GUIDES } from '../data/guidePersonas.js';
import { TRANSLATIONS } from '../data/translations.js';

export default function TopicSelector({ selectedTopic, setSelectedTopic, selectedGuide, setSelectedGuide, onNext, lang }) {
  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

  const TOPICS = [
    {
      id: 'career',
      icon: Briefcase,
      title: t.topicCareerTitle,
      subtitle: t.topicCareerSub
    },
    {
      id: 'relationship',
      icon: Heart,
      title: t.topicRelTitle,
      subtitle: t.topicRelSub
    },
    {
      id: 'decision',
      icon: Compass,
      title: t.topicDecTitle,
      subtitle: t.topicDecSub
    },
    {
      id: 'anxiety',
      icon: ShieldCheck,
      title: t.topicAnxTitle,
      subtitle: t.topicAnxSub
    }
  ];

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '32px 20px' }}>
      {/* Header Banner */}
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          padding: '6px 16px',
          borderRadius: '20px',
          background: 'rgba(46, 229, 214, 0.1)',
          border: '1px solid rgba(46, 229, 214, 0.3)',
          color: 'var(--cyan-glow)',
          fontSize: '0.8rem',
          letterSpacing: '1px',
          marginBottom: '16px',
          textTransform: 'uppercase'
        }}>
          {t.topicTag}
        </div>
        <h1 style={{ fontFamily: 'Cinzel, serif', fontSize: '2.4rem', marginBottom: '12px' }} className="gold-text">
          {t.topicTitle}
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1rem', maxWidth: '640px', margin: '0 auto' }}>
          {t.topicSub}
        </p>
      </div>

      {/* Step 1: Select Topic */}
      <div style={{ marginBottom: '40px' }}>
        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '16px', fontWeight: 600 }}>
          {t.step1}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
          {TOPICS.map((top) => {
            const Icon = top.icon;
            const isSelected = selectedTopic === top.id;
            return (
              <div 
                key={top.id}
                onClick={() => setSelectedTopic(top.id)}
                className="glass-panel"
                style={{
                  padding: '24px 20px',
                  cursor: 'pointer',
                  borderColor: isSelected ? 'var(--gold-primary)' : 'rgba(212, 175, 55, 0.2)',
                  background: isSelected ? 'rgba(245, 208, 97, 0.12)' : 'var(--bg-card)',
                  transform: isSelected ? 'translateY(-3px)' : 'none',
                  transition: 'all 0.25s ease'
                }}
              >
                <div style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '12px',
                  background: isSelected ? 'linear-gradient(135deg, #F5D061 0%, #D4AF37 100%)' : 'rgba(255,255,255,0.05)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '16px'
                }}>
                  <Icon size={22} color={isSelected ? '#07090e' : 'var(--gold-primary)'} />
                </div>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 600, marginBottom: '6px', color: isSelected ? '#FFF' : 'var(--text-main)' }}>
                  {top.title}
                </h3>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: '1.4' }}>
                  {top.subtitle}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Step 2: Select AI Guide */}
      <div style={{ marginBottom: '40px' }}>
        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '16px', fontWeight: 600 }}>
          {t.step2}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
          {AI_GUIDES.map((g) => {
            const isSelected = selectedGuide === g.id;
            return (
              <div 
                key={g.id}
                onClick={() => setSelectedGuide(g.id)}
                className="glass-panel"
                style={{
                  padding: '20px',
                  cursor: 'pointer',
                  borderColor: isSelected ? g.color : 'rgba(212, 175, 55, 0.15)',
                  background: isSelected ? g.accent : 'var(--bg-card)',
                  transition: 'all 0.25s ease'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                  <div style={{ fontSize: '1.8rem' }}>{g.avatar_emoji}</div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.95rem', color: g.color }}>
                      {lang === 'cn' ? g.name_cn : g.name_en}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      {lang === 'cn' ? g.name_en : g.name_cn}
                    </div>
                  </div>
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: '1.4' }}>
                  {g.title}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* CTA Button */}
      <div style={{ textAlign: 'center', marginTop: '32px' }}>
        <button 
          onClick={onNext}
          className="btn-primary"
          style={{ fontSize: '1.05rem', padding: '14px 40px' }}
        >
          {t.btnBegin} <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
}
