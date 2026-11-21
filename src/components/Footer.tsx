import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

interface FooterProps {
  onOpenTerminal: () => void;
}

export default function Footer({ onOpenTerminal }: FooterProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const email = 'suyogverma0057@gmail.com';

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(email).catch(() => {});
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  return (
    <footer id="contact" className="w-full pt-16 sm:pt-24 pb-12">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55 }}
          className="rounded-[28px] border-[3px] border-[#1A1917] bg-[#2E5BFF] text-white p-7 sm:p-12 shadow-[7px_7px_0px_#1A1917]"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border-2 border-[#1A1917] bg-[#FFE066] px-3.5 py-1 font-mono text-xs font-bold uppercase text-[#1A1917] shadow-[2px_2px_0px_#1A1917]">
            <span className="h-2 w-2 rounded-full bg-[#FF5C35]" />
            <span>INITIATE COLLABORATION</span>
          </div>

          <h2 className="font-display text-[clamp(2.4rem,6vw,5.2rem)] font-bold leading-[0.98] tracking-tight mb-8">
            Got a good{' '}
            <span className="inline-block rounded-2xl border-2 border-[#1A1917] bg-[#B8F255] px-3 py-0.5 text-[#1A1917] shadow-[4px_4px_0px_#1A1917] -rotate-1">
              problem?
            </span>{' '}
            Let&apos;s build.
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 border-t-2 border-dashed border-white/30 pt-8 items-end">
            <div className="lg:col-span-7 space-y-3 text-sm sm:text-base text-white/90">
              <p className="max-w-xl">
                Open to technical internships, research assistantships, AI system development, and
                open-source collaborations. Currently available for Summer &amp; Fall opportunities.
              </p>
              <div className="font-mono text-xs font-bold uppercase text-[#FFE066]">
                RESPONSE TIME: &lt; 24 HOURS
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col items-start lg:items-end gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={handleCopyEmail}
                  data-cursor="EMAIL"
                  className="inline-flex items-center gap-2 rounded-2xl border-2 border-[#1A1917] bg-white px-4 py-2.5 font-mono text-sm sm:text-base font-bold text-[#1A1917] shadow-[3px_3px_0px_#1A1917] hover:bg-[#FFE066] transition-colors"
                >
                  <span>{email}</span>
                  {copiedEmail ? (
                    <Check className="h-4 w-4 text-emerald-600" />
                  ) : (
                    <Copy className="h-4 w-4 text-[#5C5852]" />
                  )}
                </button>
              </div>
              {copiedEmail && (
                <span className="rounded-lg border border-[#1A1917] bg-[#B8F255] px-2.5 py-0.5 font-mono text-xs font-bold text-[#1A1917]">
                  ✓ Copied email to clipboard
                </span>
              )}

              <div className="flex flex-wrap items-center gap-3 font-mono text-xs font-bold uppercase">
                <a
                  href="https://github.com/commit-msuyog"
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="GITHUB"
                  className="rounded-xl border-2 border-[#1A1917] bg-[#FFFBF2] px-3.5 py-2 text-[#1A1917] shadow-[2px_2px_0px_#1A1917] hover:bg-[#B8F255] transition-colors"
                >
                  GitHub ↗
                </a>
                <a
                  href="https://www.linkedin.com/in/suyog01/"
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="LINKEDIN"
                  className="rounded-xl border-2 border-[#1A1917] bg-[#FFFBF2] px-3.5 py-2 text-[#1A1917] shadow-[2px_2px_0px_#1A1917] hover:bg-[#BDE0FE] transition-colors"
                >
                  LinkedIn ↗
                </a>
                <button
                  onClick={onOpenTerminal}
                  data-cursor="CHAT"
                  className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#1A1917] bg-[#FF5C35] px-3.5 py-2 text-white shadow-[2px_2px_0px_#1A1917] hover:bg-[#1A1917] transition-colors"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Talk to My AI</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-[11px] text-[#5C5852] uppercase">
          <div>© {new Date().getFullYear()} SUYOG VERMA. DESIGNED WITH ART DIRECTION &amp; CODE.</div>
          <div>BUILT ON LINUX • LATENCY OPTIMIZED • ZERO TRACKERS</div>
        </div>
      </div>
    </footer>
  );
}
