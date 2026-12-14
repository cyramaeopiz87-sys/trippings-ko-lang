import React, { useState } from 'react';
import { Gift, ArrowRight } from 'lucide-react';
import { sound } from '../utils/sound';

export default function GiftScene({ onNext }) {
  const [stage, setStage] = useState('closed'); // 'closed' | 'opening' | 'revealed'

  const handleOpenGift = () => {
    if (stage !== 'closed') return;
    sound.playGiftOpen();
    setStage('opening');
    setTimeout(() => {
      sound.playReveal();
      setStage('revealed');
    }, 1500);
  };

  const handleNext = () => {
    sound.playClick();
    onNext();
  };

  return (
    <div className="card animate-scene">
      <div className="tape" />

      <div className="badge-pill pink">
        <Gift size={14} />
        <span>Secret Surprise</span>
      </div>

      {stage === 'closed' && (
        <>
          <h2 className="heading-display">Wait! I have something for you.</h2>
          <p className="subtitle">Tap the gift box to open it 👀</p>

          <button
            type="button"
            onClick={handleOpenGift}
            aria-label="Open secret gift"
            className="animate-gift-wobble"
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: 12,
              margin: '0 auto 8px',
              display: 'block',
            }}
          >
            <svg width="116" height="116" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="20" y="50" width="80" height="56" rx="10" fill="#DCE8F5" stroke="#17243A" strokeWidth="4" />
              <rect x="14" y="34" width="92" height="20" rx="8" fill="#E9BFC8" stroke="#17243A" strokeWidth="4" />
              <rect x="52" y="34" width="16" height="72" fill="#17243A" />
              <path d="M60 34C60 34 40 16 32 24C24 32 46 34 60 34Z" fill="#E8E0F5" stroke="#17243A" strokeWidth="3.5" />
              <path d="M60 34C60 34 80 16 88 24C96 32 74 34 60 34Z" fill="#E8E0F5" stroke="#17243A" strokeWidth="3.5" />
            </svg>
          </button>
        </>
      )}

      {stage === 'opening' && (
        <div className="animate-pop" style={{ padding: '24px 0' }}>
          <div style={{ fontSize: '2.8rem', marginBottom: 12 }}>🎁✨</div>
          <h2 className="heading-display">Ang regalo ko sayo ay...</h2>
        </div>
      )}

      {stage === 'revealed' && (
        <div className="animate-pop">
          <div style={{ fontSize: '3rem', marginBottom: 12 }}>🫧😭✌️</div>
          <h2 className="heading-display">
            WALA. THANK YOU FOR VISITING HAHAHAHAHA.
          </h2>
          <p className="subtitle">
            Bawi na lang ako next life.
          </p>

          <button type="button" className="btn btn-primary" onClick={handleNext}>
            <span>Continue</span>
            <ArrowRight size={18} />
          </button>
        </div>
      )}
    </div>
  );
}
