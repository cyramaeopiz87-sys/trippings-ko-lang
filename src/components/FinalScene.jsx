import React from 'react';
import { Trophy, RotateCcw } from 'lucide-react';
import { sound } from '../utils/sound';

export default function FinalScene({ onReplay }) {
  const handleReplay = () => {
    sound.playClick();
    onReplay();
  };

  return (
    <div className="card animate-scene">
      <div className="tape blue" />

      <div className="badge-pill">
        <Trophy size={14} />
        <span>Mission Complete</span>
      </div>

      <div className="animate-float" style={{ fontSize: '3.2rem', marginBottom: 12 }}>
        🏆✨
      </div>

      <h2 className="heading-display">Congratulations! 🏆</h2>

      <p className="subtitle" style={{ marginBottom: 10 }}>
        You have officially survived Sean&apos;s nonsense.
      </p>
      <p
        style={{
          fontSize: '0.98rem',
          color: 'var(--navy-soft)',
          marginBottom: 28,
          fontWeight: 500,
        }}
      >
        Thank you for entertaining my boredom. HAHAHA.
      </p>

      <button type="button" className="btn btn-primary" onClick={handleReplay}>
        <RotateCcw size={18} />
        <span>Replay the nonsense</span>
      </button>

      <footer
        style={{
          marginTop: 34,
          paddingTop: 18,
          borderTop: '1.5px dashed rgba(23, 36, 58, 0.14)',
          fontSize: '0.85rem',
          color: 'var(--navy-soft)',
        }}
      >
        <p style={{ marginBottom: 4 }}>Made with questionable intentions ♡</p>
        <p style={{ fontWeight: 700, color: 'var(--navy)' }}>by Sean</p>
      </footer>
    </div>
  );
}
