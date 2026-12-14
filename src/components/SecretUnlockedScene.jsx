import React, { useState } from 'react';
import { Unlock, Gift, ArrowRight } from 'lucide-react';
import { sound } from '../utils/sound';

export default function SecretUnlockedScene({ onNext, onNotify }) {
  const [claimed, setClaimed] = useState(false);

  const handleClaim = () => {
    sound.playGiftOpen();
    setClaimed(true);
    if (onNotify) {
      onNotify('Reward successfully claimed!', 4000);
    }
  };

  const handleNext = () => {
    sound.playClick();
    onNext();
  };

  return (
    <div className="card animate-scene">
      <div className="tape lavender" />

      <div className="badge-pill lavender">
        <Unlock size={14} />
        <span>SECRET UNLOCKED 🔓</span>
      </div>

      <p
        style={{
          fontSize: '0.82rem',
          fontWeight: 800,
          letterSpacing: '0.08em',
          color: 'var(--navy-soft)',
          marginBottom: 10,
        }}
      >
        A LITTLE REMINDER ♡
      </p>

      <h2 className="heading-display" style={{ fontSize: 'clamp(1.45rem, 4vw, 1.9rem)', marginBottom: 16 }}>
        Okay, enough of the jokes.
      </h2>

      <div
        style={{
          textAlign: 'left',
          background: 'rgba(220, 232, 245, 0.38)',
          border: '1.5px solid rgba(23, 36, 58, 0.1)',
          borderRadius: 18,
          padding: '18px 20px',
          marginBottom: 24,
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
          fontSize: '0.96rem',
          lineHeight: 1.55,
          color: 'var(--navy)',
        }}
      >
        <p>
          I hope life treats you kindly, you get more reasons to laugh, and good things find their way to you.
        </p>
        <p>
          You don&apos;t need to be someone&apos;s crush to deserve a little appreciation.
        </p>
        <p style={{ fontWeight: 600 }}>
          Stay awesome, and don&apos;t let this website inflate your ego too much. HAHAHA.
        </p>
      </div>

      {!claimed ? (
        <button type="button" className="btn btn-yes" onClick={handleClaim}>
          <Gift size={18} />
          <span>Claim your reward 🎁</span>
        </button>
      ) : (
        <div className="animate-pop">
          <div
            style={{
              background: 'linear-gradient(135deg, var(--lavender), var(--soft-blue))',
              border: '2px solid var(--navy)',
              borderRadius: 20,
              padding: '18px 20px',
              marginBottom: 22,
              boxShadow: '0 8px 20px rgba(23, 36, 58, 0.08)',
            }}
          >
            <p style={{ fontWeight: 800, fontSize: '1rem', color: 'var(--navy)', marginBottom: 6 }}>
              Your reward: One free pass to ignore Sean&apos;s nonsense for 24 hours.
            </p>
            <p style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--navy-soft)' }}>
              Terms and conditions: Not applicable. Bawal magreklamo. HAHAHA.
            </p>
          </div>

          <button type="button" className="btn btn-primary" onClick={handleNext}>
            <span>Continue</span>
            <ArrowRight size={18} />
          </button>
        </div>
      )}
    </div>
  );
}
