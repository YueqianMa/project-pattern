import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Hand, XCircle, Sparkles, Settings, Activity, Radio } from 'lucide-react';
import { getGuideById } from '../data/guidePersonas.js';
import { TRANSLATIONS } from '../data/translations.js';
import { RealtimeVoiceSession } from '../services/realtimeVoiceService.js';

export default function LiveVoiceSession({ hexData, selectedGuideId, onCompleteSession, onClose, lang }) {
  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;
  const guide = getGuideById(selectedGuideId);
  const orig = hexData.originalHexagram;

  const [isSpeaking, setIsSpeaking] = useState(false); // AI is speaking
  const [isContinuousLiveMode, setIsContinuousLiveMode] = useState(true); // Continuous Hands-free Live mode
  const [isListening, setIsListening] = useState(false); // Active recording state
  const [userSpeechInput, setUserSpeechInput] = useState('');
  const [speechInterim, setSpeechInterim] = useState('');
  const [apiKey, setApiKey] = useState(localStorage.getItem('OAI_REALTIME_KEY') || '');
  const [showKeyModal, setShowKeyModal] = useState(false);
  const [isConnectedRealtimeWebRTC, setIsConnectedRealtimeWebRTC] = useState(false);

  const [transcript, setTranscript] = useState([
    {
      sender: 'guide',
      text: lang === 'cn' 
        ? `欢迎你。我是${guide.name_cn}。你占得第 ${orig.number} 卦《${orig.name_cn}》。卦辞云：“${orig.judgement_cn || orig.judgement_en}”。这句话最能引发你当下共鸣的是哪一部分？`
        : `${guide.greeting} I see you drew Hexagram ${orig.number} (${orig.name_en}). The hexagram says: "${orig.judgement_en}". Which part of this resonates most with your current situation?`
    }
  ]);
  const [userCommitment, setUserCommitment] = useState('');

  const recognitionRef = useRef(null);
  const realtimeSessionRef = useRef(null);
  const autoRestartTimerRef = useRef(null);

  // Initialize Speech & Audio Pipeline
  useEffect(() => {
    // Speak initial AI greeting
    speakText(transcript[0].text);

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = true; // Continuous listening, won't stop after 3 seconds
      recognition.interimResults = true;
      recognition.lang = lang === 'cn' ? 'zh-CN' : 'en-US';

      recognition.onstart = () => {
        setIsListening(true);
        handleInterrupt(); // Stop AI when user starts speaking
      };

      recognition.onresult = (event) => {
        let currentTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          currentTranscript += event.results[i][0].transcript;
        }
        setSpeechInterim(currentTranscript);

        // Process final speech utterance
        const lastResult = event.results[event.results.length - 1];
        if (lastResult.isFinal) {
          setSpeechInterim('');
          if (currentTranscript.trim()) {
            handleSendUserMessage(currentTranscript);
          }
        }
      };

      recognition.onerror = (err) => {
        console.warn("Speech recognition error:", err);
      };

      recognition.onend = () => {
        // In continuous hands-free mode, auto-restart the listener if user has continuous mode enabled
        if (isContinuousLiveMode && !isSpeaking) {
          autoRestartTimerRef.current = setTimeout(() => {
            try {
              recognition.start();
            } catch (e) {}
          }, 300);
        } else {
          setIsListening(false);
        }
      };

      recognitionRef.current = recognition;

      // Auto start continuous hands-free mode
      try {
        recognition.start();
      } catch (e) {}
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.onend = null;
        recognitionRef.current.stop();
      }
      if (autoRestartTimerRef.current) clearTimeout(autoRestartTimerRef.current);
      if (realtimeSessionRef.current) realtimeSessionRef.current.disconnect();
    };
  }, [lang]);

  // Connect to ChatGPT Realtime API (WebRTC)
  const handleConnectRealtimeWebRTC = async () => {
    if (!apiKey.trim()) {
      setShowKeyModal(true);
      return;
    }

    try {
      localStorage.setItem('OAI_REALTIME_KEY', apiKey);
      const session = new RealtimeVoiceSession({
        apiKey,
        model: 'gpt-4o-realtime-preview',
        onTranscriptDelta: (delta) => {
          setTranscript(prev => {
            const last = prev[prev.length - 1];
            if (last && last.sender === 'guide') {
              return [...prev.slice(0, -1), { sender: 'guide', text: last.text + delta }];
            } else {
              return [...prev, { sender: 'guide', text: delta }];
            }
          });
        },
        onError: (err) => {
          alert(`Realtime Connection Error: ${err.message}`);
          setIsConnectedRealtimeWebRTC(false);
        }
      });

      await session.connect();
      realtimeSessionRef.current = session;
      setIsConnectedRealtimeWebRTC(true);
      setShowKeyModal(false);
      alert(lang === 'cn' ? "已成功连接 OpenAI Realtime WebRTC 低延迟 Live 音频通道！" : "Connected to OpenAI Realtime WebRTC Live Audio Stream!");
    } catch (e) {
      console.error(e);
    }
  };

  // AI Speech Synthesis
  const speakText = (text) => {
    if (!('speechSynthesis' in window)) return;

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang === 'cn' ? 'zh-CN' : 'en-US';
    utterance.rate = 0.95;

    utterance.onstart = () => {
      setIsSpeaking(true);
      // Temporarily pause listening while AI is speaking so it doesn't hear itself
      if (recognitionRef.current) {
        try { recognitionRef.current.stop(); } catch (e) {}
      }
    };

    utterance.onend = () => {
      setIsSpeaking(false);
      // Resume continuous hands-free listening
      if (isContinuousLiveMode && recognitionRef.current) {
        setTimeout(() => {
          try { recognitionRef.current.start(); } catch (e) {}
        }, 400);
      }
    };

    utterance.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
  };

  const handleInterrupt = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };

  const toggleContinuousLive = () => {
    const nextMode = !isContinuousLiveMode;
    setIsContinuousLiveMode(nextMode);

    if (nextMode) {
      handleInterrupt();
      if (recognitionRef.current) {
        try { recognitionRef.current.start(); } catch (e) {}
      }
    } else {
      if (recognitionRef.current) {
        try { recognitionRef.current.stop(); } catch (e) {}
      }
      setIsListening(false);
    }
  };

  const handleSendUserMessage = (msgText) => {
    const textToSend = msgText || userSpeechInput;
    if (!textToSend.trim()) return;

    const newHistory = [...transcript, { sender: 'user', text: textToSend }];
    setTranscript(newHistory);
    setUserSpeechInput('');
    setSpeechInterim('');
    handleInterrupt();

    setTimeout(() => {
      let aiResponseText = "";
      if (lang === 'cn') {
        if (guide.id === 'change_strategist') {
          aiResponseText = `我听到了你的想法：“${textToSend.slice(0, 25)}...”。《易经》第 ${orig.number} 卦提醒我们，时机与取舍至关重要。这周你准备采取哪一个微小但明确的行动来顺应局势？`;
        } else if (guide.id === 'daoist_monk') {
          aiResponseText = `注意你谈到“${textToSend.slice(0, 25)}...”时的紧张感。顺应自然并非放弃，而是不再强求结果。今天如果只是静观，会有什么不同？`;
        } else if (guide.id === 'elemental_healer') {
          aiResponseText = `你提到的“${textToSend.slice(0, 25)}...”反映了五行能量的阶段性起伏。给自己一个放松的许可，身心平衡需要尊重自然的四季。`;
        } else {
          aiResponseText = `这是一个关键的反思。当你审视“${textToSend.slice(0, 25)}...”时，你心中持有的哪一个假设可能已经不再成立？`;
        }
      } else {
        if (guide.id === 'change_strategist') {
          aiResponseText = `I hear your reflection: "${textToSend.slice(0, 30)}...". Hexagram ${orig.number} reminds us that timing is everything. What is one small, low-risk action you can initiate this week?`;
        } else if (guide.id === 'daoist_monk') {
          aiResponseText = `Notice the tension in your voice regarding "${textToSend.slice(0, 30)}...". Forcing outcomes will not accelerate timing. What happens if you simply observe today?`;
        } else if (guide.id === 'elemental_healer') {
          aiResponseText = `Your reflection on "${textToSend.slice(0, 30)}..." marks an energy cycle. Honor your balance; energy flows in seasons.`;
        } else {
          aiResponseText = `That is a key observation. When you look at "${textToSend.slice(0, 30)}...", what assumption are you holding that might no longer be true?`;
        }
      }

      setTranscript(prev => [...prev, { sender: 'guide', text: aiResponseText }]);
      speakText(aiResponseText);
    }, 1000);
  };

  const handleGenerateCard = () => {
    window.speechSynthesis?.cancel();
    if (recognitionRef.current) try { recognitionRef.current.stop(); } catch (e) {}
    const finalCommitment = userCommitment || (lang === 'cn' ? "保持觉知，采取一个与内心情感一致的微小行动。" : "Observe the situation with quiet awareness and take one aligned step.");
    onCompleteSession({
      guide,
      hexagram: orig,
      userCommitment: finalCommitment,
      keyQuote: orig.quote_cn || orig.quote
    });
  };

  return (
    <div style={{ maxWidth: '850px', margin: '0 auto', padding: '24px 20px' }}>
      {/* Top Session Bar */}
      <div className="glass-panel" style={{ padding: '16px 24px', marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ fontSize: '1.8rem' }}>{guide.avatar_emoji}</div>
          <div>
            <div style={{ fontWeight: 700, color: guide.color, fontSize: '1.05rem' }}>
              {t.liveTitle.replace('{name}', lang === 'cn' ? guide.name_cn : guide.name_en)}
            </div>
            <div style={{ fontSize: '0.75rem', color: isConnectedRealtimeWebRTC ? '#00FF66' : isListening ? '#2EE5D6' : 'var(--text-muted)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Radio size={14} className={isListening ? 'yin-yang-pulse' : ''} />
              {isConnectedRealtimeWebRTC 
                ? (lang === 'cn' ? '🔴 CHATGPT LIVE REALTIME 频道已直连' : '🔴 CHATGPT LIVE WEBRTC STREAM ACTIVE')
                : isContinuousLiveMode 
                  ? (lang === 'cn' ? '🟢 持续免手扶 Live 连麦模式 (永不自动挂断)' : '🟢 HANDS-FREE CONTINUOUS LIVE MODE ACTIVE')
                  : (lang === 'cn' ? '⚪ 连麦已暂停' : '⚪ LIVE MODE PAUSED')}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '8px' }}>
          <button 
            onClick={() => setShowKeyModal(true)} 
            className="btn-outline" 
            style={{ padding: '6px 12px', fontSize: '0.8rem' }}
            title="OpenAI Realtime API Direct Connect"
          >
            <Settings size={15} /> Realtime API
          </button>
          <button onClick={onClose} className="btn-outline" style={{ padding: '6px 12px', fontSize: '0.8rem' }}>
            <XCircle size={15} /> {t.exitSession}
          </button>
        </div>
      </div>

      {/* Main Waveform & Live Voice Controls */}
      <div className="glass-panel" style={{ padding: '36px', textAlign: 'center', marginBottom: '24px' }}>
        {/* Animated Yin-Yang Waveform Ring */}
        <div 
          className={isSpeaking || isListening ? 'yin-yang-pulse' : ''}
          style={{
            width: '140px',
            height: '140px',
            borderRadius: '50%',
            margin: '0 auto 20px auto',
            background: isListening 
              ? 'radial-gradient(circle, rgba(46, 229, 214, 0.25) 0%, rgba(7, 9, 14, 0.9) 70%)'
              : `radial-gradient(circle, ${guide.accent} 0%, rgba(7, 9, 14, 0.9) 70%)`,
            border: `3px solid ${isListening ? 'var(--cyan-glow)' : isSpeaking ? guide.color : 'rgba(212, 175, 55, 0.4)'}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.4s ease',
            boxShadow: isListening ? '0 0 35px rgba(46, 229, 214, 0.6)' : 'none'
          }}
        >
          <div style={{ fontSize: '3.5rem', filter: (isSpeaking || isListening) ? 'drop-shadow(0 0 12px var(--cyan-glow))' : 'none' }}>
            ☯️
          </div>
        </div>

        {/* Live Audio Status */}
        <div style={{ fontSize: '0.9rem', color: isListening ? 'var(--cyan-glow)' : isSpeaking ? guide.color : 'var(--text-muted)', marginBottom: '20px', letterSpacing: '1px', fontWeight: 600 }}>
          {isListening 
            ? (lang === 'cn' ? '🎙️ 麦克风已开启，正在持续听取你的说话（随时交流不用停）...' : '🎙️ CONTINUOUS LIVE VOICE ACTIVE, SPEAK FREELY AT ANY TIME...') 
            : isSpeaking 
              ? t.guideSpeaking.replace('{name}', lang === 'cn' ? guide.name_cn : guide.name_en) 
              : (lang === 'cn' ? '点击下方大按钮开启“免手扶持续连麦模式”' : 'Tap button below to enable Hands-Free Live Voice Mode')}
        </div>

        {/* Real-time Interim Speech Recognition Bubble */}
        {speechInterim && (
          <div style={{
            background: 'rgba(46, 229, 214, 0.15)',
            border: '1px solid rgba(46, 229, 214, 0.4)',
            padding: '10px 20px',
            borderRadius: '20px',
            display: 'inline-block',
            marginBottom: '16px',
            color: '#FFF',
            fontSize: '0.95rem',
            boxShadow: '0 0 15px rgba(46, 229, 214, 0.3)'
          }}>
            🎙️ "{speechInterim}..."
          </div>
        )}

        {/* Hands-Free Live Voice Toggle Button */}
        <div style={{ marginBottom: '24px' }}>
          <button 
            onClick={toggleContinuousLive}
            style={{
              background: isContinuousLiveMode 
                ? 'linear-gradient(135deg, #2EE5D6 0%, #00F0FF 100%)' 
                : 'linear-gradient(135deg, #F5D061 0%, #D4AF37 100%)',
              color: '#07090e',
              fontSize: '1.1rem',
              fontWeight: 700,
              padding: '16px 40px',
              borderRadius: '30px',
              border: 'none',
              cursor: 'pointer',
              boxShadow: isContinuousLiveMode 
                ? '0 0 30px rgba(46, 229, 214, 0.6)' 
                : '0 4px 20px rgba(212, 175, 55, 0.4)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '12px',
              transition: 'all 0.3s ease'
            }}
          >
            {isContinuousLiveMode ? <Activity size={22} /> : <Mic size={22} />}
            {isContinuousLiveMode 
              ? (lang === 'cn' ? '🔴 持续 Live 连麦中（随时说话无需再点）' : '🔴 CONTINUOUS LIVE VOICE ON (HANDS-FREE)') 
              : (lang === 'cn' ? '🎙️ 点击开启免手扶 Live 连麦模式' : '🎙️ TAP TO START HANDS-FREE LIVE VOICE')}
          </button>
        </div>

        {/* Conversation Transcript Box */}
        <div style={{
          maxHeight: '240px',
          overflowY: 'auto',
          textAlign: 'left',
          background: 'rgba(0,0,0,0.35)',
          padding: '16px 20px',
          borderRadius: '12px',
          border: '1px solid rgba(255,255,255,0.08)',
          marginBottom: '20px'
        }}>
          {transcript.map((msg, i) => (
            <div key={i} style={{ marginBottom: '12px', display: 'flex', flexDirection: 'column', alignItems: msg.sender === 'user' ? 'flex-end' : 'flex-start' }}>
              <div style={{
                fontSize: '0.75rem',
                color: msg.sender === 'user' ? 'var(--cyan-glow)' : guide.color,
                marginBottom: '2px',
                fontWeight: 600
              }}>
                {msg.sender === 'user' ? (lang === 'cn' ? '你 (语音对谈)' : 'YOU (LIVE VOICE)') : (lang === 'cn' ? guide.name_cn : guide.name_en.toUpperCase())}
              </div>
              <div style={{
                background: msg.sender === 'user' ? 'rgba(46, 229, 214, 0.15)' : 'rgba(255,255,255,0.05)',
                border: `1px solid ${msg.sender === 'user' ? 'rgba(46, 229, 214, 0.3)' : 'rgba(212, 175, 55, 0.2)'}`,
                padding: '10px 14px',
                borderRadius: '12px',
                maxWidth: '85%',
                fontSize: '0.9rem',
                lineHeight: '1.5',
                color: 'var(--text-main)'
              }}>
                {msg.text}
              </div>
            </div>
          ))}
        </div>

        {/* Alternative Manual Controls */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
          <button 
            onClick={handleInterrupt}
            className="btn-outline" 
            style={{ fontSize: '0.85rem' }}
          >
            <Hand size={16} /> {t.btnInterrupt}
          </button>

          <form 
            onSubmit={(e) => { e.preventDefault(); handleSendUserMessage(); }}
            style={{ display: 'flex', gap: '8px', flex: '1', maxWidth: '400px' }}
          >
            <input 
              type="text"
              value={userSpeechInput}
              onChange={(e) => setUserSpeechInput(e.target.value)}
              placeholder={t.inputPlaceholder}
              style={{
                flex: 1,
                background: 'rgba(14, 20, 33, 0.9)',
                border: '1px solid var(--border-gold)',
                color: '#FFF',
                padding: '10px 16px',
                borderRadius: '24px',
                outline: 'none'
              }}
            />
            <button type="submit" className="btn-primary" style={{ padding: '8px 18px', fontSize: '0.85rem' }}>
              {t.btnSend}
            </button>
          </form>
        </div>
      </div>

      {/* Commitment Section */}
      <div className="glass-panel" style={{ padding: '24px', textAlign: 'center' }}>
        <div style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--gold-primary)', marginBottom: '8px' }}>
          {t.commitmentLabel}
        </div>
        <input 
          type="text"
          value={userCommitment}
          onChange={(e) => setUserCommitment(e.target.value)}
          placeholder={t.commitmentPlaceholder}
          style={{
            width: '100%',
            maxWidth: '600px',
            background: 'rgba(0, 0, 0, 0.4)',
            border: '1px solid var(--border-gold-glow)',
            color: '#FFF',
            padding: '12px 20px',
            borderRadius: '12px',
            marginBottom: '16px',
            outline: 'none',
            fontSize: '0.9rem'
          }}
        />

        <div>
          <button 
            onClick={handleGenerateCard}
            className="btn-primary"
            style={{ padding: '12px 32px', fontSize: '1rem' }}
          >
            <Sparkles size={18} /> {t.btnGenerateCard}
          </button>
        </div>
      </div>

      {/* Realtime Key Config Modal */}
      {showKeyModal && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(16px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 300, padding: '20px'
        }}>
          <div className="glass-panel" style={{ maxWidth: '480px', width: '100%', padding: '32px', textAlign: 'left' }}>
            <h3 style={{ fontFamily: 'Cinzel, serif', fontSize: '1.3rem', color: 'var(--gold-primary)', marginBottom: '8px' }}>
              OpenAI / ChatGPT Realtime Voice API
            </h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '16px' }}>
              输入你的 OpenAI Realtime API Key (`sk-...`) 开启原生 WebRTC 低延迟 Live 音频对谈通道。
            </p>
            <input 
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="sk-proj-..."
              style={{
                width: '100%', padding: '12px', borderRadius: '8px', background: 'rgba(0,0,0,0.5)',
                border: '1px solid var(--border-gold)', color: '#FFF', marginBottom: '20px', outline: 'none'
              }}
            />
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
              <button onClick={() => setShowKeyModal(false)} className="btn-outline">取消</button>
              <button onClick={handleConnectRealtimeWebRTC} className="btn-primary">连接 Realtime 直播通道</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
