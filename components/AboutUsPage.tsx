import React, { useEffect, useState } from 'react';
import { ScrollReveal } from './ScrollReveal';
import { ConsultationModal } from './ConsultationModal';
import { CONTACT_DETAILS } from '../constants';
import officeOverviewImg from '../src/assets/images/melite_company_overview_1796929635248.jpg';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Calendar,
  Cpu,
  History,
  Lock,
  Phone,
  Play,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';

interface AboutUsPageProps {
  onNavigateHome: () => void;
  onNavigateToSection?: (href: string) => void;
}

interface ProfileCardData {
  id: string;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number }>;
  title: string;
  description: string;
}

const PROFILE_CARDS: ProfileCardData[] = [
  {
    id: 'tym-expertu',
    icon: Users,
    title: 'Tým expertů',
    description: 'Za vývojem a podporou platformy SIESE stojí zkušené vedení a stabilní tým vlastních specialistů.',
  },
  {
    id: 'technologicke-zazemi',
    icon: Cpu,
    title: 'Technologické zázemí',
    description: 'Řešení provozujeme na prověřených platformách s možností bezpečného hybridního nasazení i ve vašem vlastním prostředí (on-premise).',
  },
  {
    id: 'historie',
    icon: History,
    title: 'Historie',
    description: 'Podnikové systémy vyvíjíme již od roku 2013. Za více než dekádu jsme se podíleli na desítkách úspěšných projektů a tyhle zkušenosti jsme využili při vývoji SIESE.',
  },
  {
    id: 'implementace-partnerstvi',
    icon: Calendar,
    title: 'Implementace a partnerství',
    description: 'Naše řešení dlouhodobě rozvíjíme pro náročné požadavky firem a legislativy a při jeho nasazování i integraci spolupracujeme s ověřenými partnery.',
  },
  {
    id: 'politiky-certifikace',
    icon: Award,
    title: 'Politiky a certifikace',
    description: 'Dodržujeme přísné standardy pro ochranu osobních údajů, důvěryhodnou archivaci a trvalý soulad s českou i evropskou legislativou.',
  },
];

