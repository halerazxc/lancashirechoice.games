import Link from 'next/link';

export default function ResponsibleGaming() {
  return (
    <section className="card-retro p-6 sm:p-8">
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 flex h-12 w-12 items-center justify-center rounded-full border-2 border-[var(--gold)] bg-[var(--gold)]/10">
          <span className="text-lg font-bold text-[var(--gold)]">18+</span>
        </div>
        <div>
          <h3 className="font-[var(--font-heading)] text-lg text-[var(--gold)] mb-2">Gaming with Care</h3>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-4">
            Lancashirechoice is a free entertainment hub. Every game runs on virtual currency — no real money is ever wagered or won. We champion responsible play and invite you to enjoy our titles as pure leisure.
          </p>
          <div className="flex flex-wrap gap-3 items-center">
            <Link href="/legal/responsible" className="btn-outline-gold text-xs">
              Responsible Gaming
            </Link>
            <a
              href="https://www.gamcare.org.uk/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-[var(--text-muted)] hover:text-[var(--gold)] transition-colors underline"
            >
              GamCare
            </a>
            <a
              href="https://www.begambleaware.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-[var(--text-muted)] hover:text-[var(--gold)] transition-colors underline"
            >
              GambleAware
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
