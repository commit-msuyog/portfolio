import React from 'react';
import { motion } from 'motion/react';

export default function SectionIntent() {
  return (
    <section className="w-full border-b-2 border-[#1A1917] py-14 sm:py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
        >
          {/* Left: Who I Am Header Card */}
          <div className="lg:col-span-4 rounded-[22px] border-2 border-[#1A1917] bg-[#FFF8D6] p-6 sm:p-7 shadow-[5px_5px_0px_#1A1917] flex flex-col justify-between">
            <div>
              <div className="font-mono text-xs font-bold text-[#2E5BFF] tracking-wider uppercase mb-2">
                [01 // WHO I AM]
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1A1917] leading-tight">
                Learn by building, break things, figure it out.
              </h2>
            </div>

            <div className="mt-6 space-y-2.5 border-t-2 border-dashed border-[#D7D0C1] pt-5 font-mono text-xs">
              <div className="flex justify-between gap-2">
                <span className="text-[#5C5852]">MAJOR:</span>
                <span className="font-bold text-[#1A1917]">CS (AI Specialization)</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#5C5852]">CORE:</span>
                <span className="font-bold text-[#1A1917]">Python, AI/ML &amp; CV</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#5C5852]">MODE:</span>
                <span className="font-bold text-[#1A1917]">Experimenting &amp; OSS</span>
              </div>
            </div>
          </div>

          {/* Right: Casual, Authentic Mindset */}
          <div className="lg:col-span-8 rounded-[22px] border-2 border-[#1A1917] bg-white p-6 sm:p-8 shadow-[5px_5px_0px_#1A1917] flex flex-col justify-between gap-6">
            <div className="space-y-4 text-sm sm:text-base leading-relaxed text-[#5C5852]">
              <p>
                I&apos;m a Computer Science student specializing in Artificial Intelligence, and
                honestly my favorite way to learn anything is to jump straight into building it. If
                something sounds interesting—or if a repetitive task starts annoying me—I&apos;ll
                usually spin up a Python script or prototype just to see how it actually works under
                the hood.
              </p>
              <p>
                Along the way, I enjoy digging into open-source repositories, tracking down tricky
                edge cases, and shipping fixes that other developers rely on. And when I&apos;m
                putting together my own space on the web, I like keeping it playful—so the dancing
                cat cursor and butterflies are staying right where they are.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
              <div className="rounded-xl border-2 border-[#1A1917] bg-[#E9FCD4] p-3.5">
                <span className="font-bold text-[#1A1917] block">Experiment</span>
                <span className="text-[#5C5852] font-sans">Test ideas fast and learn from what breaks.</span>
              </div>
              <div className="rounded-xl border-2 border-[#1A1917] bg-[#BDE0FE] p-3.5">
                <span className="font-bold text-[#1A1917] block">Solve Problems</span>
                <span className="text-[#5C5852] font-sans">Build practical AI &amp; automation tools.</span>
              </div>
              <div className="rounded-xl border-2 border-[#1A1917] bg-[#FFD1DC] p-3.5">
                <span className="font-bold text-[#1A1917] block">Contribute</span>
                <span className="text-[#5C5852] font-sans">Give back through open-source PRs.</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
