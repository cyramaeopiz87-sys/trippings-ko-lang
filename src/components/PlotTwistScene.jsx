import React, { useState, useEffect } from 'react';
import { AlertCircle, ArrowRight } from 'lucide-react';
import { sound } from '../utils/sound';

export default function PlotTwistScene({ onNext }) {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setRevealed(true);
      sound.playReveal();
    }, 2300);
    return () => clearTimeout(timer);
  }, []);

  const handleNext = () => {
    sound.playClick();
    onNext();
  };

  return (
    <div className={`card serious-card animate-scene ${revealed ? 'animate-shake' : ''}`}>
      {!revealed ? (
        <div style={{ padding: '16px 0' }}>
          <div
            className="badge-pill"
            style={{
              background: 'rgba(220, 232, 245, 0.14)',
              color: 'var(--soft-blue)',
            }}
          >
            <AlertCircle size={14} />
            <span>Serious Mode</span>
          </div>

          <h2 className="heading-display" style={{ letterSpacing: '0.04em' }}>
            WAIT LANG...
          </h2>
          <p className="subtitle">May important announcement ako.</p>

          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: 8,
              marginTop: 12,
            }}
            aria-label="Loading"
          >
            {[0, 1, 2].map((dot) => (
              <span
                key={dot}
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: '50%',
                  backgroundColor: 'var(--pink-accent)',
                  animation: `pulseSoft 0.9s ease-in-out ${dot * 0.2}s infinite`,
                }}
              />
            ))}
          </div>
        </div>
      ) : (
        <div className="animate-pop">
          <div style={{ fontSize: '3rem', marginBottom: 12 }}>😭💀✌️</div>
          <h2 className="heading-display">
            DE JOKE LANG HAHAHAHAHA 😭
          </h2>
          <p className="subtitle" style={{ fontWeight: 700 }}>
            BORED LANG TALAGA AKO. WALA LANG AKONG MAGAWA.
          </p>

          <button type="button" className="btn btn-light" onClick={handleNext}>
            <span>Wait, may test pa tayo</span>
            <ArrowRight size={18} />
          </button>
        </div>
      )}
    </div>
  );
}
