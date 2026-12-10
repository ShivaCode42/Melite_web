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
