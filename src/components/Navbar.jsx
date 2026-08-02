import React from 'react';
import { Compass, Sparkles, Clock, Globe } from 'lucide-react';
import { TRANSLATIONS } from '../data/translations.js';

export default function Navbar({ activeTab, setActiveTab, lang, setLang }) {
  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

  return (
    <header style={{
      borderBottom: '1px solid rgba(212, 175, 55, 0.2)',
      background: 'rgba(7, 9, 14, 0.85)',
      backdropFilter: 'blur(16px)',
      position: 'sticky',
      top: 0,
      zIndex: 100
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '14px 24px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        {/* Logo */}
        <div 
          onClick={() => setActiveTab('ritual')}
          style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}
        >
          <div style={{
            width: '38px',
            height: '38px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #F5D061 0%, #D4AF37 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 16px rgba(245, 208, 97, 0.4)'
          }}>
            <Compass size={22} color="#07090e" />
          </div>
          <div>
            <div style={{ fontFamily: 'Cinzel, serif', fontWeight: 700, fontSize: '1.2rem', letterSpacing: '1px' }} className="gold-text">
              {t.appTitle}
            </div>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', letterSpacing: '1px', textTransform: 'uppercase' }}>
              {t.appSub}
            </div>
          </div>
        </div>

        {/* Right Section: Navigation Tabs + Language Switcher */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <nav style={{ display: 'flex', gap: '10px' }}>
            <button 
              className={`btn-outline ${activeTab === 'ritual' ? 'active' : ''}`}
              onClick={() => setActiveTab('ritual')}
              style={{
                padding: '8px 16px',
                fontSize: '0.85rem',
                borderColor: activeTab === 'ritual' ? 'var(--gold-primary)' : 'rgba(212, 175, 55, 0.2)',
                background: activeTab === 'ritual' ? 'rgba(245, 208, 97, 0.15)' : 'transparent'
              }}
            >
              <Sparkles size={15} /> {t.tabRitual}
            </button>

            <button 
              className={`btn-outline ${activeTab === 'history' ? 'active' : ''}`}
              onClick={() => setActiveTab('history')}
              style={{
                padding: '8px 16px',
                fontSize: '0.85rem',
                borderColor: activeTab === 'history' ? 'var(--gold-primary)' : 'rgba(212, 175, 55, 0.2)',
                background: activeTab === 'history' ? 'rgba(245, 208, 97, 0.15)' : 'transparent'
              }}
            >
              <Clock size={15} /> {t.tabHistory}
            </button>
          </nav>

          {/* Language Switcher in Top Right */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            background: 'rgba(14, 20, 33, 0.8)',
            border: '1px solid var(--border-gold)',
            borderRadius: '20px',
            padding: '2px 4px'
          }}>
            <button 
              onClick={() => setLang('en')}
              style={{
                background: lang === 'en' ? 'linear-gradient(135deg, #F5D061 0%, #D4AF37 100%)' : 'transparent',
                color: lang === 'en' ? '#07090e' : 'var(--text-muted)',
                fontWeight: lang === 'en' ? 700 : 500,
                border: 'none',
                padding: '4px 10px',
                borderRadius: '16px',
                fontSize: '0.75rem',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              EN
            </button>

            <button 
              onClick={() => setLang('cn')}
              style={{
                background: lang === 'cn' ? 'linear-gradient(135deg, #F5D061 0%, #D4AF37 100%)' : 'transparent',
                color: lang === 'cn' ? '#07090e' : 'var(--text-muted)',
                fontWeight: lang === 'cn' ? 700 : 500,
                border: 'none',
                padding: '4px 10px',
                borderRadius: '16px',
                fontSize: '0.75rem',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              中文
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
