import React, { useEffect, useRef } from 'react';
import { ExternalLink, CheckCircle2, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { GithubIcon } from '../common/Icons';

function responsiveSources(url, widths) {
  if (!url || import.meta.env.MODE !== 'production') return undefined;

  return widths.map((width, index) => {
    const source = index === widths.length - 1 ? url : url.replace('.webp', `-${width}.webp`);
    return `${source} ${width}w`;
  }).join(', ');
}

function getDemoHostname(url) {
  try {
    return new URL(url).hostname;
  } catch {
    return 'Live demo';
  }
}

export default function ProjectCard({
  project,
  currentImgIndex = 0,
  onPrevImage,
  onNextImage,
  onSetImage,
  onExpandModal,
}) {
  const currentImage = project.images[currentImgIndex];
  const demoHostname = getDemoHostname(project.liveDemoUrl);
  const thumbnailStripRef = useRef(null);

  useEffect(() => {
    const strip = thumbnailStripRef.current;
    const selected = strip?.children[currentImgIndex];
    if (!selected) return;

    const stripBounds = strip.getBoundingClientRect();
    const selectedBounds = selected.getBoundingClientRect();

    if (selectedBounds.right > stripBounds.right) {
      strip.scrollLeft += selectedBounds.right - stripBounds.right;
    } else if (selectedBounds.left < stripBounds.left) {
      strip.scrollLeft += selectedBounds.left - stripBounds.left;
    }
  }, [currentImgIndex]);

  const openScreenshot = (event) => {
    onExpandModal(
      { url: currentImage.url, caption: `${project.title} — ${currentImage.caption}` },
      event.currentTarget
    );
  };

  return (
    <div className="rounded-2xl bg-theme-card border border-theme-border hover:border-white/[0.18] p-4 sm:p-6 lg:p-7 shadow-sm relative overflow-hidden transition-all duration-200">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-8 items-start">
        
        {/* Left Column: Uniform 16:9 Viewport & Thumbnails */}
        <div className="lg:col-span-5 min-w-0 flex flex-col space-y-2 w-full">
          
          {/* Consistent Window Frame (Fixed 16:9 Aspect Ratio) */}
          <div className="rounded-xl bg-[#080c12] border border-theme-border overflow-hidden shadow-lg relative w-full group/preview">
            
            {/* Window Header */}
            <div className="px-2.5 sm:px-3 py-1 sm:py-1.5 bg-[#141922] border-b border-theme-border flex items-center justify-between">
              <div className="flex min-w-0 items-center gap-1.5">
                <span className="w-2 h-2 shrink-0 rounded-full bg-red-500/80 inline-block" />
                <span className="w-2 h-2 shrink-0 rounded-full bg-yellow-500/80 inline-block" />
                <span className="w-2 h-2 shrink-0 rounded-full bg-green-500/80 inline-block" />
                <span className="ml-1 text-[10px] sm:text-[11px] font-mono text-slate-400 truncate max-w-[130px] sm:max-w-[180px]">
                  {demoHostname}
                </span>
              </div>

              <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
                <button
                  onClick={openScreenshot}
                  className="grid h-8 w-8 place-items-center rounded text-slate-400 hover:text-white hover:bg-white/[0.08] transition-colors cursor-pointer"
                  title="Expand screenshot"
                  aria-label="Expand screenshot"
                  type="button"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
                <span aria-live="polite" className="text-[9.5px] sm:text-[10px] font-mono text-slate-400">
                  {String(currentImgIndex + 1).padStart(2, '0')} / {String(project.images.length).padStart(2, '0')}
                </span>
              </div>
            </div>

            {/* Main Screenshot Container: Exact 16:9 Aspect Ratio */}
            <div className="relative aspect-[16/9] bg-[#070a0f] overflow-hidden flex items-center justify-center">
              <button
                type="button"
                onClick={openScreenshot}
                aria-label={`Expand ${project.title} screenshot: ${currentImage.caption}`}
                className="block w-full h-full cursor-pointer focus-visible:-outline-offset-2"
              >
                <img
                  key={currentImage.url}
                  src={currentImage.previewUrl ?? currentImage.url}
                  srcSet={responsiveSources(currentImage.previewUrl, [480, 640, 760])}
                  sizes="auto, (min-width: 1024px) 462px, 90vw"
                  width="760"
                  height="428"
                  loading="lazy"
                  decoding="async"
                  alt={`${project.title} - ${currentImage.caption}`}
                  className="w-full h-full object-cover object-top transition-transform duration-300 group-hover/preview:scale-[1.02]"
                />
              </button>

              {/* Carousel Navigation Arrows */}
              <button
                onClick={onPrevImage}
                className="absolute left-1.5 sm:left-2 top-1/2 -translate-y-1/2 grid h-10 w-10 sm:h-9 sm:w-9 place-items-center rounded-full bg-black/75 backdrop-blur-md text-white border border-white/[0.15] opacity-90 hover:opacity-100 focus-visible:opacity-100 transition-all hover:bg-terracotta-500 hover:text-[#0B1018] cursor-pointer"
                aria-label="Previous screenshot"
                type="button"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <button
                onClick={onNextImage}
                className="absolute right-1.5 sm:right-2 top-1/2 -translate-y-1/2 grid h-10 w-10 sm:h-9 sm:w-9 place-items-center rounded-full bg-black/75 backdrop-blur-md text-white border border-white/[0.15] opacity-90 hover:opacity-100 focus-visible:opacity-100 transition-all hover:bg-terracotta-500 hover:text-[#0B1018] cursor-pointer"
                aria-label="Next screenshot"
                type="button"
              >
                <ChevronRight className="w-4 h-4" />
              </button>

              {/* Bottom Caption Pill */}
              <div className="pointer-events-none absolute bottom-1 inset-x-1 sm:bottom-1.5 sm:inset-x-1.5 px-2 py-0.5 rounded bg-black/85 backdrop-blur-md border border-white/[0.08] text-[9.5px] sm:text-[10px] font-mono text-slate-300 text-center truncate">
                {currentImage.caption}
              </div>
            </div>

          </div>

          {/* Thumbnail Gallery Strip */}
          <div ref={thumbnailStripRef} className="flex items-center gap-1 sm:gap-1.5 overflow-x-auto pb-0.5 no-scrollbar">
            {project.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => onSetImage(idx)}
                className={`relative w-12 h-7 sm:w-16 sm:h-10 rounded overflow-hidden border shrink-0 transition-all duration-180 cursor-pointer bg-[#070a0f] ${
                  idx === currentImgIndex
                    ? 'border-terracotta-500 ring-1 ring-terracotta-500/40 opacity-100'
                    : 'border-theme-border opacity-60 hover:opacity-100 hover:border-slate-500'
                }`}
                title={img.caption}
                aria-pressed={idx === currentImgIndex}
                type="button"
              >
                <img
                  src={img.thumbnailUrl}
                  srcSet={responsiveSources(img.thumbnailUrl, [80, 160])}
                  sizes="(min-width: 640px) 62px, 46px"
                  width="160"
                  height="90"
                  loading="lazy"
                  decoding="async"
                  alt={img.caption}
                  className="w-full h-full object-cover object-top"
                />
              </button>
            ))}
          </div>

        </div>

        {/* Right Column: Project Details */}
        <div className="lg:col-span-7 min-w-0 flex flex-col justify-between space-y-2.5 sm:space-y-4">
          
          <div>
            {/* Category & Index Meta Header */}
            <div className="flex items-center justify-between gap-2 mb-1">
              <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                <span className="text-[9.5px] sm:text-[11px] font-mono text-terracotta-400 font-semibold px-2 py-0.5 rounded bg-terracotta-500/10 border border-terracotta-500/20">
                  {project.badge}
                </span>
                <span className="text-[9.5px] sm:text-[11px] font-mono text-slate-300 px-2 py-0.5 rounded bg-[#080c12] border border-theme-border">
                  {project.category}
                </span>
              </div>
              <span className="text-xs font-mono font-bold text-slate-400">
                {project.number}
              </span>
            </div>

            {/* Project Title & Subtitle */}
            <div className="mb-1.5">
              <h3 className="text-lg sm:text-2xl lg:text-3xl font-bold text-white tracking-tight font-sans">
                {project.title}
              </h3>
              <p className="text-[11px] sm:text-xs font-mono text-terracotta-400 font-medium mt-0.5">
                {project.subtitle}
              </p>
            </div>

            {/* Short Description */}
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-sans mb-2 sm:mb-3">
              {project.shortDescription}
            </p>

            {/* Planned Enhancement (if present) */}
            {project.plannedFeature && (
              <div className="p-2 sm:p-2.5 rounded-lg bg-terracotta-500/[0.06] border border-terracotta-500/25 text-xs font-sans text-slate-300 mb-2 sm:mb-3 flex items-start gap-1.5">
                <span className="text-[9.5px] sm:text-[10px] font-mono text-terracotta-400 font-bold uppercase tracking-wider shrink-0 mt-0.5">
                  PLANNED:
                </span>
                <span className="text-[10.5px] sm:text-[11px] text-slate-300">
                  {project.plannedFeature}
                </span>
              </div>
            )}

            {/* Key Capabilities */}
            <div className="mb-2 sm:mb-3">
              <span className="text-[9.5px] sm:text-[10px] font-mono text-slate-400 uppercase tracking-wider block font-semibold mb-1">
                KEY CAPABILITIES:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 sm:gap-1.5 text-xs text-slate-300">
                {project.keyCapabilities.slice(0, 6).map((cap, cIdx) => (
                  <div key={cIdx} className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-terracotta-400 shrink-0 mt-0.5" />
                    <span className="text-[10.5px] sm:text-xs leading-snug text-slate-300">{cap}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tech Chips */}
            <div className="flex flex-wrap gap-1 pt-0.5 mb-2 sm:mb-3">
              {project.techStack.map((tech, tIdx) => (
                <span
                  key={tIdx}
                  className="px-1.5 sm:px-2 py-0.5 rounded bg-[#080c12] border border-theme-border text-[9.5px] sm:text-[10px] font-mono text-slate-300 hover:border-terracotta-500/40 hover:text-white transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          {demoHostname.endsWith('.onrender.com') && (
            <p className="text-[11px] text-slate-400">The live demo may take a moment to start.</p>
          )}
          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 pt-2 border-t border-white/[0.06] w-full">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-mono font-medium text-slate-200 hover:text-white rounded-lg border border-theme-border bg-[#080c12] hover:bg-surface-hover hover:border-terracotta-500/40 btn-interactive text-center"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>

            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noreferrer"
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-mono font-semibold text-[#0B1018] rounded-lg bg-terracotta-500 hover:bg-terracotta-600 btn-interactive shadow-sm text-center"
            >
              <span>Live Demo</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            {project.caseStudyUrl && (
            <a
              href={project.caseStudyUrl}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-mono font-semibold text-terracotta-400 rounded-lg border border-terracotta-500/40 bg-[#080c12] hover:bg-surface-hover btn-interactive text-center"
            >
              Read Case Study
            </a>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
