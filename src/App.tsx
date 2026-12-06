import { useEffect, useRef, useState } from 'react';
import { NAV_ITEMS } from './data/portfolio';
import { SystemBar } from './components/SystemBar';
import { HeroSection } from './components/HeroSection';
import { JourneySection } from './components/JourneySection';
import { ProjectsSection } from './components/ProjectsSection';
import { ExploringSection } from './components/ExploringSection';
import { BeyondCodeSection } from './components/BeyondCodeSection';
import { NextChapterSection } from './components/NextChapterSection';
import { ContactSection } from './components/ContactSection';
import { CrtBarrelFilterDefs, CrtGlassOverlay } from './components/CrtOverlay';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useSmoothScroll } from './hooks/useSmoothScroll';

export function App() {
  const reducedMotion = useReducedMotion();
  const playAwakening = !reducedMotion;
  const [awakened, setAwakened] = useState<boolean>(false);
  const [chromeVisible, setChromeVisible] = useState<boolean>(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const { smoothScrollTo } = useSmoothScroll(scrollContainerRef);

  // Ensure every page refresh starts cleanly at the top to play the awakening intro
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    scrollContainerRef.current?.scrollTo(0, 0);
  }, []);

  // Choreographed ~2.6s awakening timeline on every load / refresh
  useEffect(() => {
    if (reducedMotion) {
      setChromeVisible(true);
      setAwakened(true);
      return;
    }

    const chromeTimer = window.setTimeout(() => {
      setChromeVisible(true);
    }, 2050);

    const finishTimer = window.setTimeout(() => {
      setAwakened(true);
    }, 2650);

    return () => {
      window.clearTimeout(chromeTimer);
      window.clearTimeout(finishTimer);
    };
  }, [reducedMotion]);

  // Exact deterministic scroll-spy based on section top positions (works reliably even on tall sections like Projects)
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    let rafId = 0;

    const computeActiveSection = () => {
      rafId = 0;
      const scrollTop = container.scrollTop;
      const viewH = container.clientHeight;

      if (scrollTop < viewH * 0.35) {
        setActiveSection('');
        return;
      }

      // If scrolled all the way to the bottom, always highlight the final section (CONTACT)
      if (scrollTop + viewH >= container.scrollHeight - 24) {
        setActiveSection(NAV_ITEMS[NAV_ITEMS.length - 1].id);
        return;
      }

      const containerTop = container.getBoundingClientRect().top;
      const probeOffset = viewH * 0.3;
      let current = '';

      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const topRelativeToViewport = el.getBoundingClientRect().top - containerTop;
        if (topRelativeToViewport <= probeOffset) {
          current = item.id;
        } else {
          break;
        }
      }

      setActiveSection(current);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(computeActiveSection);
      }
    };

    computeActiveSection();
    container.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      container.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden bg-[#000000] text-[#FFFFFF]">
      {/* Hidden Single-Pass GPU Optical Fisheye Filter */}
      <CrtBarrelFilterDefs />

      {/* Accessible Skip Navigation */}
      <a
        href="#journey"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:border focus:border-[#FFFFFF] focus:bg-[#000000] focus:px-3 focus:py-2 focus:font-mono focus:text-xs focus:text-[#FFFFFF]"
      >
        Skip to content
      </a>

      {/* Navigation mounted outside #crt-barrel so click hitboxes stay 1:1 accurate */}
      <SystemBar
        activeSection={activeSection}
        visible={chromeVisible}
        scrollContainerRef={scrollContainerRef}
        onScrollTo={smoothScrollTo}
        onSelectSection={setActiveSection}
      />

      {/* Optically Curved CRT Display Stage */}
      <div className="crt-tube-stage relative h-full w-full overflow-hidden">
        <div
          ref={scrollContainerRef}
          id="crt-viewport-scroll"
          className="h-full w-full overflow-y-auto overflow-x-hidden"
        >
          <main>
            <HeroSection
              playAwakening={playAwakening}
              awakened={awakened}
              chromeVisible={chromeVisible}
            />
            <JourneySection />
            <ProjectsSection />
            <ExploringSection />
            <BeyondCodeSection />
            <NextChapterSection />
            <ContactSection />
          </main>
        </div>
      </div>

      {/* Static Physical Outer Curved Glass Reflections & Corner Vignette */}
      <CrtGlassOverlay />
    </div>
  );
}

export default App;
