import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import candidatePortrait from '../assets/candidate-portrait.jpg';
import { CloseIcon, MenuIcon, MoreVerticalIcon } from './Icons';
import { LanguageToggle } from './LanguageToggle';

export function Navbar({ content, lang, onToggleLang }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = () => setMenuOpen(false);

  return (
    <header className="fixed inset-x-0 top-2.5 z-50 px-3 sm:top-3 sm:px-5">
      <div className="mx-auto w-full max-w-[1180px] overflow-hidden rounded-2xl border border-white/75 bg-white/95 shadow-[0_14px_38px_rgba(2,44,34,0.18)] backdrop-blur-lg">
        <div className="h-[3px] w-full bg-gradient-to-r from-civic-green-800 via-civic-red-600 to-civic-green-800" />
        <div className="px-3.5 sm:px-6">
          <div className="flex min-h-[64px] items-center justify-between gap-2.5 sm:min-h-[68px] sm:gap-3">
            <Link to="/" onClick={handleLinkClick} className="flex min-w-0 items-center gap-2.5 sm:gap-3">
              <img
                src={candidatePortrait}
                alt={content.nav.name}
                className="h-10 w-10 shrink-0 rounded-full object-cover shadow-sm ring-2 ring-civic-red-600/70 sm:h-11 sm:w-11"
              />
              <span className="flex min-w-0 flex-col leading-tight">
                <span className="truncate font-display text-[15.5px] font-bold text-ink-900 sm:text-lg">
                  {content.nav.name}
                </span>
                <span className="truncate text-[11px] font-semibold text-civic-red-600 sm:text-xs">
                  {content.nav.role}
                </span>
              </span>
            </Link>

            <nav aria-label="Primary navigation" className="hidden lg:block">
              <ul className="flex items-center gap-1.5">
                {content.nav.links.map((item) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      className={({ isActive }) =>
                        `rounded-xl px-3 py-1.5 text-[14.5px] font-semibold transition ${
                          isActive
                            ? 'bg-civic-green-800 text-white shadow-xs'
                            : 'text-ink-700 hover:bg-civic-green-50 hover:text-civic-green-800'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex shrink-0 items-center gap-2.5">
              <div className="hidden items-center gap-2.5 md:flex">
                <LanguageToggle lang={lang} onToggleLang={onToggleLang} />

                <Link
                  to="/support-card"
                  className="btn-shimmer inline-flex items-center justify-center rounded-xl bg-civic-red-600 px-4 py-2 text-sm font-semibold text-white shadow-[0_6px_18px_rgba(218,41,56,0.3)] transition hover:-translate-y-0.5 hover:bg-civic-red-700"
                >
                  {content.nav.cta}
                </Link>
              </div>

              <button
                type="button"
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-border-strong bg-[#f0f5f2] text-ink-900 transition active:scale-95 lg:hidden"
                aria-label={lang === 'bn' ? 'মেনু খুলুন' : 'Toggle menu'}
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((prev) => !prev)}
              >
                {menuOpen ? (
                  <CloseIcon size={22} />
                ) : (
                  <>
                    <span className="md:hidden">
                      <MoreVerticalIcon size={21} />
                    </span>
                    <span className="hidden md:inline-flex">
                      <MenuIcon size={22} />
                    </span>
                  </>
                )}
              </button>
            </div>
          </div>

          {menuOpen && (
            <div className="animate-drawer-in border-t border-border-soft pt-3 pb-4 lg:hidden">
              <nav aria-label="Mobile navigation">
                {/* Small screens (< md): show only the links not already in the bottom dock */}
                <ul className="mb-3 grid grid-cols-2 gap-2 md:hidden">
                  {content.nav.links
                    .filter((item) => item.to === '/initiatives' || item.to === '/events')
                    .map((item) => (
                      <li key={item.to}>
                        <NavLink
                          to={item.to}
                          onClick={handleLinkClick}
                          className={({ isActive }) =>
                            `flex min-h-[42px] items-center justify-center rounded-xl border px-3 py-2 text-center text-sm font-semibold transition ${
                              isActive
                                ? 'border-civic-green-800 bg-civic-green-800 text-white'
                                : 'border-border-soft bg-[#f8faf8] text-ink-900 hover:bg-civic-green-50 hover:text-civic-green-800'
                            }`
                          }
                        >
                          {item.label}
                        </NavLink>
                      </li>
                    ))}
                </ul>

                {/* Tablet (md to < lg): show full navigation links */}
                <ul className="mb-3.5 hidden flex-col gap-1 md:flex">
                  {content.nav.links.map((item) => (
                    <li key={item.to}>
                      <NavLink
                        to={item.to}
                        end={item.to === '/'}
                        onClick={handleLinkClick}
                        className={({ isActive }) =>
                          `flex min-h-[44px] items-center rounded-xl px-3.5 py-2 text-[15px] font-semibold transition ${
                            isActive
                              ? 'bg-civic-green-800 text-white'
                              : 'text-ink-900 hover:bg-civic-green-50 hover:text-civic-green-800'
                          }`
                        }
                      >
                        {item.label}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </nav>

              {/* Language Switch + Photocard Maker in the same row on mobile */}
              <div className="flex items-center justify-between gap-3 border-t border-border-soft pt-3 md:hidden">
                <LanguageToggle lang={lang} onToggleLang={onToggleLang} />

                <Link
                  to="/support-card"
                  onClick={handleLinkClick}
                  className="inline-flex min-h-[42px] flex-1 items-center justify-center rounded-xl bg-civic-red-600 px-4 py-2 text-sm font-semibold text-white shadow-[0_6px_18px_rgba(218,41,56,0.28)] transition active:scale-[0.99] hover:bg-civic-red-700"
                >
                  {content.nav.cta}
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
