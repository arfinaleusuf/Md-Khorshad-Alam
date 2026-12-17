import { NavLink } from 'react-router-dom';
import {
  CardBadgeIcon,
  DocumentIcon,
  HomeIcon,
  NewspaperIcon,
  PhoneIcon,
  UserIcon,
} from './Icons';

function DockIcon({ type }) {
  switch (type) {
    case 'home':
      return <HomeIcon size={20} />;
    case 'about':
      return <UserIcon size={20} />;
    case 'card':
      return <CardBadgeIcon size={23} />;
    case 'vision':
      return <DocumentIcon size={20} />;
    case 'contact':
      return <PhoneIcon size={19} />;
    case 'news':
      return <NewspaperIcon size={20} />;
    default:
      return <HomeIcon size={20} />;
  }
}

export function MobileBottomNav({ items }) {
  return (
    <nav
      aria-label="Mobile quick navigation"
      className="animate-dock-in fixed inset-x-3 bottom-3 z-40 md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-5 items-end rounded-2xl border border-border-soft bg-white/95 px-1.5 pt-2 pb-2 shadow-[0_14px_38px_rgba(2,44,34,0.22)] backdrop-blur-lg">
        {items.map((item) => {
          if (item.featured) {
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className="group flex flex-col items-center justify-end"
              >
                {({ isActive }) => (
                  <>
                    <span
                      className={`-mt-6 mb-1 grid h-13 w-13 place-items-center rounded-2xl border-2 border-white bg-gradient-to-br from-civic-red-600 to-civic-red-700 text-white shadow-[0_10px_24px_rgba(218,41,56,0.42)] transition duration-200 group-active:scale-95 ${
                        isActive ? 'ring-3 ring-civic-red-500/35' : ''
                      }`}
                    >
                      <DockIcon type={item.icon} />
                    </span>
                    <span className="text-[11px] font-bold text-civic-red-600">
                      {item.label}
                    </span>
                  </>
                )}
              </NavLink>
            );
          }

          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center gap-0.5 rounded-xl py-1 text-[11px] font-semibold transition active:scale-95 ${
                  isActive
                    ? 'bg-civic-green-50 font-bold text-civic-green-800'
                    : 'text-ink-500 hover:text-civic-green-800'
                }`
              }
            >
              <DockIcon type={item.icon} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}
