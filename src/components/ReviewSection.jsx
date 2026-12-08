import React, { useState, useMemo } from 'react';
import {
  MessageSquare,
  Search,
  Sparkles,
  Send,
  Star,
  Filter,
} from 'lucide-react';
import ReviewThread from './ReviewThread';
import { countAllComments } from '../utils/reviewUtils';
import { getT } from '../utils/i18n';

export default function ReviewSection({
  lang = 'en',
  artifact,
  commentVotes,
  onVoteComment,
  helpfulReviews,
  onToggleHelpful,
  onAddReview,
  onReplySubmit,
}) {
  const t = getT(lang);
  const [sortBy, setSortBy] = useState('top'); // top | recent | candid
  const [roleFilter, setRoleFilter] = useState('all'); // all | student | parent
  const [commentSearch, setCommentSearch] = useState('');

  // Composer State
  const [role, setRole] = useState('parent');
  const [authorName, setAuthorName] = useState('');
  const [flair, setFlair] = useState('');
  const [honestyScore, setHonestyScore] = useState(4.5);
  const [prosInput, setProsInput] = useState('');
  const [consInput, setConsInput] = useState('');
  const [body, setBody] = useState('');

  const totalComments = countAllComments(artifact.reviews);

  const filteredReviews = useMemo(() => {
    const query = commentSearch.trim().toLowerCase();
    let list = [...(artifact.reviews || [])];

    if (roleFilter !== 'all') {
      list = list.filter((r) => r.role === roleFilter);
    }

    if (query) {
      list = list.filter((r) => {
        const text = `${r.author} ${r.flair} ${r.body} ${(r.pros || []).join(' ')} ${(r.cons || []).join(' ')}`.toLowerCase();
        return text.includes(query);
      });
    }

    if (sortBy === 'top') {
      list.sort((a, b) => (b.upvotes || 0) - (a.upvotes || 0));
    } else if (sortBy === 'candid') {
      list.sort((a, b) => (a.honestyScore || 5) - (b.honestyScore || 5));
    }
    // 'recent' keeps insertion order (newest added at top)
    return list;
  }, [artifact.reviews, roleFilter, commentSearch, sortBy]);

  const handlePost = (e) => {
    e.preventDefault();
    if (!body.trim()) return;

    const cleanHandle = authorName.trim()
      ? authorName.trim().startsWith('u/')
        ? authorName.trim()
        : `u/${authorName.trim().replace(/\s+/g, '_')}`
      : role === 'parent'
      ? 'u/Parent_Admission2026'
      : 'u/Campus_Student_Verified';

    const defaultFlair =
      role === 'parent'
        ? 'Parent • Admission 2026 Inquiry'
        : 'B.Tech Student • Verified Resident';

    const prosList = prosInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const consList = consInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    onAddReview(artifact.id, {
      id: `rev-${Date.now()}`,
      author: cleanHandle,
      flair: flair.trim() || defaultFlair,
      role,
      timestamp: 'Just now',
      upvotes: 1,
      honestyScore: role === 'student' ? Number(honestyScore) : undefined,
      pros: prosList,
      cons: consList,
      body: body.trim(),
      replies: [],
    });

    setBody('');
    setProsInput('');
    setConsInput('');
    setFlair('');
  };

  return (
    <section id="artifact-reviews-chat" className="space-y-4">
      {/* Header Banner */}
      <div className="bg-white rounded-xl border border-[#EDEFF1] p-4 shadow-2xs">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#FFF1EB] text-[#FF4500] flex items-center justify-center">
              <MessageSquare className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-base text-[#1A1A1B]">
                {t.reviewsHeader} ({totalComments})
              </h3>
              <p className="text-xs text-gray-500">
                {t.reviewsSubheader}{' '}
                <span className="font-semibold text-gray-700">{artifact.channel}</span>
              </p>
            </div>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-50 border border-amber-200 text-xs font-bold text-amber-800">
            <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
            {artifact.transparencyRating} / 5.0 Honest Rating
          </div>
        </div>

        {/* Live Composer */}
        <form
          onSubmit={handlePost}
          className="rounded-xl bg-[#F8F9FA] border border-[#EDEFF1] p-3.5 space-y-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold text-gray-700 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#FF4500]" />
              {t.composerPrompt}
            </span>

            <div className="inline-flex rounded-full bg-white p-0.5 border border-gray-200 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setRole('parent')}
                className={`px-3 py-1 rounded-full transition-colors cursor-pointer ${
                  role === 'parent' ? 'bg-purple-600 text-white' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {t.parentQuestionBtn}
              </button>
              <button
                type="button"
                onClick={() => setRole('student')}
                className={`px-3 py-1 rounded-full transition-colors cursor-pointer ${
                  role === 'student' ? 'bg-[#0079D3] text-white' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {t.studentReviewBtn}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <input
              type="text"
              value={authorName}
              onChange={(e) => setAuthorName(e.target.value)}
              placeholder="Handle e.g. Ramesh_Parent or Priya_CSE26"
              className="text-xs bg-white border border-gray-300 rounded-lg px-3 py-2 outline-none focus:border-[#0079D3]"
            />
            <input
              type="text"
              value={flair}
              onChange={(e) => setFlair(e.target.value)}
              placeholder={
                role === 'parent'
                  ? 'Flair e.g. Parent • Evaluating CSE'
                  : 'Flair e.g. CSE 26 • Twin AC Block-B'
              }
              className="text-xs bg-white border border-gray-300 rounded-lg px-3 py-2 outline-none focus:border-[#0079D3]"
            />
            {role === 'student' ? (
              <div className="flex items-center justify-between bg-white border border-gray-300 rounded-lg px-3 py-1.5 text-xs">
                <span className="text-gray-600 font-medium">Honest Rating:</span>
                <select
                  value={honestyScore}
                  onChange={(e) => setHonestyScore(e.target.value)}
                  className="font-bold text-amber-700 outline-none bg-transparent cursor-pointer"
                >
                  <option value="5">5.0 ★ Excellent</option>
                  <option value="4.5">4.5 ★ Very Good</option>
                  <option value="4">4.0 ★ Good</option>
                  <option value="3.5">3.5 ★ Mixed / Fair</option>
                  <option value="3">3.0 ★ Needs Work</option>
                </select>
              </div>
            ) : (
              <div className="flex items-center text-[11px] text-purple-700 bg-purple-50 border border-purple-200 rounded-lg px-3 py-1.5">
                Students & wardens reply directly in thread
              </div>
            )}
          </div>

          {role === 'student' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <input
                type="text"
                value={prosInput}
                onChange={(e) => setProsInput(e.target.value)}
                placeholder="Pros (comma separated, e.g. Fast Wi-Fi, Safe gate)"
                className="text-xs bg-white border border-emerald-200 rounded-lg px-3 py-2 outline-none focus:border-emerald-500"
              />
              <input
                type="text"
                value={consInput}
                onChange={(e) => setConsInput(e.target.value)}
                placeholder="Honest Cons (comma separated, e.g. Strict 9:30 PM curfew)"
                className="text-xs bg-white border border-amber-200 rounded-lg px-3 py-2 outline-none focus:border-amber-500"
              />
            </div>
          )}

          <textarea
            rows={3}
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder={
              role === 'parent'
                ? `Ask anything about ${artifact.channel} — e.g. room allotment, hidden costs, safety, or placement support...`
                : `Share your unfiltered student experience in ${artifact.channel} so new parents know both strengths and real drawbacks...`
            }
            className="w-full text-sm bg-white border border-gray-300 rounded-lg p-3 outline-none focus:border-[#0079D3]"
            required
          />

          <div className="flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FF4500] hover:bg-[#E03D00] text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              {role === 'parent' ? t.postQuestionBtn : t.publishReviewBtn}
            </button>
          </div>
        </form>

        {/* Sort, Role Filter & Comment Search */}
        <div className="mt-4 pt-3 border-t border-[#EDEFF1] flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-semibold text-gray-500 inline-flex items-center gap-1 mr-1">
              <Filter className="w-3.5 h-3.5" /> {t.sortLabel}
            </span>
            {[
              { id: 'top', label: t.sortTop },
              { id: 'recent', label: t.sortNewest },
              { id: 'candid', label: t.sortCritical },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setSortBy(opt.id)}
                className={`px-2.5 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  sortBy === opt.id
                    ? 'bg-[#1A1A1B] text-white'
                    : 'bg-[#F6F7F8] text-gray-600 hover:bg-gray-200'
                }`}
              >
                {opt.label}
              </button>
            ))}

            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="ml-1 text-xs font-semibold bg-[#F6F7F8] border border-[#EDEFF1] rounded-full px-2.5 py-1 outline-none cursor-pointer"
            >
              <option value="all">{t.allVoices}</option>
              <option value="student">{t.studentsOnly}</option>
              <option value="parent">{t.parentsOnly}</option>
            </select>
          </div>

          <div className="relative min-w-[200px] flex-1 sm:flex-initial">
            <Search className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={commentSearch}
              onChange={(e) => setCommentSearch(e.target.value)}
              placeholder={t.searchReviewsPlaceholder}
              className="w-full text-xs bg-[#F6F7F8] border border-[#EDEFF1] rounded-full pl-8 pr-3 py-1.5 outline-none focus:bg-white focus:border-[#0079D3]"
            />
          </div>
        </div>
      </div>

      {/* Review Threads List */}
      <div className="space-y-3">
        {filteredReviews.length === 0 ? (
          <div className="bg-white rounded-xl border border-[#EDEFF1] p-8 text-center text-sm text-gray-500">
            No reviews match your filter. Try clearing the search or be the first to post!
          </div>
        ) : (
          filteredReviews.map((review) => (
            <ReviewThread
              key={review.id}
              lang={lang}
              review={review}
              commentVotes={commentVotes}
              onVoteComment={onVoteComment}
              helpfulReviews={helpfulReviews}
              onToggleHelpful={onToggleHelpful}
              onReplySubmit={(parentId, reply) => onReplySubmit(artifact.id, parentId, reply)}
            />
          ))
        )}
      </div>
    </section>
  );
}
