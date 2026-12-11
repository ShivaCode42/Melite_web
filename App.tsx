import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Problems } from './components/Problems';
import { Solution } from './components/Solution';
import { Stats } from './components/Stats';
import { Automation } from './components/Automation';
import { Adaptability } from './components/Adaptability';
import { WhyUs } from './components/WhyUs';
import { PartnerSection } from './components/PartnerSection';
import { FAQ } from './components/FAQ';
import { ContactCTA } from './components/ContactCTA';
import { IndustryPage } from './components/IndustryPage';
import { TelecommunicationsPage } from './components/TelecommunicationsPage';
import { FinancePage } from './components/FinancePage';
import { PublicSectorPage } from './components/PublicSectorPage';
import { HealthcarePage } from './components/HealthcarePage';
import { PharmaPage } from './components/PharmaPage';
import { EnergetikaUtilityPage } from './components/EnergetikaUtilityPage';
import { LegalDepartmentPage } from './components/LegalDepartmentPage';
import { ComplianceDepartmentPage } from './components/ComplianceDepartmentPage';
import { RecordManagementPage } from './components/RecordManagementPage';
import { AboutUsPage } from './components/AboutUsPage';
import { PartnersPage } from './components/PartnersPage';
import { Footer } from './components/Footer';
import { ConsultationModal } from './components/ConsultationModal';
import { IndustrySolutionsWidget } from './components/IndustrySolutionsWidget';
import { INDUSTRY_DETAILS } from './constants';

