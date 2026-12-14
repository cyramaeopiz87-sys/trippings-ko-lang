import React, { useMemo } from 'react';
import { PartyPopper, ArrowRight } from 'lucide-react';
import { sound } from '../utils/sound';

const CONFETTI_COLORS = ['#E9BFC8', '#DCE8F5', '#E8E0F5', '#17243A', '#F4C95D'];

export default function CelebrationScene({ onNext }) {
  const confettiPieces = useMemo(
    () =>
      Array.from({ length: 36 }, (_, i) => ({
        id: i,
        left: `${(i * 2.8) % 100}%`,
        delay: `${(i % 8) * 0.25}s`,
        duration: `${2.8 + (i % 4) * 0.6}s`,
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        size: 8 + (i % 5) * 2,
      })),
    []
  );

  const floatingHearts = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => ({
        id: i,
        left: `${8 + i * 8}%`,
        delay: `${(i % 5) * 0.4}s`,
        duration: `${3.5 + (i % 3) * 0.8}s`,
      })),
    []
  );

  const handleNext = () => {
    sound.playClick();
    onNext();
  };

  return (
    <>
      {/* Full-screen confetti & hearts */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          pointerEvents: 'none',
          overflow: 'hidden',
          zIndex: 5,
        }}
        aria-hidden="true"
      >
        {confettiPieces.map((c) => (
          <span
            key={c.id}
            style={{
              position: 'absolute',
              top: -20,
              left: c.left,
              width: c.size,
              height: c.size * 0.6,
              backgroundColor: c.color,
              borderRadius: 2,
              animation: `confettiFall ${c.duration} linear ${c.delay} infinite`,
            }}
          />
        ))}

        {floatingHearts.map((h) => (
          <span
            key={h.id}
            style={{
              position: 'absolute',
              bottom: -30,
              left: h.left,
              fontSize: '1.4rem',
              animation: `heartRise ${h.duration} ease-out ${h.delay} infinite`,
            }}
          >
            💗
          </span>
        ))}
      </div>

      <div className="card animate-scene">
        <div className="tape" />

        <div className="badge-pill pink">
          <PartyPopper size={14} />
          <span>Confession Unlocked</span>
        </div>

        <div className="animate-pulse-soft" style={{ fontSize: '3rem', marginBottom: 12 }}>
          🥳💗✨
        </div>

        <h2 className="heading-display">
          IKAW HA!!! CRUSH MO PALA AKO HAHAHAHAHA 😭💗
        </h2>

        <p className="subtitle">
          Aamin ka rin pala eh. Akala ko secret lang natin.
        </p>

        <button type="button" className="btn btn-primary" onClick={handleNext}>
          <span>Wait, may sasabihin pa ako...</span>
          <ArrowRight size={18} />
        </button>
      </div>
    </>
  );
}
