import React, { useEffect } from 'react';
import { X, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { ProjectItem, OpenSourceItem } from '../types';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  ossItem: OpenSourceItem | null;
  onClose: () => void;
  onOpenTerminal: () => void;
}

export default function ProjectDetailModal({
  project,
  ossItem,
  onClose,
  onOpenTerminal,
}: ProjectDetailModalProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && (project || ossItem)) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, ossItem, onClose]);

  if (!project && !ossItem) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A1917]/65 p-3 sm:p-6 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="w-full max-w-4xl rounded-[26px] border-[3px] border-[#1A1917] bg-[#FFFBF2] text-[#1A1917] shadow-[8px_8px_0px_#1A1917] p-6 sm:p-10 my-auto relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          data-cursor="CLOSE"
          aria-label="Close modal"
          className="absolute top-5 right-5 rounded-xl border-2 border-[#1A1917] bg-[#FFE066] p-2 text-[#1A1917] shadow-[2px_2px_0px_#1A1917] hover:bg-[#FF5C35] hover:text-white transition-colors"
        >
          <X className="h-4 w-4" />
        </button>

        {project ? (
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono mb-4 pr-10">
              <span className="rounded-full border-2 border-[#1A1917] bg-[#D8C7FF] px-3 py-0.5 font-bold uppercase text-[11px]">
                {project.tag}
              </span>
              <span className="rounded-full border border-[#1A1917] bg-white px-2.5 py-0.5 font-semibold text-[11px]">
                {project.category}
              </span>
              <span className="font-bold text-[#2E5BFF]">{project.year}</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1A1917] mb-4">
              {project.title}
            </h2>

            <p className="font-sans text-base leading-relaxed text-[#5C5852] mb-7">
              {project.summary}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-7">
              <div className="rounded-2xl border-2 border-[#1A1917] bg-[#FFD1DC]/55 p-5">
                <div className="font-mono text-xs font-bold text-[#1A1917] uppercase tracking-wider mb-2">
                  THE ARCHITECTURAL PROBLEM
                </div>
                <p className="font-sans text-sm text-[#1A1917]/85 leading-relaxed">
                  {project.details.problem}
                </p>
              </div>

              <div className="rounded-2xl border-2 border-[#1A1917] bg-[#E9FCD4] p-5">
                <div className="font-mono text-xs font-bold text-[#1A1917] uppercase tracking-wider mb-2">
                  THE ENGINEERING SOLUTION
                </div>
                <p className="font-sans text-sm text-[#1A1917]/85 leading-relaxed">
                  {project.details.solution}
                </p>
              </div>
            </div>

            <div className="mb-7">
              <div className="font-mono text-xs font-bold text-[#1A1917] uppercase tracking-wider mb-3">
                IMPLEMENTATION HIGHLIGHTS
              </div>
              <ul className="space-y-2.5 font-sans text-sm text-[#1A1917]/85">
                {project.details.technicalHighlights.map((hl, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[#2E5BFF] shrink-0 mt-0.5" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t-2 border-b-2 border-dashed border-[#D7D0C1] py-4 mb-7">
              <div className="font-mono text-[11px] font-bold text-[#5C5852] uppercase tracking-wider mb-3">
                VERIFIED BENCHMARKS
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono">
                {project.details.benchmarkData.map((b, i) => (
                  <div key={i} className="rounded-xl border-2 border-[#1A1917] bg-white p-3 text-center">
                    <div className="text-[10px] text-[#5C5852] uppercase">{b.label}</div>
                    <div className="text-base font-bold text-[#1A1917] mt-0.5">{b.value}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-xs">
              <button
                onClick={() => {
                  onClose();
                  onOpenTerminal();
                }}
                data-cursor="QUERY"
                className="inline-flex items-center gap-2 rounded-xl border-2 border-[#1A1917] bg-[#2E5BFF] text-white px-5 py-2.5 font-bold uppercase shadow-[3px_3px_0px_#1A1917] hover:bg-[#FF5C35] transition-colors"
              >
                <span>Ask AI about {project.title}</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>

              <button
                onClick={onClose}
                className="font-bold uppercase text-[#5C5852] hover:text-[#1A1917]"
              >
                Close Case Study
              </button>
            </div>
          </div>
        ) : (
          ossItem && (
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono mb-4 pr-10">
                <span className="rounded-full border-2 border-[#1A1917] bg-[#B8F255] px-3 py-0.5 font-bold uppercase text-[11px]">
                  {ossItem.type}
                </span>
                <span className="rounded-full border border-[#1A1917] bg-white px-2.5 py-0.5 font-semibold text-[11px]">
                  {ossItem.tag}
                </span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1A1917] mb-2">
                {ossItem.repo}
              </h2>
              <div className="font-mono text-xs text-[#2E5BFF] font-bold uppercase tracking-wider mb-4">
                {ossItem.subtitle} {ossItem.stars && `• ${ossItem.stars}`}
              </div>

              <p className="font-sans text-base leading-relaxed text-[#5C5852] mb-6">
                {ossItem.description}
              </p>

              {ossItem.codeSnippet && (
                <div className="rounded-2xl border-2 border-[#1A1917] bg-[#1A1917] text-white p-4 font-mono text-xs sm:text-sm mb-6 overflow-x-auto">
                  <div className="text-white/50 text-[10px] border-b border-white/15 pb-1.5 mb-2 uppercase">
                    Source Inspection
                  </div>
                  <pre className="text-[#B8F255] leading-relaxed">{ossItem.codeSnippet}</pre>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6 font-mono text-xs">
                <div className="rounded-xl border-2 border-[#1A1917] bg-white p-3.5">
                  <div className="text-[10px] text-[#5C5852] uppercase">{ossItem.metadata.label1}</div>
                  <div className="font-bold text-[#1A1917] mt-1">{ossItem.metadata.value1}</div>
                </div>
                <div className="rounded-xl border-2 border-[#1A1917] bg-[#E9FCD4] p-3.5">
                  <div className="text-[10px] text-[#5C5852] uppercase">{ossItem.metadata.label2}</div>
                  <div className="font-bold text-[#1A1917] mt-1">{ossItem.metadata.value2}</div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-xs">
                <button
                  onClick={() => {
                    onClose();
                    onOpenTerminal();
                  }}
                  className="inline-flex items-center gap-2 rounded-xl border-2 border-[#1A1917] bg-[#1A1917] text-white px-5 py-2.5 font-bold uppercase shadow-[3px_3px_0px_#2E5BFF] hover:bg-[#2E5BFF] transition-colors"
                >
                  <span>Query Systems Details</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <button
                  onClick={onClose}
                  className="font-bold uppercase text-[#5C5852] hover:text-[#1A1917]"
                >
                  Close
                </button>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
}