const App: React.FC = () => {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [currentPath, setCurrentPath] = useState<string>(() => {
    return window.location.pathname || '/';
  });

  // Handle browser forward/back buttons
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname || '/');
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Update page title based on current path
  useEffect(() => {
    if (currentPath === '/telekomunikace' || currentPath === '/reseni/telekomunikace') {
      document.title = 'Telekomunikace — Archivace smluv, kterou doložíte i po letech | SIESE';
    } else if (currentPath === '/finance' || currentPath === '/reseni/finance') {
      document.title = 'Finance — Finanční dokumenty, u kterých doložíte existenci | SIESE';
    } else if (currentPath === '/statni-sprava' || currentPath === '/reseni/statni-sprava') {
      document.title = 'Státní správa — Dlouhodobé uchovávání úředních dokumentů | SIESE';
    } else if (
      currentPath === '/zdravotnictvi' || 
      currentPath === '/reseni/zdravotnictvi' || 
      currentPath === '/farmacie-a-zdravotnictvi' ||
      currentPath === '/reseni/farmacie-a-zdravotnictvi'
    ) {
      document.title = 'Zdravotnictví — Zdravotnická dokumentace a souhlas pacienta | SIESE';
    } else if (
      currentPath === '/farmaie' ||
      currentPath === '/farmacie' ||
      currentPath === '/reseni/farmacie' ||
      currentPath === '/farmaie/' ||
      currentPath === '/farmacie/'
    ) {
      document.title = 'Farmacie a vědecký vývoj — Prokazatelnost předpisů a protokolů | SIESE';
    } else if (
      currentPath === '/energetika-utility' ||
      currentPath === '/reseni/energetika-utility' ||
      currentPath === '/reseni/energetika-a-utility' ||
      currentPath === '/energetika-utility/' ||
      currentPath === '/reseni/energetika-utility/' ||
      currentPath === '/reseni/energetika-a-utility/'
    ) {
      document.title = 'Energetika a utility — Dlouhodobé uchování a dohledatelnost | SIESE';
    } else if (
      currentPath === '/pravni-oddeleni' ||
      currentPath === '/pravni-odděleni' ||
      currentPath === '/reseni/pravni-oddeleni' ||
      currentPath === '/reseni/pravni-odděleni' ||
      currentPath === '/pravni-oddeleni/' ||
      currentPath === '/pravni-odděleni/' ||
      currentPath === '/reseni/pravni-oddeleni/' ||
      currentPath === '/reseni/pravni-odděleni/'
    ) {
      document.title = 'Právní oddělení — Důležité dokumenty ověřitelné i po letech | SIESE';
    } else if (
      currentPath === '/compliance-oddeleni' ||
      currentPath === '/compliance-odděleni' ||
      currentPath === '/compliance' ||
      currentPath === '/reseni/compliance-oddeleni' ||
      currentPath === '/reseni/compliance-odděleni' ||
      currentPath === '/reseni/compliance' ||
      currentPath === '/compliance-oddeleni/' ||
      currentPath === '/compliance-odděleni/' ||
      currentPath === '/compliance/' ||
      currentPath === '/reseni/compliance-oddeleni/' ||
      currentPath === '/reseni/compliance-odděleni/' ||
      currentPath === '/reseni/compliance/'
    ) {
      document.title = 'Compliance — Retenční pravidla, dohledatelnost a důkazy pod kontrolou | SIESE';
    } else if (
      currentPath === '/record-management' ||
      currentPath === '/reseni/record-management' ||
      currentPath === '/record-management/' ||
      currentPath === '/reseni/record-management/'
    ) {
      document.title = 'Record management — Mějte pod kontrolou, co uchovat, co skartovat a co o tom doložit | SIESE';
    } else if (
      currentPath === '/kdo-jsme' ||
      currentPath === '/kdo-jsme/' ||
      currentPath === '/o-nas' ||
      currentPath === '/o-nas/' ||
      currentPath === '/about-us' ||
      currentPath === '/about-us/'
    ) {
      document.title = 'Kdo jsme — Společnost MELITE a platforma SIESE | MELITE';
    } else if (
      currentPath === '/pro-partnery' ||
      currentPath === '/pro-partnery/' ||
      currentPath === '/partneri' ||
      currentPath === '/partneri/'
    ) {
      document.title = 'Pro partnery — Partnerský program MELITE a SIESE | MELITE';
    } else if (currentPath.startsWith('/reseni/')) {
      const id = currentPath.replace('/reseni/', '').replace(/\/$/, '');
      const ind = INDUSTRY_DETAILS[id];
      if (ind) {
        document.title = `${ind.name} | SIESE - Správa dokumentů`;
      } else {
        document.title = 'SIESE - Správa dokumentů';
      }
    } else {
      document.title = 'SIESE - Správa dokumentů';
    }
  }, [currentPath]);

  const handleNavigate = (href: string) => {
    if (href.startsWith('#')) {
      if (currentPath !== '/') {
        window.history.pushState({}, '', '/');
        setCurrentPath('/');
        // Small delay to allow home components to mount before scrolling
        setTimeout(() => {
          const element = document.querySelector(href);
          if (element) {
            const offset = 72;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - offset;
            window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
          }
        }, 100);
      } else {
        const element = document.querySelector(href);
        if (element) {
          const offset = 72;
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - offset;
          window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
        }
      }
      return;
    }

    if (href === '/') {
      window.history.pushState({}, '', '/');
      setCurrentPath('/');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // Navigating to an industry URL (e.g., /telekomunikace or /reseni/finance)
    window.history.pushState({}, '', href);
    setCurrentPath(href);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Route matches:
  const isTelekomunikaceRoute = 
    currentPath === '/telekomunikace' || 
    currentPath === '/reseni/telekomunikace' ||
    currentPath === '/telekomunikace/' ||
    currentPath === '/reseni/telekomunikace/';

  const isFinanceRoute = 
    currentPath === '/finance' || 
    currentPath === '/reseni/finance' ||
    currentPath === '/finance/' ||
    currentPath === '/reseni/finance/';

  const isStatniSpravaRoute = 
    currentPath === '/statni-sprava' || 
    currentPath === '/reseni/statni-sprava' ||
    currentPath === '/statni-sprava/' ||
    currentPath === '/reseni/statni-sprava/';

  const isZdravotnictviRoute = 
    currentPath === '/zdravotnictvi' || 
    currentPath === '/reseni/zdravotnictvi' || 
    currentPath === '/zdravotnictvi/' || 
    currentPath === '/reseni/zdravotnictvi/' ||
    currentPath === '/farmacie-a-zdravotnictvi' ||
    currentPath === '/reseni/farmacie-a-zdravotnictvi';

  const isPharmaRoute = 
    currentPath === '/farmaie' || 
    currentPath === '/farmacie' || 
    currentPath === '/reseni/farmacie' ||
    currentPath === '/farmaie/' ||
    currentPath === '/farmacie/' ||
    currentPath === '/reseni/farmacie/';

  const isEnergetikaRoute = 
    currentPath === '/energetika-utility' || 
    currentPath === '/reseni/energetika-utility' ||
    currentPath === '/reseni/energetika-a-utility' ||
    currentPath === '/energetika-utility/' ||
    currentPath === '/reseni/energetika-utility/' ||
    currentPath === '/reseni/energetika-a-utility/';

  const isLegalRoute = 
    currentPath === '/pravni-oddeleni' || 
    currentPath === '/pravni-odděleni' || 
    currentPath === '/reseni/pravni-oddeleni' ||
    currentPath === '/reseni/pravni-odděleni' ||
    currentPath === '/pravni-oddeleni/' ||
    currentPath === '/pravni-odděleni/' ||
    currentPath === '/reseni/pravni-oddeleni/' ||
    currentPath === '/reseni/pravni-odděleni/';

  const isComplianceRoute = 
    currentPath === '/compliance-oddeleni' || 
    currentPath === '/compliance-odděleni' || 
    currentPath === '/compliance' || 
    currentPath === '/reseni/compliance-oddeleni' || 
    currentPath === '/reseni/compliance-odděleni' || 
    currentPath === '/reseni/compliance' || 
    currentPath === '/compliance-oddeleni/' || 
    currentPath === '/compliance-odděleni/' || 
    currentPath === '/compliance/' || 
    currentPath === '/reseni/compliance-oddeleni/' || 
    currentPath === '/reseni/compliance-odděleni/' || 
    currentPath === '/reseni/compliance/';

  const isRecordManagementRoute = 
    currentPath === '/record-management' || 
    currentPath === '/reseni/record-management' || 
    currentPath === '/record-management/' || 
    currentPath === '/reseni/record-management/';

  const isAboutUsRoute =
    currentPath === '/kdo-jsme' ||
    currentPath === '/kdo-jsme/' ||
    currentPath === '/o-nas' ||
    currentPath === '/o-nas/' ||
    currentPath === '/about-us' ||
    currentPath === '/about-us/';

  const isPartnersRoute =
    currentPath === '/pro-partnery' ||
    currentPath === '/pro-partnery/' ||
    currentPath === '/partneri' ||
    currentPath === '/partneri/';

  const industryId = currentPath.startsWith('/reseni/') 
    ? currentPath.replace('/reseni/', '').replace(/\/$/, '') 
    : null;
  const currentIndustry = (
    industryId && 
    !isTelekomunikaceRoute && 
    !isFinanceRoute && 
    !isStatniSpravaRoute && 
    !isZdravotnictviRoute &&
    !isPharmaRoute &&
    !isEnergetikaRoute &&
    !isLegalRoute &&
    !isComplianceRoute &&
    !isRecordManagementRoute
  ) ? INDUSTRY_DETAILS[industryId] : null;

  const isSubpage = Boolean(
    isTelekomunikaceRoute ||
    isFinanceRoute ||
    isStatniSpravaRoute ||
    isZdravotnictviRoute ||
    isPharmaRoute ||
    isEnergetikaRoute ||
    isLegalRoute ||
    isComplianceRoute ||
    isRecordManagementRoute ||
    isAboutUsRoute ||
    isPartnersRoute ||
    currentIndustry
  );

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">
      <Navbar
        onNavigate={handleNavigate}
        isSubpage={isSubpage}
        onOpenConsultation={() => setIsContactModalOpen(true)}
      />

      <ConsultationModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
      />
      
      {isTelekomunikaceRoute ? (
        <TelecommunicationsPage 
          onNavigateHome={() => handleNavigate('/')} 
          onNavigateToSection={handleNavigate}
        />
      ) : isFinanceRoute ? (
        <FinancePage 
          onNavigateHome={() => handleNavigate('/')} 
          onNavigateToSection={handleNavigate}
        />
      ) : isStatniSpravaRoute ? (
        <PublicSectorPage 
          onNavigateHome={() => handleNavigate('/')} 
          onNavigateToSection={handleNavigate}
        />
      ) : isZdravotnictviRoute ? (
        <HealthcarePage 
          onNavigateHome={() => handleNavigate('/')} 
          onNavigateToSection={handleNavigate}
        />
      ) : isPharmaRoute ? (
        <PharmaPage 
          onNavigateHome={() => handleNavigate('/')} 
          onNavigateToSection={handleNavigate}
        />
      ) : isEnergetikaRoute ? (
        <EnergetikaUtilityPage 
          onNavigateHome={() => handleNavigate('/')} 
          onNavigateToSection={handleNavigate}
        />
      ) : isLegalRoute ? (
        <LegalDepartmentPage 
          onNavigateHome={() => handleNavigate('/')} 
          onNavigateToSection={handleNavigate}
        />
      ) : isComplianceRoute ? (
        <ComplianceDepartmentPage 
          onNavigateHome={() => handleNavigate('/')} 
          onNavigateToSection={handleNavigate}
        />
      ) : isRecordManagementRoute ? (
        <RecordManagementPage 
          onNavigateHome={() => handleNavigate('/')} 
          onNavigateToSection={handleNavigate}
        />
      ) : isAboutUsRoute ? (
        <AboutUsPage
          onNavigateHome={() => handleNavigate('/')}
          onNavigateToSection={handleNavigate}
        />
      ) : isPartnersRoute ? (
        <PartnersPage
          onNavigateHome={() => handleNavigate('/')}
        />
      ) : currentIndustry ? (
        <>
          <IndustryPage 
            industry={currentIndustry} 
            onNavigateHome={() => handleNavigate('/')}
            onSelectIndustry={(href) => handleNavigate(href)}
          />
          <ContactCTA />
        </>
      ) : (
        <>
          <Hero />
          <Problems />
          <IndustrySolutionsWidget onNavigate={handleNavigate} />
          <Solution />
          <Stats />
          <Automation />
          <Adaptability />
          <WhyUs />
          <PartnerSection />
          <FAQ />
          <ContactCTA />
        </>
      )}

      <Footer
        onNavigate={handleNavigate}
        currentPath={currentPath}
        onOpenConsultation={() => setIsContactModalOpen(true)}
      />
    </div>
  );
};

export default App;