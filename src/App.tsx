import { useCallback, useEffect, useState } from 'react';
import { NAV_ITEMS } from './data/portfolio';
import { SystemBar } from './components/SystemBar';
import { HeroSection } from './components/HeroSection';
import { JourneySection } from './components/JourneySection';
import { ProjectsSection } from './components/ProjectsSection';
import { ExploringSection } from './components/ExploringSection';
import { BeyondCodeSection } from './components/BeyondCodeSection';
import { NextChapterSection } from './components/NextChapterSection';
import { ContactSection } from './components/ContactSection';
import { useReducedMotion } from './hooks/useReducedMotion';

const SESSION_KEY = 'portfolio_awakened';

function readAlreadyAwakened(): boolean {
  try {
    return window.sessionStorage.getItem(SESSION_KEY) === '1';
  } catch {
    return false;
  }
}

function markAwakenedInSession(): void {
  try {
    window.sessionStorage.setItem(SESSION_KEY, '1');
  } catch {
    // Ignore storage errors in restricted browsing contexts
  }
}

export function App() {
  const reducedMotion = useReducedMotion();
  const [playAwakening] = useState<boolean>(() => !readAlreadyAwakened());
  const [awakened, setAwakened] = useState<boolean>(() => !playAwakening);
  const [chromeVisible, setChromeVisible] = useState<boolean>(() => !playAwakening);
  const [activeSection, setActiveSection] = useState<string>('');

  const completeAwakening = useCallback(() => {
    setChromeVisible(true);
    setAwakened(true);
    markAwakenedInSession();
  }, []);

  // Choreographed ~2.6s awakening timeline (auto-completes cleanly & remembers per session)
  useEffect(() => {
    if (reducedMotion || !playAwakening) {
      completeAwakening();
      return;
    }

    const chromeTimer = window.setTimeout(() => {
      setChromeVisible(true);
    }, 2050);

    const finishTimer = window.setTimeout(() => {
      setAwakened(true);
      markAwakenedInSession();
    }, 2650);

    return () => {
      window.clearTimeout(chromeTimer);
      window.clearTimeout(finishTimer);
    };
  }, [completeAwakening, playAwakening, reducedMotion]);

  // Section scroll-spy
  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null,
    );

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -52% 0px',
        threshold: [0.05, 0.25, 0.5],
      },
    );

    sections.forEach((sec) => observer.observe(sec));

    const onScrollTopReset = () => {
      if (window.scrollY < window.innerHeight * 0.35) {
        setActiveSection('');
      }
    };
    window.addEventListener('scroll', onScrollTopReset, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScrollTopReset);
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#030303] text-[#F5F5F5]">
      {/* Accessible Skip Navigation */}
      <a
        href="#journey"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:border focus:border-[#F5F5F5] focus:bg-[#030303] focus:px-3 focus:py-2 focus:font-mono focus:text-xs focus:text-[#F5F5F5]"
      >
        Skip to content
      </a>

      <SystemBar activeSection={activeSection} visible={chromeVisible} />

      <main>
        <HeroSection
          playAwakening={playAwakening}
          awakened={awakened}
          chromeVisible={chromeVisible}
          onSkipAwakening={completeAwakening}
        />
        <JourneySection />
        <ProjectsSection />
        <ExploringSection />
        <BeyondCodeSection />
        <NextChapterSection />
        <ContactSection />
      </main>
    </div>
  );
}

export default App;
