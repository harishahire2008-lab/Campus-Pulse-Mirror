import React from 'react';
import {
  Search,
  GraduationCap,
  Calculator,
  Bookmark,
  MessageSquarePlus,
  Menu,
  X,
  ShieldCheck,
  Compass,
  GitCompareArrows,
  FolderHeart,
  Box,
  Sun,
  Moon,
  Languages,
  Clock,
  ShieldAlert,
  Command,
} from 'lucide-react';
import { LANGUAGES, getT } from '../utils/i18n';

export default function Navbar({
  lang = 'en',
  onChangeLang,
  darkMode = false,
  onToggleDarkMode,
  searchQuery,
  setSearchQuery,
  onOpenTimeMachine,
  onOpenTruthLayer,
  onOpenCommandCenter,
  onOpen3D,
  onOpenCalculator,
  onOpenEligibility,
  onOpenCompare,
  onOpenDossier,
  savedCount,
  showSavedOnly,
  setShowSavedOnly,
  onOpenAskModal,
  mobileNavOpen,
  setMobileNavOpen,
  onGoHome,
}) {
  const t = getT(lang);

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-[#EDEFF1] shadow-xs print:hidden">
      <div className="max-w-[1440px] mx-auto px-3 sm:px-5 h-14 flex items-center justify-between gap-2">
        {/* Left: Brand & Mobile Menu */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setMobileNavOpen(!mobileNavOpen)}
            className="lg:hidden p-1.5 rounded-md hover:bg-gray-100 text-gray-700"
            aria-label="Toggle navigation menu"
          >
            {mobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <button
            type="button"
            onClick={onGoHome}
            className="flex items-center gap-2 text-left group cursor-pointer"
          >
            <div className="w-9 h-9 rounded-full bg-[#FF4500] flex items-center justify-center text-white shadow-xs group-hover:bg-[#E03D00] transition-colors">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-base sm:text-lg tracking-tight text-[#1A1A1B]">
                  Campus<span className="text-[#FF4500]">Pulse</span>
                </span>
                <span className="hidden 2xl:inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wide px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                  <ShieldCheck className="w-3 h-3" /> {t.parentGuideBadge}
                </span>
              </div>
              <p className="hidden xl:block text-[11px] text-gray-500 leading-none">{t.brandSub}</p>
            </div>
          </button>
        </div>

        {/* Center: Search */}
        <div className="flex-1 max-w-sm">
          <div className="relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full bg-[#F6F7F8] hover:bg-white focus:bg-white border border-[#EDEFF1] focus:border-[#0079D3] rounded-full pl-8 pr-7 py-1.5 text-xs sm:text-sm outline-none transition-all placeholder:text-gray-400"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Right: 3-Language Switcher, 3D Explorer, Theme & Parent Tools */}
        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
          {/* Language Switcher: EN | मराठी | हिंदी */}
          <div
            className="inline-flex items-center bg-[#F6F7F8] border border-[#EDEFF1] rounded-full p-0.5"
            title="Switch Language: English / मराठी / हिंदी"
          >
            <Languages className="w-3.5 h-3.5 text-gray-500 ml-1.5 mr-1 hidden sm:block" />
            {LANGUAGES.map((l) => (
              <button
                key={l.code}
                type="button"
                onClick={() => onChangeLang(l.code)}
                className={`px-2 py-1 rounded-full text-[11px] font-bold transition-colors cursor-pointer ${
                  lang === l.code
                    ? 'bg-[#0079D3] text-white shadow-2xs'
                    : 'text-gray-600 hover:text-[#1A1A1B]'
                }`}
              >
                {l.short}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onOpenTimeMachine}
            className="hidden md:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-bold bg-[#FFF1EB] hover:bg-[#FFE2D6] text-[#FF4500] border border-[#FF4500]/25 transition-colors cursor-pointer"
            title="4-Year Parent Decision Simulator / Time-Machine"
          >
            <Clock className="w-3.5 h-3.5" />
            <span>{t.navTimeMachine}</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenTruthLayer('hostel-management', 'truth')}
            className="hidden lg:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-bold bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 transition-colors cursor-pointer"
            title="Truth Layer & Hidden Cost Detector"
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>{t.navTruth}</span>
          </button>

          <button
            type="button"
            onClick={() => onOpen3D('campus')}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-bold bg-gradient-to-r from-[#6366F1] to-[#0079D3] hover:opacity-95 text-white shadow-xs transition-opacity cursor-pointer"
            title="Launch Interactive 3D Campus & Hostel Room Models"
          >
            <Box className="w-3.5 h-3.5" />
            <span className="hidden md:inline">{t.nav3D}</span>
          </button>

          <button
            type="button"
            onClick={onOpenCommandCenter}
            className="hidden xl:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-medium bg-[#F6F7F8] hover:bg-gray-200 text-[#1A1A1B] border border-[#EDEFF1] transition-colors cursor-pointer"
            title="Parent Command Center & Silent Guardian"
          >
            <Command className="w-3.5 h-3.5 text-[#0079D3]" />
            <span>{t.navCommand}</span>
          </button>

          <button
            type="button"
            onClick={onOpenEligibility}
            className="hidden xl:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-medium bg-[#F6F7F8] hover:bg-gray-200 text-[#1A1A1B] border border-[#EDEFF1] transition-colors cursor-pointer"
          >
            <Compass className="w-3.5 h-3.5 text-[#0079D3]" />
            <span>{t.navEligibility}</span>
          </button>

          <button
            type="button"
            onClick={onOpenCompare}
            className="hidden 2xl:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-medium bg-[#F6F7F8] hover:bg-gray-200 text-[#1A1A1B] border border-[#EDEFF1] transition-colors cursor-pointer"
          >
            <GitCompareArrows className="w-3.5 h-3.5 text-[#FF4500]" />
            <span>{t.navCompare}</span>
          </button>

          <button
            type="button"
            onClick={onOpenCalculator}
            className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-medium bg-[#F6F7F8] hover:bg-gray-200 text-[#1A1A1B] border border-[#EDEFF1] transition-colors cursor-pointer"
          >
            <Calculator className="w-3.5 h-3.5 text-[#0079D3]" />
            <span className="hidden lg:inline">{t.navFeeCalc}</span>
          </button>

          <button
            type="button"
            onClick={onOpenDossier}
            className="hidden md:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-medium bg-[#F6F7F8] hover:bg-gray-200 text-[#1A1A1B] border border-[#EDEFF1] transition-colors cursor-pointer"
            title={t.navDossier}
          >
            <FolderHeart className="w-3.5 h-3.5 text-emerald-600" />
          </button>

          <button
            type="button"
            onClick={() => setShowSavedOnly(!showSavedOnly)}
            className={`inline-flex items-center gap-1 px-2 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
              showSavedOnly
                ? 'bg-amber-50 border-amber-300 text-amber-800'
                : 'bg-[#F6F7F8] hover:bg-gray-200 text-[#1A1A1B] border-[#EDEFF1]'
            }`}
            title="Saved"
          >
            <Bookmark className={`w-3.5 h-3.5 ${showSavedOnly ? 'fill-amber-500 text-amber-600' : 'text-gray-600'}`} />
            <span className="text-[10px] font-bold">{savedCount}</span>
          </button>

          <button
            type="button"
            onClick={onToggleDarkMode}
            className="p-1.5 rounded-full bg-[#F6F7F8] hover:bg-gray-200 border border-[#EDEFF1] text-gray-700 cursor-pointer"
            aria-label="Toggle Dark / Light Theme"
            title={darkMode ? 'Switch to Light Mode' : 'Switch to Midnight Dark Mode'}
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={onOpenAskModal}
            className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-full text-xs font-semibold bg-[#FF4500] hover:bg-[#E03D00] text-white shadow-xs transition-colors cursor-pointer"
          >
            <MessageSquarePlus className="w-3.5 h-3.5" />
            <span className="hidden lg:inline">{t.navAskReview}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
