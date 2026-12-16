import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import candidatePortrait from '../assets/candidate-portrait.jpg';
import { CloseIcon, MenuIcon } from './Icons';
import { LanguageToggle } from './LanguageToggle';

export function Navbar({ content, lang, onToggleLang }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = () => setMenuOpen(false);

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:px-5">
      <div className="mx-auto w-full max-w-[1180px] overflow-hidden rounded-2xl border border-white/75 bg-white/92 shadow-[0_14px_38px_rgba(2,44,34,0.18)] backdrop-blur-lg">
        <div className="h-[3px] w-full bg-gradient-to-r from-civic-green-800 via-civic-red-600 to-civic-green-800" />
        <div className="px-4 sm:px-6">
          <div className="flex min-h-[68px] items-center justify-between gap-3">
            <Link to="/" className="flex shrink-0 items-center gap-3">
              <img
                src={candidatePortrait}
                alt={content.nav.name}
                className="h-10 w-10 rounded-full object-cover shadow-sm ring-2 ring-civic-red-600/70 sm:h-11 sm:w-11"
              />
              <span className="flex flex-col leading-tight">
                <span className="font-display text-base font-bold text-ink-900 sm:text-lg">
                  {content.nav.name}
                </span>
                <span className="text-[11px] font-semibold text-civic-red-600 sm:text-xs">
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

            <div className="flex items-center gap-2.5">
              <LanguageToggle lang={lang} onToggleLang={onToggleLang} />

              <Link
                to="/support-card"
                className="hidden items-center justify-center rounded-xl bg-civic-red-600 px-4 py-2 text-sm font-semibold text-white shadow-[0_6px_18px_rgba(218,41,56,0.3)] transition hover:-translate-y-0.5 hover:bg-civic-red-700 sm:inline-flex"
              >
                {content.nav.cta}
              </Link>

              <button
                type="button"
                className="inline-flex cursor-pointer rounded-xl border border-border-strong bg-[#f0f5f2] p-2 text-ink-900 lg:hidden"
                aria-label={lang === 'bn' ? 'মেনু খুলুন' : 'Toggle menu'}
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((prev) => !prev)}
              >
                {menuOpen ? <CloseIcon /> : <MenuIcon />}
              </button>
            </div>
          </div>

          {menuOpen && (
            <div className="border-t border-border-soft pt-3 pb-4 lg:hidden">
              <ul className="mb-3.5 flex flex-col gap-1">
                {content.nav.links.map((item) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      onClick={handleLinkClick}
                      className={({ isActive }) =>
                        `block rounded-xl px-3.5 py-2 text-[15px] font-semibold transition ${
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
              <Link
                to="/support-card"
                onClick={handleLinkClick}
                className="inline-flex w-full items-center justify-center rounded-xl bg-civic-red-600 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_6px_18px_rgba(218,41,56,0.28)] transition hover:bg-civic-red-700"
              >
                {content.nav.cta}
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
