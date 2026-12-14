import React from 'react';
import { Bell, X } from 'lucide-react';

export default function Notification({ message, onClose }) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="animate-pop"
      style={{
        position: 'fixed',
        bottom: 20,
        right: 16,
        left: 'auto',
        maxWidth: 'min(320px, calc(100vw - 32px))',
        background: 'rgba(255, 255, 255, 0.96)',
        backdropFilter: 'blur(12px)',
        border: '2px solid var(--navy)',
        borderRadius: 18,
        padding: '12px 14px',
        boxShadow: '0 14px 32px rgba(23, 36, 58, 0.16)',
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        zIndex: 60,
        color: 'var(--navy)',
      }}
    >
      <div
        style={{
          width: 32,
          height: 32,
          borderRadius: 10,
          background: 'var(--pink-accent)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        <Bell size={16} color="#17243A" />
      </div>

      <p
        style={{
          fontSize: '0.88rem',
          fontWeight: 700,
          lineHeight: 1.35,
          margin: 0,
          flex: 1,
        }}
      >
        {message}
      </p>

      <button
        type="button"
        onClick={onClose}
        aria-label="Close notification"
        style={{
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          color: 'var(--navy-soft)',
          padding: 4,
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <X size={16} />
      </button>
    </div>
  );
}
