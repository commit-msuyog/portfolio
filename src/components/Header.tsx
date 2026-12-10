import React from 'react';
import { ArrowUpRight, Download, Sparkles } from 'lucide-react';

interface HeaderProps {
  onOpenTerminal: () => void;
  onOpenArchive: () => void;
}

export default function Header({ onOpenTerminal, onOpenArchive }: HeaderProps) {
  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b-2 border-[#1A1917] bg-[#FFFBF2]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10">
          {/* Brand */}
          <a
            href="#"
            className="inline-flex items-center gap-2.5 rounded-full border-2 border-[#1A1917] bg-white px-4 py-1.5 font-display text-sm sm:text-base font-bold text-[#1A1917] shadow-[3px_3px_0px_#1A1917] transition-transform hover:-translate-y-0.5"
            data-cursor="TOP"
          >
            <span className="h-2.5 w-2.5 rounded-full border border-[#1A1917] bg-[#B8F255]" />
            <span>suyog.verma</span>
          </a>

          {/* Concise Nav */}
          <nav className="hidden md:flex items-center gap-1.5 font-mono text-xs font-bold uppercase">
            <a
              href="#intent"
              data-cursor="GO TO"
              className="rounded-full px-3.5 py-1.5 text-[#1A1917] transition-colors hover:bg-[#FFE066]"
            >
              About
            </a>
            <a
              href="#works"
              data-cursor="GO TO"
              className="rounded-full px-3.5 py-1.5 text-[#1A1917] transition-colors hover:bg-[#B8F255]"
            >
              Projects
            </a>
            <a
              href="#oss"
              data-cursor="GO TO"
              className="rounded-full px-3.5 py-1.5 text-[#1A1917] transition-colors hover:bg-[#D8C7FF]"
            >
              Open Source
            </a>
            <a
              href="#toolkit"
              data-cursor="GO TO"
              className="rounded-full px-3.5 py-1.5 text-[#1A1917] transition-colors hover:bg-[#BDE0FE]"
            >
              Toolkit
            </a>
            <button
              type="button"
              onClick={onOpenArchive}
              data-cursor="INDEX"
              className="rounded-full px-3.5 py-1.5 text-[#5C5852] transition-colors hover:bg-[#F3EFE4] hover:text-[#1A1917] uppercase"
            >
              Index
            </button>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Download Resume */}
            <a
              href="/Suyog_Verma_Resume.pdf"
              download="Suyog_Verma_Resume.pdf"
              data-cursor="RESUME"
              aria-label="Download resume"
              className="group inline-flex items-center gap-2 rounded-full border-2 border-[#1A1917] bg-white px-3 sm:px-4 py-1.5 font-display text-xs sm:text-sm font-bold text-[#1A1917] shadow-[3px_3px_0px_#1A1917] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#B8F255] hover:shadow-[5px_5px_0px_#1A1917] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_#1A1917]"
            >
              <Download className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" />
              <span className="hidden sm:inline">Resume</span>
            </a>

            {/* Ask My AI CTA */}
            <button
              onClick={onOpenTerminal}
              data-cursor="ASK AI"
              className="group inline-flex items-center gap-2 rounded-full border-2 border-[#1A1917] bg-[#FF5C35] px-4 py-1.5 font-display text-xs sm:text-sm font-bold text-white shadow-[3px_3px_0px_#1A1917] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0px_#1A1917] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_#1A1917]"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Ask My AI</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Floating Dock */}
      <nav
        aria-label="Quick section dock"
        className="fixed bottom-4 left-1/2 z-40 flex max-w-[calc(100vw-24px)] -translate-x-1/2 items-center gap-1 overflow-x-auto rounded-full border-2 border-[#1A1917] bg-white/95 px-2.5 py-1.5 shadow-[4px_4px_0px_#1A1917] backdrop-blur-md md:hidden"
      >
        <a href="#" className="whitespace-nowrap rounded-full px-3 py-1 font-display text-xs font-bold hover:bg-[#B8F255]">
          Home
        </a>
        <a href="#works" className="whitespace-nowrap rounded-full px-3 py-1 font-display text-xs font-bold hover:bg-[#FFE066]">
          Projects
        </a>
        <a href="#oss" className="whitespace-nowrap rounded-full px-3 py-1 font-display text-xs font-bold hover:bg-[#D8C7FF]">
          OSS
        </a>
        <a href="#toolkit" className="whitespace-nowrap rounded-full px-3 py-1 font-display text-xs font-bold hover:bg-[#BDE0FE]">
          Toolkit
        </a>
        <a href="#contact" className="whitespace-nowrap rounded-full px-3 py-1 font-display text-xs font-bold hover:bg-[#FFD1DC]">
          Contact
        </a>
      </nav>
    </>
  );
}
