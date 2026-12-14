import React from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';
import { sound } from '../utils/sound';

export default function WelcomeScene({ onNext }) {
  const handleStart = () => {
    sound.playClick();
    onNext();
  };

  return (
    <div className="card animate-scene">
      <div className="tape" />

      <div className="badge-pill">
        <Sparkles size={14} />
        <span>Special Delivery</span>
      </div>

      {/* Cute animated envelope illustration */}
      <div
        className="animate-float"
        style={{
          width: 112,
          height: 84,
          margin: '8px auto 24px',
          position: 'relative',
        }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 120 90" fill="none" xmlns="http://www.w3.org/2000/svg" width="112" height="84">
          <rect x="6" y="14" width="108" height="70" rx="14" fill="#DCE8F5" stroke="#17243A" strokeWidth="3.5" />
          <path d="M8 20L60 54L112 20" stroke="#17243A" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M8 80L44 48" stroke="#17243A" strokeWidth="3" strokeLinecap="round" opacity="0.35" />
          <path d="M112 80L76 48" stroke="#17243A" strokeWidth="3" strokeLinecap="round" opacity="0.35" />
          <circle cx="60" cy="48" r="13" fill="#E9BFC8" stroke="#17243A" strokeWidth="3" />
          <path
            d="M60 53.5C60 53.5 53.5 49.2 53.5 45.2C53.5 43.3 55 42 56.8 42C58.1 42 59.3 42.8 60 43.9C60.7 42.8 61.9 42 63.2 42C65 42 66.5 43.3 66.5 45.2C66.5 49.2 60 53.5 60 53.5Z"
            fill="#17243A"
          />
        </svg>
      </div>

      <h1 className="heading-display">Hellooo, crush! 👀</h1>
      <p className="subtitle">
        May tatanong lang sana ako. Promise, saglit lang HAHAHA.
      </p>

      <button type="button" className="btn btn-primary" onClick={handleStart}>
        <span>Okay, ano yun?</span>
        <ArrowRight size={18} />
      </button>
    </div>
  );
}
