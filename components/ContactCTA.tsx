import React, { useState } from 'react';
import { CONTACT_DETAILS } from '../constants';
import { ScrollReveal } from './ScrollReveal';
import { ConsultationModal } from './ConsultationModal';

export const ContactCTA: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section
      id="kontakt"
      className="w-full relative bg-gradient-to-br from-[#6aa5fb] via-[#1e6cd9] to-[#0a3780] text-white py-16 sm:py-20 md:py-28 px-4 sm:px-6 lg:px-8 text-center overflow-hidden"
    >
      <ConsultationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

      {/* Subtle gradient depth & dot pattern */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-dot-grid-white opacity-15 pointer-events-none"
      ></div>
      <div
        aria-hidden="true"
        className="absolute -top-24 -left-24 w-96 h-96 bg-white/20 rounded-full blur-3xl pointer-events-none"
      ></div>
      <div
        aria-hidden="true"
        className="absolute -bottom-24 -right-24 w-96 h-96 bg-[#07265c]/60 rounded-full blur-3xl pointer-events-none"
      ></div>

      <div className="relative z-10 max-w-3xl mx-auto">
        <ScrollReveal>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-5 tracking-tight leading-[1.15] [text-wrap:balance]">
            Začněte spravovat vaše dokumenty lépe už dnes!
          </h2>

          <p className="text-blue-50/90 text-sm sm:text-base max-w-xl mx-auto leading-relaxed font-light mb-9">
            Zaujalo vás naše řešení a rádi byste se dozvěděli víc? Sjednejte si nezávaznou prezentaci šitou na míru vám s jedním z našich specialistů.
          </p>

          <div className="flex items-center justify-center">
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="w-full sm:w-auto min-w-[210px] bg-white text-[#1a5bb5] hover:bg-blue-50 font-semibold px-8 py-3.5 rounded-md text-sm sm:text-base shadow-md transition-all active:scale-[0.98] cursor-pointer"
            >
              Domluvit konzultaci
            </button>
          </div>

          <p className="text-blue-100/80 text-xs mt-6 font-light">
            Kontaktujte nás na mailu{' '}
            <a
              href={`mailto:${CONTACT_DETAILS.email}`}
              className="underline decoration-white/50 hover:text-white transition-colors"
            >
              {CONTACT_DETAILS.email}
            </a>{' '}
            · Na zprávy odpovídáme zpravidla do 24 hodin.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
};
