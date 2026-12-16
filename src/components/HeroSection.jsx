import { Link } from 'react-router-dom';
import candidatePortrait from '../assets/candidate-portrait.jpg';
import { ArrowRightIcon, CheckIcon, MapPinIcon } from './Icons';

export function HeroSection({ content }) {
  const getTileStyle = (accent) => {
    if (accent === 'red') {
      return 'border-civic-red-500/45 bg-civic-red-600/12 hover:border-civic-red-500/80 hover:bg-civic-red-600/20';
    }
    if (accent === 'green' || accent === 'emerald') {
      return 'border-emerald-400/40 bg-emerald-500/12 hover:border-emerald-300/80 hover:bg-emerald-500/20';
    }
    return 'border-white/15 bg-white/[0.06] hover:border-white/35 hover:bg-white/[0.1]';
  };

  const getBadgeStyle = (accent) => {
    if (accent === 'red') return 'bg-civic-red-500 text-white';
    return 'bg-emerald-400 text-civic-green-950';
  };

  const getValueColor = (accent) => {
    if (accent === 'red') return 'text-[#ff9aa4]';
    if (accent === 'green' || accent === 'emerald') return 'text-[#8ef0c9]';
    return 'text-white';
  };

  return (
    <>
      <section
        className="relative overflow-hidden pt-24 pb-20 text-white sm:pt-32 sm:pb-28"
        style={{
          background:
            'radial-gradient(circle at 86% 78%, rgba(190, 24, 42, 0.58) 0%, rgba(190, 24, 42, 0) 48%), radial-gradient(circle at 18% 22%, rgba(10, 126, 94, 0.35) 0%, rgba(10, 126, 94, 0) 46%), linear-gradient(135deg, #02241b 0%, #033d2e 54%, #3d0b14 100%)',
        }}
      >
        {/* Architectural grid lines */}
        <div
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
            backgroundSize: '46px 46px',
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto grid w-full max-w-[1180px] grid-cols-1 items-center gap-10 px-5 md:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          <div className="order-2 md:order-1">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold backdrop-blur-xs sm:text-sm">
              <span
                className="h-2 w-2 rounded-full bg-civic-red-500 ring-4 ring-civic-red-500/25"
                aria-hidden="true"
              />
              <span>{content.hero.badge}</span>
            </div>

            <h1 className="mb-2 font-display text-[2.2rem] leading-[1.16] font-bold tracking-tight sm:text-5xl lg:text-[3.25rem]">
              {content.hero.name}
            </h1>
            <p className="mb-3.5 text-base font-semibold text-[#9ee8c8] sm:text-xl">
              {content.hero.designation}
            </p>
            <p className="mb-6 max-w-[590px] text-[15.5px] leading-relaxed text-white/85 sm:text-[1.02rem]">
              {content.hero.summary}
            </p>

            {/* Primary Dual Action Buttons */}
            <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                to="/vision"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-civic-green-950 shadow-[0_10px_25px_rgba(0,0,0,0.2)] transition hover:-translate-y-0.5 hover:bg-civic-green-50 sm:w-auto sm:text-[15px]"
              >
                <span>{content.hero.primaryCta}</span>
                <ArrowRightIcon size={16} />
              </Link>
              <Link
                to="/support-card"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-civic-red-600 px-5 py-3 text-sm font-bold text-white shadow-[0_10px_24px_rgba(218,41,56,0.36)] transition hover:-translate-y-0.5 hover:bg-civic-red-700 sm:w-auto sm:text-[15px]"
              >
                <span>{content.hero.supportCardCta}</span>
              </Link>
            </div>

            {/* Interactive Bento Quick-Action Tiles */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {content.hero.tiles.slice(0, 4).map((tile) => (
                <Link
                  key={tile.id}
                  to={tile.to}
                  className={`relative flex flex-col justify-between rounded-2xl border p-3.5 text-center backdrop-blur-md transition duration-200 hover:-translate-y-0.5 ${getTileStyle(
                    tile.accent
                  )}`}
                >
                  {tile.badge && (
                    <span
                      className={`mx-auto mb-1.5 inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold ${getBadgeStyle(
                        tile.accent
                      )}`}
                    >
                      {tile.badge}
                    </span>
                  )}
                  <div
                    className={`font-num text-xl leading-tight font-bold tracking-tight tabular-nums sm:text-2xl ${getValueColor(
                      tile.accent
                    )} ${tile.badge ? '' : 'mt-2'}`}
                  >
                    {tile.value}
                  </div>
                  <div className="mt-1 text-[11.5px] leading-snug font-medium text-white/85">
                    {tile.label}
                  </div>
                </Link>
              ))}
            </div>

            {content.hero.tiles[4] && (
              <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <Link
                  to={content.hero.tiles[4].to}
                  className={`col-span-2 flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 backdrop-blur-md transition duration-200 hover:-translate-y-0.5 ${getTileStyle(
                    content.hero.tiles[4].accent
                  )}`}
                >
                  <div className="text-left">
                    <div
                      className={`font-num text-lg font-bold tracking-tight tabular-nums ${getValueColor(
                        content.hero.tiles[4].accent
                      )}`}
                    >
                      {content.hero.tiles[4].value}
                    </div>
                    <div className="text-xs font-medium text-white/85">
                      {content.hero.tiles[4].label}
                    </div>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-bold ${getBadgeStyle(
                      content.hero.tiles[4].accent
                    )}`}
                  >
                    {content.hero.tiles[4].badge}
                  </span>
                </Link>
              </div>
            )}
          </div>

          {/* Right Candidate Spotlight Card */}
          <div className="order-1 mx-auto w-full max-w-[430px] md:order-2 md:max-w-none">
            <div className="relative overflow-hidden rounded-[26px] border-2 border-emerald-400/50 bg-gradient-to-b from-civic-green-900/90 to-civic-red-700/40 p-3 shadow-[0_24px_60px_rgba(0,0,0,0.42)] backdrop-blur-md">
              <div className="relative overflow-hidden rounded-[20px] bg-[#053322]">
                <div className="aspect-[4/4.2] w-full overflow-hidden">
                  <img
                    src={candidatePortrait}
                    alt={content.hero.name}
                    className="h-full w-full object-cover"
                  />
                </div>

                {/* Floating Constituency Badge */}
                <div className="relative z-10 mx-4 -mt-9 mb-2.5 inline-flex items-center gap-2.5 rounded-2xl border border-white/15 bg-civic-green-950/95 px-3.5 py-2 shadow-lg backdrop-blur-md">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-civic-red-600 text-white">
                    <MapPinIcon size={16} />
                  </span>
                  <div className="leading-tight">
                    <div className="text-[10.5px] font-medium text-[#9ee8c8]">
                      {content.hero.constituencyLabel}
                    </div>
                    <div className="text-xs font-bold text-white sm:text-sm">
                      {content.hero.constituencyName}
                    </div>
                  </div>
                </div>

                {/* White Identity Card Overlay */}
                <div className="mx-3 mb-3 flex items-center justify-between gap-3 rounded-2xl bg-white px-4 py-3.5 shadow-[0_12px_28px_rgba(0,0,0,0.22)]">
                  <div className="min-w-0">
                    <div className="truncate font-display text-lg font-bold text-civic-green-900 sm:text-xl">
                      {content.hero.name}
                    </div>
                    <div className="truncate text-xs font-semibold text-ink-500">
                      {content.hero.designation}
                    </div>
                  </div>
                  <span
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-civic-green-800 text-white shadow-sm ring-4 ring-civic-green-100"
                    aria-hidden="true"
                  >
                    <CheckIcon size={20} />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Curved bottom transition into page background */}
        <svg
          className="pointer-events-none absolute inset-x-0 -bottom-px h-10 w-full sm:h-14"
          viewBox="0 0 1440 70"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0,42 C360,0 1080,0 1440,42 L1440,70 L0,70 Z"
            fill="#f8faf8"
          />
        </svg>
      </section>

      <section className="relative z-10 -mt-5 pb-4" aria-label="Impact highlights">
        <div className="mx-auto w-full max-w-[1180px] px-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {content.stats.map((stat, idx) => {
              const isEven = idx % 2 === 1;
              return (
                <article
                  key={stat.label}
                  className={`rounded-2xl border border-border-soft border-t-4 bg-white p-5.5 shadow-[0_10px_28px_rgba(4,78,59,0.07)] transition hover:-translate-y-1 ${
                    isEven ? 'border-t-civic-red-600' : 'border-t-civic-green-800'
                  }`}
                >
                  <div
                    className={`mb-1 font-num text-[1.95rem] leading-tight font-bold tracking-tight tabular-nums ${
                      isEven ? 'text-civic-red-600' : 'text-civic-green-800'
                    }`}
                  >
                    {stat.value}
                  </div>
                  <h2 className="mb-0.5 text-[15.5px] font-bold text-ink-900">
                    {stat.label}
                  </h2>
                  <p className="text-[13px] text-ink-500">{stat.note}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
