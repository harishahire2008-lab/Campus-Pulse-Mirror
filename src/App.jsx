import React, { useState, useEffect, useMemo, useCallback, lazy, Suspense } from 'react';
import {
  Flame,
  Star,
  MessageSquare,
  Sparkles,
  ShieldCheck,
  X,
  Box,
  Clock,
  ShieldAlert,
  Command,
} from 'lucide-react';
import { ARTIFACTS as INITIAL_ARTIFACTS, CAMPUS_PROFILE } from './data/artifactsData';
import { addReplyToTree, countAllComments } from './utils/reviewUtils';
import { getT } from './utils/i18n';
import {
  STORAGE_KEYS,
  safeReadStorage,
  safeWriteStorage,
  clearAllCampusStorage,
  buildExportSnapshot,
  parseImportSnapshot,
} from './utils/storage';
import Navbar from './components/Navbar';
import LeftSidebar from './components/LeftSidebar';
import RightSidebar from './components/RightSidebar';
import ArtifactFeedCard from './components/ArtifactFeedCard';
import ArtifactDetailView from './components/ArtifactDetailView';
import CostCalculatorModal from './components/CostCalculatorModal';
import AskQuickModal from './components/AskQuickModal';
import EligibilityCheckerModal from './components/EligibilityCheckerModal';
import CompareModal from './components/CompareModal';
import ParentDossierModal from './components/ParentDossierModal';
import ParentTimeMachineModal from './components/ParentTimeMachineModal';
import TruthLayerModal from './components/TruthLayerModal';
import ParentCommandCenterModal from './components/ParentCommandCenterModal';
import Toast from './components/Toast';

const Campus3DExplorerModal = lazy(() => import('./components/Campus3DExplorerModal'));

function getInitialReviewsMap() {
  const initial = {};
  INITIAL_ARTIFACTS.forEach((a) => {
    initial[a.id] = a.reviews;
  });
  return initial;
}

