import React, { useState } from 'react';
import { X, MessageSquarePlus, Send } from 'lucide-react';

export default function AskQuickModal({ isOpen, onClose, artifacts, onSubmitReview }) {
  const [artifactId, setArtifactId] = useState(artifacts[0]?.id || 'hostel-management');
  const [role, setRole] = useState('parent');
  const [author, setAuthor] = useState('');
  const [flair, setFlair] = useState('');
  const [body, setBody] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!body.trim()) return;

    const cleanHandle = author.trim()
      ? author.trim().startsWith('u/')
        ? author.trim()
        : `u/${author.trim().replace(/\s+/g, '_')}`
      : role === 'parent'
      ? 'u/New_Parent_2026'
      : 'u/Verified_Student';

    onSubmitReview(artifactId, {
      id: `rev-${Date.now()}`,
      author: cleanHandle,
      flair:
        flair.trim() ||
        (role === 'parent' ? 'Parent • Admission 2026' : 'Student • Verified Resident'),
      role,
      timestamp: 'Just now',
      upvotes: 1,
      honestyScore: role === 'student' ? 4.5 : undefined,
      pros: [],
      cons: [],
      body: body.trim(),
      replies: [],
    });

    setBody('');
    setFlair('');
    onClose(artifactId);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={() => onClose()}
    >
      <div
        className="bg-white rounded-2xl max-w-lg w-full shadow-2xl border border-[#EDEFF1] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#FF4500] text-white px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MessageSquarePlus className="w-5 h-5" />
            <h3 className="font-bold text-base">Ask a Parent Question or Post Student Review</h3>
          </div>
          <button
            type="button"
            onClick={() => onClose()}
            className="p-1 rounded-full hover:bg-white/20 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-3.5">
          <div>
            <label className="block text-xs font-bold text-gray-600 mb-1">
              Select Campus Artifact Channel
            </label>
            <select
              value={artifactId}
              onChange={(e) => setArtifactId(e.target.value)}
              className="w-full text-sm bg-[#F6F7F8] border border-gray-300 rounded-xl px-3 py-2 outline-none focus:border-[#0079D3]"
            >
              {artifacts.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.channel} — {a.category}
                </option>
              ))}
            </select>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setRole('parent')}
              className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                role === 'parent'
                  ? 'bg-purple-600 text-white border-purple-600'
                  : 'bg-[#F6F7F8] text-gray-700 border-gray-200'
              }`}
            >
              I am a Parent Asking
            </button>
            <button
              type="button"
              onClick={() => setRole('student')}
              className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                role === 'student'
                  ? 'bg-[#0079D3] text-white border-[#0079D3]'
                  : 'bg-[#F6F7F8] text-gray-700 border-gray-200'
              }`}
            >
              I am a Student Reviewing
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <input
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="Your handle (optional)"
              className="text-xs bg-[#F6F7F8] border border-gray-300 rounded-xl px-3 py-2 outline-none focus:border-[#0079D3]"
            />
            <input
              type="text"
              value={flair}
              onChange={(e) => setFlair(e.target.value)}
              placeholder={
                role === 'parent' ? 'e.g. Parent • Pune' : 'e.g. CSE 26 • Hosteler'
              }
              className="text-xs bg-[#F6F7F8] border border-gray-300 rounded-xl px-3 py-2 outline-none focus:border-[#0079D3]"
            />
          </div>

          <textarea
            rows={4}
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Write your candid question or review..."
            className="w-full text-sm bg-[#F6F7F8] border border-gray-300 rounded-xl p-3 outline-none focus:border-[#0079D3]"
            required
          />

          <div className="flex justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={() => onClose()}
              className="px-4 py-2 rounded-full text-xs font-semibold text-gray-600 hover:bg-gray-100 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-xs font-bold bg-[#FF4500] hover:bg-[#E03D00] text-white cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" /> Post & Open Channel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
