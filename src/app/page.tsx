import Link from 'next/link';
import GameCard from '@/components/GameCard';
import GuideCard from '@/components/GuideCard';
import Newsletter from '@/components/Newsletter';
import ResponsibleGaming from '@/components/ResponsibleGaming';
import { getFeaturedGames, getTrendingGames } from '@/data/games';
import { guides } from '@/data/guides';

export default function HomePage() {
  const featured = getFeaturedGames();
  const trending = getTrendingGames();
  const recentGuides = guides.slice(0, 3);

  const categories = [
    { name: 'Slots', icon: 'fa-solid fa-dice', href: '/games?category=slots', count: 15 },
    { name: 'Card Games', icon: 'fa-solid fa-heart', href: '/games?category=card-games', count: 4 },
    { name: 'Bingo', icon: 'fa-solid fa-table-cells', href: '/games?category=bingo', count: 1 },
    { name: 'Casual', icon: 'fa-solid fa-gamepad', href: '/games?category=casual', count: 1 },
  ];

  return (
    <>
      {/* Hero — centered full-width, gradient mesh bg */}
      <section className="relative overflow-hidden py-20 sm:py-28 lg:py-36">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(ellipse 60% 40% at 50% 0%, rgba(167,139,250,0.12) 0%, transparent 60%), radial-gradient(ellipse 40% 50% at 80% 80%, rgba(6,182,212,0.08) 0%, transparent 60%), radial-gradient(ellipse 50% 40% at 10% 60%, rgba(99,102,241,0.06) 0%, transparent 60%)',
          }}
        />
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-gold)] bg-[var(--bg-surface)]/60 px-4 py-1.5 mb-8">
            <span className="h-2 w-2 rounded-full bg-[var(--teal)] animate-pulse" />
            <span className="text-xs font-medium text-[var(--text-secondary)] uppercase tracking-wider">
              Free entertainment — No real money
            </span>
          </div>
          <h1 className="font-[var(--font-heading)] text-4xl sm:text-5xl lg:text-7xl text-[var(--text-primary)] leading-[1.1] mb-6">
            Casino games,
            <br />
            <span className="gold-shimmer">zero stakes</span>
          </h1>
          <p className="max-w-2xl mx-auto text-base sm:text-lg text-[var(--text-secondary)] mb-10 leading-relaxed">
            Slots, blackjack, poker, bingo and casual titles — all completely free with virtual
            currency. Play for fun, learn the mechanics, enjoy the experience.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/games" className="btn-gold text-sm px-8 py-3.5">
              <i className="fa-solid fa-play mr-2" />
              Browse all games
            </Link>
            <Link href="/guides" className="btn-outline-gold text-sm px-8 py-3.5">
              <i className="fa-solid fa-book-open mr-2" />
              Read guides
            </Link>
          </div>
        </div>
      </section>

      {/* Category cards — FA icon grid */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {categories.map((cat) => (
              <Link
                key={cat.href}
                href={cat.href}
                className="card-retro flex flex-col items-center gap-3 p-5 sm:p-7 text-center group"
              >
                <div className="h-14 w-14 sm:h-16 sm:w-16 rounded-2xl bg-[var(--gold)]/10 border border-[var(--border-gold)] flex items-center justify-center group-hover:bg-[var(--gold)]/20 group-hover:border-[var(--gold)]/50 transition-all">
                  <i className={`${cat.icon} text-xl sm:text-2xl text-[var(--gold)]`} />
                </div>
                <span className="font-[var(--font-heading)] text-base sm:text-lg font-semibold text-[var(--text-primary)] group-hover:text-[var(--gold)] transition-colors">
                  {cat.name}
                </span>
                <span className="text-xs text-[var(--text-muted)]">{cat.count} games</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trending — hero layout with rank badges and neon accents */}
      <section className="relative py-16 sm:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--bg-surface)]/50 via-transparent to-[var(--bg-surface)]/50" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-[var(--gold)]/[0.03] blur-3xl pointer-events-none" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.15em] text-[var(--teal)] mb-2 block">
                <i className="fa-solid fa-fire mr-1.5" />
                Popular right now
              </span>
              <h2 className="font-[var(--font-heading)] text-2xl sm:text-3xl text-[var(--text-primary)]">
                Trending games
              </h2>
            </div>
            <Link
              href="/games"
              className="text-sm font-medium text-[var(--gold)] hover:text-[var(--gold-bright)] transition-colors"
            >
              View all <i className="fa-solid fa-arrow-right ml-1 text-xs" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-5 lg:gap-6 mb-5 lg:mb-6">
            {trending[0] && (
              <div className="lg:col-span-3 relative">
                <div className="absolute -top-2.5 -left-2.5 z-10 h-9 w-9 rounded-lg bg-gradient-to-br from-[var(--teal)] to-[var(--teal-light)] flex items-center justify-center text-xs font-bold text-[var(--bg-primary)] shadow-[0_0_20px_rgba(6,182,212,0.4)]">
                  #1
                </div>
                <GameCard game={trending[0]} />
              </div>
            )}
            {trending[1] && (
              <div className="lg:col-span-2 relative">
                <div className="absolute -top-2.5 -left-2.5 z-10 h-9 w-9 rounded-lg bg-gradient-to-br from-[var(--gold)] to-[var(--gold-bright)] flex items-center justify-center text-xs font-bold text-[var(--bg-primary)] shadow-[0_0_20px_rgba(167,139,250,0.4)]">
                  #2
                </div>
                <GameCard game={trending[1]} />
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {trending.slice(2, 6).map((game, i) => (
              <div key={game.slug} className="relative">
                <div className="absolute -top-2 -left-2 z-10 h-7 w-7 rounded-md bg-[var(--bg-surface-alt)] border border-[var(--border-gold)] flex items-center justify-center text-[10px] font-bold text-[var(--text-secondary)]">
                  #{i + 3}
                </div>
                <GameCard game={game} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured — reversed asymmetric: small left, large right */}
      <section className="py-16 sm:py-24 bg-[var(--bg-surface)]/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <header className="mb-10">
            <span className="text-xs font-semibold uppercase tracking-[0.15em] text-[var(--teal)] mb-2 block">
              <i className="fa-solid fa-star mr-1.5" />
              Hand-picked
            </span>
            <h2 className="font-[var(--font-heading)] text-2xl sm:text-3xl text-[var(--text-primary)]">
              Editor&apos;s picks
            </h2>
          </header>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-6">
            <div className="lg:col-span-1 flex flex-col gap-5 lg:gap-6">
              {featured[0] && <GameCard game={featured[0]} />}
              {featured[1] && <GameCard game={featured[1]} />}
            </div>
            <div className="lg:col-span-2 flex flex-col gap-5 lg:gap-6">
              {featured[2] && <GameCard game={featured[2]} />}
              {featured[3] && <GameCard game={featured[3]} />}
            </div>
          </div>
        </div>
      </section>

      {/* Guides — equal 3-column */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.15em] text-[var(--teal)] mb-2 block">
                <i className="fa-solid fa-lightbulb mr-1.5" />
                Learn &amp; improve
              </span>
              <h2 className="font-[var(--font-heading)] text-2xl sm:text-3xl text-[var(--text-primary)]">
                Latest guides
              </h2>
            </div>
            <Link
              href="/guides"
              className="text-sm font-medium text-[var(--gold)] hover:text-[var(--gold-bright)] transition-colors"
            >
              All guides <i className="fa-solid fa-arrow-right ml-1 text-xs" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {recentGuides.map((guide) => (
              <GuideCard key={guide.slug} guide={guide} />
            ))}
          </div>
        </div>
      </section>

      {/* Stats/Trust — with FA icons */}
      <section className="py-16 sm:py-24 bg-[var(--bg-surface)]/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-[var(--font-heading)] text-2xl sm:text-3xl text-[var(--text-primary)]">
              Why players choose us
            </h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {[
              { number: '21+', label: 'Free Games', desc: 'Slots, cards, bingo & more', icon: 'fa-solid fa-gamepad' },
              { number: '15+', label: 'Expert Guides', desc: 'Strategy, tips & tutorials', icon: 'fa-solid fa-book-open' },
              { number: '100%', label: 'Free to Play', desc: 'No deposits, no real money', icon: 'fa-solid fa-coins' },
              { number: '18+', label: 'Adults Only', desc: 'Responsible entertainment', icon: 'fa-solid fa-shield-halved' },
            ].map((stat) => (
              <div key={stat.label} className="card-retro p-6 sm:p-8 text-center">
                <div className="h-12 w-12 rounded-xl bg-[var(--teal)]/10 border border-[var(--teal)]/20 flex items-center justify-center mx-auto mb-4">
                  <i className={`${stat.icon} text-lg text-[var(--teal)]`} />
                </div>
                <div className="font-[var(--font-heading)] text-3xl sm:text-4xl font-bold text-[var(--gold)] mb-2">
                  {stat.number}
                </div>
                <div className="font-medium text-[var(--text-primary)] mb-1">{stat.label}</div>
                <div className="text-xs text-[var(--text-muted)]">{stat.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ResponsibleGaming />
        </div>
      </section>

      <section className="py-14 sm:py-20 border-t border-[var(--border-gold)]">
        <div className="mx-auto max-w-xl px-4 sm:px-6 lg:px-8">
          <Newsletter />
        </div>
      </section>
    </>
  );
}
