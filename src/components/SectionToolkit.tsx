import React from 'react';
import { motion } from 'motion/react';

const TOOLKIT_GROUPS = [
  {
    title: 'Languages',
    bg: 'bg-[#FFF8D6]',
    items: ['Python', 'C++', 'SQL'],
  },
  {
    title: 'AI & Machine Learning',
    bg: 'bg-[#F5F0FF]',
    items: [
      'Scikit-learn',
      'NumPy',
      'Pandas',
      'Natural Language Processing',
      'Machine Learning',
    ],
  },
  {
    title: 'Computer Vision',
    bg: 'bg-[#E6F4FF]',
    items: ['OpenCV', 'Ultralytics YOLO', 'MediaPipe', 'Face Recognition'],
  },
  {
    title: 'Tools & Frameworks',
    bg: 'bg-[#E9FCD4]',
    items: [
      'Streamlit',
      'FastAPI',
      'Git',
      'GitHub',
      'Linux',
      'WSL',
      'VS Code',
      'Jupyter Notebook',
      'SQL Server',
    ],
  },
];

export default function SectionToolkit() {
  return (
    <section id="toolkit" className="w-full border-b-2 border-[#1A1917] py-16 sm:py-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4"
        >
          <div>
            <div className="font-mono text-xs font-bold text-[#2E5BFF] tracking-wider uppercase mb-1">
              [04 // MY TOOLKIT]
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#1A1917] tracking-tight">
              What I actually work with.
            </h2>
          </div>

          <p className="max-w-md font-sans text-sm text-[#5C5852]">
            Focused on AI, machine learning, computer vision, Python, and problem-solving—no
            proficiency percentages or fluff.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TOOLKIT_GROUPS.map((group, idx) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className={`rounded-[24px] border-[2.5px] border-[#1A1917] ${group.bg} p-6 sm:p-7 shadow-[5px_5px_0px_#1A1917]`}
            >
              <h3 className="font-display text-xl font-bold text-[#1A1917] mb-4">
                {group.title}
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-xl border-2 border-[#1A1917] bg-white px-3.5 py-1.5 font-mono text-xs sm:text-[13px] font-bold text-[#1A1917] shadow-[2px_2px_0px_#1A1917] transition-transform hover:-translate-y-0.5"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
