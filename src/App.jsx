import React, { useState, useEffect, useCallback } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import WelcomeScene from './components/WelcomeScene';
import QuestionScene from './components/QuestionScene';
import CelebrationScene from './components/CelebrationScene';
import PlotTwistScene from './components/PlotTwistScene';
import CompatibilityScene from './components/CompatibilityScene';
import GiftScene from './components/GiftScene';
import SecretUnlockedScene from './components/SecretUnlockedScene';
import FinalScene from './components/FinalScene';
import Notification from './components/Notification';
import { sound } from './utils/sound';

const FUNNY_POPUPS = [
  'Uy, kinilig ka no?',
  "Don't lie. Nakangiti ka.",
  'Screenshot mo nga HAHAHA.',
  'Sean is watching... just kidding.',
  'Thank you for wasting your time here.',
  'You really thought this was serious? 😭',
];

export default function App() {
  const [scene, setScene] = useState(0);
  const [replayKey, setReplayKey] = useState(0);
  const [soundOn, setSoundOn] = useState(false);
  const [notification, setNotification] = useState(null);
  const [starClicks, setStarClicks] = useState(0);
  const [sparkles, setSparkles] = useState([]);

  const showNotification = useCallback((msg, duration = 3800) => {
    setNotification(msg);
    sound.playPop();
    setTimeout(() => {
      setNotification((curr) => (curr === msg ? null : curr));
    }, duration);
  }, []);

  // Fake browser-style notification shortly after starting
  useEffect(() => {
    if (scene === 1) {
      const t = setTimeout(() => {
        showNotification('Sean wants to know something...');
      }, 1400);
      return () => clearTimeout(t);
    }
  }, [scene, showNotification]);

  // Occasional funny pop-ups on later scenes (not overwhelming)
  useEffect(() => {
    if (scene >= 2 && scene <= 5) {
      const t = setTimeout(() => {
        const msg = FUNNY_POPUPS[Math.floor(Math.random() * FUNNY_POPUPS.length)];
        showNotification(msg);
      }, 2400);
      return () => clearTimeout(t);
    }
  }, [scene, showNotification]);

  // Subtle cursor-following sparkle effect on desktop
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    let lastTime = 0;
    const handleMove = (e) => {
      const now = Date.now();
      if (now - lastTime < 85) return;
      lastTime = now;

      const id = now + Math.random();
      setSparkles((prev) => [...prev.slice(-8), { id, x: e.clientX, y: e.clientY }]);
      setTimeout(() => {
        setSparkles((prev) => prev.filter((s) => s.id !== id));
      }, 600);
    };

    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  const handleToggleSound = () => {
    const next = sound.toggle();
    setSoundOn(next);
  };

  const handleStarEgg = () => {
    const next = starClicks + 1;
    setStarClicks(next);
    sound.playPop();
    if (next === 5) {
      showNotification('Okay, ikaw na talaga ang favorite kong victim. HAHAHA.', 5000);
      setStarClicks(0);
    }
  };

  const handleReplay = () => {
    setScene(0);
    setReplayKey((k) => k + 1);
    setNotification(null);
    setStarClicks(0);
  };

  const isSerious = scene === 3;

  return (
    <div className={`app-shell ${isSerious ? 'serious-mode' : ''}`}>
      {/* Top-right sound toggle */}
      <div className="top-controls">
        <button
          type="button"
          className="sound-toggle"
          onClick={handleToggleSound}
          aria-label={soundOn ? 'Mute sound' : 'Enable sound'}
        >
          {soundOn ? <Volume2 size={16} /> : <VolumeX size={16} />}
          <span>{soundOn ? 'Sound ON' : 'Sound OFF'}</span>
        </button>
      </div>

      {/* Decorative floating doodles + Secret Easter Egg star */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          pointerEvents: 'none',
          zIndex: 1,
        }}
        aria-hidden="true"
      >
        <span
          className="animate-float"
          style={{ position: 'absolute', top: '12%', left: '8%', fontSize: '1.5rem', opacity: 0.65 }}
        >
          ✦
        </span>
        <span
          className="animate-float-reverse"
          style={{ position: 'absolute', top: '22%', right: '10%', fontSize: '1.25rem', opacity: 0.6 }}
        >
          ♡
        </span>
        <span
          className="animate-float"
          style={{ position: 'absolute', bottom: '16%', left: '12%', fontSize: '1.3rem', opacity: 0.55 }}
        >
          ✧
        </span>
      </div>

      {/* Secret Easter Egg Star (clickable, subtle) */}
      <button
        type="button"
        onClick={handleStarEgg}
        aria-label="Decorative star"
        title="✨"
        style={{
          position: 'fixed',
          top: 20,
          left: 20,
          zIndex: 40,
          background: 'none',
          border: 'none',
          fontSize: '1.35rem',
          cursor: 'pointer',
          opacity: 0.45,
          color: isSerious ? '#F5F1E9' : '#17243A',
          transition: 'transform 0.2s ease, opacity 0.2s ease',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.opacity = '0.9';
          e.currentTarget.style.transform = 'scale(1.2) rotate(15deg)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.opacity = '0.45';
          e.currentTarget.style.transform = 'scale(1) rotate(0deg)';
        }}
      >
        ✦
      </button>

      {/* Desktop cursor sparkles */}
      {sparkles.map((s) => (
        <span
          key={s.id}
          style={{
            position: 'fixed',
            left: s.x,
            top: s.y,
            pointerEvents: 'none',
            zIndex: 45,
            fontSize: '0.85rem',
            color: isSerious ? '#E9BFC8' : '#17243A',
            animation: 'sparkleFade 0.6s ease-out forwards',
          }}
          aria-hidden="true"
        >
          ✦
        </span>
      ))}

      {/* Main Scene Stage */}
      <main className="scene-container" key={`${scene}-${replayKey}`}>
        {scene === 0 && <WelcomeScene onNext={() => setScene(1)} />}
        {scene === 1 && <QuestionScene onYes={() => setScene(2)} />}
        {scene === 2 && <CelebrationScene onNext={() => setScene(3)} />}
        {scene === 3 && <PlotTwistScene onNext={() => setScene(4)} />}
        {scene === 4 && <CompatibilityScene onNext={() => setScene(5)} />}
        {scene === 5 && <GiftScene onNext={() => setScene(6)} />}
        {scene === 6 && <SecretUnlockedScene onNext={() => setScene(7)} onNotify={showNotification} />}
        {scene === 7 && <FinalScene onReplay={handleReplay} />}
      </main>

      {/* Pop-up notifications */}
      <Notification message={notification} onClose={() => setNotification(null)} />
    </div>
  );
}
