import React from 'react';
import {
  ShieldCheck,
  PhoneCall,
  CheckSquare,
  Square,
  Flame,
  MessageSquare,
  ArrowUpRight,
  Award,
} from 'lucide-react';
import { CAMPUS_PROFILE } from '../data/artifactsData';
import { collectTrendingReviews } from '../utils/reviewUtils';
import { getT } from '../utils/i18n';
import RoiPaybackWidget from './RoiPaybackWidget';

const CHECKLIST_IDS = ['chk-1', 'chk-2', 'chk-3', 'chk-4', 'chk-5'];

export default function RightSidebar({
  lang = 'en',
  artifacts,
  checklistState,
  onToggleChecklist,
  onOpenArtifact,
}) {
  const t = getT(lang);
  const trending = collectTrendingReviews(artifacts);
  const completedCount = CHECKLIST_IDS.filter((id) => checklistState[id]).length;

  return (
    <aside className="space-y-3.5 print:hidden">
      {/* Community Info Card */}
      <div className="bg-white rounded-xl border border-[#EDEFF1] overflow-hidden shadow-2xs">
        <div className="h-12 bg-gradient-to-r from-[#0079D3] to-[#005BA1] px-4 flex items-center justify-between text-white">
          <span className="text-xs font-bold tracking-wide uppercase">
            {CAMPUS_PROFILE.admissionCycle}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-semibold bg-white/20 px-2 py-0.5 rounded-full">
            <Award className="w-3.5 h-3.5" /> {CAMPUS_PROFILE.transparencyScore}/100
          </span>
        </div>

        <div className="p-4 space-y-3">
          <div>
            <h3 className="font-bold text-sm text-[#1A1A1B]">{CAMPUS_PROFILE.collegeName}</h3>
            <p className="text-xs text-gray-500 mt-0.5">{CAMPUS_PROFILE.campusLocation}</p>
            <p className="text-[11px] font-bold text-[#0079D3] mt-1">{CAMPUS_PROFILE.dteCode}</p>
            <p className="text-[11px] font-medium text-emerald-700 mt-1 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
              {CAMPUS_PROFILE.accreditation}
            </p>
          </div>

          <p className="text-xs text-gray-600 leading-relaxed">
            Official <strong>NMIET Talegaon</strong> photos, Maharashtra FRA fee structures, PCET
            placement stats, and candid student &amp; parent reviews.{' '}
            <a
              href={CAMPUS_PROFILE.officialWebsite}
              target="_blank"
              rel="noreferrer"
              className="text-[#0079D3] font-semibold hover:underline"
            >
              nmiet.edu.in ↗
            </a>
          </p>

          <div className="grid grid-cols-2 gap-2 pt-1 border-t border-gray-100">
            <div className="bg-[#F6F7F8] rounded-lg p-2">
              <div className="text-[10px] uppercase text-gray-500 font-semibold">
                {t.admissionsDesk}
              </div>
              <div className="text-xs font-bold text-[#1A1A1B] flex items-center gap-1 mt-0.5">
                <PhoneCall className="w-3 h-3 text-[#0079D3] shrink-0" />
                <span className="truncate">{CAMPUS_PROFILE.helpline}</span>
              </div>
            </div>
            <div className="bg-emerald-50 rounded-lg p-2">
              <div className="text-[10px] uppercase text-emerald-700 font-semibold">
                {t.antiRagging}
              </div>
              <div className="text-xs font-bold text-emerald-900 mt-0.5">
                {CAMPUS_PROFILE.antiRaggingHelpline.split(' ')[0]}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive ROI & Payback Visualizer */}
      <RoiPaybackWidget lang={lang} />

      {/* Interactive Parent Readiness Checklist */}
      <div className="bg-white rounded-xl border border-[#EDEFF1] p-4 shadow-2xs">
        <div className="flex items-center justify-between mb-2.5">
          <h4 className="font-bold text-xs uppercase tracking-wider text-gray-700">
            {t.readinessTitle}
          </h4>
          <span className="text-xs font-semibold text-[#0079D3]">
            {completedCount}/{CHECKLIST_IDS.length}
          </span>
        </div>

        <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden mb-3">
          <div
            className="h-full bg-[#0079D3] transition-all duration-300"
            style={{ width: `${(completedCount / CHECKLIST_IDS.length) * 100}%` }}
          />
        </div>

        <ul className="space-y-2">
          {CHECKLIST_IDS.map((id, idx) => {
            const done = !!checklistState[id];
            const label = t.checklistItems[idx];
            return (
              <li key={id}>
                <button
                  type="button"
                  onClick={() => onToggleChecklist(id)}
                  className="w-full flex items-start gap-2 text-left text-xs group cursor-pointer"
                >
                  {done ? (
                    <CheckSquare className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <Square className="w-4 h-4 text-gray-400 group-hover:text-[#0079D3] shrink-0 mt-0.5" />
                  )}
                  <span className={done ? 'line-through text-gray-400' : 'text-gray-700'}>
                    {label}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Trending Honest Student Reviews */}
      <div className="bg-white rounded-xl border border-[#EDEFF1] p-4 shadow-2xs">
        <div className="flex items-center gap-1.5 mb-3">
          <Flame className="w-4 h-4 text-[#FF4500]" />
          <h4 className="font-bold text-xs uppercase tracking-wider text-gray-700">
            {t.trendingTitle}
          </h4>
        </div>

        <div className="space-y-3">
          {trending.map((rev) => (
            <button
              key={rev.id}
              type="button"
              onClick={() => onOpenArtifact(rev.artifactId)}
              className="w-full text-left p-2.5 rounded-lg bg-[#F6F7F8] hover:bg-[#EDF2F7] transition-colors border border-transparent hover:border-gray-200 cursor-pointer group"
            >
              <div className="flex items-center justify-between text-[11px] mb-1">
                <span className="font-semibold text-[#0079D3]">{rev.channel}</span>
                <span className="text-gray-500 font-medium flex items-center gap-0.5">
                  ▲ {rev.upvotes}
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </span>
              </div>
              <p className="text-xs text-gray-700 line-clamp-2 leading-snug">“{rev.body}”</p>
              <div className="mt-1.5 flex items-center justify-between text-[10px] text-gray-500">
                <span className="font-medium truncate">{rev.author}</span>
                <span className="inline-flex items-center gap-1 shrink-0">
                  <MessageSquare className="w-3 h-3" /> {(rev.replies || []).length}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}
