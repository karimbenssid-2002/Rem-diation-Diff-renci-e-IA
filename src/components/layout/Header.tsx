import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';

const NAV_ITEMS: ReadonlyArray<{ to: string; label: string }> = [
  { to: '/', label: 'Accueil' },
  { to: '/eleve', label: 'Élève' },
  { to: '/prof', label: 'Prof' },
];

function navLinkClasses({ isActive }: { isActive: boolean }): string {
  return [
    'px-3 py-2 text-sm font-medium transition-colors rounded-sm',
    isActive
      ? 'text-primary-800 bg-primary-50'
      : 'text-neutral-700 hover:text-primary-700 hover:bg-neutral-100',
  ].join(' ');
}

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-20 bg-neutral-50/90 backdrop-blur border-b border-neutral-200">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 md:px-6">
        <Link
          to="/"
          className="font-heading text-lg font-bold tracking-tight text-neutral-900 no-underline hover:text-primary-800"
          onClick={() => setOpen(false)}
        >
          Remédiation<span className="text-primary-700"> IA</span>
        </Link>

        <nav aria-label="Navigation principale" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} end={item.to === '/'} className={navLinkClasses}>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-sm text-neutral-800 hover:bg-neutral-100"
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="h-5 w-5"
            aria-hidden="true"
          >
            {open ? (
              <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Navigation mobile"
          className="md:hidden border-t border-neutral-200 bg-neutral-50"
        >
          <ul className="flex flex-col px-4 py-2">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    [
                      'block px-3 py-3 text-base font-medium rounded-sm',
                      isActive
                        ? 'text-primary-800 bg-primary-50'
                        : 'text-neutral-700 hover:bg-neutral-100',
                    ].join(' ')
                  }
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
