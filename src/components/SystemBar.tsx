import { useEffect, useState, type RefObject } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/portfolio';

interface SystemBarProps {
  activeSection: string;
  visible: boolean;
  scrollContainerRef: RefObject<HTMLDivElement | null>;
  onScrollTo: (top: number) => void;
  onSelectSection: (id: string) => void;
}

export function SystemBar({
  activeSection,
  visible,
  scrollContainerRef,
  onScrollTo,
  onSelectSection,
}: SystemBarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const y = container.scrollTop;
      setScrolled(y > 36);
      const maxScroll = container.scrollHeight - container.clientHeight;
      setScrollProgress(maxScroll > 0 ? Math.min(1, y / maxScroll) : 0);
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    container.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      container.removeEventListener('scroll', onScroll);
    };
  }, [scrollContainerRef]);

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    onSelectSection(id);
    const container = scrollContainerRef.current;
    const target = document.getElementById(id);
    if (container && target) {
      const containerRect = container.getBoundingClientRect();
      const targetRect = target.getBoundingClientRect();
      const nextTop = container.scrollTop + (targetRect.top - containerRect.top);
      onScrollTo(Math.max(0, nextTop));
    } else {
      target?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-700 ${
        visible
          ? 'translate-y-0 opacity-100'
          : 'pointer-events-none -translate-y-2 opacity-0'
      } ${
        scrolled || mobileMenuOpen
          ? 'border-b border-white/25 bg-[#000000]/96'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-end px-5 sm:px-8 md:justify-center lg:px-12">
        {/* Centered Minimal High-Contrast Navigation (1:1 accurate hitboxes) */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-3 md:flex lg:gap-5"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`cursor-pointer px-3 py-2 font-mono text-[11px] tracking-[0.22em] text-[#FFFFFF] transition-all ${
                  isActive
                    ? 'glow-label underline decoration-white underline-offset-8'
                    : 'hover:glow-label'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((v) => !v)}
          className="flex h-9 w-9 cursor-pointer items-center justify-center text-[#FFFFFF] transition-colors md:hidden"
          aria-label={
            mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
          }
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? (
            <X className="h-4 w-4" />
          ) : (
            <Menu className="h-4 w-4" />
          )}
        </button>
      </div>

      {/* Luminous White Scroll Depth Hairline */}
      <div aria-hidden="true" className="h-px w-full bg-transparent">
        <div
          className="h-px bg-[#FFFFFF]/70 shadow-[0_0_10px_rgba(255,255,255,0.75)] transition-[width] duration-150"
          style={{ width: `${scrollProgress * 100}%` }}
        />
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-white/25 bg-[#000000] px-5 py-4 md:hidden"
        >
          <div className="flex flex-col">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`cursor-pointer border-b border-white/20 py-3.5 text-left font-mono text-xs tracking-[0.22em] text-[#FFFFFF] last:border-b-0 ${
                    isActive ? 'glow-label underline underline-offset-4' : ''
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
