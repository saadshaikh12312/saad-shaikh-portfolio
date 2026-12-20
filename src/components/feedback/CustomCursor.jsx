import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const interactiveSelector = [
  'a', 'button', 'input', 'textarea', 'select', 'label', 'summary',
  '[contenteditable]', '[role="button"]', '[role="link"]', '[tabindex]',
  '.cursor-pointer', '.btn-interactive', '.btn-gradient-border', 'dialog',
].join(', ');

// Keep the system cursor visible; the ring is only a decorative enhancement.
export default function CustomCursor() {
  const ringRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const ring = ringRef.current;
    if (!ring || prefersReducedMotion || !window.matchMedia) return;

    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    let frame = null;
    let position = { x: 0, y: 0 };

    const hide = () => {
      if (frame !== null) cancelAnimationFrame(frame);
      frame = null;
      ring.style.opacity = '0';
    };

    const onPointerMove = (event) => {
      if (!finePointer.matches || event.pointerType !== 'mouse' || event.buttons ||
          event.target.closest?.(interactiveSelector) ||
          document.querySelector('dialog[open]')) {
        hide();
        return;
      }

      position = { x: event.clientX, y: event.clientY };
      if (frame !== null) return;

      // Schedule work only when the mouse moves, never while it is idle.
      frame = requestAnimationFrame(() => {
        ring.style.transform = `translate3d(${position.x}px, ${position.y}px, 0)`;
        ring.style.opacity = '1';
        frame = null;
      });
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', hide);
    window.addEventListener('keydown', hide);
    window.addEventListener('blur', hide);
    document.addEventListener('pointerleave', hide);
    finePointer.addEventListener('change', hide);

    return () => {
      hide();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', hide);
      window.removeEventListener('keydown', hide);
      window.removeEventListener('blur', hide);
      document.removeEventListener('pointerleave', hide);
      finePointer.removeEventListener('change', hide);
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className="fixed top-0 left-0 -ml-3.5 -mt-3.5 w-7 h-7 pointer-events-none z-[999998] rounded-full border border-terracotta-500/50 opacity-0 transition-opacity duration-150"
    />
  );
}
