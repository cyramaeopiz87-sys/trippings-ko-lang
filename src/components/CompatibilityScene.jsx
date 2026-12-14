import React, { useState, useEffect } from 'react';
import { FlaskConical, ArrowRight } from 'lucide-react';
import { sound } from '../utils/sound';

const STEPS = [
  'Checking your personality...',
  'Analyzing your answers...',
  'Consulting the universe...',
  'Calculating compatibility...',
];

export default function CompatibilityScene({ onNext }) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setDone(true);
          sound.playCelebration();
          return 100;
        }
        return prev + 4;
      });
    }, 150);
    return () => clearInterval(interval);
  }, []);

  const stepIndex = Math.min(Math.floor((progress / 100) * STEPS.length), STEPS.length - 1);

  const handleNext = () => {
    sound.playClick();
    onNext();
  };

  return (
    <div className="card animate-scene">
      <div className="tape lavender" />

      <div className="badge-pill lavender">
        <FlaskConical size={14} />
        <span>Love Science Lab</span>
      </div>

      {!done ? (
        <>
          <h2 className="heading-display">Let&apos;s check our compatibility...</h2>
          <p className="subtitle" style={{ marginBottom: 20 }}>
            {STEPS[stepIndex]}
          </p>

          <div
            style={{
              width: '100%',
              height: 18,
              borderRadius: 999,
              backgroundColor: 'var(--soft-blue)',
              border: '2px solid var(--navy)',
              overflow: 'hidden',
              marginBottom: 12,
            }}
          >
            <div
              style={{
                width: `${progress}%`,
                height: '100%',
                background: 'linear-gradient(90deg, var(--pink-accent), var(--lavender))',
                transition: 'width 0.1s linear',
              }}
            />
          </div>

          <p style={{ fontWeight: 800, fontSize: '1.1rem', color: 'var(--navy)' }}>
            {progress}%
          </p>
        </>
      ) : (
        <div className="animate-pop">
          <div style={{ fontSize: '2.8rem', marginBottom: 10 }}>🧪✨💯</div>
          <h2 className="heading-display">100% COMPATIBLE!</h2>
          <p className="subtitle">
            Compatible sa pang-aasar. HAHAHA.
          </p>

          <button type="button" className="btn btn-primary" onClick={handleNext}>
            <span>See my results</span>
            <ArrowRight size={18} />
          </button>
        </div>
      )}
    </div>
  );
}
