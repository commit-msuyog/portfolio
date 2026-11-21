import React, { useEffect } from 'react';
import { X, ArrowUpRight } from 'lucide-react';

interface IndexArchiveModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectAnchor: (anchorId: string) => void;
  onOpenTerminal: () => void;
}

export default function IndexArchiveModal({
  isOpen,
  onClose,
  onSelectAnchor,
  onOpenTerminal,
}: IndexArchiveModalProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const archiveEntries = [
    {
      index: '01',
      title: 'CRAFT OVER CONVENTION',
      category: 'ENGINEERING INTENT & PHILOSOPHY',
      anchor: 'intent',
      status: 'VERIFIABLE CODE',
    },
    {
      index: '02.1',
      title: 'PREHIER: CANDIDATE VECTOR EMBEDDING PIPELINE',
      category: 'AI INTERVIEW & SCREENING',
      anchor: 'works',
      status: 'PRIVATE DEPLOYMENT',
    },
    {
      index: '02.2',
      title: 'INVESTIGATION SUPPORT SYSTEM (YOLOv8 + SORT)',
      category: 'COMPUTER VISION / OPENCV',
      anchor: 'works',
      status: '44.8 FPS PROTOTYPE',
    },
    {
      index: '02.3',
      title: 'CREDINSIGHT AI (XGBOOST + SHAP DECOMPOSITION)',
      category: 'EXPLAINABLE MACHINE LEARNING',
      anchor: 'works',
      status: 'AUC-ROC: 0.912',
    },
    {
      index: '03.1',
      title: 'NLOHMANN/JSON PULL REQUEST #FIX/PARSER-EDGE',
      category: 'OPEN SOURCE STEWARDSHIP',
      anchor: 'oss',
      status: 'MERGED UPSTREAM',
    },
    {
      index: '03.2',
      title: 'SOUP C++ SYSTEMS FRAMEWORK SOCKET ABSTRACTION',
      category: 'OPEN SOURCE STEWARDSHIP',
      anchor: 'oss',
      status: 'DETERMINISTIC MEMORY',
    },
    {
      index: '04',
      title: 'FULL CAPABILITY & TOOLKIT MATRIX',
      category: 'TECHNICAL ARTIFACTS',
      anchor: 'toolkit',
      status: '12 CORE TECHNOLOGIES',
    },
    {
      index: '05',
      title: 'INITIATE COLLABORATION & INQUIRY',
      category: 'DISPATCH',
      anchor: 'contact',
      status: '< 24H RESPONSE TIME',
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A1917]/65 p-3 sm:p-6 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="w-full max-w-5xl rounded-[26px] border-[3px] border-[#1A1917] bg-[#FFFBF2] text-[#1A1917] shadow-[8px_8px_0px_#1A1917] p-6 sm:p-10 my-auto relative"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b-2 border-dashed border-[#D7D0C1] pb-4 mb-6">
          <div>
            <div className="font-mono text-xs font-bold text-[#2E5BFF] uppercase tracking-wider">
              [MASTER ARCHIVE]
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1A1917]">
              Index &amp; System Directory
            </h2>
          </div>

          <button
            onClick={onClose}
            data-cursor="CLOSE"
            aria-label="Close directory"
            className="rounded-xl border-2 border-[#1A1917] bg-[#FFE066] p-2 text-[#1A1917] shadow-[2px_2px_0px_#1A1917] hover:bg-[#FF5C35] hover:text-white transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left font-mono text-xs border-collapse">
            <thead>
              <tr className="border-b-2 border-[#1A1917] text-[#5C5852] text-[10px] uppercase">
                <th className="py-2.5 pr-4">INDEX</th>
                <th className="py-2.5 px-4">SYSTEM / ARTIFACT</th>
                <th className="py-2.5 px-4 hidden md:table-cell">DOMAIN</th>
                <th className="py-2.5 px-4 hidden sm:table-cell">STATUS</th>
                <th className="py-2.5 pl-4 text-right">ACTION</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1A1917]/15">
              {archiveEntries.map((row) => (
                <tr
                  key={row.index}
                  onClick={() => {
                    onClose();
                    onSelectAnchor(row.anchor);
                  }}
                  data-cursor="GOTO"
                  className="hover:bg-[#FFE066]/45 cursor-pointer transition-colors group"
                >
                  <td className="py-3.5 pr-4 font-bold text-[#2E5BFF]">{row.index}</td>
                  <td className="py-3.5 px-4 font-bold text-[#1A1917] group-hover:text-[#2E5BFF]">
                    {row.title}
                  </td>
                  <td className="py-3.5 px-4 text-[#5C5852] hidden md:table-cell">
                    {row.category}
                  </td>
                  <td className="py-3.5 px-4 hidden sm:table-cell">
                    <span className="rounded-full border border-[#1A1917] bg-white px-2.5 py-0.5 text-[10px] uppercase font-bold">
                      {row.status}
                    </span>
                  </td>
                  <td className="py-3.5 pl-4 text-right">
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#1A1917] group-hover:text-[#2E5BFF]">
                      <span>JUMP</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8 pt-4 border-t-2 border-dashed border-[#D7D0C1] flex flex-wrap items-center justify-between gap-4 font-mono text-xs">
          <button
            onClick={() => {
              onClose();
              onOpenTerminal();
            }}
            data-cursor="CLI"
            className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#1A1917] bg-[#B8F255] px-4 py-2 font-bold text-[#1A1917] shadow-[2px_2px_0px_#1A1917] hover:bg-[#FFE066] uppercase"
          >
            <span>Open AI Terminal Query</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>

          <button
            onClick={onClose}
            className="text-[#5C5852] hover:text-[#1A1917] uppercase font-bold"
          >
            Close Directory
          </button>
        </div>
      </div>
    </div>
  );
}
