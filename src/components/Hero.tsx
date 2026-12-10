import React from 'react';
import { ArrowUpRight, Download, GitPullRequest, Layers, Terminal } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroProps {
  onOpenTerminal: () => void;
}

export default function Hero({ onOpenTerminal }: HeroProps) {
  const tickerItems = [
    'VENTLY (CURRENT BUILD)',
    'PREHIER',
    'INVESTIGATION SUPPORT SYSTEM',
    'CREDINSIGHT AI',
    'NLOHMANN/JSON PR #5782',
    'SOUP CLI PR #1604',
    'PYTHON · C++ · TYPESCRIPT',
    'OPEN SOURCE CONTRIBUTOR',
  ];

  return (
    <section className="relative w-full border-b-2 border-[#1A1917] pt-10 sm:pt-14 pb-0 overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center pb-12 sm:pb-16">
          {/* Left: Builder Intro */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="inline-block rounded-xl border-2 border-[#1A1917] bg-[#D8C7FF] px-3.5 py-1.5 font-mono text-xs font-bold uppercase tracking-wide shadow-[3px_3px_0px_#1A1917] -rotate-1 mb-5">
              CS Student · AI &amp; Software Engineering
            </div>

            <h1 className="font-display text-[clamp(2.6rem,5.5vw,4.8rem)] font-bold leading-[1.03] tracking-tight text-[#1A1917] mb-6">
              Hi, I&apos;m Suyog Verma. I learn by{' '}
              <span className="inline-block rounded-2xl border-2 border-[#1A1917] bg-[#B8F255] px-3 py-0.5 shadow-[4px_4px_0px_#1A1917] rotate-1 transition-transform hover:-rotate-1">
                building
              </span>{' '}
              real things.
            </h1>

            <p className="font-sans text-base sm:text-lg leading-relaxed text-[#5C5852] max-w-2xl mb-8">
              Computer Science student focused on artificial intelligence, practical software
              development, and open-source contributions. Currently building{' '}
              <strong className="text-[#1A1917]">Vently</strong> and contributing upstream to
              repositories like <strong className="text-[#1A1917]">nlohmann/json</strong> and{' '}
              <strong className="text-[#1A1917]">Soup</strong>.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#works"
                data-cursor="EXPLORE"
                className="inline-flex items-center gap-2 rounded-2xl border-2 border-[#1A1917] bg-[#FF5C35] px-6 py-3 font-display text-base font-bold text-white shadow-[4px_4px_0px_#1A1917] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#1A1917] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_#1A1917]"
              >
                <span>Explore Projects</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <button
                onClick={onOpenTerminal}
                data-cursor="CLI"
                className="inline-flex items-center gap-2 rounded-2xl border-2 border-[#1A1917] bg-white px-6 py-3 font-display text-base font-bold text-[#1A1917] shadow-[4px_4px_0px_#1A1917] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#FFE066] hover:shadow-[6px_6px_0px_#1A1917] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_#1A1917]"
              >
                <Terminal className="h-4 w-4 text-[#2E5BFF]" />
                <span>Talk to My AI</span>
              </button>

              <a
                href="/Suyog_Verma_Resume.pdf"
                download="Suyog_Verma_Resume.pdf"
                data-cursor="RESUME"
                className="group inline-flex items-center gap-2 rounded-2xl border-2 border-[#1A1917] bg-[#B8F255] px-6 py-3 font-display text-base font-bold text-[#1A1917] shadow-[4px_4px_0px_#1A1917] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#1A1917] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_#1A1917]"
              >
                <Download className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
                <span>Download Resume</span>
              </a>
            </div>
          </motion.div>

          {/* Right: Real "Currently Building & Shipping" Spotlight Card */}
          <motion.aside
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Current focus and recent open source"
            className="lg:col-span-5 rounded-[26px] border-[3px] border-[#1A1917] bg-white p-6 shadow-[7px_7px_0px_#1A1917] flex flex-col justify-between gap-5"
          >
            <div className="flex items-center justify-between border-b-2 border-dashed border-[#D7D0C1] pb-3 font-mono text-xs">
              <span className="font-bold text-[#1A1917] uppercase">Now Building</span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#1A1917] bg-[#B8F255] px-2.5 py-0.5 font-bold text-[10px]">
                <span className="h-2 w-2 rounded-full bg-[#1A1917]" />
                ACTIVE
              </span>
            </div>

            <a
              href="#works"
              data-cursor="VENTLY"
              className="group block rounded-2xl border-2 border-[#1A1917] bg-[#FFF8D6] p-4 shadow-[3px_3px_0px_#1A1917] transition-transform hover:-translate-y-0.5"
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="inline-flex items-center gap-1.5 font-display text-lg font-bold text-[#1A1917]">
                  <Layers className="h-4 w-4 text-[#FF5C35]" />
                  Vently
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#1A1917] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
              <p className="font-sans text-sm text-[#5C5852]">
                Job application automation platform removing repetitive manual entry from the
                application workflow.
              </p>
            </a>

            <div className="space-y-2.5">
              <div className="font-mono text-[11px] font-bold uppercase text-[#5C5852]">
                Recent Merged Open-Source PRs
              </div>
              <a
                href="https://github.com/nlohmann/json/issues/5780"
                target="_blank"
                rel="noreferrer"
                data-cursor="PR"
                className="flex items-center justify-between rounded-xl border-2 border-[#1A1917] bg-[#FFFBF2] px-3.5 py-2.5 font-mono text-xs hover:bg-[#BDE0FE] transition-colors"
              >
                <span className="flex items-center gap-2 font-bold">
                  <GitPullRequest className="h-3.5 w-3.5 text-[#2E5BFF]" />
                  nlohmann/json #5782 (MSVC Intrinsics)
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
              </a>

              <a
                href="https://github.com/MakazhanAlpamys/Soup/issues/1598"
                target="_blank"
                rel="noreferrer"
                data-cursor="PR"
                className="flex items-center justify-between rounded-xl border-2 border-[#1A1917] bg-[#FFFBF2] px-3.5 py-2.5 font-mono text-xs hover:bg-[#E9FCD4] transition-colors"
              >
                <span className="flex items-center gap-2 font-bold">
                  <GitPullRequest className="h-3.5 w-3.5 text-emerald-700" />
                  Soup #1604 (Vision Path Resolution)
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
              </a>
            </div>
          </motion.aside>
        </div>
      </div>

      {/* Real Grounded Ticker Ribbon */}
      <div className="w-full border-t-2 border-[#1A1917] bg-[#FFE066] py-3 overflow-hidden select-none">
        <div className="animate-ticker flex items-center whitespace-nowrap font-mono text-xs font-bold tracking-wider text-[#1A1917] uppercase">
          {[...tickerItems, ...tickerItems, ...tickerItems].map((item, idx) => (
            <div key={idx} className="flex items-center mx-3">
              <span className="mr-3 text-[#FF5C35]">●</span>
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
