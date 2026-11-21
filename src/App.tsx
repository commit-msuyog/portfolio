import React, { useState } from 'react';
import { MotionConfig } from 'motion/react';
import Header from './components/Header';
import Hero from './components/Hero';
import SectionIntent from './components/SectionIntent';
import SectionWorks from './components/SectionWorks';
import SectionOpenSource from './components/SectionOpenSource';
import SectionToolkit from './components/SectionToolkit';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import TerminalModal from './components/TerminalModal';
import ProjectDetailModal from './components/ProjectDetailModal';
import IndexArchiveModal from './components/IndexArchiveModal';
import { ProjectItem, OpenSourceItem } from './types';
import ButterflyTrail from './components/ButterflyTrail';
import Preloader from './components/Preloader';

export default function App() {
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [isArchiveOpen, setIsArchiveOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedOssItem, setSelectedOssItem] = useState<OpenSourceItem | null>(null);

  const handleSelectAnchor = (anchorId: string) => {
    const el = document.getElementById(anchorId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen text-[#1A1917] selection:bg-[#FFE066] selection:text-[#1A1917] relative pb-24 md:pb-0">
        <Preloader />
        <CustomCursor />
        <ButterflyTrail />

        {/* Concise Header */}
        <Header
          onOpenTerminal={() => setIsTerminalOpen(true)}
          onOpenArchive={() => setIsArchiveOpen(true)}
        />

        {/* Hero Section */}
        <Hero onOpenTerminal={() => setIsTerminalOpen(true)} />

        {/* Section 01: Who I Am */}
        <div id="intent">
          <SectionIntent />
        </div>

        {/* Section 02: Selected Projects (2x2 Grid) */}
        <SectionWorks
          onSelectProject={(project) => {
            setSelectedProject(project);
            setSelectedOssItem(null);
          }}
        />

        {/* Section 03: Verified Open Source PRs */}
        <SectionOpenSource
          onInspectItem={(item) => {
            setSelectedOssItem(item);
            setSelectedProject(null);
          }}
        />

        {/* Section 04: My Toolkit */}
        <SectionToolkit />

        {/* Footer */}
        <Footer onOpenTerminal={() => setIsTerminalOpen(true)} />

        {/* Talk to My AI Modal */}
        <TerminalModal
          isOpen={isTerminalOpen}
          onClose={() => setIsTerminalOpen(false)}
        />

        {/* Detailed Case Study Modal */}
        <ProjectDetailModal
          project={selectedProject}
          ossItem={selectedOssItem}
          onClose={() => {
            setSelectedProject(null);
            setSelectedOssItem(null);
          }}
          onOpenTerminal={() => {
            setSelectedProject(null);
            setSelectedOssItem(null);
            setIsTerminalOpen(true);
          }}
        />

        {/* Index Directory Modal */}
        <IndexArchiveModal
          isOpen={isArchiveOpen}
          onClose={() => setIsArchiveOpen(false)}
          onSelectAnchor={handleSelectAnchor}
          onOpenTerminal={() => {
            setIsArchiveOpen(false);
            setIsTerminalOpen(true);
          }}
        />
      </div>
    </MotionConfig>
  );
}
