import { useState, useEffect } from 'react';
import { navLinks } from '../data/navigation';
import { SCROLL_SPY_OFFSET } from '../utils/constants';

/**
 * Custom hook to track the active section during scroll and detect if the header is scrolled.
 * @param {string} initialSection
 * @returns {{ activeSection: string, setActiveSection: Function, isScrolled: boolean }}
 */
export function useActiveSection(initialSection = 'home') {
  const [activeSection, setActiveSection] = useState(initialSection);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const sections = navLinks.map(({ id }) => document.getElementById(id)).filter(Boolean);
    let scrollFrame = null;

    const handleScroll = () => {
      scrollFrame = null;
      setIsScrolled(window.scrollY > 15);

      const scrollPos = window.scrollY;
      const windowHeight = window.innerHeight;
      const fullHeight = document.documentElement.scrollHeight;

      // 1. Top of page -> Home
      if (scrollPos < 120) {
        setActiveSection('home');
        return;
      }

      // 2. Bottom of page -> Contact
      if (windowHeight + scrollPos >= fullHeight - 80) {
        setActiveSection('contact');
        return;
      }

      // 3. Middle sections: find the section closest to the top offset
      let currentSection = 'home';

      for (const section of sections) {
        if (section.getBoundingClientRect().top <= SCROLL_SPY_OFFSET) {
          currentSection = section.id;
        } else {
          break;
        }
      }

      setActiveSection(currentSection);
    };

    const scheduleScroll = () => {
      if (scrollFrame === null) scrollFrame = requestAnimationFrame(handleScroll);
    };

    const handleHashChange = () => {
      const link = navLinks.find(({ href }) => href === window.location.hash);
      if (link) setActiveSection(link.id);
      else scheduleScroll();
    };

    window.addEventListener('scroll', scheduleScroll, { passive: true });
    window.addEventListener('resize', scheduleScroll, { passive: true });
    window.addEventListener('hashchange', handleHashChange);
    handleScroll();
    const resizeObserver = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(scheduleScroll);
    sections.forEach(section => resizeObserver?.observe(section));

    // A direct #section URL may arrive before React mounts its target.
    const initialLink = navLinks.find(({ href }) => href === window.location.hash);
    const initialFrame = initialLink
      ? requestAnimationFrame(() => {
          document.getElementById(initialLink.id)?.scrollIntoView({ block: 'start', behavior: 'instant' });
          setActiveSection(initialLink.id);
        })
      : null;

    return () => {
      window.removeEventListener('scroll', scheduleScroll);
      window.removeEventListener('resize', scheduleScroll);
      window.removeEventListener('hashchange', handleHashChange);
      resizeObserver?.disconnect();
      if (scrollFrame !== null) cancelAnimationFrame(scrollFrame);
      if (initialFrame !== null) cancelAnimationFrame(initialFrame);
    };
  }, []);

  return { activeSection, setActiveSection, isScrolled };
}
