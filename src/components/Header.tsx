'use client';

import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Guides', href: '/guides' },
  { label: 'Learn', href: '/learn' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

const gamesLinks = [
  { label: 'All Games', href: '/games' },
  { label: 'Slots', href: '/games?category=slots' },
  { label: 'Card Games', href: '/games?category=card-games' },
  { label: 'Bingo', href: '/games?category=bingo' },
  { label: 'Casual', href: '/games?category=casual' },
];

const legalLinks = [
  { label: 'Privacy Policy', href: '/legal/privacy' },
  { label: 'Terms of Use', href: '/legal/terms' },
  { label: 'Cookie Policy', href: '/legal/cookies' },
  { label: 'Responsible Gaming', href: '/legal/responsible' },
];

function closeAll(setMenu: (v: boolean) => void, setGames: (v: boolean) => void, setLegal: (v: boolean) => void) {
  setMenu(false);
  setGames(false);
  setLegal(false);
}

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [gamesOpen, setGamesOpen] = useState(false);
  const [legalOpen, setLegalOpen] = useState(false);
  const pathname = usePathname();

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isMenuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border-gold)] bg-[var(--bg-primary)]/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8 lg:px-10">
        <Link href="/" className="flex shrink-0 items-center gap-3 group" onClick={() => closeAll(setIsMenuOpen, setGamesOpen, setLegalOpen)}>
          <img
            src="/logo.png"
            alt="Lancashirechoice"
            width={48}
            height={48}
            className="h-11 w-11 rounded-lg object-contain"
          />
          <span className="font-[var(--font-heading)] text-lg font-bold text-[var(--gold)] hidden sm:block">
            Lancashirechoice
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.slice(0, 1).map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200',
                  isActive ? 'text-[var(--gold)] bg-[var(--gold)]/10' : 'text-[var(--text-secondary)] hover:text-[var(--gold)] hover:bg-[var(--gold)]/5'
                )}
              >
                {link.label}
              </Link>
            );
          })}
          <div className="relative">
            <Link
              href="/games"
              onMouseEnter={() => { setGamesOpen(true); setLegalOpen(false); }}
              onMouseLeave={() => setGamesOpen(false)}
              className={cn(
                'px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-1',
                pathname.startsWith('/games') ? 'text-[var(--gold)] bg-[var(--gold)]/10' : 'text-[var(--text-secondary)] hover:text-[var(--gold)] hover:bg-[var(--gold)]/5'
              )}
            >
              Games
              <svg className={cn('w-3.5 h-3.5 transition-transform', gamesOpen && 'rotate-180')} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
            </Link>
            {gamesOpen && (
              <div
                className="absolute top-full left-0 z-20 mt-0.5 w-44 rounded-xl border border-[var(--border-gold)] bg-[var(--bg-surface)]/95 backdrop-blur-md py-2 shadow-xl"
                onMouseEnter={() => setGamesOpen(true)}
                onMouseLeave={() => setGamesOpen(false)}
              >
                {gamesLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      'block px-4 py-2.5 text-sm transition-colors',
                      pathname === link.href || (link.href.startsWith('/games') && pathname.startsWith('/games'))
                        ? 'text-[var(--gold)] bg-[var(--gold)]/10'
                        : 'text-[var(--text-secondary)] hover:bg-[var(--gold)]/5 hover:text-[var(--gold)]'
                    )}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
          {navLinks.slice(1).map((link) => {
            const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200',
                  isActive ? 'text-[var(--gold)] bg-[var(--gold)]/10' : 'text-[var(--text-secondary)] hover:text-[var(--gold)] hover:bg-[var(--gold)]/5'
                )}
              >
                {link.label}
              </Link>
            );
          })}
          <div className="relative ml-2">
            <button
              onClick={() => { setLegalOpen(!legalOpen); setGamesOpen(false); }}
              className={cn(
                'px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-1',
                legalLinks.some((l) => pathname === l.href)
                  ? 'text-[var(--gold)] bg-[var(--gold)]/10'
                  : 'text-[var(--text-secondary)] hover:text-[var(--gold)] hover:bg-[var(--gold)]/5'
              )}
              aria-expanded={legalOpen}
              aria-haspopup="true"
            >
              Legal
              <svg className={cn('w-3.5 h-3.5 transition-transform', legalOpen && 'rotate-180')} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
            </button>
            {legalOpen && (
              <>
                <div className="fixed inset-0 z-10" aria-hidden onClick={() => setLegalOpen(false)} />
                <div className="absolute top-full right-0 z-20 mt-0.5 w-48 rounded-xl border border-[var(--border-gold)] bg-[var(--bg-surface)]/95 backdrop-blur-md py-2 shadow-xl">
                  {legalLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setLegalOpen(false)}
                      className={cn(
                        'block px-4 py-2.5 text-sm transition-colors',
                        pathname === link.href ? 'text-[var(--gold)] bg-[var(--gold)]/10' : 'text-[var(--text-secondary)] hover:bg-[var(--gold)]/5 hover:text-[var(--gold)]'
                      )}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </>
            )}
          </div>
        </nav>

        <button
          className="lg:hidden flex flex-col justify-center gap-1.5 min-w-[44px] min-h-[44px] p-3 rounded-xl hover:bg-[var(--gold)]/10 active:bg-[var(--gold)]/15 transition-colors"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMenuOpen}
        >
          <span className={cn('block h-0.5 w-5 bg-[var(--gold)] transition-all duration-300', isMenuOpen && 'translate-y-2 rotate-45')} />
          <span className={cn('block h-0.5 w-5 bg-[var(--gold)] transition-all duration-300', isMenuOpen && 'opacity-0')} />
          <span className={cn('block h-0.5 w-5 bg-[var(--gold)] transition-all duration-300', isMenuOpen && '-translate-y-2 -rotate-45')} />
        </button>
      </div>

      {/* Burger overlay: portal to body so it paints above everything (e.g. modals) */}
      {mounted &&
        createPortal(
          <div
            className={cn(
              'lg:hidden fixed inset-0 z-[10000] isolate flex flex-col bg-[var(--bg-primary)] transition-[visibility,opacity] duration-300 ease-out',
              isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
            )}
            aria-hidden={!isMenuOpen}
          >
            <div className="flex items-center justify-between px-4 py-4 border-b border-[var(--border-gold)] shrink-0">
              <Link href="/" onClick={() => closeAll(setIsMenuOpen, setGamesOpen, setLegalOpen)} className="font-[var(--font-heading)] text-lg font-bold text-[var(--gold)]">
                Lancashirechoice
              </Link>
              <button
                type="button"
                onClick={() => setIsMenuOpen(false)}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl hover:bg-[var(--gold)]/10 text-[var(--gold)]"
                aria-label="Close menu"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            <nav className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-4 py-4 pb-10 flex flex-col gap-0.5" aria-label="Main">
              <Link href="/" onClick={() => closeAll(setIsMenuOpen, setGamesOpen, setLegalOpen)} className={cn('py-3 px-4 rounded-xl text-base font-medium', pathname === '/' ? 'text-[var(--gold)] bg-[var(--gold)]/10' : 'text-[var(--text-primary)] hover:text-[var(--gold)] hover:bg-[var(--gold)]/5')}>
                Home
              </Link>
              <span className="py-2 px-4 text-xs font-bold text-[var(--text-muted)] uppercase tracking-widest">Games</span>
              {gamesLinks.map((link) => (
                <Link key={link.href} href={link.href} onClick={() => closeAll(setIsMenuOpen, setGamesOpen, setLegalOpen)} className={cn('py-3 px-4 rounded-xl text-sm font-medium', pathname.startsWith('/games') ? 'text-[var(--gold)] bg-[var(--gold)]/10' : 'text-[var(--text-primary)] hover:text-[var(--gold)] hover:bg-[var(--gold)]/5')}>
                  {link.label}
                </Link>
              ))}
              <span className="py-2 px-4 text-xs font-bold text-[var(--text-muted)] uppercase tracking-widest mt-2">Site</span>
              {navLinks.slice(1).map((link) => (
                <Link key={link.href} href={link.href} onClick={() => closeAll(setIsMenuOpen, setGamesOpen, setLegalOpen)} className={cn('py-3 px-4 rounded-xl text-sm font-medium', pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href)) ? 'text-[var(--gold)] bg-[var(--gold)]/10' : 'text-[var(--text-primary)] hover:text-[var(--gold)] hover:bg-[var(--gold)]/5')}>
                  {link.label}
                </Link>
              ))}
              <span className="py-2 px-4 text-xs font-bold text-[var(--text-muted)] uppercase tracking-widest mt-2">Legal</span>
              {legalLinks.map((link) => (
                <Link key={link.href} href={link.href} onClick={() => closeAll(setIsMenuOpen, setGamesOpen, setLegalOpen)} className={cn('py-3 px-4 rounded-xl text-sm font-medium', pathname === link.href ? 'text-[var(--gold)] bg-[var(--gold)]/10' : 'text-[var(--text-primary)] hover:text-[var(--gold)] hover:bg-[var(--gold)]/5')}>
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>,
          document.body
        )}
    </header>
  );
}
