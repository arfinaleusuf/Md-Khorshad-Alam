import { Link } from 'react-router-dom';
import candidatePortrait from '../assets/candidate-portrait.jpg';
import { ArrowRightIcon, CheckIcon, MapPinIcon } from './Icons';
import { AnimatedStat, Reveal } from './Motion';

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
        className="relative overflow-hidden pt-26 pb-16 text-white md:pt-32 md:pb-28"
        style={{
          background:
            'radial-gradient(circle at 86% 78%, rgba(190, 24, 42, 0.58) 0%, rgba(190, 24, 42, 0) 48%), radial-gradient(circle at 18% 22%, rgba(10, 126, 94, 0.35) 0%, rgba(10, 126, 94, 0) 46%), linear-gradient(135deg, #02241b 0%, #033d2e 54%, #3d0b14 100%)',
        }}
      >
        {/* Ambient breathing light aura */}
        <div
          className="animate-aura-pulse pointer-events-none absolute -top-16 right-[8%] h-72 w-72 rounded-full bg-civic-red-500/15 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="animate-aura-pulse pointer-events-none absolute bottom-10 -left-16 h-72 w-72 rounded-full bg-emerald-500/15 blur-3xl"
          style={{ animationDelay: '2.5s' }}
          aria-hidden="true"
        />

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

        {/* Compact Mobile App-Style Hero (< md): Photo First, Then Text */}
        <div className="relative z-10 mx-auto w-full max-w-[1180px] px-4 pt-2 pb-10 md:hidden">
          {/* 1. Candidate Portrait First */}
          <div
            className="animate-hero-in mx-auto mb-5 w-[188px]"
            style={{ animationDelay: '60ms' }}
          >
            <div className="animate-float-slow relative aspect-square w-full overflow-hidden rounded-full border-[3px] border-white/85 bg-[#053322] shadow-[0_18px_40px_rgba(0,0,0,0.45)] ring-4 ring-civic-red-600/75">
              <img
                src={candidatePortrait}
                alt={content.hero.name}
                className="h-full w-full scale-[1.04] object-cover"
              />
            </div>
          </div>

          {/* 2. Text Appears After Photo */}
          <div
            className="animate-hero-in text-center"
            style={{ animationDelay: '140ms' }}
          >
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold backdrop-blur-xs">
              <span
                className="h-2 w-2 rounded-full bg-civic-red-500 ring-4 ring-civic-red-500/25"
                aria-hidden="true"
              />
              <span>{content.hero.mobilePill}</span>
            </div>

            <div className="mb-1 text-xs font-bold text-yellow-300">
              {content.hero.mobileRole}
            </div>
            <h1 className="font-display text-[1.85rem] leading-[1.15] font-bold tracking-tight text-white">
              <span>{content.hero.mobileFirstName} </span>
              <span className="text-[#9ee8c8]">{content.hero.mobileLastName}</span>
            </h1>
            <div className="mx-auto my-2.5 h-1 w-16 rounded-full bg-gradient-to-r from-civic-red-500 to-emerald-400" />
            <p className="text-xs font-bold text-white/90">
              {content.hero.constituencyName}
            </p>
            <p className="mx-auto mt-2 max-w-[310px] text-[13.5px] leading-relaxed font-medium text-white/85">
              {content.hero.mobileBlessing}
            </p>
          </div>

          {/* 3. Mobile Quick Bento Strip */}
          <div
            className="animate-hero-in mt-6 grid grid-cols-2 gap-2.5"
            style={{ animationDelay: '240ms' }}
          >
            {content.hero.tiles.slice(0, 4).map((tile) => (
              <Link
                key={tile.id}
                to={tile.to}
                className={`relative flex flex-col justify-between rounded-2xl border p-3 text-center backdrop-blur-md transition active:scale-[0.98] ${getTileStyle(
                  tile.accent
                )}`}
              >
                {tile.badge && (
                  <span
                    className={`mx-auto mb-1 inline-block rounded-full px-2 py-0.5 text-[9.5px] font-bold ${getBadgeStyle(
                      tile.accent
                    )}`}
                  >
                    {tile.badge}
                  </span>
                )}
                <div
                  className={`font-num text-lg leading-tight font-bold tabular-nums ${getValueColor(
                    tile.accent
                  )} ${tile.badge ? '' : 'mt-1'}`}
                >
                  {tile.value}
                </div>
                <div className="mt-0.5 text-[11px] leading-snug font-medium text-white/85">
                  {tile.label}
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Tablet & Desktop Hero (md+) */}
        <div className="relative z-10 mx-auto hidden w-full max-w-[1180px] grid-cols-[1.15fr_0.85fr] items-center gap-10 px-5 md:grid lg:gap-12">
          <div>
            <div
              className="animate-hero-in mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold backdrop-blur-xs sm:text-sm"
              style={{ animationDelay: '60ms' }}
            >
              <span
                className="h-2 w-2 rounded-full bg-civic-red-500 ring-4 ring-civic-red-500/25"
                aria-hidden="true"
              />
              <span>{content.hero.badge}</span>
            </div>

            <h1
              className="animate-hero-in mb-2 font-display text-[2.2rem] leading-[1.16] font-bold tracking-tight sm:text-5xl lg:text-[3.25rem]"
              style={{ animationDelay: '140ms' }}
            >
              {content.hero.name}
            </h1>
            <p
              className="animate-hero-in mb-3.5 text-base font-semibold text-[#9ee8c8] sm:text-xl"
              style={{ animationDelay: '210ms' }}
            >
              {content.hero.designation}
            </p>
            <p
              className="animate-hero-in mb-6 max-w-[590px] text-[15.5px] leading-relaxed text-white/85 sm:text-[1.02rem]"
              style={{ animationDelay: '280ms' }}
            >
              {content.hero.summary}
            </p>

            {/* Primary Dual Action Buttons */}
            <div
              className="animate-hero-in mb-7 flex flex-wrap gap-3"
              style={{ animationDelay: '350ms' }}
            >
              <Link
                to="/vision"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-civic-green-950 shadow-[0_10px_25px_rgba(0,0,0,0.2)] transition duration-200 hover:-translate-y-0.5 hover:bg-civic-green-50 sm:text-[15px]"
              >
                <span>{content.hero.primaryCta}</span>
                <ArrowRightIcon size={16} />
              </Link>
              <Link
                to="/support-card"
                className="btn-shimmer inline-flex items-center justify-center gap-2 rounded-xl bg-civic-red-600 px-5 py-3 text-sm font-bold text-white shadow-[0_10px_24px_rgba(218,41,56,0.36)] transition duration-200 hover:-translate-y-0.5 hover:bg-civic-red-700 sm:text-[15px]"
              >
                <span>{content.hero.supportCardCta}</span>
              </Link>
            </div>

            {/* Interactive Bento Quick-Action Tiles */}
            <div
              className="animate-hero-in grid grid-cols-4 gap-3"
              style={{ animationDelay: '440ms' }}
            >
              {content.hero.tiles.slice(0, 4).map((tile) => (
                <Link
                  key={tile.id}
                  to={tile.to}
                  className={`relative flex flex-col justify-between rounded-2xl border p-3.5 text-center backdrop-blur-md transition duration-200 hover:-translate-y-1 hover:shadow-lg ${getTileStyle(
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
              <div
                className="animate-hero-in mt-3 grid grid-cols-4 gap-3"
                style={{ animationDelay: '520ms' }}
              >
                <Link
                  to={content.hero.tiles[4].to}
                  className={`col-span-2 flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 backdrop-blur-md transition duration-200 hover:-translate-y-1 hover:shadow-lg ${getTileStyle(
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
          <div
            className="animate-hero-in mx-auto w-full"
            style={{ animationDelay: '160ms' }}
          >
            <div className="animate-float-slow relative overflow-hidden rounded-[26px] border-2 border-emerald-400/50 bg-gradient-to-b from-civic-green-900/90 to-civic-red-700/40 p-3 shadow-[0_24px_60px_rgba(0,0,0,0.42)] backdrop-blur-md">
              <div className="relative overflow-hidden rounded-[20px] bg-[#053322]">
                <div className="aspect-[4/4.2] w-full overflow-hidden">
                  <img
                    src={candidatePortrait}
                    alt={content.hero.name}
                    className="h-full w-full object-cover transition duration-700 hover:scale-[1.03]"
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
        <div className="mx-auto w-full max-w-[1180px] px-4 sm:px-5">
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {content.stats.map((stat, idx) => {
              const isEven = idx % 2 === 1;
              return (
                <Reveal key={stat.label} delay={idx * 90}>
                  <article
                    className={`h-full rounded-2xl border border-border-soft border-t-4 bg-white p-4 shadow-[0_10px_28px_rgba(4,78,59,0.07)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_16px_36px_rgba(4,78,59,0.12)] sm:p-5.5 ${
                      isEven ? 'border-t-civic-red-600' : 'border-t-civic-green-800'
                    }`}
                  >
                    <div
                      className={`mb-1 font-num text-2xl leading-tight font-bold tracking-tight tabular-nums sm:text-[1.95rem] ${
                        isEven ? 'text-civic-red-600' : 'text-civic-green-800'
                      }`}
                    >
                      <AnimatedStat key={stat.value} value={stat.value} />
                    </div>
                    <h2 className="mb-0.5 text-sm font-bold text-ink-900 sm:text-[15.5px]">
                      {stat.label}
                    </h2>
                    <p className="text-xs text-ink-500 sm:text-[13px]">{stat.note}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