export default function App() {
  const [lang, setLang] = useState(() => safeReadStorage(STORAGE_KEYS.lang, 'en'));
  const [darkMode, setDarkMode] = useState(() => safeReadStorage(STORAGE_KEYS.darkMode, false));

  const [reviewsMap, setReviewsMap] = useState(() =>
    safeReadStorage(STORAGE_KEYS.reviewsByArtifact, getInitialReviewsMap())
  );
  const [artifactVotes, setArtifactVotes] = useState(() =>
    safeReadStorage(STORAGE_KEYS.artifactVotes, {})
  );
  const [commentVotes, setCommentVotes] = useState(() =>
    safeReadStorage(STORAGE_KEYS.commentVotes, {})
  );
  const [helpfulReviews, setHelpfulReviews] = useState(() =>
    safeReadStorage(STORAGE_KEYS.helpfulReviews, {})
  );
  const [savedIds, setSavedIds] = useState(() =>
    safeReadStorage(STORAGE_KEYS.savedIds, ['hostel-management', 'training-placement'])
  );
  const [checklistState, setChecklistState] = useState(() =>
    safeReadStorage(STORAGE_KEYS.checklist, {})
  );
  const [parentNotes, setParentNotes] = useState(() =>
    safeReadStorage(STORAGE_KEYS.parentNotes, {})
  );
  const [lastEstimate, setLastEstimate] = useState(() =>
    safeReadStorage(STORAGE_KEYS.lastEstimate, null)
  );
  const [campusPins, setCampusPins] = useState(() =>
    safeReadStorage(STORAGE_KEYS.campusPins, {})
  );
  const [commandState, setCommandState] = useState(() =>
    safeReadStorage(STORAGE_KEYS.commandCenter, undefined)
  );

  // UI Navigation & Modals
  const [selectedArtifactId, setSelectedArtifactId] = useState(null);
  const [initialPhotoIdx, setInitialPhotoIdx] = useState(0);
  const [scrollToReviews, setScrollToReviews] = useState(false);
  const [activeChannel, setActiveChannel] = useState('all');
  const [feedSort, setFeedSort] = useState('hot');
  const [searchQuery, setSearchQuery] = useState('');
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [calculatorOpen, setCalculatorOpen] = useState(false);
  const [calcScholarshipId, setCalcScholarshipId] = useState('open');
  const [eligibilityOpen, setEligibilityOpen] = useState(false);
  const [compareOpen, setCompareOpen] = useState(false);
  const [dossierOpen, setDossierOpen] = useState(false);
  const [askModalOpen, setAskModalOpen] = useState(false);
  const [explorer3DOpen, setExplorer3DOpen] = useState(false);
  const [explorer3DMode, setExplorer3DMode] = useState('campus');
  const [timeMachineOpen, setTimeMachineOpen] = useState(false);
  const [truthLayerOpen, setTruthLayerOpen] = useState(false);
  const [truthArtifactId, setTruthArtifactId] = useState('hostel-management');
  const [truthInitialTab, setTruthInitialTab] = useState('truth');
  const [commandCenterOpen, setCommandCenterOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const t = getT(lang);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', Boolean(darkMode));
    safeWriteStorage(STORAGE_KEYS.darkMode, darkMode);
  }, [darkMode]);

  useEffect(() => {
    safeWriteStorage(STORAGE_KEYS.lang, lang);
  }, [lang]);

  useEffect(() => {
    safeWriteStorage(STORAGE_KEYS.reviewsByArtifact, reviewsMap);
  }, [reviewsMap]);
  useEffect(() => {
    safeWriteStorage(STORAGE_KEYS.artifactVotes, artifactVotes);
  }, [artifactVotes]);
  useEffect(() => {
    safeWriteStorage(STORAGE_KEYS.commentVotes, commentVotes);
  }, [commentVotes]);
  useEffect(() => {
    safeWriteStorage(STORAGE_KEYS.helpfulReviews, helpfulReviews);
  }, [helpfulReviews]);
  useEffect(() => {
    safeWriteStorage(STORAGE_KEYS.savedIds, savedIds);
  }, [savedIds]);
  useEffect(() => {
    safeWriteStorage(STORAGE_KEYS.checklist, checklistState);
  }, [checklistState]);
  useEffect(() => {
    safeWriteStorage(STORAGE_KEYS.parentNotes, parentNotes);
  }, [parentNotes]);
  useEffect(() => {
    safeWriteStorage(STORAGE_KEYS.lastEstimate, lastEstimate);
  }, [lastEstimate]);
  useEffect(() => {
    safeWriteStorage(STORAGE_KEYS.campusPins, campusPins);
  }, [campusPins]);
  useEffect(() => {
    if (commandState) safeWriteStorage(STORAGE_KEYS.commandCenter, commandState);
  }, [commandState]);

  const artifacts = useMemo(() => {
    return INITIAL_ARTIFACTS.map((a) => ({
      ...a,
      reviews: reviewsMap[a.id] || a.reviews,
    }));
  }, [reviewsMap]);

  const selectedArtifact = useMemo(
    () => artifacts.find((a) => a.id === selectedArtifactId) || null,
    [artifacts, selectedArtifactId]
  );

  const feedArtifacts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let list = artifacts.filter((a) => {
      if (showSavedOnly && !savedIds.includes(a.id)) return false;
      if (activeChannel !== 'all' && a.id !== activeChannel) return false;
      if (!q) return true;

      const feeText = (a.feeRows || []).flat().join(' ');
      const reviewText = (a.reviews || [])
        .map((r) => `${r.author} ${r.body} ${r.flair}`)
        .join(' ');
      const highlightText = (a.quickHighlights || [])
        .map((h) => `${h.label} ${h.value}`)
        .join(' ');
      const searchable =
        `${a.channel} ${a.title} ${a.subtitle} ${a.category} ${feeText} ${reviewText} ${highlightText}`.toLowerCase();
      return searchable.includes(q);
    });

    if (feedSort === 'hot') {
      list = [...list].sort((a, b) => b.upvotes - a.upvotes);
    } else if (feedSort === 'rating') {
      list = [...list].sort((a, b) => b.transparencyRating - a.transparencyRating);
    } else if (feedSort === 'discussed') {
      list = [...list].sort(
        (a, b) => countAllComments(b.reviews) - countAllComments(a.reviews)
      );
    }
    return list;
  }, [artifacts, showSavedOnly, savedIds, activeChannel, searchQuery, feedSort]);

  const handleOpen3D = (mode = 'campus') => {
    setExplorer3DMode(mode);
    setExplorer3DOpen(true);
    setMobileNavOpen(false);
  };

  const handleOpenTruthLayer = (artifactId = 'hostel-management', tab = 'truth') => {
    setTruthArtifactId(artifactId);
    setTruthInitialTab(tab);
    setTruthLayerOpen(true);
    setMobileNavOpen(false);
  };

  const handleSaveCampusPin = (buildingKey, noteText) => {
    setCampusPins((prev) => ({ ...prev, [buildingKey]: noteText }));
    showToast('Parent pin dropped on 3D campus building');
  };

  const handleVoteArtifact = (id, dir) => {
    setArtifactVotes((prev) => ({
      ...prev,
      [id]: prev[id] === dir ? null : dir,
    }));
  };

  const handleVoteComment = (commentId, dir) => {
    setCommentVotes((prev) => ({
      ...prev,
      [commentId]: prev[commentId] === dir ? null : dir,
    }));
  };

  const handleToggleHelpful = (reviewId) => {
    setHelpfulReviews((prev) => {
      const next = !prev[reviewId];
      if (next) showToast('Marked review as helpful for parents');
      return { ...prev, [reviewId]: next };
    });
  };

  const handleToggleSave = (id) => {
    setSavedIds((prev) => {
      const exists = prev.includes(id);
      showToast(exists ? 'Removed from Saved Dossier' : 'Saved to Parent Dossier');
      return exists ? prev.filter((item) => item !== id) : [...prev, id];
    });
  };

  const handleToggleChecklist = (itemId) => {
    setChecklistState((prev) => ({ ...prev, [itemId]: !prev[itemId] }));
  };

  const handleUpdateParentNote = (artifactId, text) => {
    setParentNotes((prev) => ({ ...prev, [artifactId]: text }));
  };

  const handleOpenArtifact = (id, photoIdx = 0, jumpToReviews = false) => {
    setSelectedArtifactId(id);
    setInitialPhotoIdx(photoIdx);
    setScrollToReviews(jumpToReviews);
    setMobileNavOpen(false);
  };

  const handleGoHome = () => {
    setSelectedArtifactId(null);
    setActiveChannel('all');
    setShowSavedOnly(false);
    setSearchQuery('');
    setMobileNavOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddReview = (artifactId, newReview) => {
    setReviewsMap((prev) => ({
      ...prev,
      [artifactId]: [newReview, ...(prev[artifactId] || [])],
    }));
    showToast(
      newReview.role === 'parent'
        ? 'Parent question posted to thread'
        : 'Honest student review published'
    );
  };

  const handleReplySubmit = (artifactId, parentReviewId, newReply) => {
    setReviewsMap((prev) => ({
      ...prev,
      [artifactId]: addReplyToTree(prev[artifactId] || [], parentReviewId, newReply),
    }));
    showToast('Reply added to discussion');
  };

  const handleExportBackup = () => {
    const snapshot = buildExportSnapshot({
      reviewsMap,
      artifactVotes,
      commentVotes,
      helpfulReviews,
      savedIds,
      checklistState,
      parentNotes,
      lastEstimate,
      campusPins,
      commandState,
    });
    const blob = new Blob([JSON.stringify(snapshot, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nmiet-campuspulse-dossier-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Parent Dossier backup downloaded');
  };

  const handleImportBackup = (jsonText) => {
    try {
      const data = parseImportSnapshot(jsonText);
      if (data.reviewsMap) setReviewsMap(data.reviewsMap);
      if (data.artifactVotes) setArtifactVotes(data.artifactVotes);
      if (data.commentVotes) setCommentVotes(data.commentVotes);
      if (data.helpfulReviews) setHelpfulReviews(data.helpfulReviews);
      if (data.savedIds) setSavedIds(data.savedIds);
      if (data.checklistState) setChecklistState(data.checklistState);
      if (data.parentNotes) setParentNotes(data.parentNotes);
      if (data.lastEstimate !== undefined) setLastEstimate(data.lastEstimate);
      if (data.campusPins) setCampusPins(data.campusPins);
      if (data.commandState) setCommandState(data.commandState);
      showToast('Parent Dossier restored successfully');
    } catch {
      showToast('Could not import file — invalid CampusPulse backup', 'info');
    }
  };

  const handleResetAllData = () => {
    clearAllCampusStorage();
    setReviewsMap(getInitialReviewsMap());
    setArtifactVotes({});
    setCommentVotes({});
    setHelpfulReviews({});
    setSavedIds(['hostel-management', 'training-placement']);
    setChecklistState({});
    setParentNotes({});
    setLastEstimate(null);
    setCampusPins({});
    setCommandState(undefined);
    setDossierOpen(false);
    showToast('Reset to verified NMIET default data', 'info');
  };

  const tickerText =
    lang === 'mr'
      ? 'DTE कोड 6310 • ४-वर्ष टाइम-मशीन सिम्युलेटर • ट्रुथ लेयर व छुपे शुल्क शोधक • पॅरेंट कमांड सेंटर • 3D लाईव्ह कॅम्पस ट्विन • मुलींसाठी मोफत शिक्षण योजना (₹17,870/वर्ष) • जुने वसतिगृह ₹1.14L / नवीन ₹1.26L  ★  '
      : lang === 'hi'
      ? 'DTE कोड 6310 • 4-वर्ष टाइम-मशीन सिम्युलेटर • ट्रुथ लेयर व छिपी फीस डिटेक्टर • अभिभावक कमांड सेंटर • 3D लाइव कैंपस ट्विन • छात्रा 100% ट्यूशन छूट (₹17,870/वर्ष) • हॉस्टल ₹1.14L–₹1.26L  ★  '
      : 'DTE Code 6310 • 4-Yr Parent Time-Machine Simulator • Truth Layer & Hidden Cost Detector • Live 3D Campus Twin • Parent Command Center • Girls 100% Tuition Waiver (₹17,870/yr)  ★  ';

  return (
    <div className="min-h-screen bg-[#DAE0E6] text-[#1A1A1B]">
      <Navbar
        lang={lang}
        onChangeLang={(code) => {
          setLang(code);
          showToast(
            code === 'mr' ? 'भाषा मराठी निवडली' : code === 'hi' ? 'भाषा हिंदी चुनी गई' : 'Language set to English',
            'info'
          );
        }}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((d) => !d)}
        searchQuery={searchQuery}
        setSearchQuery={(val) => {
          setSearchQuery(val);
          if (selectedArtifactId && val.trim()) {
            setSelectedArtifactId(null);
          }
        }}
        onOpenTimeMachine={() => setTimeMachineOpen(true)}
        onOpenTruthLayer={handleOpenTruthLayer}
        onOpenCommandCenter={() => setCommandCenterOpen(true)}
        onOpen3D={handleOpen3D}
        onOpenCalculator={() => setCalculatorOpen(true)}
        onOpenEligibility={() => setEligibilityOpen(true)}
        onOpenCompare={() => setCompareOpen(true)}
        onOpenDossier={() => setDossierOpen(true)}
        savedCount={savedIds.length}
        showSavedOnly={showSavedOnly}
        setShowSavedOnly={(val) => {
          setShowSavedOnly(val);
          setSelectedArtifactId(null);
        }}
        onOpenAskModal={() => setAskModalOpen(true)}
        mobileNavOpen={mobileNavOpen}
        setMobileNavOpen={setMobileNavOpen}
        onGoHome={handleGoHome}
      />

      {/* Live Campus Pulse Ticker */}
      <div className="bg-[#1A1A1B] text-amber-300 border-b border-white/10 text-[11px] font-semibold py-1.5 overflow-hidden print:hidden">
        <div className="animate-ticker whitespace-nowrap">
          <span className="px-4">{tickerText}</span>
          <span className="px-4">{tickerText}</span>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileNavOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 lg:hidden"
          onClick={() => setMobileNavOpen(false)}
        >
          <div
            className="w-72 max-w-[85vw] h-full bg-[#DAE0E6] p-3 overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-2 px-1">
              <span className="font-bold text-sm text-[#1A1A1B]">{t.artifactChannels}</span>
              <button
                type="button"
                onClick={() => setMobileNavOpen(false)}
                className="p-1 rounded-md hover:bg-gray-200"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <LeftSidebar
              lang={lang}
              artifacts={artifacts}
              activeChannel={activeChannel}
              onSelectChannel={(ch) => {
                setActiveChannel(ch);
                setSelectedArtifactId(null);
                setMobileNavOpen(false);
              }}
              onOpenTimeMachine={() => {
                setMobileNavOpen(false);
                setTimeMachineOpen(true);
              }}
              onOpenTruthLayer={(id, tab) => {
                setMobileNavOpen(false);
                handleOpenTruthLayer(id, tab);
              }}
              onOpenCommandCenter={() => {
                setMobileNavOpen(false);
                setCommandCenterOpen(true);
              }}
              onOpen3D={handleOpen3D}
              onOpenCalculator={() => {
                setMobileNavOpen(false);
                setCalculatorOpen(true);
              }}
              onOpenEligibility={() => {
                setMobileNavOpen(false);
                setEligibilityOpen(true);
              }}
              onOpenCompare={() => {
                setMobileNavOpen(false);
                setCompareOpen(true);
              }}
              onOpenDossier={() => {
                setMobileNavOpen(false);
                setDossierOpen(true);
              }}
              selectedArtifactId={selectedArtifactId}
              onOpenArtifact={(id) => handleOpenArtifact(id)}
            />
          </div>
        </div>
      )}

      {/* 3-Column Reddit-Inspired Layout */}
      <div className="max-w-[1440px] mx-auto px-3 sm:px-5 py-4 sm:py-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="hidden lg:block lg:col-span-3 xl:col-span-2 sticky top-18">
          <LeftSidebar
            lang={lang}
            artifacts={artifacts}
            activeChannel={activeChannel}
            onSelectChannel={(ch) => {
              setActiveChannel(ch);
              setSelectedArtifactId(null);
            }}
            onOpenTimeMachine={() => setTimeMachineOpen(true)}
            onOpenTruthLayer={handleOpenTruthLayer}
            onOpenCommandCenter={() => setCommandCenterOpen(true)}
            onOpen3D={handleOpen3D}
            onOpenCalculator={() => setCalculatorOpen(true)}
            onOpenEligibility={() => setEligibilityOpen(true)}
            onOpenCompare={() => setCompareOpen(true)}
            onOpenDossier={() => setDossierOpen(true)}
            selectedArtifactId={selectedArtifactId}
            onOpenArtifact={(id) => handleOpenArtifact(id)}
          />
        </div>

        <main className="lg:col-span-9 xl:col-span-7 space-y-3.5 min-w-0">
          {selectedArtifact ? (
            <ArtifactDetailView
              lang={lang}
              artifact={selectedArtifact}
              initialPhotoIndex={initialPhotoIdx}
              scrollToReviews={scrollToReviews}
              userVote={artifactVotes[selectedArtifact.id]}
              onVote={handleVoteArtifact}
              isSaved={savedIds.includes(selectedArtifact.id)}
              onToggleSave={handleToggleSave}
              onBack={() => setSelectedArtifactId(null)}
              onOpen3D={handleOpen3D}
              onOpenTruthLayer={handleOpenTruthLayer}
              onOpenCalculator={() => setCalculatorOpen(true)}
              onOpenCompare={() => setCompareOpen(true)}
              parentNote={parentNotes[selectedArtifact.id] || ''}
              onUpdateParentNote={handleUpdateParentNote}
              onShowToast={showToast}
              commentVotes={commentVotes}
              onVoteComment={handleVoteComment}
              helpfulReviews={helpfulReviews}
              onToggleHelpful={handleToggleHelpful}
              onAddReview={handleAddReview}
              onReplySubmit={handleReplySubmit}
            />
          ) : (
            <>
              {/* Parent Welcome Hero Card */}
              <div className="bg-gradient-to-r from-[#1A1A1B] via-[#242830] to-[#1E3A5F] text-white rounded-xl p-4 sm:p-5 shadow-md border border-white/10">
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-amber-300 mb-1.5">
                  <Sparkles className="w-4 h-4" />
                  <span>
                    {CAMPUS_PROFILE.shortName} ({CAMPUS_PROFILE.dteCode}) • {CAMPUS_PROFILE.admissionCycle}
                  </span>
                </div>
                <h1 className="text-lg sm:text-xl font-extrabold leading-snug">{t.heroTitle}</h1>
                <p className="text-xs sm:text-sm text-gray-200 mt-1.5 leading-relaxed">
                  {t.heroSubtitle}
                </p>
                <div className="mt-3.5 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setTimeMachineOpen(true)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FF4500] hover:bg-[#E03D00] text-white text-xs font-bold shadow-md transition-colors cursor-pointer"
                  >
                    <Clock className="w-3.5 h-3.5" />
                    {t.heroBtnTimeMachine}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleOpenTruthLayer('hostel-management', 'truth')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors cursor-pointer"
                  >
                    <ShieldAlert className="w-3.5 h-3.5" />
                    {t.heroBtnTruth}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleOpen3D('campus')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-[#6366F1] to-[#0079D3] hover:opacity-95 text-white text-xs font-bold shadow-md transition-opacity cursor-pointer"
                  >
                    <Box className="w-3.5 h-3.5" />
                    {t.heroBtn3D}
                  </button>
                  <button
                    type="button"
                    onClick={() => setCommandCenterOpen(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/15 hover:bg-white/25 text-white text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <Command className="w-3.5 h-3.5" />
                    {t.heroBtnCommand}
                  </button>
                </div>
              </div>

              {/* Feed Sort Bar */}
              <div className="bg-white rounded-xl border border-[#EDEFF1] p-2.5 sm:px-3.5 flex flex-wrap items-center justify-between gap-2 shadow-2xs">
                <div className="flex items-center gap-1.5">
                  {[
                    { id: 'hot', label: t.feedTopVoted, icon: Flame },
                    { id: 'rating', label: t.feedHighestHonesty, icon: Star },
                    { id: 'discussed', label: t.feedMostDiscussed, icon: MessageSquare },
                  ].map((tab) => {
                    const Icon = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setFeedSort(tab.id)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                          feedSort === tab.id
                            ? 'bg-[#F6F7F8] text-[#0079D3] border border-[#0079D3]/30'
                            : 'text-gray-600 hover:bg-gray-100'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-2 text-xs text-gray-500">
                  {showSavedOnly && (
                    <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-semibold">
                      {t.showingSavedOnly}
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    {feedArtifacts.length} {t.artifactsCount}
                  </span>
                </div>
              </div>

              {/* Feed Cards */}
              {feedArtifacts.length === 0 ? (
                <div className="bg-white rounded-xl border border-[#EDEFF1] p-10 text-center space-y-2">
                  <p className="font-bold text-gray-800">{t.noMatchTitle}</p>
                  <p className="text-xs text-gray-500">{t.noMatchDesc}</p>
                  <button
                    type="button"
                    onClick={handleGoHome}
                    className="mt-2 px-4 py-1.5 rounded-full bg-[#0079D3] text-white text-xs font-semibold cursor-pointer"
                  >
                    {t.resetFilters}
                  </button>
                </div>
              ) : (
                <div className="space-y-3.5">
                  {feedArtifacts.map((artifact) => (
                    <ArtifactFeedCard
                      key={artifact.id}
                      lang={lang}
                      artifact={artifact}
                      userVote={artifactVotes[artifact.id]}
                      onVote={handleVoteArtifact}
                      isSaved={savedIds.includes(artifact.id)}
                      onToggleSave={handleToggleSave}
                      onOpenArtifact={handleOpenArtifact}
                      onOpenTruthLayer={handleOpenTruthLayer}
                    />
                  ))}
                </div>
              )}
            </>
          )}
        </main>

        <div className="lg:col-span-12 xl:col-span-3 xl:sticky xl:top-18">
          <RightSidebar
            lang={lang}
            artifacts={artifacts}
            checklistState={checklistState}
            onToggleChecklist={handleToggleChecklist}
            onOpenArtifact={(id) => handleOpenArtifact(id, 0, true)}
          />
        </div>
      </div>

      {/* Modals */}
      <ParentTimeMachineModal
        isOpen={timeMachineOpen}
        onClose={() => setTimeMachineOpen(false)}
        onOpenArtifact={(id) => handleOpenArtifact(id)}
        lang={lang}
      />

      <TruthLayerModal
        isOpen={truthLayerOpen}
        onClose={() => setTruthLayerOpen(false)}
        initialArtifactId={truthArtifactId}
        initialTab={truthInitialTab}
        artifacts={artifacts}
        onOpenArtifact={(id) => handleOpenArtifact(id)}
        lang={lang}
      />

      <ParentCommandCenterModal
        isOpen={commandCenterOpen}
        onClose={() => setCommandCenterOpen(false)}
        commandState={commandState}
        onUpdateCommandState={setCommandState}
        onShowToast={showToast}
        lang={lang}
      />

      {explorer3DOpen && (
        <Suspense fallback={null}>
          <Campus3DExplorerModal
            isOpen={explorer3DOpen}
            onClose={() => setExplorer3DOpen(false)}
            initialMode={explorer3DMode}
            onOpenArtifact={(id) => handleOpenArtifact(id)}
            campusPins={campusPins}
            onSaveCampusPin={handleSaveCampusPin}
            lang={lang}
          />
        </Suspense>
      )}

      <CostCalculatorModal
        isOpen={calculatorOpen}
        onClose={() => setCalculatorOpen(false)}
        initialScholarshipId={calcScholarshipId}
        onSaveEstimate={(est) => {
          setLastEstimate(est);
          setCalculatorOpen(false);
          showToast('4-Year fee projection saved to Parent Dossier');
        }}
        onOpenCompare={() => setCompareOpen(true)}
      />

      <EligibilityCheckerModal
        isOpen={eligibilityOpen}
        onClose={() => setEligibilityOpen(false)}
        onApplyScholarshipToCalc={(schId) => {
          setCalcScholarshipId(schId);
          setEligibilityOpen(false);
          setCalculatorOpen(true);
          showToast('Qualified scholarship applied to Cost Calculator');
        }}
      />

      <CompareModal
        isOpen={compareOpen}
        onClose={() => setCompareOpen(false)}
      />

      <ParentDossierModal
        isOpen={dossierOpen}
        onClose={() => setDossierOpen(false)}
        artifacts={artifacts}
        savedIds={savedIds}
        parentNotes={parentNotes}
        checklistState={checklistState}
        lastEstimate={lastEstimate}
        onOpenArtifact={(id) => handleOpenArtifact(id)}
        onExportBackup={handleExportBackup}
        onImportBackup={handleImportBackup}
        onResetAllData={handleResetAllData}
      />

      <AskQuickModal
        isOpen={askModalOpen}
        onClose={(openArtifactId) => {
          setAskModalOpen(false);
          if (openArtifactId) {
            handleOpenArtifact(openArtifactId, 0, true);
          }
        }}
        artifacts={artifacts}
        onSubmitReview={handleAddReview}
      />

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
