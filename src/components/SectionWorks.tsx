import React, { useState } from 'react';
import { ArrowUpRight, ChevronDown, ChevronUp } from 'lucide-react';
import { motion } from 'motion/react';
import { ProjectItem } from '../types';

interface SectionWorksProps {
  onSelectProject: (project: ProjectItem) => void;
}

const PROJECTS: (ProjectItem & { badgeBg: string; cardBg: string })[] = [
  {
    id: 'vently',
    tag: 'CURRENT BUILD',
    category: 'AUTOMATION PLATFORM',
    year: '2026',
    title: 'Vently',
    badgeBg: 'bg-[#B8F255]',
    cardBg: 'bg-[#FFF8D6]',
    summary:
      'A job application automation platform built to take the repetitive manual friction out of applying and tracking roles.',
    architecture: {
      stack1: 'Python / Automation',
      stack2: 'Workflow Engine',
      stack3: 'APIs',
    },
    status: 'Active Development',
    figNumber: '01',
    figTitle: 'APPLICATION WORKFLOW',
    figMetric: 'CURRENT PROJECT',
    details: {
      problem:
        'Job seekers spend hours re-typing the exact same profile details across dozens of application portals instead of preparing for interviews.',
      solution:
        'Built a structured automation workflow that centralizes candidate profile data, streamlines repetitive form steps, and tracks application status in one place.',
      technicalHighlights: [
        'Centralized profile schema designed to map cleanly across varied application forms.',
        'Resilient multi-step state tracking with clear user visibility and error recovery.',
        'Built around practical problem-solving to cut out tedious manual work.',
      ],
      benchmarkData: [
        { label: 'Focus', value: 'Automation' },
        { label: 'Stage', value: 'Active Build' },
        { label: 'Core', value: 'Python' },
      ],
    },
  },
  {
    id: 'prehier',
    tag: 'AI SCREENING',
    category: 'AI & NLP',
    year: '2025',
    title: 'PreHier',
    badgeBg: 'bg-[#D8C7FF]',
    cardBg: 'bg-white',
    summary:
      'AI-powered pre-hire screening that replaces brittle keyword matching with structured candidate evaluation and transparent reasoning.',
    architecture: {
      stack1: 'Python / FastAPI',
      stack2: 'NLP & Embeddings',
      stack3: 'Structured Rubrics',
    },
    status: 'Completed Prototype',
    figNumber: '02',
    figTitle: 'SEMANTIC EVALUATION',
    figMetric: 'AI PIPELINE',
    details: {
      problem:
        'Traditional ATS filters rely on rigid keyword matching that overlooks strong candidates with non-standard resumes.',
      solution:
        'Built an evaluation pipeline using semantic embeddings and explicit role rubrics so reviewers see clear reasoning behind every candidate match.',
      technicalHighlights: [
        'Semantic resume-to-role alignment instead of pure keyword counting.',
        'Structured rubric output so human reviewers stay in control of decisions.',
        'FastAPI backend paired with a clean interactive evaluation flow.',
      ],
      benchmarkData: [
        { label: 'Focus', value: 'Pre-Hire AI' },
        { label: 'Backend', value: 'FastAPI' },
        { label: 'Domain', value: 'NLP' },
      ],
    },
  },
  {
    id: 'investigation',
    tag: 'COMPUTER VISION',
    category: 'OPENCV / YOLO',
    year: '2024',
    title: 'Investigation Support System',
    badgeBg: 'bg-[#BDE0FE]',
    cardBg: 'bg-white',
    summary:
      'Automated video surveillance triage and object tracking tool built with OpenCV and Ultralytics YOLO to speed up footage review.',
    architecture: {
      stack1: 'Python / OpenCV',
      stack2: 'Ultralytics YOLO',
      stack3: 'Object Tracking',
    },
    status: 'Prototype',
    figNumber: '03',
    figTitle: 'VIDEO TRIAGE',
    figMetric: 'COMPUTER VISION',
    details: {
      problem:
        'Reviewing hours of raw surveillance footage manually is slow and error-prone.',
      solution:
        'Decoupled frame ingestion, YOLO object detection, and multi-object tracking across worker threads to flag activity timestamps automatically.',
      technicalHighlights: [
        'Multithreaded frame queue to prevent I/O bottlenecks during video triage.',
        'Object detection and tracking across sequential video frames.',
        'Timestamped event logging for fast manual verification.',
      ],
      benchmarkData: [
        { label: 'Domain', value: 'Computer Vision' },
        { label: 'Detection', value: 'Ultralytics YOLO' },
        { label: 'Tooling', value: 'OpenCV' },
      ],
    },
  },
  {
    id: 'credinsight',
    tag: 'EXPLAINABLE AI',
    category: 'MACHINE LEARNING / SHAP',
    year: '2024',
    title: 'CredInsight AI',
    badgeBg: 'bg-[#FFD1DC]',
    cardBg: 'bg-white',
    summary:
      'Transparent credit-risk classification pairing Scikit-learn / XGBoost with SHAP feature attributions so every risk score can be audited.',
    architecture: {
      stack1: 'Scikit-learn / Pandas',
      stack2: 'XGBoost',
      stack3: 'SHAP Explainability',
    },
    status: 'ML Project',
    figNumber: '04',
    figTitle: 'EXPLAINABLE RISK',
    figMetric: 'ML + SHAP',
    details: {
      problem:
        'Black-box credit scoring models make it hard for reviewers or applicants to understand what drove a decision.',
      solution:
        'Integrated SHAP with tree-based ML models to break down every credit-risk prediction into clear, human-readable feature contributions.',
      technicalHighlights: [
        'Per-prediction feature attribution showing positive and negative risk drivers.',
        'Feature validation and preprocessing pipeline on tabular financial data.',
        'Designed around auditability and transparent decision summaries.',
      ],
      benchmarkData: [
        { label: 'Domain', value: 'Explainable AI' },
        { label: 'Libraries', value: 'Scikit-learn' },
        { label: 'Attribution', value: 'SHAP' },
      ],
    },
  },
];

