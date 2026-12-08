import React from 'react';
import {
  ArrowBigUp,
  ArrowBigDown,
  MessageSquare,
  Bookmark,
  ShieldCheck,
  Star,
  Images,
  IndianRupee,
  ChevronRight,
} from 'lucide-react';
import { countAllComments } from '../utils/reviewUtils';
import { getT, getLocalizedArtifact } from '../utils/i18n';
import { TRUTH_LAYER_DATA } from '../utils/truthEngine';

export default function ArtifactFeedCard({
  lang = 'en',
  artifact: rawArtifact,
  userVote,
  onVote,
  isSaved,
  onToggleSave,
  onOpenArtifact,
  onOpenTruthLayer,
}) {
  const t = getT(lang);
  const artifact = getLocalizedArtifact(rawArtifact, lang);
  const truth = TRUTH_LAYER_DATA[artifact.id];
  const displayVotes = artifact.upvotes + (userVote === 'up' ? 1 : userVote === 'down' ? -1 : 0);
  const totalComments = countAllComments(artifact.reviews);
  const topReview = artifact.reviews?.[0];

  return (
    <article className="bg-white rounded-xl border border-[#EDEFF1] hover:border-[#0079D3]/60 hover:shadow-md transition-all duration-200 shadow-2xs overflow-hidden flex">
      {/* Left Reddit-style Vote Rail */}
      <div className="w-11 sm:w-12 bg-[#F8F9FA] border-r border-[#EDEFF1] flex flex-col items-center py-3 gap-1 shrink-0">
        <button
          type="button"
          onClick={() => onVote(artifact.id, 'up')}
          className={`p-1 rounded hover:bg-gray-200 transition-colors cursor-pointer ${
            userVote === 'up' ? 'text-[#FF4500]' : 'text-gray-500'
          }`}
          aria-label="Upvote artifact"
        >
          <ArrowBigUp className={`w-6 h-6 ${userVote === 'up' ? 'fill-[#FF4500]' : ''}`} />
        </button>
        <span
          className={`text-xs font-bold tabular-nums ${
            userVote === 'up'
              ? 'text-[#FF4500]'
              : userVote === 'down'
              ? 'text-[#7193FF]'
              : 'text-[#1A1A1B]'
          }`}
        >
          {displayVotes}
        </span>
        <button
          type="button"
          onClick={() => onVote(artifact.id, 'down')}
          className={`p-1 rounded hover:bg-gray-200 transition-colors cursor-pointer ${
            userVote === 'down' ? 'text-[#7193FF]' : 'text-gray-500'
          }`}
          aria-label="Downvote artifact"
        >
          <ArrowBigDown className={`w-6 h-6 ${userVote === 'down' ? 'fill-[#7193FF]' : ''}`} />
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-3.5 sm:p-4 min-w-0">
        {/* Post Metadata Header */}
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs mb-1.5">
          <button
            type="button"
            onClick={() => onOpenArtifact(artifact.id)}
            className="font-bold text-[#1A1A1B] hover:text-[#0079D3] hover:underline cursor-pointer"
          >
            {artifact.channel}
          </button>
          <span className="text-gray-400">•</span>
          <span className="text-gray-500">{artifact.postedBy}</span>
          <span className="text-gray-400">•</span>
          <span className="text-gray-500">{artifact.postedTime}</span>

          <div className="ml-auto flex items-center gap-1.5">
            {truth && onOpenTruthLayer && (
              <button
                type="button"
                onClick={() => onOpenTruthLayer(artifact.id, 'truth')}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-blue-50 text-[#0079D3] border border-blue-200 hover:bg-blue-100 cursor-pointer"
                title="Open Truth Layer: Official vs Student vs Parent Verified Numbers"
              >
                Truth {truth.truthScore}%
              </button>
            )}
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
              <ShieldCheck className="w-3 h-3" /> {artifact.verifiedBadge}
            </span>
          </div>
        </div>

        {/* Title & Subtitle */}
        <button
          type="button"
          onClick={() => onOpenArtifact(artifact.id)}
          className="text-left block w-full group cursor-pointer"
        >
          <h2 className="text-base sm:text-lg font-bold text-[#1A1A1B] group-hover:text-[#0079D3] transition-colors leading-snug">
            {artifact.title}
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 mt-1 leading-relaxed">
            {artifact.subtitle}
          </p>
        </button>

        {/* Quick Highlights Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-3">
          {artifact.quickHighlights.map((item) => (
            <div
              key={item.label}
              className="bg-[#F6F7F8] border border-[#EDEFF1] rounded-lg px-2.5 py-2"
            >
              <div className="text-[10px] font-semibold uppercase tracking-wide text-gray-500 truncate">
                {item.label}
              </div>
              <div className="text-xs font-bold text-[#1A1A1B] mt-0.5 truncate">{item.value}</div>
            </div>
          ))}
        </div>

        {/* Photo Strip Preview */}
        {artifact.photos && artifact.photos.length > 0 && (
          <div className="mt-3">
            <div className="flex items-center justify-between text-[11px] text-gray-500 mb-1.5">
              <span className="inline-flex items-center gap-1 font-semibold text-gray-700">
                <Images className="w-3.5 h-3.5 text-[#0079D3]" />
                {artifact.photos.length} {t.verifiedPhotosInside}
              </span>
              <span className="inline-flex items-center gap-1 font-semibold text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded">
                <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                {artifact.transparencyRating}{t.honestySuffix}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {artifact.photos.slice(0, 3).map((photo, idx) => (
                <button
                  key={photo.title}
                  type="button"
                  onClick={() => onOpenArtifact(artifact.id, idx)}
                  className="relative h-28 sm:h-32 rounded-lg overflow-hidden border border-gray-200 group cursor-pointer text-left"
                >
                  <img
                    src={photo.url}
                    alt={photo.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                  <span className="absolute top-1.5 left-1.5 text-[10px] font-semibold px-1.5 py-0.5 rounded bg-black/60 text-white backdrop-blur-xs">
                    {photo.tag}
                  </span>
                  <span className="absolute bottom-1.5 left-2 right-2 text-[11px] font-semibold text-white truncate">
                    {photo.title}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Pinned Top Honest Student Review Snippet */}
        {topReview && (
          <div className="mt-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] p-2.5">
            <div className="flex flex-wrap items-center gap-1.5 text-[11px] mb-1">
              <span className="font-bold text-[#FF4500]">{t.topHonestReview}</span>
              <span className="text-gray-400">•</span>
              <span className="font-semibold text-gray-800">{topReview.author}</span>
              <span className="px-1.5 py-0.5 rounded bg-blue-50 text-[#0079D3] font-medium">
                {topReview.flair}
              </span>
              <span className="ml-auto text-gray-500 font-semibold">▲ {topReview.upvotes}</span>
            </div>
            <p className="text-xs text-gray-700 line-clamp-2 leading-relaxed">“{topReview.body}”</p>
          </div>
        )}

        {/* Footer Action Bar */}
        <div className="mt-3 pt-2.5 border-t border-[#EDEFF1] flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => onOpenArtifact(artifact.id)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0079D3] hover:bg-[#0062AA] text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              <IndianRupee className="w-3.5 h-3.5" />
              {t.openFullArtifact}
              <ChevronRight className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => onOpenArtifact(artifact.id, 0, true)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full hover:bg-gray-100 text-gray-600 text-xs font-semibold transition-colors cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" />
              <span>
                {totalComments} {t.reviewsChat}
              </span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => onToggleSave(artifact.id)}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
              isSaved
                ? 'bg-amber-50 text-amber-700 border border-amber-200'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-amber-500 text-amber-600' : ''}`} />
            {isSaved ? t.saved : t.save}
          </button>
        </div>
      </div>
    </article>
  );
}
