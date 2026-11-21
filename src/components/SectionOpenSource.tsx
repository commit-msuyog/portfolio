import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, GitPullRequest } from 'lucide-react';
import { motion } from 'motion/react';
import { OpenSourceItem } from '../types';

interface SectionOpenSourceProps {
  onInspectItem: (item: OpenSourceItem) => void;
}

export default function SectionOpenSource({ onInspectItem }: SectionOpenSourceProps) {
  const [copiedDiff, setCopiedDiff] = useState(false);

  const ossItems: Record<string, OpenSourceItem> = {
    nlohmann: {
      id: 'nlohmann',
      type: 'MERGED PR #5782',
      tag: 'C++ / MSVC INTRINSICS',
      repo: 'nlohmann/json',
      stars: 'Issue #5780',
      subtitle: 'JSON for Modern C++',
      description:
        'Implemented MSVC intrinsics for 64×64-bit multiplication in detail::full_multiplication() (include/nlohmann/detail/bit_ops.hpp), adding x64 (_umul128) and ARM64 (__umulh) branches with unit tests covering 0, 1, UINT64_MAX, and 2^32 boundaries.',
      codeSnippet: `// include/nlohmann/detail/bit_ops.hpp (#5782)
#elif defined(_MSC_VER) && (defined(_M_X64) || defined(_M_ARM64))
  // Use _umul128 on x64 and __umulh on ARM64
  // instead of four 32-bit partial products`,
      metadata: {
        label1: 'PR STATUS',
        value1: 'Merged into Release 3.13.0 milestone',
        label2: 'SCOPE',
        value2: 'MSVC x64/ARM64 intrinsics + unit test coverage',
      },
      linkText: 'View Issue #5780 on GitHub',
    },
    soup: {
      id: 'soup',
      type: 'MERGED PR #1604',
      tag: 'PYTHON / ML CLI',
      repo: 'MakazhanAlpamys/Soup',
      stars: 'Issue #1598',
      subtitle: 'Soup CLI — LLM Training & Data Tooling',
      description:
        'Fixed `soup data inspect` so relative image paths are resolved against the dataset file directory (or `--image-dir`) via the shared `_resolve_media_entries()` helper—matching training behavior instead of checking relative to the current working directory.',
      codeSnippet: `# commands/data.py (#1604)
# Resolve relative image paths against data file parent / --image-dir
# using shared _resolve_media_entries(rows, key, media_dir)`,
      metadata: {
        label1: 'PR STATUS',
        value1: 'Merged (commit b4b10848, closes #1598)',
        label2: 'IMPACT',
        value2: 'Unified vision dataset path validation across inspect & train',
      },
      linkText: 'View Issue #1598 on GitHub',
    },
  };

  const handleCopy = (text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedDiff(true);
    setTimeout(() => setCopiedDiff(false), 2000);
  };

  return (
    <section id="oss" className="w-full border-b-2 border-[#1A1917] bg-[#E9FCD4]/55 py-16 sm:py-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <div className="font-mono text-xs font-bold text-[#2E5BFF] tracking-wider uppercase mb-1">
              [03 // VERIFIED OPEN SOURCE]
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#1A1917] tracking-tight">
              Merged pull requests.
            </h2>
          </div>

          <a
            href="https://github.com/search?q=author:commit-msuyog+is:pr+is:merged+-user:commit-msuyog&type=pullrequests"
            target="_blank"
            rel="noreferrer"
            data-cursor="GITHUB"
            className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#1A1917] bg-white px-4 py-2 font-mono text-xs font-bold shadow-[3px_3px_0px_#1A1917] hover:bg-[#FFE066] transition-colors self-start md:self-auto"
          >
            <span>View All Merged PRs on GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Card 1: nlohmann/json #5782 */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="rounded-[24px] border-[2.5px] border-[#1A1917] bg-white p-6 sm:p-8 shadow-[5px_5px_0px_#1A1917] flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between text-xs font-mono mb-4">
                <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#1A1917] bg-[#B8F255] px-3 py-0.5 font-bold text-[#1A1917] text-[11px]">
                  <GitPullRequest className="h-3.5 w-3.5" />
                  MERGED PR #5782
                </span>
                <span className="rounded-lg border border-[#1A1917] bg-[#F3EFE4] px-2.5 py-0.5 font-bold text-[11px]">
                  C++ / MSVC
                </span>
              </div>

              <div className="flex items-baseline justify-between mb-3">
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#1A1917]">
                  nlohmann/json
                </h3>
                <span className="font-mono text-xs rounded-full border border-[#1A1917] bg-[#FFE066] px-2.5 py-0.5 font-bold">
                  Issue #5780
                </span>
              </div>

              <p className="font-sans text-sm text-[#5C5852] leading-relaxed mb-6">
                {ossItems.nlohmann.description}
              </p>

              <div className="relative mb-6 rounded-2xl border-2 border-[#1A1917] bg-[#1A1917] p-4 font-mono text-xs text-white overflow-x-auto">
                <div className="flex items-center justify-between text-[10px] text-white/60 border-b border-white/15 pb-2 mb-2">
                  <span>include/nlohmann/detail/bit_ops.hpp</span>
                  <button
                    onClick={() => handleCopy(ossItems.nlohmann.codeSnippet || '')}
                    data-cursor="COPY"
                    className="flex items-center gap-1 rounded border border-white/20 px-2 py-0.5 text-white/80 hover:bg-white/10"
                  >
                    {copiedDiff ? <Check className="h-3 w-3 text-[#B8F255]" /> : <Copy className="h-3 w-3" />}
                    <span>{copiedDiff ? 'COPIED' : 'COPY'}</span>
                  </button>
                </div>
                <pre className="text-[#B8F255] text-[11px] leading-relaxed whitespace-pre-wrap">
                  {ossItems.nlohmann.codeSnippet}
                </pre>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t-2 border-dashed border-[#D7D0C1] pt-4 text-xs font-mono">
              <a
                href="https://github.com/nlohmann/json/issues/5780"
                target="_blank"
                rel="noreferrer"
                className="font-bold text-[#2E5BFF] hover:underline"
              >
                github.com/nlohmann/json/issues/5780 ↗
              </a>
              <button
                onClick={() => onInspectItem(ossItems.nlohmann)}
                data-cursor="INSPECT"
                className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#1A1917] bg-[#2E5BFF] px-3.5 py-2 font-bold text-white shadow-[2px_2px_0px_#1A1917]"
              >
                <span>Details</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>

          {/* Card 2: MakazhanAlpamys/Soup #1604 */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="rounded-[24px] border-[2.5px] border-[#1A1917] bg-white p-6 sm:p-8 shadow-[5px_5px_0px_#1A1917] flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between text-xs font-mono mb-4">
                <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#1A1917] bg-[#BDE0FE] px-3 py-0.5 font-bold text-[#1A1917] text-[11px]">
                  <GitPullRequest className="h-3.5 w-3.5" />
                  MERGED PR #1604
                </span>
                <span className="rounded-lg border border-[#1A1917] bg-[#F3EFE4] px-2.5 py-0.5 font-bold text-[11px]">
                  PYTHON / CLI
                </span>
              </div>

              <div className="flex items-baseline justify-between mb-3">
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#1A1917]">
                  MakazhanAlpamys/Soup
                </h3>
                <span className="font-mono text-xs rounded-full border border-[#1A1917] bg-[#FFE066] px-2.5 py-0.5 font-bold">
                  Issue #1598
                </span>
              </div>

              <p className="font-sans text-sm text-[#5C5852] leading-relaxed mb-6">
                {ossItems.soup.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6 font-mono text-xs">
                <div className="rounded-2xl border-2 border-[#1A1917] bg-[#FFFBF2] p-4 shadow-[2px_2px_0px_#1A1917]">
                  <span className="text-[10px] text-[#5C5852] uppercase block mb-1">MODULE:</span>
                  <span className="font-bold text-[#1A1917] text-sm block leading-snug">
                    commands/data.py
                  </span>
                  <span className="text-[11px] text-[#2E5BFF] font-bold block mt-1">
                    --image-dir support
                  </span>
                </div>

                <div className="rounded-2xl border-2 border-[#1A1917] bg-[#FFFBF2] p-4 shadow-[2px_2px_0px_#1A1917]">
                  <span className="text-[10px] text-[#5C5852] uppercase block mb-1">COMMIT:</span>
                  <span className="font-bold text-[#1A1917] text-sm block leading-snug">
                    b4b10848
                  </span>
                  <span className="text-[11px] text-emerald-700 font-bold block mt-1">
                    Merged upstream
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t-2 border-dashed border-[#D7D0C1] pt-4 text-xs font-mono">
              <a
                href="https://github.com/MakazhanAlpamys/Soup/issues/1598"
                target="_blank"
                rel="noreferrer"
                className="font-bold text-[#2E5BFF] hover:underline"
              >
                github.com/MakazhanAlpamys/Soup/issues/1598 ↗
              </a>
              <button
                onClick={() => onInspectItem(ossItems.soup)}
                data-cursor="INSPECT"
                className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#1A1917] bg-[#1A1917] px-3.5 py-2 font-bold text-white shadow-[2px_2px_0px_#2E5BFF]"
              >
                <span>Details</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
