import Link from 'next/link';

const siteLinks = [
  { label: 'Home', href: '/' },
  { label: 'Games', href: '/games' },
  { label: 'Guides', href: '/guides' },
  { label: 'Learn', href: '/learn' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

const gameLinks = [
  { label: 'Slots', href: '/games?category=slots' },
  { label: 'Card Games', href: '/games?category=card-games' },
  { label: 'Bingo', href: '/games?category=bingo' },
  { label: 'Casual', href: '/games?category=casual' },
];

const legalLinks = [
  { label: 'Privacy', href: '/legal/privacy' },
  { label: 'Terms', href: '/legal/terms' },
  { label: 'Cookies', href: '/legal/cookies' },
  { label: 'Responsible Gaming', href: '/legal/responsible' },
];

const supportOrgs = [
  { name: 'GamCare', url: 'https://www.gamcare.org.uk/', logo: '/images/gambling-logos/gamcare-logo.png' },
  { name: 'GambleAware', url: 'https://www.begambleaware.org/', logo: '/images/gambling-logos/gamble-aware-logo.webp' },
  { name: 'Gordon Moody', url: 'https://gordonmoody.org.uk/', logo: '/images/gambling-logos/gordon-moody-logo.webp' },
];

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border-gold)] bg-[var(--bg-surface)]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-10">
        <div className="flex flex-col lg:flex-row lg:items-start gap-10 lg:gap-16">
          <div className="shrink-0 max-w-xs">
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/logo.png"
                alt="Lancashirechoice"
                width={40}
                height={40}
                className="h-10 w-10 rounded-lg object-contain"
              />
              <span className="font-[var(--font-heading)] text-lg font-bold text-[var(--gold)]">
                Lancashirechoice
              </span>
            </div>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              Free casino-style entertainment. Virtual currency only — no real-money gambling. For
              adults 18+.
            </p>
          </div>

          <div className="flex-1 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <h4 className="font-[var(--font-subheading)] text-xs font-semibold text-[var(--gold)] uppercase tracking-widest mb-4">
                Navigate
              </h4>
              <ul className="space-y-2.5">
                {siteLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-[var(--text-secondary)] hover:text-[var(--gold)] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-[var(--font-subheading)] text-xs font-semibold text-[var(--gold)] uppercase tracking-widest mb-4">
                Games
              </h4>
              <ul className="space-y-2.5">
                {gameLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-[var(--text-secondary)] hover:text-[var(--gold)] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-[var(--font-subheading)] text-xs font-semibold text-[var(--gold)] uppercase tracking-widest mb-4">
                Legal
              </h4>
              <ul className="space-y-2.5">
                {legalLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-[var(--text-secondary)] hover:text-[var(--gold)] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-[var(--border-gold)]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-xs text-[var(--text-muted)]">If you need support:</span>
            <div className="flex flex-wrap items-center gap-4">
              {supportOrgs.map((org) => (
                <a
                  key={org.name}
                  href={org.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-28 h-10 opacity-90 hover:opacity-100 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] rounded"
                  aria-label={`${org.name} (opens in new tab)`}
                >
                  <img
                    src={org.logo}
                    alt=""
                    width={112}
                    height={40}
                    className="w-full h-full object-contain"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-[var(--border-gold)] bg-[var(--bg-primary)]/50">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[var(--text-muted)]">
            <p>
              &copy; {new Date().getFullYear()} Lancashirechoice. All rights reserved. 18+ only.
            </p>
            <p>Play for fun only. No real-money gambling.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
