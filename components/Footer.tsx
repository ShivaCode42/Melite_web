import React from 'react';
import {
  ABOUT_LINKS,
  CONTACT_DETAILS,
  SOLUTION_DEPARTMENTS,
  SOLUTION_INDUSTRIES,
} from '../constants';
import { ArrowUp, MessageSquare, Phone } from 'lucide-react';

interface FooterProps {
  onNavigate: (href: string) => void;
  currentPath?: string;
  onOpenConsultation?: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  currentPath = '/',
  onOpenConsultation,
}) => {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    onNavigate(href);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isActiveRoute = (href: string) => {
    if (href === '/') return currentPath === '/' || currentPath === '';
    if (href.startsWith('#')) return false;
    return currentPath === href || currentPath === `${href}/`;
  };

  const departmentAndSolutionLinks = [
    ...SOLUTION_DEPARTMENTS.map((dept) => ({ name: dept.name, href: dept.href })),
    { name: 'Řešení SIESE', href: '#reseni' },
    { name: 'Moduly a produkty', href: '#produkty' },
  ];

  const companyLinks = [
    { name: 'Úvodní přehled', href: '/' },
    ...ABOUT_LINKS.map((item) => ({ name: item.name, href: item.href })),
    { name: 'Pro partnery', href: '/pro-partnery' },
    { name: 'Nejčastější dotazy', href: '#faq' },
    { name: 'Kontakt', href: '#kontakt' },
  ];

  return (
    <footer className="bg-gradient-to-b from-[#1752ab] to-[#113e86] text-white border-t border-white/15 relative overflow-hidden">
      <div className="absolute inset-0 bg-dot-grid-white opacity-[0.07] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10 relative z-10">
        {/* 5-Column Layout inspired by clean horizontal accent-bar footer structure */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-14 border-b border-white/15">
          {/* Column 1: Kontakt */}
          <div>
            <div className="w-5 h-[3px] rounded-full bg-sky-300 mb-3.5" aria-hidden="true"></div>
            <h3 className="text-lg font-bold text-white mb-5 tracking-tight">Kontakt</h3>

            <div className="text-xs text-blue-200/80 mb-1.5">Zákaznická linka</div>
            <a
              href={`tel:${CONTACT_DETAILS.phone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-2 text-lg font-bold text-white hover:text-blue-100 transition-colors tabular-nums mb-5"
            >
              <Phone size={18} className="text-sky-300 shrink-0" />
              <span>{CONTACT_DETAILS.phone}</span>
            </a>

            <div className="mb-4">
              {onOpenConsultation ? (
                <button
                  type="button"
                  onClick={onOpenConsultation}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-md bg-[#247df2] hover:bg-[#388cf8] text-white text-sm font-semibold shadow-sm transition-all cursor-pointer"
                >
                  <MessageSquare size={15} />
                  <span>Napište nám</span>
                </button>
              ) : (
                <a
                  href={`mailto:${CONTACT_DETAILS.email}`}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-md bg-[#247df2] hover:bg-[#388cf8] text-white text-sm font-semibold shadow-sm transition-all"
                >
                  <MessageSquare size={15} />
                  <span>Napište nám</span>
                </a>
              )}
            </div>

            <a
              href={`mailto:${CONTACT_DETAILS.email}`}
              className="inline-block text-xs text-blue-100/90 hover:text-white underline decoration-white/40 hover:decoration-white transition-colors mb-2"
            >
              {CONTACT_DETAILS.email}
            </a>
            <div className="text-xs text-blue-200/75 font-light leading-relaxed">
              {CONTACT_DETAILS.addressLines.join(', ')}
            </div>
          </div>

          {/* Column 2: Podle oboru */}
          <div>
            <div className="w-5 h-[3px] rounded-full bg-blue-200/75 mb-3.5" aria-hidden="true"></div>
            <h3 className="text-lg font-bold text-white mb-5 tracking-tight">Podle oboru</h3>
            <ul className="space-y-3">
              {SOLUTION_INDUSTRIES.map((item) => {
                const active = isActiveRoute(item.href);
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      className={`text-sm transition-colors ${
                        active
                          ? 'text-white font-semibold'
                          : 'text-blue-50/85 hover:text-white font-light'
                      }`}
                    >
                      {item.name}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Column 3: Podle oddělení */}
          <div>
            <div className="w-5 h-[3px] rounded-full bg-blue-200/75 mb-3.5" aria-hidden="true"></div>
            <h3 className="text-lg font-bold text-white mb-5 tracking-tight">Podle oddělení</h3>
            <ul className="space-y-3">
              {departmentAndSolutionLinks.map((item) => {
                const active = isActiveRoute(item.href);
                return (
                  <li key={item.name}>
                    <a
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      className={`text-sm transition-colors ${
                        active
                          ? 'text-white font-semibold'
                          : 'text-blue-50/85 hover:text-white font-light'
                      }`}
                    >
                      {item.name}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Column 4: Společnost MELITE */}
          <div>
            <div className="w-5 h-[3px] rounded-full bg-blue-200/75 mb-3.5" aria-hidden="true"></div>
            <h3 className="text-lg font-bold text-white mb-5 tracking-tight">Společnost MELITE</h3>
            <ul className="space-y-3">
              {companyLinks.map((item) => {
                const active = isActiveRoute(item.href);
                return (
                  <li key={item.name}>
                    <a
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      className={`text-sm transition-colors ${
                        active
                          ? 'text-white font-semibold'
                          : 'text-blue-50/85 hover:text-white font-light'
                      }`}
                    >
                      {item.name}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Column 5: Sledujte nás */}
          <div>
            <div className="w-5 h-[3px] rounded-full bg-blue-200/75 mb-3.5" aria-hidden="true"></div>
            <h3 className="text-lg font-bold text-white mb-5 tracking-tight">Sledujte nás</h3>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="https://www.linkedin.com/company/melite-s-r-o/home/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="MELITE na LinkedIn"
                title="LinkedIn"
                className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-white/95 hover:bg-white text-[#144b9e] shadow-xs transition-all"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="w-5 h-5 fill-current"
                >
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Back to Top Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-blue-100/75">
          <div>&copy; 2026 MELITE s.r.o. Všechna práva vyhrazena.</div>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-blue-100/90 hover:text-white transition-colors font-medium cursor-pointer"
          >
            <span>Zpět nahoru</span>
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
};
