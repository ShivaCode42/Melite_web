import React, { useState } from 'react';
import { ScrollReveal } from './ScrollReveal';
import { ConsultationModal } from './ConsultationModal';
import officeOverviewImg from '../src/assets/images/melite_company_overview_1796929635248.jpg';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Briefcase,
  CheckCircle2,
  Code2,
  ExternalLink,
  Handshake,
  Layers,
  ShieldCheck,
  Wrench,
} from 'lucide-react';

interface PartnersPageProps {
  onNavigateHome: () => void;
}

const PARTNER_BENEFITS = [
  {
    icon: ShieldCheck,
    title: 'Ověřená platforma SIESE',
    description:
      'Nabídněte klientům dlouhodobou důvěryhodnou archivaci s automatickou obnovou časových razítek a plnou průkazností záznamů.',
  },
  {
    icon: Code2,
    title: 'Rychlá integrace přes REST API',
    description:
      'Propojte SIESE s ERP, CRM, DMS nebo spisovou službou pomocí standardizovaných konektorů a přehledné technické dokumentace.',
  },
  {
    icon: Wrench,
    title: 'Přímá podpora vývojářů v Brně',
    description:
      'Po celou dobu přípravy nabídky, pilotního provozu i ostrého nasazení máte k dispozici zkušený tým specialistů MELITE.',
  },
  {
    icon: Award,
    title: 'Soulad s eIDAS, GDPR a NIS2',
    description:
      'Rozšíříte své portfolio o řešení připravené na přísné regulatorní nároky soukromého sektoru i veřejné správy.',
  },
];

const PARTNERSHIP_TYPES = [
  {
    icon: Handshake,
    title: 'Implementační partneři',
    description:
      'Pro systémové integrátory a dodavatele podnikových řešení, kteří SIESE nasazují u koncových klientů v cloudu i on-premise.',
    highlights: [
      'Architektonické a presales konzultace',
      'Školení implementačních a servisních týmů',
      'Společná koordinace rozsáhlých projektů',
    ],
  },
  {
    icon: Layers,
    title: 'Technologičtí partneři',
    description:
      'Pro výrobce ERP, účetních systémů, DMS a spisových služeb, kteří chtějí do svého produktu doplnit důvěryhodný digitální archiv.',
    highlights: [
      'Přímé napojení přes otevřené REST API',
      'Automatizované pečeti, časová razítka a skartace',
      'Možnost bílého označení vybraných modulů',
    ],
  },
  {
    icon: Briefcase,
    title: 'Poradenští a obchodní partneři',
    description:
      'Pro advokátní kanceláře, compliance auditory a konzultanty v oblasti digitalizace a kybernetické bezpečnosti.',
    highlights: [
      'Jistota technického zázemí pro vaše doporučení',
      'Rychlá příprava ukázek na míru oboru klienta',
      'Transparentní partnerské podmínky spolupráce',
    ],
  },
];

