import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, FileText } from 'lucide-react';
import { GithubIcon } from '../common/Icons';
import { personalInfo } from '../../data/personal';
import { navLinks } from '../../data/navigation';
import { useActiveSection } from '../../hooks/useActiveSection';
import Container from './Container';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuToggleRef = useRef(null);
  const { activeSection, setActiveSection, isScrolled } = useActiveSection('home');

  // A scoped class avoids overwriting the screenshot dialog's scroll lock.
  useEffect(() => {
    if (!mobileMenuOpen) return undefined;
    document.body.classList.add('mobile-menu-open');
    return () => document.body.classList.remove('mobile-menu-open');
  }, [mobileMenuOpen]);

  // The mobile panel disappears at Tailwind's xl breakpoint.
  // Close its state as well, so resizing cannot leave the page locked.
  useEffect(() => {
    const desktopQuery = window.matchMedia('(min-width: 1280px)');
    const closeOnDesktop = (event) => {
      if (event.matches) setMobileMenuOpen(false);
    };
    closeOnDesktop(desktopQuery);
    desktopQuery.addEventListener('change', closeOnDesktop);
    return () => desktopQuery.removeEventListener('change', closeOnDesktop);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return undefined;
    const closeOnOutsideInteraction = (event) => {
      if (!event.target.closest?.('#mobile-navigation-panel') &&
          !menuToggleRef.current?.contains(event.target)) {
        setMobileMenuOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && !document.querySelector('dialog[open]')) {
        setMobileMenuOpen(false);
        menuToggleRef.current?.focus({ preventScroll: true });
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('focusin', closeOnOutsideInteraction);
    document.addEventListener('pointerdown', closeOnOutsideInteraction);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('focusin', closeOnOutsideInteraction);
      document.removeEventListener('pointerdown', closeOnOutsideInteraction);
    };
  }, [mobileMenuOpen]);

  // Keep normal link navigation: hashes, browser Back/Forward and new tabs work.
  const handleNavClick = (event, targetId) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    setActiveSection(targetId);
    setMobileMenuOpen(false);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 w-full transition-colors duration-200 bg-theme-bg ${
      isScrolled 
        ? 'border-b border-theme-border shadow-md shadow-black/40'
        : 'border-b border-theme-border/60'
    }`}>
      <Container>
        <div className="flex items-center justify-between gap-3 h-16 sm:h-18">
          
          {/* Wordmark with Accent Dot */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, 'home')}
            className="flex items-center gap-2 group cursor-pointer"
          >
            <span className="w-2 h-2 rounded-full bg-[#FF986B] group-hover:scale-125 transition-transform duration-200" />
            <span className="font-sans font-bold text-base sm:text-lg tracking-tight text-[#F5F7FA] group-hover:text-[#FFB58F] transition-colors">
              {personalInfo.name}
            </span>
            <span className="hidden sm:inline-block text-slate-500 text-xs mx-0.5">•</span>
            <span className="hidden sm:inline-block font-mono text-[11px] text-[#AAB6C6]">
              {personalInfo.stackLabel}
            </span>
          </a>

          {/* Desktop Center Navigation Links */}
          <nav className="hidden xl:flex items-center gap-1 bg-theme-secondary px-2 py-1.5 rounded-xl border border-theme-border">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`px-3 py-1 text-xs font-mono rounded-lg transition-all duration-180 relative ${
                    isActive
                      ? 'text-[#FF986B] bg-theme-card border border-[#FF986B]/60 font-semibold'
                      : 'text-[#AAB6C6] hover:text-[#F5F7FA] hover:bg-white/[0.04] border border-transparent'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden md:flex items-center gap-2.5 ml-auto xl:ml-0">
            {/* Secondary GitHub Link */}
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-mono text-[#F5F7FA] hover:text-white rounded-xl bg-theme-secondary border border-theme-border hover:border-[#FF986B]/50 transition-colors btn-interactive"
              aria-label="GitHub Profile"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
            
            {/* Soft Peach-Orange Resume CTA Button with dark readable text */}
            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-mono font-semibold text-[#0B1018] rounded-xl bg-[#FFB58F] hover:bg-[#FF986B] btn-interactive transition-colors cursor-pointer shadow-sm"
            >
              <FileText className="w-3.5 h-3.5 text-[#0B1018]" />
              <span>Resume</span>
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            ref={menuToggleRef}
            onClick={() => setMobileMenuOpen((open) => !open)}
            className={`mobile-menu-toggle xl:hidden p-2 rounded-lg text-slate-300 hover:text-white bg-theme-secondary border border-theme-border hover:border-[#FF986B]/50 cursor-pointer ${mobileMenuOpen ? 'is-open' : ''}`}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-panel"
            type="button"
          >
            <span className="mobile-menu-icon" aria-hidden="true">
              {mobileMenuOpen ? <X className="w-5 h-5 text-[#FF986B]" /> : <Menu className="w-5 h-5" />}
            </span>
          </button>
        </div>
      </Container>

      {/* Animated mobile dropdown */}
      <div
        id="mobile-navigation-panel"
        aria-hidden={!mobileMenuOpen}
        className={`mobile-navigation-panel xl:hidden absolute top-full left-0 right-0 z-50 ${mobileMenuOpen ? 'is-open' : ''}`}
      >
        <div className="mobile-navigation-inner mx-3 mt-2 mb-3 rounded-2xl border border-theme-border bg-theme-bg shadow-[0_18px_50px_rgba(0,0,0,0.5)]">
          <div className="flex flex-col gap-1 p-2.5">
            {navLinks.map((link, index) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  tabIndex={mobileMenuOpen ? 0 : -1}
                  onClick={(e) => handleNavClick(e, link.id)}
                  aria-current={isActive ? 'location' : undefined}
                  style={{ '--menu-item-index': index }}
                  className={`mobile-nav-link flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium ${
                    isActive
                      ? 'text-[#FF986B] bg-theme-card border border-[#FF986B]/40 font-semibold'
                      : 'text-[#AAB6C6] border border-transparent hover:text-white hover:bg-white/[0.035]'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#FF986B]" />}
                </a>
              );
            })}
          </div>

          <div className="mobile-menu-actions mx-3 flex items-center gap-2.5 border-t border-theme-border pt-3 pb-3">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              tabIndex={mobileMenuOpen ? 0 : -1}
              onClick={() => setMobileMenuOpen(false)}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 px-3 text-xs font-mono text-[#F5F7FA] hover:text-white rounded-xl border border-theme-border bg-theme-secondary hover:border-[#FF986B]/40 btn-interactive"
            >
              <GithubIcon className="w-4 h-4" />
              <span>GitHub</span>
            </a>
            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noreferrer"
              tabIndex={mobileMenuOpen ? 0 : -1}
              onClick={() => setMobileMenuOpen(false)}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 px-3 text-xs font-mono font-semibold text-[#0B1018] rounded-xl bg-[#FFB58F] hover:bg-[#FF986B] btn-interactive"
            >
              <FileText className="w-4 h-4 text-[#0B1018]" />
              <span>Resume</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
