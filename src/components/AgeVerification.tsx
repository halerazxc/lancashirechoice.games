'use client';

import { useState, useEffect } from 'react';

const STORAGE_KEY = 'lancashirechoice_age_verified';

export default function AgeVerification() {
  const [ready, setReady] = useState(false);
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const verified = localStorage.getItem(STORAGE_KEY);
    setShow(!verified);
    setReady(true);
  }, []);

  const handleConfirm = () => {
    localStorage.setItem(STORAGE_KEY, 'true');
    setShow(false);
  };

  const handleDeny = () => {
    window.location.href = 'https://www.google.com';
  };

  if (!ready || !show) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 backdrop-blur-sm animate-fade-in">
      <div className="card-retro mx-4 max-w-md p-8 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border-2 border-[var(--gold)] bg-[var(--gold)]/10">
          <span className="text-2xl font-bold text-[var(--gold)]">18+</span>
        </div>
        <h2 className="font-[var(--font-heading)] text-xl text-[var(--gold)] mb-3">Age Check</h2>
        <p className="text-sm text-[var(--text-secondary)] mb-6 leading-relaxed">
          Lancashirechoice.games is for adults 18+. We provide free social games only — no real-money gambling. By continuing you confirm you are at least 18 years old.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
          <button onClick={handleConfirm} className="btn-gold text-sm">
            I am 18+
          </button>
          <button onClick={handleDeny} className="btn-outline-gold text-sm">
            Under 18
          </button>
        </div>
      </div>
    </div>
  );
}
