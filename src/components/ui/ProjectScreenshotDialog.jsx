import React, { useLayoutEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

/**
 * Native modal dialog: browser-managed keyboard focus and background isolation.
 * The trigger is restored when the dialog closes, including via Escape.
 */
export default function ProjectScreenshotDialog({ image, trigger, onClose }) {
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    const body = document.body;
    const root = document.documentElement;
    const previousBodyOverflow = body.style.overflow;
    const previousRootOverflow = root.style.overflow;

    dialog.showModal();
    body.style.overflow = 'hidden';
    root.style.overflow = 'hidden';
    closeButtonRef.current?.focus({ preventScroll: true });

    return () => {
      if (dialog.open) dialog.close();
      body.style.overflow = previousBodyOverflow;
      root.style.overflow = previousRootOverflow;

      if (trigger?.isConnected) {
        trigger.focus({ preventScroll: true });
      }
    };
  }, [trigger]);

  return createPortal(
    <dialog
      ref={dialogRef}
      aria-label={`Project screenshot: ${image.caption}`}
      aria-modal="true"
      className="project-screenshot-dialog m-auto w-fit max-w-[calc(100vw-1.5rem)] sm:max-w-[min(64rem,calc(100vw-4rem))] max-h-[90dvh] overflow-hidden rounded-xl border border-white/[0.15] bg-[#0d1117] p-0 text-white"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="relative">
        <button
          ref={closeButtonRef}
          onClick={onClose}
          className="absolute top-2.5 right-2.5 z-10 grid h-10 w-10 place-items-center rounded-full border border-white/[0.2] bg-black/80 text-white transition-colors hover:bg-terracotta-500 hover:text-[#0B1018]"
          aria-label="Close screenshot"
          type="button"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>
        <img
          src={image.url}
          alt={image.caption}
          className="block max-h-[85dvh] max-w-full h-auto w-auto object-contain"
        />
      </div>
    </dialog>,
    document.body
  );
}
