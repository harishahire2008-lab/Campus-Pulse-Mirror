import React from 'react';
import {
  LayoutGrid,
  BedDouble,
  BookOpenCheck,
  BriefcaseBusiness,
  BadgeIndianRupee,
  ShieldAlert,
  Bus,
  ClipboardCheck,
  Calculator,
  Sparkles,
  Compass,
  GitCompareArrows,
  FolderHeart,
  Box,
  Clock,
  Command,
} from 'lucide-react';
import { countAllComments } from '../utils/reviewUtils';
import { getT, getLocalizedArtifact } from '../utils/i18n';

const CHANNEL_ICONS = {
  'hostel-management': BedDouble,
  'academic-training': BookOpenCheck,
  'training-placement': BriefcaseBusiness,
  'scholarships-fees': BadgeIndianRupee,
  'campus-safety-life': ShieldAlert,
  'transport-city': Bus,
  'admission-process': ClipboardCheck,
};

export default function LeftSidebar({
  lang = 'en',
  artifacts,
  activeChannel,
  onSelectChannel,
  onOpenTimeMachine,
  onOpenTruthLayer,
  onOpenCommandCenter,
  onOpen3D,
  onOpenCalculator,
  onOpenEligibility,
  onOpenCompare,
  onOpenDossier,
  selectedArtifactId,
  onOpenArtifact,
}) {
  const t = getT(lang);

  return (
    <aside className="space-y-3 print:hidden">
      {/* Main Feed Navigation */}
      <div className="bg-white rounded-xl border border-[#EDEFF1] p-2.5 shadow-2xs">
        <p className="px-2.5 pt-1 pb-2 text-[11px] font-bold uppercase tracking-wider text-gray-400">
          {t.admissionFeeds}
        </p>
        <button
          type="button"
          onClick={() => onSelectChannel('all')}
          className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
            activeChannel === 'all' && !selectedArtifactId
              ? 'bg-[#FFF1EB] text-[#FF4500] font-semibold'
              : 'text-gray-700 hover:bg-gray-100'
          }`}
        >
          <span className="flex items-center gap-2.5">
            <LayoutGrid className="w-4 h-4" />
            {t.allCampusArtifacts}
          </span>
          <span className="text-xs px-1.5 py-0.5 rounded bg-gray-100 text-gray-600">
            {artifacts.length}
          </span>
        </button>
      </div>

      {/* Artifact Sub-communities */}
      <div className="bg-white rounded-xl border border-[#EDEFF1] p-2.5 shadow-2xs">
        <div className="px-2.5 pt-1 pb-2 flex items-center justify-between">
          <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400">
            {t.artifactChannels}
          </p>
          <span className="text-[10px] font-medium text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">
            {t.liveChat}
          </span>
        </div>

        <div className="space-y-0.5">
          {artifacts.map((raw) => {
            const artifact = getLocalizedArtifact(raw, lang);
            const Icon = CHANNEL_ICONS[artifact.id] || Sparkles;
            const isSelected =
              selectedArtifactId === artifact.id || activeChannel === artifact.id;
            const totalComments = countAllComments(artifact.reviews);

            return (
              <button
                key={artifact.id}
                type="button"
                onClick={() => onOpenArtifact(artifact.id)}
                className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-left transition-colors cursor-pointer group ${
                  isSelected
                    ? 'bg-[#F0F7FF] text-[#0079D3] font-semibold'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      isSelected ? 'text-[#0079D3]' : 'text-gray-500 group-hover:text-gray-800'
                    }`}
                  />
                  <div className="truncate">
                    <div className="text-xs font-semibold truncate">{artifact.channel}</div>
                    <div className="text-[11px] text-gray-500 truncate">{artifact.category}</div>
                  </div>
                </div>
                <span className="text-[11px] text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded-full shrink-0 ml-1">
                  {totalComments}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Parent Decision Tools */}
      <div className="bg-gradient-to-br from-[#1A1A1B] to-[#2D3138] text-white rounded-xl p-3.5 shadow-xs space-y-2">
        <div className="flex items-center gap-2 text-amber-300 text-[11px] font-semibold uppercase tracking-wide">
          <Calculator className="w-3.5 h-3.5" /> {t.decisionSuite}
        </div>

        <button
          type="button"
          onClick={onOpenTimeMachine}
          className="w-full flex items-center gap-2 py-2 px-2.5 rounded-lg bg-[#FF4500] hover:bg-[#E03D00] text-xs font-bold transition-colors cursor-pointer text-left"
        >
          <Clock className="w-4 h-4 text-white shrink-0" />
          {t.heroBtnTimeMachine}
        </button>

        <button
          type="button"
          onClick={() => onOpenTruthLayer('hostel-management', 'truth')}
          className="w-full flex items-center gap-2 py-2 px-2.5 rounded-lg bg-emerald-600/85 hover:bg-emerald-600 text-xs font-bold transition-colors cursor-pointer text-left"
        >
          <ShieldAlert className="w-4 h-4 text-white shrink-0" />
          {t.navTruth}
        </button>

        <button
          type="button"
          onClick={onOpenCommandCenter}
          className="w-full flex items-center gap-2 py-2 px-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold transition-colors cursor-pointer text-left"
        >
          <Command className="w-4 h-4 text-sky-300 shrink-0" />
          {t.heroBtnCommand}
        </button>

        <button
          type="button"
          onClick={() => onOpen3D('campus')}
          className="w-full flex items-center gap-2 py-2 px-2.5 rounded-lg bg-gradient-to-r from-[#6366F1]/80 to-[#0079D3]/80 hover:opacity-95 text-xs font-bold transition-opacity cursor-pointer text-left"
        >
          <Box className="w-4 h-4 text-white shrink-0" />
          {t.launch3DExplorer}
        </button>

        <button
          type="button"
          onClick={onOpenEligibility}
          className="w-full flex items-center gap-2 py-2 px-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold transition-colors cursor-pointer text-left"
        >
          <Compass className="w-4 h-4 text-[#38BDF8] shrink-0" />
          {t.cutoffCheckBtn}
        </button>

        <button
          type="button"
          onClick={onOpenCompare}
          className="w-full flex items-center gap-2 py-2 px-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold transition-colors cursor-pointer text-left"
        >
          <GitCompareArrows className="w-4 h-4 text-amber-300 shrink-0" />
          {t.compareHostelsBtn}
        </button>

        <button
          type="button"
          onClick={onOpenDossier}
          className="w-full flex items-center gap-2 py-2 px-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold transition-colors cursor-pointer text-left"
        >
          <FolderHeart className="w-4 h-4 text-emerald-300 shrink-0" />
          {t.dossierBackupBtn}
        </button>

        <button
          type="button"
          onClick={onOpenCalculator}
          className="w-full py-2 px-3 rounded-lg bg-[#FF4500] hover:bg-[#E03D00] text-white text-xs font-bold transition-colors cursor-pointer"
        >
          {t.launchCostToolBtn}
        </button>
      </div>
    </aside>
  );
}
