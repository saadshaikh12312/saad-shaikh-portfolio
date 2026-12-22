import React from 'react';
import { personalInfo } from '../../data/personal';

export default function ProfileVisual() {
  return (
    <div className="profile-visual relative w-full max-w-[320px] sm:max-w-[380px] lg:max-w-[420px] mx-auto flex flex-col items-center select-none">
      
      {/* Main Composition Frame */}
      <div className="profile-visual-frame relative w-full flex items-center justify-center py-1.5 sm:py-2">

        {/* Floating Technology Badges with their native colors & compact dark cards */}
        {/* 1. Java Tag (Top Left) */}
        <div 
          className="absolute top-4 left-0 sm:left-1 z-20 flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-theme-card border border-theme-border text-[11px] sm:text-xs font-mono font-medium text-[#F5F7FA] shadow-md"
        >
          <span className="w-2 h-2 rounded-full bg-[#EA2D2E]" />
          <span>Java</span>
        </div>

        {/* 2. React Tag (Top Right) */}
        <div 
          className="absolute top-4 right-0 sm:right-1 z-20 flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-theme-card border border-theme-border text-[11px] sm:text-xs font-mono font-medium text-[#F5F7FA] shadow-md"
        >
          <span className="w-2 h-2 rounded-full bg-[#00D8FE]" />
          <span>React</span>
        </div>

        {/* 3. Node.js Tag (Bottom Left) */}
        <div 
          className="absolute bottom-4 sm:bottom-6 left-0 sm:left-1 z-20 flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-theme-card border border-theme-border text-[11px] sm:text-xs font-mono font-medium text-[#F5F7FA] shadow-md"
        >
          <span className="w-2 h-2 rounded-full bg-[#5FA04E]" />
          <span>Node.js</span>
        </div>

        {/* 4. MongoDB Tag (Bottom Right) */}
        <div 
          className="absolute bottom-4 sm:bottom-6 right-0 sm:right-1 z-20 flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-theme-card border border-theme-border text-[11px] sm:text-xs font-mono font-medium text-[#F5F7FA] shadow-md"
        >
          <span className="w-2 h-2 rounded-full bg-[#00ED64]" />
          <span>MongoDB</span>
        </div>

        {/* The orbit reserves its full height in the layout and keeps the photo circular. */}
        <div className="profile-visual-orbit grid w-full max-w-[290px] sm:max-w-[330px] lg:max-w-[360px] aspect-square place-items-center rounded-full border border-theme-border/60">
          <div className="profile-visual-photo relative aspect-square w-[calc(100%-2.5rem)] max-w-[210px] sm:max-w-[270px] lg:w-[calc(100%-1.5rem)] lg:max-w-[320px] xl:w-[calc(100%-1rem)] xl:max-w-[340px] rounded-full border-[3.5px] border-[#FFB58F] bg-theme-secondary p-[2px] shadow-sm flex items-center justify-center">
            <div className="relative w-full h-full rounded-full overflow-hidden bg-theme-secondary">
              <picture className="w-full h-full block rounded-full overflow-hidden">
                <source
                  srcSet={`${personalInfo.profilePhotoMobile} 400w, ${personalInfo.profilePhoto} 800w`}
                  sizes="(max-width: 639px) 210px, (max-width: 1023px) 270px, (max-width: 1279px) 320px, 340px"
                  type="image/webp"
                />
                <img
                  src={personalInfo.profilePhotoFallback}
                  alt={`${personalInfo.name}, ${personalInfo.role}`}
                  width="360"
                  height="360"
                  loading="eager"
                  fetchpriority="high"
                  decoding="async"
                  className="w-full h-full rounded-full object-cover object-center"
                />
              </picture>
            </div>
          </div>
        </div>

      </div>

      {/* Compact Profile Information Card below portrait */}
      <div className="profile-visual-card w-full max-w-[310px] sm:max-w-[330px] px-3 sm:px-4 py-3 rounded-2xl bg-theme-card border border-theme-border flex items-center justify-between gap-2 sm:gap-3 shadow-sm mt-3">
        <div>
          <div className="text-sm font-semibold text-[#F5F7FA] font-sans">
            {personalInfo.name}
          </div>
          <div className="text-xs text-[#AAB6C6] font-mono mt-0.5">
            {personalInfo.role}
          </div>
          <div className="text-[11px] text-[#AAB6C6]/80 font-mono">
            {personalInfo.locationShort}
          </div>
        </div>

        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#10b981]/10 border border-[#10b981]/20 text-[11px] font-mono text-[#10b981] shrink-0 font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]" />
          <span>{personalInfo.statusLabel}</span>
        </div>
      </div>

    </div>
  );
}
