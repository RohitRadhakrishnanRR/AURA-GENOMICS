import React, { useState, useEffect } from 'react';
import { Dna, Sliders, Menu, X, ChevronRight, Cpu } from 'lucide-react';

interface NavbarProps {
  onOpenSandbox: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenSandbox }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    const performScroll = () => {
      if (href === '#') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const targetElement = document.querySelector(href);
      if (targetElement) {
        const navbarHeight = 80;
        const elementPosition = targetElement.getBoundingClientRect().top + window.scrollY;
        const offsetPosition = elementPosition - navbarHeight;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth',
        });
      }
    };

    // Small delay ensures mobile menu overlay closing animation does not interrupt scroll momentum
    setTimeout(performScroll, 50);
  };

  const navLinks = [
    { name: 'Innovation', href: '#innovation' },
    { name: 'Pipeline', href: '#pipeline' },
    { name: 'Capabilities', href: '#capabilities' },
    { name: 'Impact', href: '#impact' },
    { name: 'Research', href: '#research' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'py-2.5 bg-slate-950/90 backdrop-blur-2xl border-b border-white/15 shadow-[0_10px_30px_rgba(0,0,0,0.5)]'
          : 'py-4 bg-slate-950/80 backdrop-blur-xl border-b border-white/10 shadow-md'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => handleSmoothScroll(e, '#')}
            className="flex items-center gap-2.5 group shrink-0"
          >
            <div className="relative flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400/30 to-emerald-400/20 border border-cyan-400/50 group-hover:border-cyan-300 transition-all duration-300 shadow-sm">
              <Dna className="w-4 h-4 text-cyan-300 group-hover:rotate-45 transition-transform duration-500" />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-display font-extrabold tracking-tight text-white leading-none flex items-center gap-1">
                AURA<span className="text-cyan-300">.GENOMICS</span>
              </span>
              <span className="text-[9px] font-mono tracking-widest text-slate-300 uppercase font-semibold mt-1">
                SYNTHETIC MOLECULAR PLATFORM
              </span>
            </div>
          </a>

          {/* Nav Links Pill Container — Smooth Scroll Handlers */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-900/90 px-3 py-1 rounded-full border border-white/20 shadow-inner shrink-0">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleSmoothScroll(e, link.href)}
                className="px-3.5 py-1 text-xs font-semibold text-slate-100 hover:text-cyan-300 transition-colors rounded-full hover:bg-white/10 whitespace-nowrap"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right Action CTAs */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            {/* Live Node Indicator */}
            <div className="hidden xl:flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/90 border border-emerald-400/40 text-emerald-300 text-[11px] font-mono font-bold whitespace-nowrap shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
              </span>
              SYS-NODE v4.2
            </div>

            {/* Sandbox Trigger Button */}
            <button
              onClick={onOpenSandbox}
              className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-mono font-bold text-cyan-200 bg-slate-900/90 hover:bg-slate-800 border border-cyan-400/50 hover:border-cyan-300 rounded-lg shadow-sm transition-all duration-300 whitespace-nowrap group"
            >
              <Sliders className="w-3.5 h-3.5 text-cyan-300 group-hover:rotate-90 transition-transform duration-300" />
              <span>3D DNA Controls</span>
            </button>

            {/* Main Demo CTA */}
            <a
              href="#contact"
              onClick={(e) => handleSmoothScroll(e, '#contact')}
              className="relative group overflow-hidden px-4 py-1.5 text-xs font-display font-extrabold text-slate-950 bg-gradient-to-r from-cyan-300 via-teal-200 to-emerald-300 hover:from-cyan-200 hover:to-emerald-200 rounded-lg shadow-[0_0_20px_rgba(0,242,254,0.35)] transition-all duration-300 flex items-center gap-1 whitespace-nowrap"
            >
              <span>Platform Demo</span>
              <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>

          {/* Mobile menu trigger */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={onOpenSandbox}
              className="p-2 text-cyan-300 bg-slate-900 border border-cyan-400/50 rounded-lg shadow-sm"
              title="Interactive Sandbox"
            >
              <Sliders className="w-4 h-4" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-white rounded-lg bg-slate-900 border border-white/20"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-cyan-300" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-slate-950/95 border-b border-white/20 px-6 py-6 mt-3 space-y-4 shadow-2xl backdrop-blur-2xl">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <span className="text-xs font-mono text-cyan-300 font-bold flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5" /> SYSTEM MATRIX NAVIGATION
            </span>
            <span className="text-[10px] font-mono px-2.5 py-0.5 bg-emerald-500/20 text-emerald-300 rounded-full font-bold">
              ONLINE
            </span>
          </div>

          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleSmoothScroll(e, link.href)}
                className="px-4 py-2.5 text-sm font-semibold text-slate-100 hover:text-cyan-300 hover:bg-white/10 rounded-xl transition-colors flex items-center justify-between"
              >
                <span>{link.name}</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </a>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-800 flex flex-col gap-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenSandbox();
              }}
              className="w-full py-2.5 px-4 text-xs font-mono text-cyan-200 bg-slate-900 border border-cyan-400/50 rounded-xl flex items-center justify-center gap-2 font-bold"
            >
              <Sliders className="w-4 h-4 text-cyan-300" />
              <span>Launch 3D Molecular Controls</span>
            </button>
            <a
              href="#contact"
              onClick={(e) => handleSmoothScroll(e, '#contact')}
              className="w-full py-2.5 px-4 text-xs font-extrabold text-center text-slate-950 bg-gradient-to-r from-cyan-300 to-emerald-300 rounded-xl font-display shadow-lg"
            >
              Request Access & Demo
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
