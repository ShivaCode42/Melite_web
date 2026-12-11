import React from 'react';
import {
  ABOUT_LINKS,
  CONTACT_DETAILS,
  SOLUTION_DEPARTMENTS,
  SOLUTION_INDUSTRIES,
} from '../constants';
import { ArrowUp, ChevronRight, Mail, MapPin, Phone } from 'lucide-react';

interface FooterProps {
  onNavigate: (href: string) => void;
  currentPath?: string;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, currentPath = '/' }) => {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    onNavigate(href);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const platformLinks = [
    { name: 'Úvodní přehled', href: '/' },
    { name: 'Řešení SIESE', href: '#reseni' },
    { name: 'Moduly a produkty', href: '#produkty' },
    { name: 'Přehled oborů a oddělení', href: '#obory' },
    { name: 'Nejčastější dotazy', href: '#faq' },
  ];

  const isActiveRoute = (href: string) => {
    if (href === '/') return currentPath === '/' || currentPath === '';
    if (href.startsWith('#')) return false;
    return currentPath === href || currentPath === `${href}/`;
  };

  return (
    <footer className="bg-gradient-to-b from-[#1752ab] to-[#113e86] text-white border-t border-white/15 relative overflow-hidden">
      <div className="absolute inset-0 bg-dot-grid-white opacity-[0.09] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10 relative z-10">
        {/* Top grid: Brand & Contact + 4 Sitemap Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-white/15">
          {/* Brand & Contact Info */}
          <div className="lg:col-span-4 pr-0 lg:pr-6">
            <a
              href="/"
              onClick={(e) => handleNavClick(e, '/')}
              className="inline-block font-bold text-2xl tracking-wider text-white hover:text-blue-100 transition-colors mb-4"
            >
              MELITE
            </a>
            <p className="text-sm text-blue-50/85 leading-relaxed font-light mb-6 max-w-sm">
              Vyvíjíme podnikové informační systémy a platformu SIESE pro bezpečnou správu, elektronické podepisování a dlouhodobou důvěryhodnou archivaci dokumentů.
            </p>

            <div className="space-y-3 text-sm text-blue-50/90 font-light">
              <div className="flex items-start gap-2.5">
                <MapPin size={16} className="text-blue-300 shrink-0 mt-0.5" />
                <span>{CONTACT_DETAILS.addressLines.join(', ')}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail size={16} className="text-blue-300 shrink-0" />
                <a
                  href={`mailto:${CONTACT_DETAILS.email}`}
                  className="hover:text-white underline decoration-white/30 hover:decoration-white transition-colors"
                >
                  {CONTACT_DETAILS.email}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone size={16} className="text-blue-300 shrink-0" />
                <a
                  href={`tel:${CONTACT_DETAILS.phone.replace(/\s+/g, '')}`}
                  className="hover:text-white transition-colors tabular-nums"
                >
                  {CONTACT_DETAILS.phone}
                </a>
              </div>
            </div>

            <div className="mt-7 pt-6 border-t border-white/15 max-w-xs">
              <div className="text-xs font-bold uppercase tracking-widest text-blue-200 mb-3">
                Sledujte nás
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="https://www.linkedin.com/company/melite-s-r-o/home/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="MELITE na LinkedIn"
                  className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 text-sm text-white font-medium transition-all"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="w-4 h-4 fill-current text-blue-100"
                  >
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>

          {/* Column 1: Řešení podle oboru */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-widest text-blue-200 mb-5">
              Podle oboru
            </h3>
            <ul className="space-y-2.5">
              {SOLUTION_INDUSTRIES.map((item) => {
                const active = isActiveRoute(item.href);
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      className={`group inline-flex items-center gap-1.5 text-sm transition-colors ${
                        active
                          ? 'text-white font-semibold'
                          : 'text-blue-50/85 hover:text-white font-light'
                      }`}
                    >
                      <ChevronRight
                        size={13}
                        className={`shrink-0 transition-transform ${
                          active
                            ? 'text-blue-300'
                            : 'text-blue-300/40 group-hover:text-blue-300 group-hover:translate-x-0.5'
                        }`}
                      />
                      <span>{item.name}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Column 2: Řešení podle oddělení */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-widest text-blue-200 mb-5">
              Podle oddělení
            </h3>
            <ul className="space-y-2.5">
              {SOLUTION_DEPARTMENTS.map((dept) => {
                const active = isActiveRoute(dept.href);
                return (
                  <li key={dept.id}>
                    <a
                      href={dept.href}
                      onClick={(e) => handleNavClick(e, dept.href)}
                      className={`group inline-flex items-center gap-1.5 text-sm transition-colors ${
                        active
                          ? 'text-white font-semibold'
                          : 'text-blue-50/85 hover:text-white font-light'
                      }`}
                    >
                      <ChevronRight
                        size={13}
                        className={`shrink-0 transition-transform ${
                          active
                            ? 'text-blue-300'
                            : 'text-blue-300/40 group-hover:text-blue-300 group-hover:translate-x-0.5'
                        }`}
                      />
                      <span>{dept.name}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Column 3: Platforma SIESE */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-widest text-blue-200 mb-5">
              Platforma SIESE
            </h3>
            <ul className="space-y-2.5">
              {platformLinks.map((link) => {
                const active = isActiveRoute(link.href);
                return (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      className={`group inline-flex items-center gap-1.5 text-sm transition-colors ${
                        active
                          ? 'text-white font-semibold'
                          : 'text-blue-50/85 hover:text-white font-light'
                      }`}
                    >
                      <ChevronRight
                        size={13}
                        className={`shrink-0 transition-transform ${
                          active
                            ? 'text-blue-300'
                            : 'text-blue-300/40 group-hover:text-blue-300 group-hover:translate-x-0.5'
                        }`}
                      />
                      <span>{link.name}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Column 4: Společnost MELITE */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-widest text-blue-200 mb-5">
              Společnost MELITE
            </h3>
            <ul className="space-y-2.5">
              {ABOUT_LINKS.map((item) => {
                const active = isActiveRoute(item.href);
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      className={`group inline-flex items-center gap-1.5 text-sm transition-colors ${
                        active
                          ? 'text-white font-semibold'
                          : 'text-blue-50/85 hover:text-white font-light'
                      }`}
                    >
                      <ChevronRight
                        size={13}
                        className={`shrink-0 transition-transform ${
                          active
                            ? 'text-blue-300'
                            : 'text-blue-300/40 group-hover:text-blue-300 group-hover:translate-x-0.5'
                        }`}
                      />
                      <span>{item.name}</span>
                    </a>
                  </li>
                );
              })}
              <li>
                <a
                  href="/pro-partnery"
                  onClick={(e) => handleNavClick(e, '/pro-partnery')}
                  className={`group inline-flex items-center gap-1.5 text-sm transition-colors ${
                    isActiveRoute('/pro-partnery')
                      ? 'text-white font-semibold'
                      : 'text-blue-50/85 hover:text-white font-light'
                  }`}
                >
                  <ChevronRight
                    size={13}
                    className={`shrink-0 transition-transform ${
                      isActiveRoute('/pro-partnery')
                        ? 'text-blue-300'
                        : 'text-blue-300/40 group-hover:text-blue-300 group-hover:translate-x-0.5'
                    }`}
                  />
                  <span>Pro partnery</span>
                </a>
              </li>
              <li>
                <a
                  href="#kontakt"
                  onClick={(e) => handleNavClick(e, '#kontakt')}
                  className="group inline-flex items-center gap-1.5 text-sm text-blue-50/85 hover:text-white font-light transition-colors"
                >
                  <ChevronRight
                    size={13}
                    className="shrink-0 text-blue-300/40 group-hover:text-blue-300 group-hover:translate-x-0.5 transition-transform"
                  />
                  <span>Kontakt</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Back to Top Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-blue-100/75">
          <div>&copy; 2026 MELITE s.r.o. Všechna práva vyhrazena.</div>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-blue-100/90 hover:text-white transition-colors font-medium"
          >
            <span>Zpět nahoru</span>
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
};
