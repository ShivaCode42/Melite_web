import React, { useState } from 'react';
import { WORKFLOW_STEPS } from '../constants';
import { ScrollReveal } from './ScrollReveal';
import {
  Archive,
  Check,
  FileText,
  GitMerge,
  PenTool,
  ShieldCheck,
  Trash2,
} from 'lucide-react';

const STEP_ICONS = [FileText, GitMerge, PenTool, ShieldCheck, Archive, Trash2];

const CALLOUT_POSITIONS: Array<{ left?: string; right?: string; top: string }> = [
  { left: '6%', top: '35%' },
  { left: '24%', top: '17%' },
  { left: '32%', top: '83%' },
  { right: '6%', top: '67%' },
  { right: '6%', top: '44%' },
  { right: '6%', top: '8%' },
];

const SLAB_POSITIONS = [
  { left: '22%', top: '62%' },
  { left: '33%', top: '53%' },
  { left: '44%', top: '44%' },
  { left: '55%', top: '35%' },
  { left: '66%', top: '26%' },
  { left: '77%', top: '17%' },
];

export const Solution: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section id="reseni" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Visual Column: Stepped Isometric Frosted-Glass Lifecycle Card */}
          <ScrollReveal direction="up" delay={50} className="lg:col-span-5 flex">
            <div className="relative w-full min-h-[420px] sm:min-h-[500px] lg:min-h-[600px] rounded-2xl overflow-hidden bg-gradient-to-br from-[#dce9fc] via-[#eaf2fe] to-[#c4dcfa] border border-blue-200/70 shadow-sm">
              {/* Soft ambient lighting */}
              <div
                aria-hidden="true"
                className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-white/50 blur-3xl pointer-events-none"
              ></div>
              <div
                aria-hidden="true"
                className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-[#3b82f6]/20 blur-3xl pointer-events-none"
              ></div>

              {/* Subtle diagonal guide grid */}
              <svg
                aria-hidden="true"
                className="absolute inset-0 w-full h-full opacity-30 pointer-events-none"
                viewBox="0 0 460 600"
                fill="none"
              >
                <line x1="60" y1="520" x2="410" y2="120" stroke="#60a5fa" strokeWidth="1" strokeDasharray="4 6" />
                <line x1="110" y1="540" x2="430" y2="175" stroke="#93c5fd" strokeWidth="1" />
              </svg>

              {/* Stepped translucent glass cards ascending diagonally */}
              <div className="absolute inset-0">
                {WORKFLOW_STEPS.map((step, index) => {
                  const Icon = STEP_ICONS[index] || FileText;
                  const slabPos = SLAB_POSITIONS[index];
                  const isHighlighted = activeIndex === index;

                  return (
                    <button
                      key={step.title}
                      type="button"
                      onMouseEnter={() => setActiveIndex(index)}
                      onMouseLeave={() => setActiveIndex(null)}
                      onFocus={() => setActiveIndex(index)}
                      onBlur={() => setActiveIndex(null)}
                      aria-label={step.title}
                      style={{
                        left: slabPos.left,
                        top: slabPos.top,
                        zIndex: 10 + index,
                      }}
                      className={`group absolute w-24 sm:w-28 h-32 sm:h-36 -translate-x-1/2 -translate-y-1/2 rounded-xl border backdrop-blur-md transition-all duration-300 cursor-pointer flex flex-col items-center justify-between p-3 ${
                        isHighlighted
                          ? 'bg-gradient-to-b from-[#1e6cd9]/85 to-[#1a5bb5]/95 border-white text-white shadow-2xl scale-105'
                          : 'bg-gradient-to-b from-white/75 to-[#93c5fd]/45 border-white/80 text-[#1a5bb5] shadow-[0_18px_35px_-12px_rgba(26,91,181,0.3)] hover:scale-[1.03]'
                      }`}
                    >
                      <div className="w-full flex items-center justify-between">
                        <span
                          className={`text-[10px] font-bold tabular-nums ${
                            isHighlighted ? 'text-blue-100' : 'text-[#1a5bb5]/70'
                          }`}
                        >
                          0{index + 1}
                        </span>
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            isHighlighted ? 'bg-white' : 'bg-[#1a5bb5]/40'
                          }`}
                        ></span>
                      </div>

                      <div
                        className={`w-11 h-11 rounded-lg flex items-center justify-center transition-colors ${
                          isHighlighted
                            ? 'bg-white/20 text-white'
                            : 'bg-[#1a5bb5]/10 text-[#1a5bb5]'
                        }`}
                      >
                        <Icon size={22} strokeWidth={1.8} />
                      </div>

                      <div className="w-full space-y-1">
                        <div
                          className={`h-1 rounded-full w-3/4 mx-auto ${
                            isHighlighted ? 'bg-white/60' : 'bg-[#1a5bb5]/25'
                          }`}
                        ></div>
                        <div
                          className={`h-1 rounded-full w-1/2 mx-auto ${
                            isHighlighted ? 'bg-white/40' : 'bg-[#1a5bb5]/15'
                          }`}
                        ></div>
                      </div>
                    </button>
                  );
                })}

                {/* Front Crystal Brand Monogram Block ("S") */}
                <div
                  aria-hidden="true"
                  style={{ left: '16%', top: '80%', zIndex: 25 }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-[#1e6cd9] to-[#0d3b82] border border-white/60 shadow-[0_20px_35px_-8px_rgba(13,59,130,0.45)] flex items-center justify-center text-white font-bold text-2xl sm:text-3xl tracking-tight"
                >
                  S
                </div>

                {/* Floating Step Callout Chips matching ALVAO diagram */}
                {WORKFLOW_STEPS.map((step, index) => {
                  const pos = CALLOUT_POSITIONS[index];
                  const isHighlighted = activeIndex === index;
                  const cleanTitle = step.title.replace(/\.$/, '');

                  return (
                    <div
                      key={`callout-${step.title}`}
                      style={{
                        left: pos.left,
                        right: pos.right,
                        top: pos.top,
                        zIndex: 30 + index,
                      }}
                      onMouseEnter={() => setActiveIndex(index)}
                      onMouseLeave={() => setActiveIndex(null)}
                      className={`hidden sm:inline-flex items-center gap-1.5 absolute px-3 py-1.5 rounded-md text-[11px] font-semibold shadow-md border transition-all duration-200 cursor-pointer whitespace-nowrap ${
                        isHighlighted
                          ? 'bg-[#1a5bb5] text-white border-[#1a5bb5] scale-105'
                          : 'bg-white/95 text-[#0d2346] border-blue-100/90 hover:border-blue-300'
                      }`}
                    >
                      <span>{cleanTitle}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </ScrollReveal>

          {/* Right Content Column: Clean Divided Row List */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <ScrollReveal direction="up" delay={100}>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0d2346] tracking-tight mb-8">
                Jak SIESE funguje
              </h2>
            </ScrollReveal>

            <div className="border-t border-gray-200 divide-y divide-gray-200">
              {WORKFLOW_STEPS.map((step, index) => {
                const isHighlighted = activeIndex === index;

                return (
                  <ScrollReveal key={step.title} delay={120 + index * 40}>
                    <div
                      onMouseEnter={() => setActiveIndex(index)}
                      onMouseLeave={() => setActiveIndex(null)}
                      className={`py-5 px-2 -mx-2 rounded-md transition-colors duration-200 flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-5 ${
                        isHighlighted ? 'bg-blue-50/70' : 'hover:bg-gray-50/70'
                      }`}
                    >
                      {/* Green Checkmark + Step Title Column */}
                      <div className="flex items-start gap-3 sm:w-48 md:w-52 shrink-0">
                        <span className="mt-0.5 text-emerald-600 shrink-0" aria-hidden="true">
                          <Check size={16} strokeWidth={2.5} />
                        </span>
                        <h3 className="text-sm font-bold text-[#0d2346] leading-snug">
                          {step.title}
                        </h3>
                      </div>

                      {/* Step Description Column */}
                      <p className="flex-1 text-sm text-gray-600 leading-relaxed font-normal pl-7 sm:pl-0">
                        {step.description}
                      </p>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};