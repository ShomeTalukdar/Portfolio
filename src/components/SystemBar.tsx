import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/portfolio';

interface SystemBarProps {
  activeSection: string;
  visible: boolean;
}

export function SystemBar({ activeSection, visible }: SystemBarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 36);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(1, y / docHeight) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-700 ${
        visible
          ? 'translate-y-0 opacity-100'
          : 'pointer-events-none -translate-y-2 opacity-0'
      } ${
        scrolled || mobileMenuOpen
          ? 'border-b border-[#181818] bg-[#030303]/90 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-12 max-w-[1440px] items-center justify-end px-5 sm:px-8 md:justify-center lg:px-12">
        {/* Centered Minimal Monochromatic Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:gap-9 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`font-mono text-[10px] tracking-[0.22em] transition-colors ${
                  isActive
                    ? 'text-[#FFFFFF] glow-label'
                    : 'text-[#6A6A6A] hover:text-[#DCDCDC]'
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
          className="flex h-7 w-7 items-center justify-center text-[#A8A8A8] transition-colors hover:text-[#FFFFFF] md:hidden"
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

      {/* Subtle Monochrome Scroll Depth Line */}
      <div aria-hidden="true" className="h-px w-full bg-transparent">
        <div
          className="h-px bg-[#FFFFFF]/35 shadow-[0_0_8px_rgba(255,255,255,0.45)] transition-[width] duration-150"
          style={{ width: `${scrollProgress * 100}%` }}
        />
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#161616] bg-[#030303]/98 px-5 py-4 md:hidden"
        >
          <div className="flex flex-col">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`border-b border-[#121212] py-3 text-left font-mono text-xs tracking-[0.22em] last:border-b-0 ${
                    isActive ? 'text-[#FFFFFF]' : 'text-[#787878]'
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
