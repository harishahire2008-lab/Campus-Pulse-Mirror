import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowBigUp,
  ArrowBigDown,
  Bookmark,
  ShieldCheck,
  Star,
  ChevronLeft,
  ChevronRight,
  IndianRupee,
  Calculator,
  CheckCircle2,
  TrendingUp,
  Maximize2,
  X,
  MessageSquare,
  Copy,
  StickyNote,
  GitCompareArrows,
  Scale,
  Box,
  Utensils,
  Lightbulb,
  Bus,
  Clock,
} from 'lucide-react';
import ReviewSection from './ReviewSection';
import { countAllComments } from '../utils/reviewUtils';
import { getT, getLocalizedArtifact } from '../utils/i18n';
import { TRUTH_LAYER_DATA } from '../utils/truthEngine';

export default function ArtifactDetailView({
  lang = 'en',
  artifact: rawArtifact,
  initialPhotoIndex = 0,
  scrollToReviews = false,
  userVote,
  onVote,
  isSaved,
  onToggleSave,
  onBack,
  onOpen3D,
  onOpenTruthLayer,
  onOpenCalculator,
  onOpenCompare,
  parentNote = '',
  onUpdateParentNote,
  onShowToast,
  commentVotes,
  onVoteComment,
  helpfulReviews,
  onToggleHelpful,
  onAddReview,
  onReplySubmit,
}) {
  const t = getT(lang);
  const artifact = getLocalizedArtifact(rawArtifact, lang);
  const [activePhotoIdx, setActivePhotoIdx] = useState(initialPhotoIndex);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedMenuDay, setSelectedMenuDay] = useState(() => {
    const jsDay = new Date().getDay(); // 0=Sun..6=Sat
    return jsDay === 0 ? 6 : jsDay - 1;
  });
  const [showFullWeekMenu, setShowFullWeekMenu] = useState(false);

  const photos = artifact.photos || [];

  useEffect(() => {
    setActivePhotoIdx(initialPhotoIndex);
  }, [artifact.id, initialPhotoIndex]);

  useEffect(() => {
    if (scrollToReviews) {
      const el = document.getElementById('artifact-reviews-chat');
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 100);
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [artifact.id, scrollToReviews]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && lightboxOpen) {
        setLightboxOpen(false);
      } else if (e.key === 'ArrowLeft' && photos.length > 1) {
        setActivePhotoIdx((idx) => (idx - 1 + photos.length) % photos.length);
      } else if (e.key === 'ArrowRight' && photos.length > 1) {
        setActivePhotoIdx((idx) => (idx + 1) % photos.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxOpen, photos.length]);

  const activePhoto = photos[activePhotoIdx] || photos[0];
  const displayVotes = artifact.upvotes + (userVote === 'up' ? 1 : userVote === 'down' ? -1 : 0);
  const totalComments = countAllComments(artifact.reviews);

  const prevPhoto = () =>
    setActivePhotoIdx((idx) => (idx - 1 + photos.length) % photos.length);
  const nextPhoto = () =>
    setActivePhotoIdx((idx) => (idx + 1) % photos.length);

  const handleCopyFeeSummary = async () => {
    const lines = [
      `${artifact.channel} — ${artifact.feeStructureTitle}`,
      artifact.feeColumns.join(' | '),
      ...(artifact.feeRows || []).map((row) => row.join(' | ')),
    ];
    if (artifact.feeNote) lines.push(`Note: ${artifact.feeNote}`);
    const text = lines.join('\n');
    try {
      await navigator.clipboard.writeText(text);
      onShowToast?.('Fee structure copied to clipboard');
    } catch {
      onShowToast?.('Copy blocked by browser — select text directly', 'info');
    }
  };

  return (
    <div className="space-y-4">
      {/* Sticky Top Action Bar */}
      <div className="sticky top-14 z-30 bg-[#1A1A1B] text-white rounded-xl px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 shadow-md">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-xs font-semibold transition-colors cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            {t.backToAll}
          </button>
          <div className="truncate">
            <span className="text-xs font-bold text-[#FF6B35]">{artifact.channel}</span>
            <span className="hidden sm:inline text-xs text-gray-300 ml-2 truncate">
              • {artifact.category}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <a
            href="#artifact-reviews-chat"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-xs font-semibold transition-colors"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>{totalComments} {t.reviewsCountLabel}</span>
          </a>
          {onOpen3D && (
            <button
              type="button"
              onClick={() => onOpen3D(artifact.id === 'hostel-management' ? 'room' : 'campus')}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-gradient-to-r from-[#6366F1] to-[#0079D3] text-xs font-bold cursor-pointer"
            >
              <Box className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{t.nav3D}</span>
            </button>
          )}
          <button
            type="button"
            onClick={onOpenCalculator}
            className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[#0079D3] hover:bg-[#0062AA] text-xs font-semibold transition-colors cursor-pointer"
          >
            <Calculator className="w-3.5 h-3.5" />
            {t.costToolShort}
          </button>
          <button
            type="button"
            onClick={() => onToggleSave(artifact.id)}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
              isSaved ? 'bg-amber-400 text-black' : 'bg-white/10 hover:bg-white/20 text-white'
            }`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-black' : ''}`} />
            {isSaved ? t.saved : t.save}
          </button>
        </div>
      </div>

      {/* Main Artifact Card */}
      <article className="bg-white rounded-xl border border-[#EDEFF1] overflow-hidden shadow-xs">
        <div className="p-4 sm:p-6">
          {/* Header Metadata + Vote */}
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="px-2.5 py-0.5 rounded-full font-bold bg-[#FFF1EB] text-[#FF4500]">
                  {artifact.channel}
                </span>
                <span className="text-gray-500">
                  Published by <strong className="text-gray-700">{artifact.postedBy}</strong>
                </span>
                <span className="text-gray-400">•</span>
                <span className="text-gray-500">{artifact.postedTime}</span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                  <ShieldCheck className="w-3.5 h-3.5" /> {artifact.verifiedBadge}
                </span>
              </div>

              <h1 className="text-xl sm:text-2xl font-extrabold text-[#1A1A1B] leading-tight">
                {artifact.title}
              </h1>
              <p className="text-sm text-gray-600 leading-relaxed">{artifact.subtitle}</p>
            </div>

            {/* Vote Pill */}
            <div className="flex flex-col items-center bg-[#F6F7F8] border border-[#EDEFF1] rounded-xl px-2 py-1.5 shrink-0">
              <button
                type="button"
                onClick={() => onVote(artifact.id, 'up')}
                className={`p-0.5 rounded hover:bg-gray-200 cursor-pointer ${
                  userVote === 'up' ? 'text-[#FF4500]' : 'text-gray-500'
                }`}
                aria-label="Upvote"
              >
                <ArrowBigUp className={`w-6 h-6 ${userVote === 'up' ? 'fill-[#FF4500]' : ''}`} />
              </button>
              <span className="text-xs font-extrabold tabular-nums">{displayVotes}</span>
              <button
                type="button"
                onClick={() => onVote(artifact.id, 'down')}
                className={`p-0.5 rounded hover:bg-gray-200 cursor-pointer ${
                  userVote === 'down' ? 'text-[#7193FF]' : 'text-gray-500'
                }`}
                aria-label="Downvote"
              >
                <ArrowBigDown className={`w-6 h-6 ${userVote === 'down' ? 'fill-[#7193FF]' : ''}`} />
              </button>
            </div>
          </div>

          {/* Photo Gallery Showcase */}
          {photos.length > 0 && activePhoto && (
            <div className="mt-5 rounded-xl overflow-hidden border border-[#EDEFF1] bg-[#0F1115]">
              <div className="relative h-64 sm:h-96 group">
                <img
                  src={activePhoto.url}
                  alt={activePhoto.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />

                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                  <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-black/65 text-white backdrop-blur-xs border border-white/15">
                    {activePhoto.tag} ({activePhotoIdx + 1}/{photos.length})
                  </span>
                  <div className="flex items-center gap-1.5">
                    {onOpen3D && (
                      <button
                        type="button"
                        onClick={() => onOpen3D(artifact.id === 'hostel-management' ? 'room' : 'campus')}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-[#6366F1] to-[#FF4500] text-white shadow-md cursor-pointer"
                      >
                        <Box className="w-3.5 h-3.5" /> {t.open3DInteractive}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setLightboxOpen(true)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-black/65 hover:bg-black/85 text-white backdrop-blur-xs cursor-pointer"
                    >
                      <Maximize2 className="w-3.5 h-3.5" /> Zoom
                    </button>
                  </div>
                </div>

                {photos.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={prevPhoto}
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/55 hover:bg-black/80 text-white flex items-center justify-center transition-colors cursor-pointer"
                      aria-label="Previous photo"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={nextPhoto}
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/55 hover:bg-black/80 text-white flex items-center justify-center transition-colors cursor-pointer"
                      aria-label="Next photo"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}

                <div className="absolute bottom-3 left-4 right-4 text-white">
                  <h3 className="font-bold text-sm sm:text-base">{activePhoto.title}</h3>
                  <p className="text-xs sm:text-sm text-gray-200 mt-0.5 leading-snug">
                    {activePhoto.caption}
                  </p>
                </div>
              </div>

              {photos.length > 1 && (
                <div className="bg-[#16191E] p-2.5 flex items-center gap-2 overflow-x-auto">
                  {photos.map((photo, idx) => (
                    <button
                      key={photo.title}
                      type="button"
                      onClick={() => setActivePhotoIdx(idx)}
                      className={`relative w-28 h-16 rounded-lg overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                        idx === activePhotoIdx
                          ? 'border-[#FF4500] ring-2 ring-[#FF4500]/40'
                          : 'border-transparent opacity-65 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={photo.url}
                        alt={photo.title}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute inset-x-0 bottom-0 bg-black/70 text-[10px] text-white px-1.5 py-0.5 truncate">
                        {photo.title}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Official vs Student Reality Check + Truth Layer Swarm Consensus */}
          {artifact.realityCheck && (
            <div className="mt-5 space-y-3">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-3.5">
                  <div className="text-[11px] font-bold uppercase tracking-wide text-[#0079D3] flex items-center gap-1.5 mb-1">
                    <ShieldCheck className="w-4 h-4" /> {t.officialSpecLabel}
                  </div>
                  <p className="text-xs sm:text-sm text-gray-800 leading-relaxed">
                    {artifact.realityCheck.official}
                  </p>
                </div>
                <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-3.5">
                  <div className="text-[11px] font-bold uppercase tracking-wide text-amber-800 flex items-center gap-1.5 mb-1">
                    <Scale className="w-4 h-4" /> {t.realityCheckLabel}
                  </div>
                  <p className="text-xs sm:text-sm text-gray-800 leading-relaxed">
                    {artifact.realityCheck.studentConsensus}
                  </p>
                </div>
              </div>

              {TRUTH_LAYER_DATA[artifact.id] && (
                <div className="rounded-xl border border-purple-200 bg-purple-50/50 p-3.5 flex flex-wrap items-center justify-between gap-3">
                  <div className="space-y-0.5 flex-1 min-w-[240px]">
                    <div className="text-[11px] font-extrabold uppercase text-purple-900">
                      Parent Swarm Consensus • Truth Score {TRUTH_LAYER_DATA[artifact.id].truthScore}/100 ({TRUTH_LAYER_DATA[artifact.id].swarmConsensus.trustScore}% Parent Trust)
                    </div>
                    <p className="text-xs text-gray-800">
                      “{TRUTH_LAYER_DATA[artifact.id].swarmConsensus.verdict}”
                    </p>
                  </div>
                  {onOpenTruthLayer && (
                    <button
                      type="button"
                      onClick={() => onOpenTruthLayer(artifact.id, 'truth')}
                      className="px-3 py-1.5 rounded-full bg-purple-700 hover:bg-purple-800 text-white text-xs font-bold cursor-pointer shrink-0"
                    >
                      Inspect Full Truth Audit →
                    </button>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Quick Highlights Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-4">
            {artifact.quickHighlights.map((item) => (
              <div
                key={item.label}
                className="bg-[#F6F7F8] border border-[#EDEFF1] rounded-xl p-3"
              >
                <div className="text-[11px] font-semibold uppercase tracking-wide text-gray-500">
                  {item.label}
                </div>
                <div className="text-sm font-extrabold text-[#1A1A1B] mt-0.5">{item.value}</div>
              </div>
            ))}
          </div>

          {/* Placement Trend Visual Chart */}
          {artifact.placementChart && (
            <div className="mt-6 rounded-xl border border-[#EDEFF1] bg-[#F8FAFC] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-[#0079D3]" />
                  <div>
                    <h3 className="font-bold text-sm text-[#1A1A1B]">
                      Official NMIET Branch-Wise Placed Students (2022–25)
                    </h3>
                    <p className="text-xs text-gray-500">
                      Source: nmiet.edu.in/placement-statics/ (Joint PCET-NMIET Drives)
                    </p>
                  </div>
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800">
                  Avg CTC: ₹4.5 – ₹5.5 LPA
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {artifact.placementChart.map((row) => {
                  const totalPlaced = row.comp + row.it + row.entc + row.mech;
                  return (
                    <div
                      key={row.year}
                      className="bg-white rounded-lg border border-gray-200 p-3 space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-extrabold text-gray-500">AY {row.year}</span>
                        <span className="text-xs font-bold text-emerald-700">{totalPlaced} Offers</span>
                      </div>
                      <div className="grid grid-cols-2 gap-1.5 text-xs pt-1">
                        <div className="bg-amber-50 rounded px-2 py-1 text-amber-900">
                          Comp: <strong>{row.comp}</strong>
                        </div>
                        <div className="bg-yellow-50 rounded px-2 py-1 text-yellow-900">
                          IT: <strong>{row.it}</strong>
                        </div>
                        <div className="bg-emerald-50 rounded px-2 py-1 text-emerald-900">
                          E&amp;TC: <strong>{row.entc}</strong>
                        </div>
                        <div className="bg-blue-50 rounded px-2 py-1 text-blue-900">
                          Mech: <strong>{row.mech}</strong>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Complete Fee Structure Table */}
          <div className="mt-6 rounded-xl border border-[#EDEFF1] overflow-hidden">
            <div className="bg-[#F6F7F8] px-4 py-3 border-b border-[#EDEFF1] flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <IndianRupee className="w-4 h-4 text-[#FF4500]" />
                <h3 className="font-bold text-sm sm:text-base text-[#1A1A1B]">
                  {artifact.feeStructureTitle}
                </h3>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {artifact.id === 'hostel-management' && onOpenCompare && (
                  <button
                    type="button"
                    onClick={onOpenCompare}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border border-gray-300 hover:border-[#0079D3] text-xs font-semibold text-gray-800 cursor-pointer"
                  >
                    <GitCompareArrows className="w-3.5 h-3.5 text-[#0079D3]" /> {t.compareRoomsBtn}
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleCopyFeeSummary}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border border-gray-300 hover:border-gray-400 text-xs font-semibold text-gray-700 cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" /> {t.copyFeesBtn}
                </button>
                <button
                  type="button"
                  onClick={onOpenCalculator}
                  className="text-xs font-semibold text-[#0079D3] hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <Calculator className="w-3.5 h-3.5" /> {t.fourYearTotalArrow}
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-white border-b border-[#EDEFF1] text-gray-500 uppercase text-[11px] tracking-wide">
                    {artifact.feeColumns.map((col) => (
                      <th key={col} className="py-2.5 px-4 font-bold whitespace-nowrap">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EDEFF1]">
                  {artifact.feeRows.map((row, rIdx) => (
                    <tr
                      key={rIdx}
                      className={rIdx % 2 === 0 ? 'bg-white' : 'bg-[#FAFBFD]'}
                    >
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`py-3 px-4 whitespace-nowrap ${
                            cIdx === 0
                              ? 'font-semibold text-[#1A1A1B]'
                              : cIdx === row.length - 1
                              ? 'font-bold text-[#0079D3]'
                              : 'text-gray-700'
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {artifact.feeNote && (
              <div className="bg-amber-50/70 border-t border-amber-100 px-4 py-2.5 text-xs text-amber-900">
                <strong>{t.transparencyNote}</strong> {artifact.feeNote}
              </div>
            )}
          </div>

          {/* Complete Hostel Room & Washroom Inventory (Lights, Beds, Cupboards, Toilets) */}
          {artifact.hostelInventory && (
            <div className="mt-6 rounded-xl border border-[#EDEFF1] bg-[#FAFBFD] p-4 space-y-3">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <h3 className="font-bold text-sm sm:text-base text-[#1A1A1B] flex items-center gap-2">
                  <Lightbulb className="w-4 h-4 text-[#FF4500]" />
                  What’s Inside Every NMIET Hostel Room &amp; Floor (Lights, Beds, Cupboards &amp; Toilets)
                </h3>
                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                  All Included in Hostel Fee
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {artifact.hostelInventory.map((block) => (
                  <div
                    key={block.category}
                    className="bg-white rounded-xl border border-[#EDEFF1] p-3.5 space-y-2"
                  >
                    <div className="text-xs font-extrabold uppercase tracking-wide text-[#0079D3]">
                      {block.category}
                    </div>
                    <ul className="space-y-1.5">
                      {block.items.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-xs text-gray-700 leading-relaxed">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Official Nutan College 7-Day Weekly Mess Menu */}
          {artifact.weeklyMessMenu && (
            <div className="mt-6 rounded-xl border border-[#EDEFF1] overflow-hidden">
              <div className="bg-[#1A1A1B] text-white px-4 py-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Utensils className="w-4 h-4 text-amber-400" />
                  <div>
                    <h3 className="font-bold text-sm sm:text-base">
                      Nutan College Official Weekly Mess Menu (4 Meals / Day)
                    </h3>
                    <p className="text-[11px] text-gray-300">
                      Breakfast, Lunch, Evening Snacks &amp; Dinner • Veg + Wed Egg Curry + Sun Chicken/Paneer
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowFullWeekMenu(!showFullWeekMenu)}
                  className="px-3 py-1 rounded-full text-xs font-bold bg-white/15 hover:bg-white/25 text-white cursor-pointer"
                >
                  {showFullWeekMenu ? 'Day-by-Day Card View' : 'View Full 7-Day Table'}
                </button>
              </div>

              {!showFullWeekMenu ? (
                <div className="p-4 bg-[#FAFBFD] space-y-3">
                  <div className="flex flex-wrap gap-1.5">
                    {artifact.weeklyMessMenu.map((m, idx) => (
                      <button
                        key={m.day}
                        type="button"
                        onClick={() => setSelectedMenuDay(idx)}
                        className={`px-3 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                          selectedMenuDay === idx
                            ? 'bg-[#FF4500] text-white shadow-2xs'
                            : 'bg-white border border-gray-200 text-gray-700 hover:border-[#0079D3]'
                        }`}
                      >
                        {m.day}
                      </button>
                    ))}
                  </div>

                  {(() => {
                    const dayMenu = artifact.weeklyMessMenu[selectedMenuDay] || artifact.weeklyMessMenu[0];
                    const slots = [
                      { title: 'Breakfast (7:30 – 9:15 AM)', items: dayMenu.breakfast, tone: 'border-amber-200 bg-amber-50/60' },
                      { title: 'Lunch (12:30 – 2:15 PM)', items: dayMenu.lunch, tone: 'border-emerald-200 bg-emerald-50/50' },
                      { title: 'Evening Snacks (5:00 – 6:00 PM)', items: dayMenu.snacks, tone: 'border-sky-200 bg-sky-50/50' },
                      { title: 'Dinner (7:45 – 9:30 PM)', items: dayMenu.dinner, tone: 'border-purple-200 bg-purple-50/50' },
                    ];
                    return (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {slots.map((slot) => (
                          <div key={slot.title} className={`rounded-xl border p-3 ${slot.tone}`}>
                            <div className="text-[11px] font-extrabold uppercase tracking-wide text-gray-800 mb-2">
                              {slot.title}
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                              {slot.items.map((dish) => {
                                const isChicken = dish.toLowerCase().includes('chicken');
                                const isEgg = dish.toLowerCase().includes('egg');
                                return (
                                  <span
                                    key={dish}
                                    className={`px-2 py-0.5 rounded-md text-xs font-semibold border ${
                                      isChicken
                                        ? 'bg-rose-600 text-white border-rose-700'
                                        : isEgg
                                        ? 'bg-amber-300 text-amber-950 border-amber-400'
                                        : 'bg-white text-gray-800 border-gray-200'
                                    }`}
                                  >
                                    {dish}
                                  </span>
                                );
                              })}
                            </div>
                          </div>
                        ))}
                      </div>
                    );
                  })()}
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-[#F6F7F8] border-b border-[#EDEFF1] text-gray-600 uppercase text-[10px]">
                        <th className="py-2.5 px-3 font-bold">Day</th>
                        <th className="py-2.5 px-3 font-bold">Breakfast</th>
                        <th className="py-2.5 px-3 font-bold">Lunch</th>
                        <th className="py-2.5 px-3 font-bold">Snacks</th>
                        <th className="py-2.5 px-3 font-bold">Dinner</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EDEFF1]">
                      {artifact.weeklyMessMenu.map((row) => (
                        <tr key={row.day} className="bg-white odd:bg-[#FAFBFD]">
                          <td className="py-2.5 px-3 font-extrabold text-[#0079D3] whitespace-nowrap">{row.day}</td>
                          <td className="py-2.5 px-3 text-gray-700">{row.breakfast.join(', ')}</td>
                          <td className="py-2.5 px-3 text-gray-700">{row.lunch.join(', ')}</td>
                          <td className="py-2.5 px-3 text-gray-700">{row.snacks.join(', ')}</td>
                          <td className="py-2.5 px-3 text-gray-700">{row.dinner.join(', ')}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* NMIET Bus & Train Timings Schedule */}
          {artifact.busSchedule && (
            <div className="mt-6 rounded-xl border border-[#EDEFF1] overflow-hidden">
              <div className="bg-[#F6F7F8] px-4 py-3 border-b border-[#EDEFF1] flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Bus className="w-4 h-4 text-[#0079D3]" />
                  <h3 className="font-bold text-sm sm:text-base text-[#1A1A1B]">
                    NMIET College Bus, PMPML 305 &amp; Local Train Timings
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-gray-600">
                  <Clock className="w-3.5 h-3.5 text-[#FF4500]" /> Transport Helpline: 02114-231666 / +91 74230 80910
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-white border-b border-[#EDEFF1] text-gray-500 uppercase text-[10px]">
                      <th className="py-2.5 px-4 font-bold">Transport Mode / Route</th>
                      <th className="py-2.5 px-4 font-bold">Key Stops</th>
                      <th className="py-2.5 px-4 font-bold">Morning Timing</th>
                      <th className="py-2.5 px-4 font-bold">Evening Return</th>
                      <th className="py-2.5 px-4 font-bold">Frequency / Notes</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EDEFF1]">
                    {artifact.busSchedule.map((b, idx) => (
                      <tr key={b.route} className={idx % 2 === 0 ? 'bg-white' : 'bg-[#FAFBFD]'}>
                        <td className="py-3 px-4 font-bold text-[#1A1A1B]">{b.route}</td>
                        <td className="py-3 px-4 text-gray-700 text-xs">{b.stops}</td>
                        <td className="py-3 px-4 font-semibold text-[#0079D3] text-xs">{b.morning}</td>
                        <td className="py-3 px-4 font-semibold text-[#FF4500] text-xs">{b.evening}</td>
                        <td className="py-3 px-4 text-gray-600 text-xs">{b.frequency}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Structured Official Details & Rules */}
          {artifact.structuredSections && artifact.structuredSections.length > 0 && (
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              {artifact.structuredSections.map((sec) => (
                <div
                  key={sec.heading}
                  className="rounded-xl border border-[#EDEFF1] bg-[#FAFBFD] p-4"
                >
                  <h4 className="font-bold text-sm text-[#1A1A1B] mb-2.5 flex items-center gap-1.5">
                    <Star className="w-4 h-4 text-[#FF4500]" />
                    {sec.heading}
                  </h4>
                  <ul className="space-y-2">
                    {sec.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs sm:text-sm text-gray-700 leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {/* Private Parent Notes Pad */}
          {onUpdateParentNote && (
            <div className="mt-6 rounded-xl border border-blue-200 bg-blue-50/40 p-4">
              <div className="flex items-center justify-between mb-2">
                <label
                  htmlFor={`note-${artifact.id}`}
                  className="text-xs font-bold uppercase tracking-wide text-[#0079D3] flex items-center gap-1.5"
                >
                  <StickyNote className="w-4 h-4" />
                  {t.privateNotesTitle} {artifact.channel}
                </label>
                <span className="text-[11px] text-gray-500">{t.autoSavedDossier}</span>
              </div>
              <textarea
                id={`note-${artifact.id}`}
                rows={2}
                value={parentNote}
                onChange={(e) => onUpdateParentNote(artifact.id, e.target.value)}
                placeholder={t.privateNotePlaceholder}
                className="w-full text-xs sm:text-sm bg-white border border-blue-200 rounded-lg p-2.5 outline-none focus:border-[#0079D3]"
              />
            </div>
          )}
        </div>
      </article>

      {/* Reddit-Style Honest Reviews & Live Chat System */}
      <ReviewSection
        lang={lang}
        artifact={artifact}
        commentVotes={commentVotes}
        onVoteComment={onVoteComment}
        helpfulReviews={helpfulReviews}
        onToggleHelpful={onToggleHelpful}
        onAddReview={onAddReview}
        onReplySubmit={onReplySubmit}
      />

      {/* Fullscreen Photo Lightbox */}
      {lightboxOpen && activePhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/15 hover:bg-white/25 text-white cursor-pointer"
            aria-label="Close zoom view"
          >
            <X className="w-6 h-6" />
          </button>
          <div
            className="max-w-5xl w-full space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activePhoto.url}
              alt={activePhoto.title}
              className="w-full max-h-[80vh] object-contain rounded-lg"
            />
            <div className="text-white text-center">
              <div className="font-bold text-base">{activePhoto.title}</div>
              <p className="text-xs sm:text-sm text-gray-300 mt-0.5">{activePhoto.caption}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
