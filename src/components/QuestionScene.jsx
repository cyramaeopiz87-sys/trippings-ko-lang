import React, { useState, useRef } from 'react';
import { HelpCircle } from 'lucide-react';
import { sound } from '../utils/sound';

const FUNNY_MESSAGES = [
  'Ayaw mo? Sure ka?',
  'Wait, bakit ka nag-NO? 😭',
  'HAHAHAHA hindi pwede!',
  'Nice try.',
  'You cannot escape.',
  'Pindutin mo na yung YES, wag ka na mahiya 👀',
];

export default function QuestionScene({ onYes }) {
  const [noAttempts, setNoAttempts] = useState(0);
  const [noOffset, setNoOffset] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);

  const escapeNoButton = (e) => {
    if (e && e.cancelable) {
      e.preventDefault();
    }
    sound.playBoing();

    // Keep movement bounded within a safe area so it never leaves the card/screen
    const maxX = window.innerWidth < 480 ? 85 : 135;
    const maxY = window.innerWidth < 480 ? 70 : 90;

    let nextX = (Math.random() * 2 - 1) * maxX;
    let nextY = (Math.random() * 2 - 1) * maxY;

    // Ensure it actually jumps noticeably away from current spot
    if (Math.abs(nextX - noOffset.x) < 40) {
      nextX = noOffset.x > 0 ? -maxX * 0.75 : maxX * 0.75;
    }

    setNoOffset({ x: Math.round(nextX), y: Math.round(nextY) });
    setNoAttempts((prev) => prev + 1);
  };

  const handleYes = () => {
    sound.playCelebration();
    onYes();
  };

  const currentMessage =
    noAttempts > 0
      ? FUNNY_MESSAGES[(noAttempts - 1) % FUNNY_MESSAGES.length]
      : null;

  return (
    <div className="card animate-scene" ref={containerRef}>
      <div className="tape blue" />

      <div className="badge-pill lavender">
        <HelpCircle size={14} />
        <span>Important Question</span>
      </div>

      <p
        style={{
          fontSize: '0.95rem',
          fontWeight: 600,
          color: 'var(--navy-soft)',
          marginBottom: 8,
        }}
      >
        Can I ask you something?
      </p>

      <h2 className="heading-display" style={{ marginBottom: 18 }}>
        Do you like me? 👉👈
      </h2>

      <div
        style={{
          minHeight: 28,
          marginBottom: 22,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {currentMessage ? (
          <span
            key={noAttempts}
            className="animate-pop"
            style={{
              display: 'inline-block',
              padding: '5px 14px',
              borderRadius: 999,
              background: 'rgba(233, 191, 200, 0.35)',
              color: 'var(--navy)',
              fontSize: '0.9rem',
              fontWeight: 700,
            }}
          >
            {currentMessage}
          </span>
        ) : (
          <span style={{ fontSize: '0.9rem', color: 'var(--navy-soft)', opacity: 0.75 }}>
            Choose wisely...
          </span>
        )}
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 16,
          flexWrap: 'wrap',
          minHeight: 110,
          position: 'relative',
        }}
      >
        <button type="button" className="btn btn-yes" onClick={handleYes}>
          YES 💗
        </button>

        <button
          type="button"
          className="btn btn-no"
          onMouseEnter={escapeNoButton}
          onTouchStart={escapeNoButton}
          onClick={escapeNoButton}
          style={{
            transform: `translate(${noOffset.x}px, ${noOffset.y}px)`,
            transition: 'transform 0.22s cubic-bezier(0.34, 1.56, 0.64, 1)',
            position: 'relative',
            zIndex: 5,
          }}
        >
          NO 😭
        </button>
      </div>
    </div>
  );
}