export const PartnersPage: React.FC<PartnersPageProps> = ({ onNavigateHome }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalSubject, setModalSubject] = useState<string>('Partnerský program MELITE');
  const [activeAnchor, setActiveAnchor] = useState<string>('#prehled');

  const openConsultation = (subject?: string) => {
    setModalSubject(subject || 'Partnerský program MELITE');
    setIsModalOpen(true);
  };

  const scrollToSection = (id: string) => {
    setActiveAnchor(id);
    const el = document.querySelector(id);
    if (el) {
      const offset = 84;
      const top = el.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const subNavItems = [
    { label: 'Přehled', target: '#prehled' },
    { label: 'Proč s námi spolupracovat', target: '#vyhody' },
    { label: 'Typy partnerství', target: '#typy-partnerstvi' },
  ];

  return (
    <div className="pt-16 bg-white min-h-screen text-gray-900">
      <ConsultationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        industryName={modalSubject}
      />

      {/* Top Breadcrumb Navigation */}
      <div className="bg-[#f0f7ff] border-b border-blue-100/80 py-3.5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-2 text-xs sm:text-sm text-gray-500">
            <button
              onClick={onNavigateHome}
              className="flex items-center text-[#1a5bb5] hover:underline font-medium gap-1"
            >
              <ArrowLeft size={15} />
              <span>Domů</span>
            </button>
            <span>/</span>
            <span className="text-gray-900 font-semibold">Pro partnery</span>
          </div>
        </div>
      </div>

      {/* HERO SECTION */}
      <section className="relative bg-gradient-to-br from-[#0e4194] via-[#1a5bb5] to-[#1e6cd9] text-white overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute inset-0 bg-dot-grid-white opacity-35"></div>
          <div className="absolute -top-24 right-0 w-[28rem] h-[28rem] bg-blue-300/20 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-32 -left-20 w-[26rem] h-[26rem] bg-[#0a2a66]/60 rounded-full blur-3xl"></div>
          <svg
            aria-hidden="true"
            className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 translate-x-10 w-[560px] h-[420px] text-white/15"
            viewBox="0 0 520 380"
            fill="none"
          >
            {/* Outer subtle orbital arcs */}
            <circle cx="205" cy="190" r="142" stroke="currentColor" strokeWidth="1" strokeDasharray="5 7" />
            <circle cx="315" cy="190" r="142" stroke="currentColor" strokeWidth="1" strokeDasharray="5 7" />

            {/* Two interlocking rings symbolizing partnership & shared trust */}
            <circle cx="205" cy="190" r="106" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="315" cy="190" r="106" stroke="currentColor" strokeWidth="1.5" />

            {/* Inner shared core circles */}
            <circle cx="205" cy="190" r="62" stroke="currentColor" strokeWidth="1" opacity="0.65" />
            <circle cx="315" cy="190" r="62" stroke="currentColor" strokeWidth="1" opacity="0.65" />

            {/* Subtle bridge nodes connecting the two rings */}
            <circle cx="260" cy="99" r="3.5" fill="currentColor" />
            <circle cx="260" cy="281" r="3.5" fill="currentColor" />
            <line x1="205" y1="190" x2="315" y2="190" stroke="currentColor" strokeWidth="1" strokeDasharray="3 5" opacity="0.7" />
            <circle cx="205" cy="190" r="4" fill="currentColor" />
            <circle cx="315" cy="190" r="4" fill="currentColor" />
          </svg>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 lg:py-32">
          <div className="max-w-2xl">
            <ScrollReveal direction="up" delay={50}>
              <span className="text-xs font-bold uppercase tracking-widest text-blue-200 block mb-3">
                Partnerský program MELITE
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-6 leading-[1.12] [text-wrap:balance]">
                Společně přinášíme jistotu v digitálních dokumentech
              </h1>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={150}>
              <p className="text-base sm:text-lg md:text-xl text-blue-100 font-light mb-9 leading-relaxed">
                Propojte své technologické, implementační nebo poradenské služby s platformou SIESE a nabídněte zákazníkům dlouhodobě ověřitelnou archivaci i bezpečné řízení životního cyklu dat.
              </p>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={250}>
              <button
                onClick={() => openConsultation('Partnerský program MELITE')}
                className="w-full sm:w-auto bg-white text-[#1a5bb5] hover:bg-blue-50 font-bold px-8 py-4 rounded-md text-base shadow-xl hover:shadow-2xl transition-all transform active:scale-95 inline-flex items-center justify-center gap-2"
              >
                <span>Domluvit konzultaci</span>
                <ArrowRight size={18} />
              </button>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* PAGE SUB-NAVIGATION BAR */}
      <div className="bg-[#0d2346] text-white border-b border-blue-900/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-3.5">
            <span className="text-sm font-bold uppercase tracking-wider text-blue-200">
              Pro partnery
            </span>
            <nav aria-label="Navigace na stránce Pro partnery" className="flex flex-wrap items-center gap-1 sm:gap-6">
              {subNavItems.map((item) => {
                const isActive = activeAnchor === item.target;
                return (
                  <button
                    key={item.target}
                    type="button"
                    onClick={() => scrollToSection(item.target)}
                    className={`text-sm py-1.5 px-2.5 sm:px-0 border-b-2 transition-colors ${
                      isActive
                        ? 'border-white text-white font-semibold'
                        : 'border-transparent text-blue-200 hover:text-white font-normal'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      </div>

      {/* SECTION 1: OVERVIEW SPLIT */}
      <section id="prehled" className="py-16 md:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <ScrollReveal direction="up" delay={50}>
              <div className="aspect-video w-full rounded-2xl overflow-hidden border border-blue-100 shadow-sm bg-[#0d2346]">
                <img
                  src={officeOverviewImg}
                  alt="Partnerství se společností MELITE a platformou SIESE"
                  className="w-full h-full object-cover"
                />
              </div>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={150}>
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#1a5bb5] block mb-3">
                  Přehled spolupráce
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 tracking-tight mb-5 leading-tight [text-wrap:balance]">
                  Dlouhodobá partnerství postavená na důvěře a odbornosti
                </h2>
                <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed font-light">
                  <p>
                    Organizace dnes potřebují nejen vytvářet a schvalovat dokumenty, ale také prokázat jejich pravost i po mnoha letech. Partnerský program MELITE propojuje naše vývojové a legislativní know-how s integrátory, dodavateli IT systémů a poradenskými firmami.
                  </p>
                  <p>
                    Společně pomáháme klientům v telekomunikacích, financích, zdravotnictví, energetice i veřejné správě snižovat administrativní náklady a bezpečně chránit jejich nejcennější digitální záznamy.
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* SECTION 2: BENEFITS (mirrors OpenText 4/8 split) */}
      <section id="vyhody" className="py-16 md:py-20 bg-[#f8fbff] border-y border-blue-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <ScrollReveal direction="up" delay={50} className="lg:col-span-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight mb-4 leading-tight [text-wrap:balance]">
                Proč s námi spolupracovat
              </h2>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-light mb-7">
                Získáte spolehlivou technologii, otevřenou integraci a stabilního českého partnera s více než desetiletou praxí v podnikových systémech.
              </p>
              <button
                onClick={() => openConsultation('Proč s námi spolupracovat — Partnerský program')}
                className="bg-[#1a5bb5] hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-md text-sm transition-colors inline-flex items-center gap-2 shadow-sm"
              >
                <span>Domluvit konzultaci</span>
                <ArrowRight size={16} />
              </button>
            </ScrollReveal>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {PARTNER_BENEFITS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <ScrollReveal key={item.title} delay={idx * 75} className="h-full">
                    <div className="bg-white rounded-2xl p-7 border border-blue-100 shadow-sm hover:shadow-md transition-all h-full flex flex-col">
                      <div className="w-11 h-11 rounded-xl bg-blue-50 text-[#1a5bb5] flex items-center justify-center mb-5">
                        <Icon size={22} strokeWidth={1.8} />
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 mb-2.5">
                        {item.title}
                      </h3>
                      <p className="text-sm text-gray-600 leading-relaxed font-light">
                        {item.description}
                      </p>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: PARTNERSHIP TYPES + OFFICIAL PARTNER SPOTLIGHT */}
      <section id="typy-partnerstvi" className="py-16 md:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="max-w-3xl mb-12">
              <span className="text-xs font-bold uppercase tracking-widest text-[#1a5bb5] block mb-3">
                Formy spolupráce
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 tracking-tight mb-4 [text-wrap:balance]">
                Vyberte si model partnerství podle vašeho zaměření
              </h2>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-light">
                Spolupráci nastavujeme individuálně tak, aby přirozeně doplňovala vaše stávající služby a přinášela okamžitou hodnotu vašim zákazníkům.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
            {PARTNERSHIP_TYPES.map((type, idx) => {
              const Icon = type.icon;
              return (
                <ScrollReveal key={type.title} delay={idx * 80} className="h-full">
                  <div className="bg-[#f8fbff] rounded-2xl p-7 border border-blue-100 h-full flex flex-col">
                    <div className="w-11 h-11 rounded-xl bg-white border border-blue-100 text-[#1a5bb5] flex items-center justify-center mb-5 shadow-sm">
                      <Icon size={22} strokeWidth={1.8} />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      {type.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed font-light mb-6">
                      {type.description}
                    </p>
                    <ul className="space-y-2.5 pt-5 border-t border-blue-100/80 mb-7">
                      {type.highlights.map((point) => (
                        <li key={point} className="flex items-start gap-2.5 text-sm text-gray-700 font-light">
                          <CheckCircle2 size={16} className="text-[#1a5bb5] shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      onClick={() => openConsultation(`Partnerský program — ${type.title}`)}
                      className="mt-auto w-full bg-[#1a5bb5] hover:bg-blue-700 text-white font-semibold py-3 px-5 rounded-lg text-sm transition-colors inline-flex items-center justify-center gap-2 shadow-xs cursor-pointer"
                    >
                      <span>Kontaktovat</span>
                      <ArrowRight size={15} />
                    </button>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

          {/* Official Implementation Partner Spotlight */}
          <ScrollReveal delay={150}>
            <div className="bg-white border border-blue-100 rounded-2xl p-6 sm:p-8 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
                <div className="w-40 shrink-0 flex items-center justify-center bg-[#f8fbff] border border-blue-50 rounded-xl p-4">
                  <img
                    src="/logo-C01swnAH.webp"
                    alt="Nesax — oficiální implementační partner MELITE"
                    className="w-full h-auto object-contain max-h-12"
                  />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#1a5bb5] block mb-1">
                    Oficiální implementační partner
                  </span>
                  <p className="text-sm sm:text-base text-gray-700 font-light leading-relaxed max-w-xl">
                    Společnost <strong className="font-semibold text-gray-900">Nesax</strong> zajišťuje odbornou implementaci, integraci a podporu řešení MELITE u podnikových i institucionálních klientů.
                  </p>
                </div>
              </div>

              <a
                href="https://www.nesax.cz/"
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-blue-200 text-[#1a5bb5] hover:bg-[#f0f7ff] text-sm font-semibold transition-colors"
              >
                <span>Navštívit nesax.cz</span>
                <ExternalLink size={15} />
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};
