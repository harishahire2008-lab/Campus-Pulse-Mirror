import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  X,
  ShieldAlert,
  Users,
  FileSearch,
  Upload,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  Award,
  ArrowRight,
} from 'lucide-react';
import { TRUTH_LAYER_DATA, SAMPLE_RECEIPTS, analyzeFeeReceiptText } from '../utils/truthEngine';
import { formatINR } from '../utils/calculatorUtils';

export default function TruthLayerModal({
  isOpen,
  onClose,
  initialArtifactId = 'hostel-management',
  initialTab = 'truth', // 'truth' | 'detector'
  artifacts = [],
  onOpenArtifact,
  lang = 'en',
}) {
  const [tab, setTab] = useState(initialTab);
  const [selectedId, setSelectedId] = useState(initialArtifactId);
  const [receiptText, setReceiptText] = useState(SAMPLE_RECEIPTS.agentInflated);
  const [uploadNotice, setUploadNotice] = useState('');
  const fileRef = useRef(null);

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    if (initialArtifactId) setSelectedId(initialArtifactId);
  }, [initialArtifactId]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const analysis = useMemo(() => analyzeFeeReceiptText(receiptText), [receiptText]);

  if (!isOpen) return null;

  const truth = TRUTH_LAYER_DATA[selectedId] || TRUTH_LAYER_DATA['hostel-management'];

  const handleUploadFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadNotice('');
    const reader = new FileReader();
    reader.onload = () => {
      const raw = String(reader.result || '');
      const isBinaryPdf =
        raw.startsWith('%PDF') &&
        (/FlateDecode|endstream|xref/i.test(raw) || !/(tuition|hostel|fee|₹|rs\.)/i.test(raw));
      if (isBinaryPdf) {
        setUploadNotice(
          'Compressed or scanned PDFs cannot be extracted directly in-browser. Copy & paste the fee text below or upload a .txt / .csv file.'
        );
        return;
      }
      // Extract readable ASCII/UTF-8 text lines even if a simple text-based PDF is dropped
      const cleaned = raw.replace(/[^\x20-\x7E\u0900-\u097F₹\r\n]/g, ' ').replace(/ {3,}/g, '\n');
      setReceiptText(cleaned.slice(0, 4000));
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const titleText =
    lang === 'mr'
      ? 'ट्रुथ लेयर + पालक स्वार्म आणि छुपे शुल्क शोधक'
      : lang === 'hi'
      ? 'ट्रुथ लेयर + अभिभावक स्वार्म और छिपी फीस डिटेक्टर'
      : 'Truth Layer, Parent Swarm Intelligence & Hidden Cost Detector';

  return (
    <div
      className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-[#EDEFF1]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-[#1A1A1B] to-[#273244] text-white px-5 py-4 flex flex-wrap items-center justify-between gap-2 sticky top-0 z-20">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-500 flex items-center justify-center">
              <ShieldAlert className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-sm sm:text-base">{titleText}</h3>
              <p className="text-xs text-slate-300">
                Anti-marketing verification: Official vs. Student vs. Parent reality + Fee audit
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="inline-flex bg-black/30 p-0.5 rounded-full border border-white/15 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setTab('truth')}
                className={`px-3 py-1 rounded-full cursor-pointer ${
                  tab === 'truth' ? 'bg-[#0079D3] text-white' : 'text-slate-300 hover:text-white'
                }`}
              >
                Truth Layer &amp; Swarm
              </button>
              <button
                type="button"
                onClick={() => setTab('detector')}
                className={`px-3 py-1 rounded-full cursor-pointer ${
                  tab === 'detector' ? 'bg-[#FF4500] text-white' : 'text-slate-300 hover:text-white'
                }`}
              >
                Hidden Cost Detector
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-white/15 text-slate-300 cursor-pointer"
              aria-label="Close Truth Layer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-4 sm:p-6">
          {tab === 'truth' ? (
            <div className="space-y-5">
              {/* Artifact Selector Pills */}
              <div className="flex flex-wrap gap-1.5">
                {artifacts.map((a) => (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() => setSelectedId(a.id)}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                      selectedId === a.id
                        ? 'bg-[#1A1A1B] text-white'
                        : 'bg-[#F6F7F8] text-gray-700 hover:bg-gray-200 border border-[#EDEFF1]'
                    }`}
                  >
                    {a.channel.replace('a/NMIET_', '')}
                  </button>
                ))}
              </div>

              {/* Truth Score Header */}
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-[11px] font-bold uppercase text-emerald-800">
                    Verified Claim Audited
                  </div>
                  <h4 className="font-extrabold text-base text-[#1A1A1B]">{truth.claimTitle}</h4>
                </div>
                <div className="flex items-center gap-2 bg-white px-3.5 py-2 rounded-xl border border-emerald-200 shadow-2xs">
                  <Award className="w-5 h-5 text-emerald-600" />
                  <div>
                    <div className="text-[10px] font-bold uppercase text-gray-500">Truth Score</div>
                    <div className="text-base font-extrabold text-emerald-700">
                      {truth.truthScore} / 100
                    </div>
                  </div>
                </div>
              </div>

              {/* 3-Source Verification Matrix */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="rounded-xl border border-blue-200 bg-blue-50/40 p-3.5 space-y-1">
                  <div className="text-[11px] font-bold uppercase text-[#0079D3]">
                    1. Official Brochure / Site
                  </div>
                  <div className="text-sm font-bold text-[#1A1A1B]">{truth.officialNumber}</div>
                  <p className="text-[11px] text-gray-500">Published on nmiet.edu.in / FRA</p>
                </div>

                <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-3.5 space-y-1">
                  <div className="text-[11px] font-bold uppercase text-amber-800">
                    2. Student-Verified Reality
                  </div>
                  <div className="text-sm font-bold text-[#1A1A1B]">
                    {truth.studentVerifiedNumber}
                  </div>
                  <p className="text-[11px] text-gray-500">Aggregated from 2023–25 batches</p>
                </div>

                <div className="rounded-xl border border-purple-200 bg-purple-50/50 p-3.5 space-y-1">
                  <div className="text-[11px] font-bold uppercase text-purple-800">
                    3. Parent-Verified Reality
                  </div>
                  <div className="text-sm font-bold text-[#1A1A1B]">
                    {truth.parentVerifiedNumber}
                  </div>
                  <p className="text-[11px] text-gray-500">From parents who paid fees &amp; visited</p>
                </div>
              </div>

              {/* Explicit Gap Explanation */}
              <div className="rounded-xl border border-[#EDEFF1] bg-[#FAFBFD] p-4 space-y-1.5">
                <div className="text-xs font-extrabold uppercase text-[#FF4500] flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4" /> Why Does Any Gap Exist? (Unfiltered Explanation)
                </div>
                <p className="text-xs sm:text-sm text-gray-800 leading-relaxed">
                  {truth.gapExplanation}
                </p>
              </div>

              {/* Parent Swarm Consensus */}
              <div className="rounded-xl border border-purple-200 bg-gradient-to-r from-purple-50 to-blue-50 p-4 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase text-purple-900">
                    <Users className="w-4 h-4" /> Collective Parent Swarm Consensus
                  </div>
                  <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-white text-purple-800 border border-purple-200">
                    Parent Trust Score: {truth.swarmConsensus.trustScore}% ({truth.swarmConsensus.parentVotes} upvotes)
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-gray-800 leading-relaxed font-medium">
                  “{truth.swarmConsensus.verdict}”
                </p>
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenArtifact(selectedId);
                    }}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#0079D3] hover:underline cursor-pointer"
                  >
                    Open Full Artifact &amp; Parent Reviews <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Hidden Cost Detector Controls */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  <span className="text-xs font-bold text-gray-500 self-center mr-1">
                    Load Sample Quote:
                  </span>
                  <button
                    type="button"
                    onClick={() => setReceiptText(SAMPLE_RECEIPTS.agentInflated)}
                    className="px-2.5 py-1 rounded-full text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200 cursor-pointer"
                  >
                    Inflated Agent Quote
                  </button>
                  <button
                    type="button"
                    onClick={() => setReceiptText(SAMPLE_RECEIPTS.openBrochure)}
                    className="px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-50 text-[#0079D3] border border-blue-200 cursor-pointer"
                  >
                    OPEN Brochure
                  </button>
                  <button
                    type="button"
                    onClick={() => setReceiptText(SAMPLE_RECEIPTS.girlsWaiver)}
                    className="px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 cursor-pointer"
                  >
                    Girls EBC Waiver
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-[#1A1A1B] text-white cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5" /> Upload Receipt / Text
                </button>
                <input
                  ref={fileRef}
                  type="file"
                  accept=".txt,.csv,.pdf,.md"
                  onChange={handleUploadFile}
                  className="hidden"
                />
              </div>

              <textarea
                rows={5}
                value={receiptText}
                onChange={(e) => {
                  setReceiptText(e.target.value);
                  if (uploadNotice) setUploadNotice('');
                }}
                placeholder="Paste any college fee quote, brochure breakdown, or receipt line items here..."
                className="w-full text-xs sm:text-sm font-mono bg-[#F8FAFC] border border-gray-300 rounded-xl p-3 outline-none focus:border-[#0079D3]"
              />
              {uploadNotice && (
                <div className="rounded-xl border border-amber-200 bg-amber-50/70 px-3.5 py-2 text-xs font-semibold text-amber-900 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0 text-amber-700" />
                  <span>{uploadNotice}</span>
                </div>
              )}

              {/* Audit Output Summary */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                <div className="rounded-xl border border-[#EDEFF1] bg-[#F6F7F8] p-3">
                  <div className="text-[10px] font-bold uppercase text-gray-500">Brochure / Quote</div>
                  <div className="text-base font-extrabold text-[#1A1A1B] mt-0.5">
                    {formatINR(analysis.statedTotal)}
                  </div>
                </div>
                <div className="rounded-xl border border-[#EDEFF1] bg-[#F6F7F8] p-3">
                  <div className="text-[10px] font-bold uppercase text-gray-500">Red Flags Caught</div>
                  <div
                    className={`text-base font-extrabold mt-0.5 ${
                      analysis.redFlagCount > 0 ? 'text-rose-600' : 'text-emerald-700'
                    }`}
                  >
                    {analysis.redFlagCount} Flagged
                  </div>
                </div>
                <div className="rounded-xl border border-[#EDEFF1] bg-[#F6F7F8] p-3">
                  <div className="text-[10px] font-bold uppercase text-gray-500">Realistic Yr 1 Total</div>
                  <div className="text-base font-extrabold text-[#0079D3] mt-0.5">
                    {formatINR(analysis.realisticAnnualOutlay)}
                  </div>
                </div>
                <div className="rounded-xl border border-[#FF4500]/25 bg-[#FFF1EB] p-3">
                  <div className="text-[10px] font-bold uppercase text-[#FF4500]">4-Yr Realistic Cost</div>
                  <div className="text-base font-extrabold text-[#FF4500] mt-0.5">
                    {formatINR(analysis.realisticFourYearOutlay)}
                  </div>
                </div>
              </div>

              {/* Line-by-line Audit Table */}
              <div className="rounded-xl border border-[#EDEFF1] overflow-hidden">
                <div className="bg-[#F6F7F8] px-4 py-2.5 border-b border-[#EDEFF1] text-xs font-bold text-gray-700 flex items-center gap-1.5">
                  <FileSearch className="w-4 h-4 text-[#0079D3]" /> Extracted Line-Item Audit
                </div>
                <div className="divide-y divide-[#EDEFF1]">
                  {analysis.items.map((item) => (
                    <div
                      key={item.id}
                      className="px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs"
                    >
                      <div>
                        <div className="font-bold text-[#1A1A1B]">{item.label}</div>
                        <div
                          className={`text-[11px] font-semibold flex items-center gap-1 mt-0.5 ${
                            item.severity === 'danger'
                              ? 'text-rose-700'
                              : item.severity === 'saving'
                              ? 'text-emerald-700'
                              : item.severity === 'warning'
                              ? 'text-amber-700'
                              : 'text-gray-500'
                          }`}
                        >
                          {item.severity === 'danger' ? (
                            <AlertTriangle className="w-3.5 h-3.5" />
                          ) : item.severity === 'saving' ? (
                            <Sparkles className="w-3.5 h-3.5" />
                          ) : (
                            <CheckCircle2 className="w-3.5 h-3.5" />
                          )}
                          {item.flag}
                        </div>
                      </div>
                      <div className="font-extrabold text-[#1A1A1B]">{formatINR(item.amount)}</div>
                    </div>
                  ))}
                  {analysis.missingRealities.map((m) => (
                    <div
                      key={m.label}
                      className="px-4 py-2 flex items-center justify-between text-xs bg-amber-50/50"
                    >
                      <span className="text-amber-900 font-medium">+ Unlisted Realistic Cost: {m.label}</span>
                      <span className="font-bold text-amber-800">{formatINR(m.estAnnual)}/yr</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