export const AboutUsPage: React.FC<AboutUsPageProps> = ({
  onNavigateHome,
  onNavigateToSection,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalSubject, setModalSubject] = useState<string>('Společnost MELITE — Kdo jsme');
  const [isOverviewOpen, setIsOverviewOpen] = useState(false);
  const [activeAnchor, setActiveAnchor] = useState<string>('#prehled-spolecnosti');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOverviewOpen(false);
      }
    };
    if (isOverviewOpen) {
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOverviewOpen]);

  const openConsultation = (subject?: string) => {
    setModalSubject(subject || 'Společnost MELITE — Kdo jsme');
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
    { label: 'Kdo jsme', target: '#prehled-spolecnosti' },
    { label: 'Profil společnosti', target: '#profil-spolecnosti' },
    { label: 'Naše poslání a ochrana', target: '#poslani-a-ochrana' },
    { label: 'Podpora', target: '#podpora-klientu' },
  ];

  return (
    <div className="pt-16 bg-white min-h-screen text-gray-900">
      <ConsultationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        industryName={modalSubject}
      />

      {/* Company Overview Interactive Modal */}
      {isOverviewOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm"
          onClick={() => setIsOverviewOpen(false)}
        >
          <div
            className="relative bg-white text-gray-900 rounded-2xl shadow-2xl max-w-2xl w-full border border-blue-100 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-gradient-to-r from-[#1e6cd9] to-[#0d3b82] text-white px-6 py-5 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-blue-200 block mb-1">
                  Přehled společnosti
                </span>
                <h3 className="text-xl font-bold">MELITE a platforma SIESE v kostce</h3>
              </div>
              <button
                onClick={() => setIsOverviewOpen(false)}
                className="p-2 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Zavřít přehled"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-light">
                Od roku 2013 pomáháme organizacím převést správu důležitých dokumentů do jednotné, dlouhodobě ověřitelné podoby. SIESE propojuje vaše stávající systémy s bezpečným archivem a automatickou obnovou časových razítek.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="bg-[#f0f7ff] border border-blue-100 rounded-xl p-4">
                  <div className="text-2xl font-bold text-[#1a5bb5] tabular-nums mb-1">2013</div>
                  <div className="text-xs text-gray-600 leading-snug">
                    Vývoj podnikových IT systémů v Brně pro přední české firmy
                  </div>
                </div>
                <div className="bg-[#f0f7ff] border border-blue-100 rounded-xl p-4">
                  <div className="text-2xl font-bold text-[#1a5bb5] tabular-nums mb-1">24/7</div>
                  <div className="text-xs text-gray-600 leading-snug">
                    Nepřetržitá technická podpora a dohled nad dostupností
                  </div>
                </div>
                <div className="bg-[#f0f7ff] border border-blue-100 rounded-xl p-4">
                  <div className="text-2xl font-bold text-[#1a5bb5] tabular-nums mb-1">eIDAS</div>
                  <div className="text-xs text-gray-600 leading-snug">
                    Kvalifikovaná razítka, pečeti a řízení retenčního cyklu
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-4 border-t border-gray-100">
                <button
                  onClick={() => setIsOverviewOpen(false)}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-lg border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Zavřít
                </button>
                <button
                  onClick={() => {
                    setIsOverviewOpen(false);
                    openConsultation('Přehled společnosti MELITE');
                  }}
                  className="w-full sm:w-auto px-6 py-2.5 rounded-lg bg-[#1a5bb5] hover:bg-blue-700 text-white text-sm font-semibold transition-colors flex items-center justify-center gap-2"
                >
                  <span>Domluvit konzultaci</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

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
            <span className="text-gray-400">O nás</span>
            <span>/</span>
            <span className="text-gray-900 font-semibold">Kdo jsme</span>
          </div>
        </div>
      </div>

      {/* HERO SECTION (Melite gradient + dot grid + subtle architectural geometric rings) */}
      <section className="relative bg-gradient-to-br from-[#0e4194] via-[#1a5bb5] to-[#1e6cd9] text-white overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute inset-0 bg-dot-grid-white opacity-35"></div>
          <div className="absolute -top-24 right-0 w-[28rem] h-[28rem] bg-blue-300/25 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-32 -left-20 w-[26rem] h-[26rem] bg-[#0a2a66]/60 rounded-full blur-3xl"></div>
          <svg
            aria-hidden="true"
            className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/4 w-[520px] h-[520px] text-white/10"
            viewBox="0 0 400 400"
            fill="none"
          >
            <circle cx="200" cy="200" r="190" stroke="currentColor" strokeWidth="1" />
            <circle cx="200" cy="200" r="140" stroke="currentColor" strokeWidth="1" strokeDasharray="6 6" />
            <circle cx="200" cy="200" r="90" stroke="currentColor" strokeWidth="1" />
          </svg>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 lg:py-32">
          <div className="max-w-2xl">
            <ScrollReveal direction="up" delay={50}>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-6 leading-[1.12] [text-wrap:balance]">
                Kdo jsme
              </h1>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={150}>
              <p className="text-base sm:text-lg md:text-xl text-blue-100 font-light mb-9 leading-relaxed">
                Od roku 2013 vyvíjíme podnikové informační systémy a stojíme za platformou SIESE pro důvěryhodnou správu a dlouhodobé uchovávání dokumentů.
              </p>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={250}>
              <button
                onClick={() => openConsultation('Společnost MELITE — Kdo jsme')}
                className="w-full sm:w-auto bg-white text-[#1a5bb5] hover:bg-blue-50 font-bold px-8 py-4 rounded-md text-base shadow-xl hover:shadow-2xl transition-all transform active:scale-95 inline-flex items-center justify-center gap-2"
              >
                <span>Domluvit konzultaci</span>
                <ArrowRight size={18} />
              </button>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* PAGE SUB-NAVIGATION BAR (mirrors Iron Mountain PageNavigation strip) */}
      <div className="bg-[#0d2346] text-white border-b border-blue-900/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-3.5">
            <span className="text-sm font-bold uppercase tracking-wider text-blue-200">
              O nás
            </span>
            <nav aria-label="Navigace na stránce Kdo jsme" className="flex flex-wrap items-center gap-1 sm:gap-6">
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

      {/* SECTION 1: TWO-COLUMN SPLIT (Media Overview + Company Introduction) */}
      <section id="prehled-spolecnosti" className="py-16 md:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            {/* Left Media Showcase Card ("Sledovat přehled") */}
            <ScrollReveal direction="up" delay={50}>
              <div
                onClick={() => setIsOverviewOpen(true)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setIsOverviewOpen(true);
                  }
                }}
                className="group relative aspect-video w-full rounded-2xl overflow-hidden border border-blue-100 shadow-sm cursor-pointer bg-[#0d2346]"
              >
                <img
                  src={officeOverviewImg}
                  alt="Kanceláře a vývojové zázemí společnosti MELITE"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d2346]/80 via-[#0d2346]/30 to-transparent flex flex-col items-center justify-center p-6 text-center transition-colors group-hover:from-[#0d2346]/85">
                  <div className="w-16 h-16 rounded-full bg-white text-[#1a5bb5] flex items-center justify-center shadow-xl mb-4 transition-transform duration-300 group-hover:scale-110">
                    <Play size={26} className="ml-1 fill-current" />
                  </div>
                  <span className="text-white font-semibold text-base tracking-wide">
                    Sledovat přehled
                  </span>
                  <span className="text-blue-200 text-xs mt-1 font-light">
                    MELITE a architektura platformy SIESE
                  </span>
                </div>
              </div>
            </ScrollReveal>

            {/* Right Text Column */}
            <ScrollReveal direction="up" delay={150}>
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#1a5bb5] block mb-3">
                  Společnost MELITE
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 tracking-tight mb-6 leading-tight [text-wrap:balance]">
                  Posouváme hodnotu vašich dokumentů a firemních dat
                </h2>
                <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed font-light">
                  <p>
                    Společnost MELITE s.r.o. je již od roku 2013 spolehlivým technologickým partnerem pro správu podnikových dokumentů a informací.
                  </p>
                  <p>
                    Propojujeme každodenní práci s elektronickými dokumenty a jejich bezpečnou dlouhodobou archivaci tak, abyste ze svých dat získávali skutečnou hodnotu po celou dobu jejich životního cyklu. Díky tomu dokážete lépe čelit právním i regulatorním rizikům a efektivněji řídit každodenní provoz.
                  </p>
                  <p>
                    Se zákazníky nepodepisujeme jen smlouvy, ale budujeme dlouhodobé partnerství. Staráme se nejen o spolehlivé technické zázemí a ochranu vašeho firemního know-how, ale také o rychlou dostupnost informací, plynulejší procesy a jistotu pro váš další růst.
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* SECTION 2: ICON CARDS GRID ("Profil společnosti") */}
      <section id="profil-spolecnosti" className="py-16 md:py-24 bg-[#f8fbff] border-y border-blue-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="max-w-3xl mb-12">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
                Profil společnosti
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROFILE_CARDS.map((card, index) => {
              const Icon = card.icon;
              return (
                <ScrollReveal key={card.id} delay={index * 70} className="h-full">
                  <div className="bg-white rounded-2xl p-8 border border-blue-100 shadow-sm hover:shadow-md transition-all duration-200 h-full flex flex-col justify-start">
                    <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#1a5bb5] flex items-center justify-center mb-6">
                      <Icon size={24} strokeWidth={1.8} />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      {card.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed font-light">
                      {card.description}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 3: TWO-COLUMN TEXT SPLIT ("Naše poslání", "Naše řešení" & "Vášeň pro ochranu") */}
      <section id="poslani-a-ochrana" className="py-16 md:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            {/* Left Column: Mission & Solution */}
            <ScrollReveal direction="up" delay={50} className="lg:col-span-6 flex flex-col justify-center space-y-10">
              <div>
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 tracking-tight">
                  Naše poslání
                </h3>
                <p className="text-base text-gray-700 leading-relaxed font-light">
                  Být spolehlivým partnerem pro ochranu vašich dokumentů a dat. Pomáháme vám snadno zvládat legislativní i provozní nároky dneška i budoucnosti – díky dokonalému přehledu, dlouhodobé bezpečnosti a okamžité prokazatelnosti klíčových informací.
                </p>
              </div>

              <div className="pt-8 border-t border-gray-100">
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 tracking-tight">
                  Naše řešení
                </h3>
                <p className="text-base text-gray-700 leading-relaxed font-light">
                  Firmám i veřejným institucím pomáháme snižovat náklady na správu dokumentů, plnit zákonné povinnosti a vytěžit z informací maximum. Platforma SIESE pokrývá celý jejich životní cyklus – od schvalování a digitálního podepisování přes důvěryhodnou archivaci s obnovou časových razítek až po řízenou skartaci. Za řešením stojí společnost MELITE s.r.o., která již od roku 2013 vyvíjí podnikové systémy chránící smluvní, obchodní, účetní i citlivé provozní záznamy.
                </p>
              </div>
            </ScrollReveal>

            {/* Right Column: Proč my? */}
            <ScrollReveal direction="up" delay={150} className="lg:col-span-6 h-full">
              <div className="bg-[#f0f7ff] border border-blue-100 rounded-2xl p-8 md:p-10 h-full flex flex-col justify-start">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-11 h-11 rounded-xl bg-[#1a5bb5] text-white flex items-center justify-center shadow-sm">
                    <ShieldCheck size={22} />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">
                    Proč my?
                  </h3>
                </div>

                <p className="text-base text-gray-700 leading-relaxed font-light mb-7">
                  K vašim dokumentům a datům přistupujeme se stejnou zodpovědností jako k vlastním – spojujeme právní jistotu, vlastní výzkum a špičkové zabezpečení.
                </p>

                <ul className="space-y-6">
                  <li className="flex items-start gap-3.5">
                    <Award size={19} className="text-[#1a5bb5] shrink-0 mt-1" />
                    <div>
                      <h4 className="text-base font-bold text-gray-900 mb-1">
                        Právní jistota a integrita dat
                      </h4>
                      <p className="text-sm text-gray-700 leading-relaxed font-light">
                        Naše architektura je od základu navržena pro vysokou dostupnost, dlouhodobou neporušitelnost záznamů a plný soulad s regulatorními nároky evropského trhu.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3.5">
                    <Cpu size={19} className="text-[#1a5bb5] shrink-0 mt-1" />
                    <div>
                      <h4 className="text-base font-bold text-gray-900 mb-1">
                        Inovace ověřené výzkumem
                      </h4>
                      <p className="text-sm text-gray-700 leading-relaxed font-light">
                        Dlouhodobě investujeme do vlastního vývoje v oblasti ochrany a sdílení digitálních dat – včetně projektů spolufinancovaných EU. Vaše dokumenty tak chrání technologie, které drží náskok před zastaráváním.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3.5">
                    <Lock size={19} className="text-[#1a5bb5] shrink-0 mt-1" />
                    <div>
                      <h4 className="text-base font-bold text-gray-900 mb-1">
                        Špičkové zabezpečení a audit
                      </h4>
                      <p className="text-sm text-gray-700 leading-relaxed font-light">
                        Stavíme na robustní kryptografické architektuře, přísném řízení přístupů s dvoufaktorovou autentizací a pravidelně školeném týmu. Kompletní auditní stopa každé operace pak zaručuje plnou compliance a připravenost na nezávislé audity.
                      </p>
                    </div>
                  </li>
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* SECTION 4: CONTACT WIDGET ("Jsme tu, abychom vám pomohli.") */}
      <section id="podpora-klientu" className="py-16 md:py-24 bg-[#1e6cd9] text-white relative overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none opacity-10">
          <div className="absolute inset-0 bg-dot-grid-white opacity-40"></div>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto mb-14">
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-5 tracking-tight">
                Jsme tu, abychom vám pomohli.
              </h2>
              <div className="text-blue-50 text-sm md:text-base max-w-2xl mx-auto leading-relaxed font-light opacity-90 space-y-1">
                <p>Zaujalo vás naše řešení a rádi byste se dozvěděli víc?</p>
                <p>Sjednejte si nezávaznou prezentaci šitou na míru vám s jedním z našich specialistů.</p>
              </div>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-5xl mx-auto">
            {/* Address Box */}
            <ScrollReveal delay={150} className="h-full">
              <div className="bg-white/5 backdrop-blur-sm border border-white/20 p-8 md:p-12 rounded-xl h-full transition-all hover:bg-white/10 flex flex-col">
                <h3 className="text-white font-bold text-2xl mb-10">Adresa</h3>

                <div className="flex-grow flex flex-col justify-between gap-8">
                  <div>
                    <h4 className="text-white font-bold text-xs mb-5 uppercase tracking-[0.2em] opacity-80">
                      Hlavní office
                    </h4>
                    <div className="text-white space-y-2 text-lg leading-relaxed font-normal">
                      {CONTACT_DETAILS.addressLines.map((line, index) => (
                        <p key={index}>{line}</p>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 border-t border-white/15">
                    <a
                      href={`tel:${CONTACT_DETAILS.phone.replace(/\s+/g, '')}`}
                      className="inline-flex items-center gap-2 text-blue-50 hover:text-white transition-colors text-base font-medium tabular-nums"
                    >
                      <Phone size={16} />
                      <span>{CONTACT_DETAILS.phone}</span>
                    </a>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Contact Actions Box */}
            <ScrollReveal delay={300} className="h-full">
              <div className="bg-white/5 backdrop-blur-sm border border-white/20 p-8 md:p-12 rounded-xl h-full flex flex-col transition-all hover:bg-white/10">
                <h3 className="text-white font-bold text-2xl mb-12 leading-tight">
                  Kontaktujte nás na mailu <br />
                  <a
                    href={`mailto:${CONTACT_DETAILS.email}`}
                    className="underline hover:text-blue-100 transition-colors"
                  >
                    {CONTACT_DETAILS.email}
                  </a>{' '}
                  nebo 👇
                </h3>

                <div className="flex-grow flex flex-col justify-center items-center">
                  <a
                    href={`mailto:${CONTACT_DETAILS.email}`}
                    className="w-full max-w-sm bg-white text-[#1e6cd9] hover:bg-blue-50 text-center py-5 rounded-xl text-lg font-bold transition-all shadow-lg active:scale-[0.98] mb-6"
                  >
                    Napsat zprávu
                  </a>
                  <p className="text-white/75 text-sm text-center font-normal">
                    Na zprávy odpovídáme zpravidla do 24 hodin.
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
};
