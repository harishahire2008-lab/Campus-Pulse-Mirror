import React, { useState } from 'react';
import {
  ArrowBigUp,
  ArrowBigDown,
  MessageSquareReply,
  MinusSquare,
  PlusSquare,
  GraduationCap,
  Users,
  ThumbsUp,
  AlertCircle,
  Send,
} from 'lucide-react';
import { getT } from '../utils/i18n';

export default function ReviewThread({
  lang = 'en',
  review,
  depth = 0,
  commentVotes,
  onVoteComment,
  helpfulReviews = {},
  onToggleHelpful,
  onReplySubmit,
}) {
  const t = getT(lang);
  const [collapsed, setCollapsed] = useState(false);
  const [replyOpen, setReplyOpen] = useState(false);
  const [replyAuthor, setReplyAuthor] = useState('');
  const [replyRole, setReplyRole] = useState('parent');
  const [replyBody, setReplyBody] = useState('');

  const voteState = commentVotes[review.id];
  const score =
    (review.upvotes || 0) + (voteState === 'up' ? 1 : voteState === 'down' ? -1 : 0);

  const handleSendReply = (e) => {
    e.preventDefault();
    if (!replyBody.trim()) return;

    const cleanName = replyAuthor.trim()
      ? replyAuthor.trim().startsWith('u/')
        ? replyAuthor.trim()
        : `u/${replyAuthor.trim().replace(/\s+/g, '_')}`
      : replyRole === 'parent'
      ? 'u/New_Parent_2026'
      : 'u/Verified_Senior';

    onReplySubmit(review.id, {
      id: `reply-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      author: cleanName,
      flair:
        replyRole === 'parent'
          ? 'Parent • Admission Inquiry 2026'
          : 'Verified Student • Campus Resident',
      role: replyRole,
      timestamp: 'Just now',
      upvotes: 1,
      body: replyBody.trim(),
      replies: [],
    });

    setReplyBody('');
    setReplyOpen(false);
    setCollapsed(false);
  };

  return (
    <div className={`${depth > 0 ? 'mt-3 pl-3 sm:pl-4 border-l-2 border-[#EDEFF1] hover:border-[#0079D3]/50 transition-colors' : 'bg-white rounded-xl border border-[#EDEFF1] p-3.5 sm:p-4 shadow-2xs'}`}>
      {/* Comment Header */}
      <div className="flex flex-wrap items-center gap-1.5 text-xs">
        <button
          type="button"
          onClick={() => setCollapsed(!collapsed)}
          className="text-gray-400 hover:text-[#0079D3] cursor-pointer"
          aria-label={collapsed ? 'Expand thread' : 'Collapse thread'}
        >
          {collapsed ? <PlusSquare className="w-3.5 h-3.5" /> : <MinusSquare className="w-3.5 h-3.5" />}
        </button>

        <span className="font-bold text-[#1A1A1B]">{review.author}</span>

        <span
          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold ${
            review.role === 'parent'
              ? 'bg-purple-50 text-purple-700 border border-purple-200'
              : 'bg-blue-50 text-[#0079D3] border border-blue-200'
          }`}
        >
          {review.role === 'parent' ? (
            <Users className="w-3 h-3" />
          ) : (
            <GraduationCap className="w-3 h-3" />
          )}
          {review.flair}
        </span>

        <span className="text-gray-400">•</span>
        <span className="text-gray-500">{review.timestamp}</span>

        {review.honestyScore && (
          <span className="ml-auto text-[11px] font-bold px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200">
            ★ {review.honestyScore}/5 Honest Rating
          </span>
        )}
      </div>

      {!collapsed && (
        <>
          {/* Optional Pros / Cons Badges */}
          {((review.pros && review.pros.length > 0) ||
            (review.cons && review.cons.length > 0)) && (
            <div className="flex flex-wrap gap-1.5 mt-2">
              {(review.pros || []).map((pro) => (
                <span
                  key={pro}
                  className="inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200"
                >
                  <ThumbsUp className="w-3 h-3" /> {pro}
                </span>
              ))}
              {(review.cons || []).map((con) => (
                <span
                  key={con}
                  className="inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 border border-amber-200"
                >
                  <AlertCircle className="w-3 h-3" /> {con}
                </span>
              ))}
            </div>
          )}

          {/* Review / Comment Body */}
          <p className="text-sm text-[#1A1A1B] leading-relaxed mt-2 whitespace-pre-line">
            {review.body}
          </p>

          {/* Vote & Reply Actions */}
          <div className="flex items-center gap-3 mt-2.5 text-xs text-gray-500 font-semibold">
            <div className="inline-flex items-center gap-1 bg-[#F6F7F8] rounded-full px-2 py-0.5 border border-[#EDEFF1]">
              <button
                type="button"
                onClick={() => onVoteComment(review.id, 'up')}
                className={`p-0.5 rounded hover:bg-gray-200 cursor-pointer ${
                  voteState === 'up' ? 'text-[#FF4500]' : 'text-gray-500'
                }`}
                aria-label="Upvote comment"
              >
                <ArrowBigUp className={`w-4 h-4 ${voteState === 'up' ? 'fill-[#FF4500]' : ''}`} />
              </button>
              <span
                className={`tabular-nums ${
                  voteState === 'up'
                    ? 'text-[#FF4500]'
                    : voteState === 'down'
                    ? 'text-[#7193FF]'
                    : 'text-gray-700'
                }`}
              >
                {score}
              </span>
              <button
                type="button"
                onClick={() => onVoteComment(review.id, 'down')}
                className={`p-0.5 rounded hover:bg-gray-200 cursor-pointer ${
                  voteState === 'down' ? 'text-[#7193FF]' : 'text-gray-500'
                }`}
                aria-label="Downvote comment"
              >
                <ArrowBigDown className={`w-4 h-4 ${voteState === 'down' ? 'fill-[#7193FF]' : ''}`} />
              </button>
            </div>

            <button
              type="button"
              onClick={() => setReplyOpen(!replyOpen)}
              className="inline-flex items-center gap-1 px-2 py-1 rounded-full hover:bg-gray-100 text-gray-600 hover:text-[#0079D3] transition-colors cursor-pointer"
            >
              <MessageSquareReply className="w-3.5 h-3.5" />
              {t.replyBtn}
            </button>

            {onToggleHelpful && (
              <button
                type="button"
                onClick={() => onToggleHelpful(review.id)}
                className={`inline-flex items-center gap-1 px-2 py-1 rounded-full transition-colors cursor-pointer ${
                  helpfulReviews[review.id]
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    : 'hover:bg-gray-100 text-gray-600'
                }`}
              >
                <ThumbsUp className="w-3 h-3" />
                {t.helpfulBtn} ({(review.helpfulCount || 12) + (helpfulReviews[review.id] ? 1 : 0)})
              </button>
            )}

            {(review.replies || []).length > 0 && (
              <span className="text-[11px] text-gray-400">
                {review.replies.length} {review.replies.length === 1 ? 'reply' : 'replies'}
              </span>
            )}
          </div>

          {/* Inline Reply Form */}
          {replyOpen && (
            <form
              onSubmit={handleSendReply}
              className="mt-3 p-3 rounded-lg bg-[#F6F7F8] border border-[#EDEFF1] space-y-2.5"
            >
              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={replyRole}
                  onChange={(e) => setReplyRole(e.target.value)}
                  className="text-xs font-medium bg-white border border-gray-300 rounded-md px-2.5 py-1.5 outline-none focus:border-[#0079D3]"
                >
                  <option value="parent">I am a Parent asking follow-up</option>
                  <option value="student">I am a Student replying</option>
                </select>
                <input
                  type="text"
                  value={replyAuthor}
                  onChange={(e) => setReplyAuthor(e.target.value)}
                  placeholder="Your name or handle (optional)"
                  className="flex-1 min-w-[160px] text-xs bg-white border border-gray-300 rounded-md px-2.5 py-1.5 outline-none focus:border-[#0079D3]"
                />
              </div>

              <textarea
                rows={2}
                value={replyBody}
                onChange={(e) => setReplyBody(e.target.value)}
                placeholder="Write your question or honest reply..."
                className="w-full text-xs sm:text-sm bg-white border border-gray-300 rounded-md p-2.5 outline-none focus:border-[#0079D3]"
                required
              />

              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setReplyOpen(false)}
                  className="px-3 py-1.5 rounded-full text-xs font-semibold text-gray-600 hover:bg-gray-200 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#0079D3] hover:bg-[#0062AA] text-white cursor-pointer"
                >
                  <Send className="w-3 h-3" /> Post Reply
                </button>
              </div>
            </form>
          )}

          {/* Recursive Child Replies */}
          {review.replies && review.replies.length > 0 && (
            <div className="mt-2">
              {review.replies.map((child) => (
                <ReviewThread
                  key={child.id}
                  lang={lang}
                  review={child}
                  depth={depth + 1}
                  commentVotes={commentVotes}
                  onVoteComment={onVoteComment}
                  helpfulReviews={helpfulReviews}
                  onToggleHelpful={onToggleHelpful}
                  onReplySubmit={onReplySubmit}
                />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
