import React, { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Sparkles,
  Users,
  ZoomIn,
  X,
  BookOpen,
  PlusCircle,
  Heart
} from 'lucide-react';
import { PROJECT_PHASES, PARTICIPATING_CLUBS, ProjectPhase } from '../data/projectData';

interface ProjectsPageProps {
  onBackHome: () => void;
  onExplorePublications: () => void;
  onOpenSubmitModal: () => void;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({
  onBackHome,
  onExplorePublications,
  onOpenSubmitModal,
}) => {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'phase-1' | 'phase-2'>('all');
  const [lightboxPhase, setLightboxPhase] = useState<ProjectPhase | null>(null);

  const visiblePhases =
    selectedFilter === 'all'
      ? PROJECT_PHASES
      : PROJECT_PHASES.filter((p) => p.id === selectedFilter);

  return (
    <div className="bg-[#FDF9F6] min-h-screen">
      {/* Page Hero / Header */}
      <section className="relative overflow-hidden pt-8 pb-14 lg:pt-14 lg:pb-16 border-b border-[#F4E5DA]/80 bg-gradient-to-b from-[#FDF9F6] via-[#FFF8FA] to-[#FDF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back button */}
          <div className="mb-8">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white hover:bg-[#FAF2EB] border border-[#F4E5DA] text-xs font-bold text-[#3E1028] hover:text-[#D95F7F] shadow-2xs transition-all cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Home</span>
            </button>
          </div>

          <div className="max-w-3xl mx-auto text-center space-y-5">
            <div className="inline-flex items-center gap-2">
              <span className="text-xl text-[#D95F7F] animate-pulse">✦</span>
              <span className="text-xs uppercase tracking-widest text-[#9E324F] font-bold">
                Project Sthree Shakthi • Cluster 05
              </span>
              <span className="text-xl text-[#D95F7F] animate-pulse">✦</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#3E1028] leading-[1.15]">
              Our Project <span className="italic font-normal text-[#D95F7F]">Phases</span>
            </h1>

            <p className="text-sm sm:text-base text-[#5C1D3B]/80 leading-relaxed max-w-2xl mx-auto">
              Celebrating each milestone of <strong>Sthree Shakthi</strong> — united across 10 Rotaract Clubs under District 3220 Cluster 05 to empower voices, inspire confidence, and build brighter futures.
            </p>

            {/* Quick Phase Filter Tabs */}
            <div className="pt-3 flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={() => setSelectedFilter('all')}
                className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  selectedFilter === 'all'
                    ? 'bg-[#D95F7F] text-white shadow-md shadow-[#D95F7F]/25'
                    : 'bg-white text-[#5C1D3B] border border-[#F4E5DA] hover:border-[#D95F7F]'
                }`}
              >
                All Phases (02)
              </button>
              <button
                type="button"
                onClick={() => setSelectedFilter('phase-1')}
                className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  selectedFilter === 'phase-1'
                    ? 'bg-[#D95F7F] text-white shadow-md shadow-[#D95F7F]/25'
                    : 'bg-white text-[#5C1D3B] border border-[#F4E5DA] hover:border-[#D95F7F]'
                }`}
              >
                Phase 01
              </button>
              <button
                type="button"
                onClick={() => setSelectedFilter('phase-2')}
                className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  selectedFilter === 'phase-2'
                    ? 'bg-[#D95F7F] text-white shadow-md shadow-[#D95F7F]/25'
                    : 'bg-white text-[#5C1D3B] border border-[#F4E5DA] hover:border-[#D95F7F]'
                }`}
              >
                Phase 02
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Phases Showcase */}
      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 lg:space-y-16">
          {visiblePhases.map((phase, index) => {
            const isReversed = index % 2 === 1;
            return (
              <article
                key={phase.id}
                id={phase.id}
                className="rounded-[24px] sm:rounded-[40px] bg-white border border-[#F4E5DA] shadow-xl shadow-[#3E1028]/5 overflow-hidden p-4 sm:p-10 lg:p-12"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  {/* Poster Image Column */}
                  <div
                    className={`lg:col-span-5 flex justify-center ${
                      isReversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div className="relative w-full max-w-[400px] group">
                      {/* Soft decorative backdrop */}
                      <div className="absolute -inset-3 rounded-[36px] bg-gradient-to-br from-[#FCE7EC] via-[#FAF2EB] to-[#F8CAD5]/50 -z-0 blur-xs opacity-80" />

                      <button
                        type="button"
                        onClick={() => setLightboxPhase(phase)}
                        className="relative z-10 w-full block rounded-[28px] overflow-hidden border-4 border-white shadow-2xl bg-[#FAF2EB] cursor-zoom-in text-left focus:outline-none focus:ring-2 focus:ring-[#D95F7F]"
                        title={`Click to enlarge ${phase.phaseNumber} poster`}
                      >
                        <img
                          src={phase.image}
                          alt={phase.imageAlt}
                          className="w-full h-auto object-contain block group-hover:scale-[1.02] transition-transform duration-500"
                        />
                        <div className="absolute bottom-3 right-3 px-3 py-1.5 rounded-full bg-[#3E1028]/80 backdrop-blur-xs text-white text-[11px] font-bold inline-flex items-center gap-1.5 shadow-md opacity-90 group-hover:opacity-100 transition-opacity">
                          <ZoomIn className="w-3.5 h-3.5 text-[#F8CAD5]" />
                          <span>View Poster</span>
                        </div>
                      </button>
                    </div>
                  </div>

                  {/* Narrative & Details Column */}
                  <div
                    className={`lg:col-span-7 space-y-6 ${
                      isReversed ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    {/* Status & Phase Pills */}
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="px-3.5 py-1.5 rounded-full bg-[#D95F7F] text-white text-xs font-extrabold uppercase tracking-wider shadow-xs">
                        {phase.phaseNumber}
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        <span>{phase.status}</span>
                      </span>
                    </div>

                    {/* Title & Subtitle */}
                    <div className="space-y-1.5">
                      <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#3E1028] leading-tight">
                        {phase.title}
                      </h2>
                      <p className="text-xs uppercase tracking-widest text-[#9E324F] font-bold">
                        {phase.subtitle}
                      </p>
                    </div>

                    {/* Highlighted Lead Quote */}
                    <div className="p-4 sm:p-5 rounded-2xl bg-[#FDF4F6] border-l-4 border-[#D95F7F]">
                      <p className="text-sm sm:text-base font-semibold text-[#3E1028] leading-relaxed">
                        {phase.leadParagraph}
                      </p>
                    </div>

                    {/* Full Description Paragraphs */}
                    <div className="space-y-3.5 text-sm sm:text-base text-[#5C1D3B]/85 leading-relaxed">
                      {phase.paragraphs.map((paragraph, pIdx) => (
                        <p key={pIdx}>{paragraph}</p>
                      ))}
                    </div>

                    {/* Key Highlights */}
                    <div className="pt-2 border-t border-[#F4E5DA]">
                      <div className="text-[11px] uppercase tracking-wider font-bold text-[#9E324F] mb-2.5 flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-[#D95F7F]" />
                        <span>Key Milestone Highlights</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {phase.highlights.map((item) => (
                          <span
                            key={item}
                            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FAF2EB] border border-[#F4E5DA] text-xs font-semibold text-[#3E1028]"
                          >
                            <Heart className="w-3 h-3 text-[#D95F7F] fill-[#D95F7F]" />
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Participating Clubs & Community CTA */}
      <section className="py-14 bg-white border-t border-[#F4E5DA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#9E324F] font-bold">
              <Users className="w-4 h-4 text-[#D95F7F]" />
              <span>Cluster 05 • Rotaract District 3220</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#3E1028]">
              Brought Together by <span className="text-[#D95F7F] italic font-normal">10 Rotaract Clubs</span>
            </h3>
            <p className="text-xs sm:text-sm text-[#5C1D3B]/75">
              Made possible through the shared dedication, collaboration, and leadership of Cluster 05 clubs across Sri Lanka.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 max-w-4xl mx-auto">
            {PARTICIPATING_CLUBS.map((club) => (
              <span
                key={club.id}
                className="px-3.5 py-2 rounded-2xl bg-[#FDF9F6] border border-[#F4E5DA] text-xs font-semibold text-[#3E1028] text-center shadow-sm"
              >
                {club.name}
              </span>
            ))}
          </div>

          {/* Bottom Action Buttons */}
          <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-3.5 max-w-md sm:max-w-none mx-auto">
            <button
              type="button"
              onClick={onExplorePublications}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-[#FAF2EB] border border-[#F4E5DA] text-xs font-bold text-[#3E1028] shadow-sm transition-all cursor-pointer"
            >
              <BookOpen className="w-4 h-4 text-[#D95F7F]" />
              <span>Explore Publications</span>
            </button>

            <button
              type="button"
              onClick={onOpenSubmitModal}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#D95F7F] hover:bg-[#BE4465] text-xs font-bold text-white shadow-md shadow-[#D95F7F]/25 transition-all cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Share Your Story / Blog</span>
            </button>
          </div>
        </div>
      </section>

      {/* Poster Lightbox Modal */}
      {lightboxPhase && (
        <div
          className="fixed inset-0 z-50 bg-[#3E1028]/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxPhase(null)}
        >
          <div
            className="relative max-w-2xl w-full bg-white rounded-3xl p-3 sm:p-4 shadow-2xl border border-[#F4E5DA]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-2 pb-3">
              <div>
                <span className="text-[10px] uppercase tracking-widest font-bold text-[#D95F7F]">
                  {lightboxPhase.phaseNumber} • {lightboxPhase.status}
                </span>
                <h3 className="font-serif text-lg font-bold text-[#3E1028]">
                  {lightboxPhase.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxPhase(null)}
                className="p-2 rounded-full bg-[#FAF2EB] hover:bg-[#F8CAD5]/40 text-[#3E1028] transition-colors cursor-pointer"
                aria-label="Close poster preview"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="rounded-2xl overflow-hidden bg-[#FDF9F6] max-h-[80vh] flex items-center justify-center">
              <img
                src={lightboxPhase.image}
                alt={lightboxPhase.imageAlt}
                className="max-h-[78vh] w-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
