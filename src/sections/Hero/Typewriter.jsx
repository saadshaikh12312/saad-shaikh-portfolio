import React, { useState, useEffect, useRef } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export default function Typewriter({ phrases, typingSpeed = 75, deletingSpeed = 40, pauseTime = 1600 }) {
  const [text, setText] = useState('');
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [cursorVisible, setCursorVisible] = useState(true);
  const [isVisible, setIsVisible] = useState(true);
  const textRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return undefined;
    let inView = true;
    const updateVisibility = () => setIsVisible(inView && !document.hidden);
    const observer = typeof IntersectionObserver === 'undefined' ? null : new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      updateVisibility();
    });
    observer?.observe(textRef.current);
    document.addEventListener('visibilitychange', updateVisibility);
    updateVisibility();
    return () => {
      observer?.disconnect();
      document.removeEventListener('visibilitychange', updateVisibility);
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion || !isVisible) return undefined;
    const interval = setInterval(() => {
      setCursorVisible((v) => !v);
    }, 500);
    return () => clearInterval(interval);
  }, [prefersReducedMotion, isVisible]);

  useEffect(() => {
    if (prefersReducedMotion || !isVisible || !phrases || phrases.length === 0) return undefined;

    const currentPhrase = phrases[phraseIndex % phrases.length];
    let timeout;

    if (!isDeleting) {
      if (text.length < currentPhrase.length) {
        timeout = setTimeout(() => {
          setText(currentPhrase.substring(0, text.length + 1));
        }, typingSpeed);
      } else {
        timeout = setTimeout(() => {
          setIsDeleting(true);
        }, pauseTime);
      }
    } else {
      if (text.length > 0) {
        timeout = setTimeout(() => {
          setText(currentPhrase.substring(0, text.length - 1));
        }, deletingSpeed);
      } else {
        setIsDeleting(false);
        setPhraseIndex((idx) => (idx + 1) % phrases.length);
      }
    }

    return () => clearTimeout(timeout);
  }, [text, isDeleting, phraseIndex, phrases, typingSpeed, deletingSpeed, pauseTime, prefersReducedMotion, isVisible]);

  const renderStyledText = (rawText, fullPhrase = rawText) => {
    const devIndex = fullPhrase.indexOf('Developer');
    if (devIndex !== -1) {
      const prefix = rawText.substring(0, devIndex);
      const rest = rawText.substring(devIndex);
      return (
        <>
          <span className="text-[#FFB58F] font-bold">{prefix}</span>
          <span className="text-[#F5F7FA] font-bold">{rest}</span>
        </>
      );
    }
    return <span className="text-[#FFB58F] font-bold">{rawText}</span>;
  };

  if (prefersReducedMotion) {
    const staticText = phrases[0] || 'Backend & API Developer';
    return (
      <span className="font-bold select-none">
        {renderStyledText(staticText)}
      </span>
    );
  }

  return (
    <span ref={textRef} className="inline-flex items-center font-bold whitespace-nowrap select-none">
      <span>{renderStyledText(text, phrases?.[phraseIndex % phrases.length])}</span>
      <span
        className={`ml-1 inline-block w-[3px] h-[0.85em] bg-[#FF986B] align-middle transition-opacity duration-150 ${
          cursorVisible ? 'opacity-100' : 'opacity-0'
        }`}
        aria-hidden="true"
      />
    </span>
  );
}
