'use client';

import { useState, useEffect } from 'react';

const STORAGE_KEY = 'lancashirechoice_cookie_consent';

export default function CookieConsent() {
  const [ready, setReady] = useState(false);
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const consent = localStorage.getItem(STORAGE_KEY);
    setShow(!consent);
    setReady(true);
  }, []);

  const handleAccept = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ necessary: true, analytics: true, marketing: true }));
    setShow(false);
  };

  const handleNecessaryOnly = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ necessary: true, analytics: false, marketing: false }));
    setShow(false);
  };

  if (!ready || !show) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[60] p-4 animate-fade-in">
      <div className="mx-auto max-w-3xl card-retro p-6">
        <h4 className="font-[var(--font-subheading)] text-lg text-[var(--gold)] mb-2">Cookies</h4>
        <p className="text-sm text-[var(--text-secondary)] mb-4 leading-relaxed">
          Lancashirechoice uses cookies to enhance your visit, personalise content and analyse traffic. Accept all or stick to essential only. Full details in our{' '}
          <a href="/legal/cookies" className="text-[var(--gold)] hover:underline">Cookie Policy</a>.
        </p>
        <div className="flex flex-wrap gap-3">
          <button onClick={handleAccept} className="btn-gold text-sm">
            Accept all
          </button>
          <button onClick={handleNecessaryOnly} className="btn-outline-gold text-sm">
            Essential only
          </button>
        </div>
      </div>
    </div>
  );
}
