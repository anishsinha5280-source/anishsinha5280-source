import { MotionConfig } from 'framer-motion';
import { CyberCanvasBackground } from './components/CyberCanvasBackground';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ToolkitSection } from './components/ToolkitSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ResearchLabSection } from './components/ResearchLabSection';
import { ActivitySection } from './components/ActivitySection';
import { ContactFooter } from './components/ContactFooter';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#080d17] text-[#f0f4fc]">
        <a
          href="#about"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[#c3f85c] focus:px-3 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-[#080d17]"
        >
          Skip to main content
        </a>

        <CyberCanvasBackground />
        <Navbar />

        <main>
          <HeroSection />
          <AboutSection />
          <ToolkitSection />
          <ProjectsSection />
          <ResearchLabSection />
          <ActivitySection />
        </main>

        <ContactFooter />
      </div>
    </MotionConfig>
  );
}

export default App;