export default function SectionWorks({ onSelectProject }: SectionWorksProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <section id="works" className="w-full border-b-2 border-[#1A1917] py-16 sm:py-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <div className="font-mono text-xs font-bold text-[#2E5BFF] tracking-wider uppercase mb-1">
            [02 // SELECTED PROJECTS]
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#1A1917] tracking-tight">
            Things I&apos;ve built.
          </h2>
          <p className="mt-2 font-sans text-sm text-[#5C5852]">
            Click any project card to expand how it works.
          </p>
        </motion.div>

        {/* Clean 2x2 Grid — all 4 projects visible without horizontal scrolling */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          {PROJECTS.map((project, idx) => {
            const isExpanded = expandedId === project.id;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, delay: (idx % 2) * 0.08 }}
                onClick={() => setExpandedId(isExpanded ? null : project.id)}
                data-cursor={isExpanded ? 'COLLAPSE' : 'EXPAND'}
                className={`rounded-[24px] border-[2.5px] border-[#1A1917] ${project.cardBg} p-6 sm:p-7 shadow-[5px_5px_0px_#1A1917] cursor-pointer flex flex-col justify-between transition-transform hover:-translate-y-1`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4 font-mono text-xs">
                    <span
                      className={`rounded-full border-2 border-[#1A1917] ${project.badgeBg} px-3 py-0.5 font-bold text-[11px]`}
                    >
                      {project.tag}
                    </span>
                    <span className="font-bold text-[#5C5852]">{project.year}</span>
                  </div>

                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#1A1917]">
                      {project.title}
                    </h3>
                    <span className="mt-1 rounded-full border border-[#1A1917] bg-[#FFFBF2] p-1">
                      {isExpanded ? (
                        <ChevronUp className="h-4 w-4" />
                      ) : (
                        <ChevronDown className="h-4 w-4" />
                      )}
                    </span>
                  </div>

                  <p className="font-sans text-sm sm:text-base text-[#5C5852] leading-relaxed mb-4">
                    {project.summary}
                  </p>

                  <div className="flex flex-wrap gap-1.5 font-mono text-[11px] mb-4">
                    <span className="rounded-lg border border-[#1A1917] bg-[#FFFBF2] px-2.5 py-1 font-semibold">
                      {project.architecture.stack1}
                    </span>
                    <span className="rounded-lg border border-[#1A1917] bg-[#FFFBF2] px-2.5 py-1 font-semibold">
                      {project.architecture.stack2}
                    </span>
                    <span className="rounded-lg border border-[#1A1917] bg-[#FFFBF2] px-2.5 py-1 font-semibold">
                      {project.architecture.stack3}
                    </span>
                  </div>

                  {isExpanded && (
                    <div className="mt-3 pt-4 border-t-2 border-dashed border-[#D7D0C1] space-y-3 text-sm">
                      <div>
                        <div className="font-mono text-[10px] font-bold uppercase text-[#2E5BFF] mb-1">
                          HOW IT WORKS
                        </div>
                        <p className="text-[#1A1917] text-xs sm:text-sm leading-relaxed">
                          {project.details.solution}
                        </p>
                      </div>
                      <ul className="space-y-1.5 text-xs text-[#5C5852]">
                        {project.details.technicalHighlights.map((hl, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-[#FF5C35] font-bold">•</span>
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="mt-4 pt-3 border-t border-[#1A1917]/15 flex items-center justify-between font-mono text-xs">
                  <span className="text-[#5C5852]">{project.status}</span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectProject(project);
                    }}
                    data-cursor="OPEN"
                    className="inline-flex items-center gap-1 font-bold text-[#2E5BFF] hover:underline"
                  >
                    <span>Full Details</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
