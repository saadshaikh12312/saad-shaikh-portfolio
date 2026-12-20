import React from 'react';
import { ArrowUp } from 'lucide-react';

export default function BackToTop({ className = '' }) {
  return (
    <a
      href="#home"
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#11161d] hover:bg-surface-hover border border-theme-border hover:border-terracotta-500/40 text-xs font-mono text-slate-300 hover:text-white btn-interactive cursor-pointer ${className}`}
      aria-label="Back to top"
    >
      <span>Top</span>
      <ArrowUp className="w-3.5 h-3.5" />
    </a>
  );
}
