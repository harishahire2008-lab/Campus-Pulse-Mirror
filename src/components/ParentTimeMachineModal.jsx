import React, { useState, useEffect, useMemo } from 'react';
import {
  X,
  Clock,
  Sparkles,
  TrendingUp,
  Activity,
  GitBranch,
  ArrowRight,
  Info,
  MapPin,
} from 'lucide-react';
import { PROGRAMS, LIVING_OPTIONS, formatINR } from '../utils/calculatorUtils';
import { HOME_CITIES, simulateParentTimeline } from '../utils/simulatorEngine';

export default function ParentTimeMachineModal({
  isOpen,
  onClose,
  onOpenArtifact,
  lang = 'en',
}) {
  const [cetPercentile, setCetPercentile] = useState(89.5);
  const [branch1, setBranch1] = useState('comp');
  const [branch2, setBranch2] = useState('it');
  const [branch3, setBranch3] = useState('entc');
  const [homeCityId, setHomeCityId] = useState('outside');
  const [category, setCategory] = useState('obc-ebc-ews');
  const [isFemale, setIsFemale] = useState(false);
  const [livingId, setLivingId] = useState('new-hostel');
  const [budgetSensitivity, setBudgetSensitivity] = useState('balanced');
  const [riskTolerance, setRiskTolerance] = useState('placement-first');
  const [activeStageIdx, setActiveStageIdx] = useState(0);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const sim = useMemo(
    () =>
      simulateParentTimeline({
        cetPercentile,
        branches: [branch1, branch2, branch3],
        homeCityId,
        category,
        isFemale,
        livingId,
        budgetSensitivity,
        riskTolerance,
      }),
    [cetPercentile, branch1, branch2, branch3, homeCityId, category, isFemale, livingId, budgetSensitivity, riskTolerance]
  );

  if (!isOpen) return null;

  const activeStage = sim.timeline[activeStageIdx] || sim.timeline[0];
  const anxietyLabel =
    sim.parentAnxietyIndex >= 65
      ? 'Elevated — Focus on Safety & Backup Branch'
      : sim.parentAnxietyIndex >= 40
      ? 'Moderate — Well-Planned Path'
      : 'Calm — High Alignment & Low Friction';

  const titleText =
    lang === 'mr'
      ? 'पालक निर्णय सिम्युलेटर / ४-वर्ष टाइम-मशीन (NMIET)'
      : lang === 'hi'
      ? 'अभिभावक निर्णय सिम्युलेटर / 4-वर्ष टाइम-मशीन (NMIET)'
      : 'Parent Decision Simulator / 4-Year Time-Machine (NMIET)';

  return (
    <div
      className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-6xl w-full max-h-[94vh] overflow-y-auto shadow-2xl border border-[#EDEFF1]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-[#0F172A] via-[#1E293B] to-[#0F172A] text-white px-5 py-4 flex items-center justify-between sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#FF4500] flex items-center justify-center shadow-sm">
              <Clock className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-base sm:text-lg">{titleText}</h3>
              <p className="text-xs text-slate-300">
                Simulate Year 1–4 money outflow, CAP branch odds, placement trajectory &amp; 3 parallel life paths
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-white/15 text-slate-300 cursor-pointer"
            aria-label="Close Time-Machine"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 sm:p-6 space-y-6">
          {/* Input Controls Panel */}
          <div className="rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-gray-600 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#FF4500]" /> Student &amp; Family Parameters
              </span>
              <span className="text-[11px] text-gray-500">
                Calibrated with NMIET DTE 6310 FRA fees, Hostel tariffs &amp; 2022–25 placement trends
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="bg-white p-3 rounded-xl border border-gray-200">
                <div className="flex items-center justify-between text-[11px] font-bold uppercase text-gray-500 mb-1">
                  <span>CET / JEE %ile</span>
                  <span className="text-[#0079D3] font-extrabold">{cetPercentile}%ile</span>
                </div>
                <input
                  type="range"
                  min="55"
                  max="99.5"
                  step="0.5"
                  value={cetPercentile}
                  onChange={(e) => setCetPercentile(Number(e.target.value))}
                  className="w-full accent-[#FF4500] cursor-pointer"
                />
              </div>

              <div className="bg-white p-3 rounded-xl border border-gray-200">
                <label className="block text-[11px] font-bold uppercase text-gray-500 mb-1">
                  Home City / Distance
                </label>
                <select
                  value={homeCityId}
                  onChange={(e) => setHomeCityId(e.target.value)}
                  className="w-full text-xs font-semibold bg-[#F6F7F8] border border-gray-300 rounded-lg px-2.5 py-1.5 outline-none"
                >
                  {HOME_CITIES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="bg-white p-3 rounded-xl border border-gray-200">
                <label className="block text-[11px] font-bold uppercase text-gray-500 mb-1">
                  CAP Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full text-xs font-semibold bg-[#F6F7F8] border border-gray-300 rounded-lg px-2.5 py-1.5 outline-none"
                >
                  <option value="open">OPEN / OMS (₹1.37L/yr)</option>
                  <option value="obc-ebc-ews">OBC / EBC / EWS (₹77.4k Boys)</option>
                  <option value="tfws">TFWS Seat (₹17.87k/yr)</option>
                  <option value="sc-st-vjnt">SC / ST / VJNT (₹17.87k/yr)</option>
                </select>
              </div>

              <div className="bg-white p-3 rounded-xl border border-gray-200">
                <label className="block text-[11px] font-bold uppercase text-gray-500 mb-1">
                  Hostel / Commute Plan
                </label>
                <select
                  value={livingId}
                  onChange={(e) => setLivingId(e.target.value)}
                  className="w-full text-xs font-semibold bg-[#F6F7F8] border border-gray-300 rounded-lg px-2.5 py-1.5 outline-none"
                >
                  {LIVING_OPTIONS.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-center">
              <div className="bg-white p-2.5 rounded-xl border border-gray-200">
                <label className="block text-[10px] font-bold uppercase text-gray-500 mb-1">
                  Preferred Branch #1
                </label>
                <select
                  value={branch1}
                  onChange={(e) => setBranch1(e.target.value)}
                  className="w-full text-xs font-semibold bg-[#F6F7F8] border border-gray-300 rounded-lg px-2 py-1.5"
                >
                  {PROGRAMS.map((p) => (
                    <option key={p.id} value={p.id}>{p.label}</option>
                  ))}
                </select>
              </div>
              <div className="bg-white p-2.5 rounded-xl border border-gray-200">
                <label className="block text-[10px] font-bold uppercase text-gray-500 mb-1">
                  Preferred Branch #2
                </label>
                <select
                  value={branch2}
                  onChange={(e) => setBranch2(e.target.value)}
                  className="w-full text-xs font-semibold bg-[#F6F7F8] border border-gray-300 rounded-lg px-2 py-1.5"
                >
                  {PROGRAMS.map((p) => (
                    <option key={p.id} value={p.id}>{p.label}</option>
                  ))}
                </select>
              </div>
              <div className="bg-white p-2.5 rounded-xl border border-gray-200">
                <label className="block text-[10px] font-bold uppercase text-gray-500 mb-1">
                  Preferred Branch #3
                </label>
                <select
                  value={branch3}
                  onChange={(e) => setBranch3(e.target.value)}
                  className="w-full text-xs font-semibold bg-[#F6F7F8] border border-gray-300 rounded-lg px-2 py-1.5"
                >
                  {PROGRAMS.map((p) => (
                    <option key={p.id} value={p.id}>{p.label}</option>
                  ))}
                </select>
              </div>
              <div className="bg-white p-2.5 rounded-xl border border-gray-200">
                <label className="block text-[10px] font-bold uppercase text-gray-500 mb-1">
                  Budget / Risk Profile
                </label>
                <div className="flex gap-1">
                  <select
                    value={budgetSensitivity}
                    onChange={(e) => setBudgetSensitivity(e.target.value)}
                    className="w-1/2 text-[11px] font-semibold bg-[#F6F7F8] border border-gray-300 rounded-lg px-1.5 py-1.5"
                  >
                    <option value="strict">Strict Budget</option>
                    <option value="balanced">Balanced</option>
                    <option value="flexible">Flexible</option>
                  </select>
                  <select
                    value={riskTolerance}
                    onChange={(e) => setRiskTolerance(e.target.value)}
                    className="w-1/2 text-[11px] font-semibold bg-[#F6F7F8] border border-gray-300 rounded-lg px-1.5 py-1.5"
                  >
                    <option value="placement-first">Placement Focus</option>
                    <option value="academic-comfort">Comfort Focus</option>
                  </select>
                </div>
              </div>
              <label className="flex items-center gap-2 bg-white p-3 rounded-xl border border-gray-200 text-xs font-semibold text-gray-700 cursor-pointer h-full">
                <input
                  type="checkbox"
                  checked={isFemale}
                  onChange={(e) => setIsFemale(e.target.checked)}
                  className="w-4 h-4 accent-[#0079D3]"
                />
                <span>Girl Student (100% EBC Tuition Waiver)</span>
              </label>
            </div>
          </div>

          {/* KPI Strip + Dynamic Parent Anxiety Index */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2 grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div className="rounded-xl border border-[#EDEFF1] bg-white p-3.5 shadow-2xs">
                <div className="text-[11px] font-bold uppercase text-gray-500">4-Yr Realistic Outflow</div>
                <div className="text-lg sm:text-xl font-extrabold text-[#FF4500] mt-1">
                  {formatINR(sim.totalFourYearRealistic)}
                </div>
                <div className="text-[11px] text-gray-500 mt-0.5">
                  Includes fees, hostel/transit, SPPU &amp; family visits
                </div>
              </div>

              <div className="rounded-xl border border-[#EDEFF1] bg-white p-3.5 shadow-2xs">
                <div className="text-[11px] font-bold uppercase text-gray-500">Top 3 Branch CAP Odds</div>
                <div className="space-y-1 mt-1.5">
                  {sim.branchOdds.map((b) => (
                    <div key={b.id} className="flex items-center justify-between text-xs">
                      <span className="font-semibold uppercase text-gray-700">{b.id}</span>
                      <span
                        className={`font-extrabold ${
                          b.allotmentProb >= 70
                            ? 'text-emerald-700'
                            : b.allotmentProb >= 45
                            ? 'text-[#0079D3]'
                            : 'text-amber-700'
                        }`}
                      >
                        {b.allotmentProb}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="col-span-2 sm:col-span-1 rounded-xl border border-[#EDEFF1] bg-white p-3.5 shadow-2xs">
                <div className="text-[11px] font-bold uppercase text-gray-500">Final Yr Placement Odds</div>
                <div className="text-lg sm:text-xl font-extrabold text-emerald-700 mt-1">
                  {sim.timeline[3].placementProb}% by March
                </div>
                <div className="text-[11px] text-gray-500 mt-0.5">{sim.timeline[3].ctcRange}</div>
              </div>
            </div>

            {/* Dynamic Parent Anxiety Index */}
            <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase tracking-wide text-amber-900 flex items-center gap-1.5">
                  <Activity className="w-4 h-4 text-[#FF4500]" /> Parent Anxiety Index
                </span>
                <span className="text-sm font-extrabold text-[#1A1A1B]">
                  {sim.parentAnxietyIndex}/100
                </span>
              </div>
              <div className="w-full h-2 bg-white rounded-full overflow-hidden border border-amber-200">
                <div
                  className={`h-full transition-all duration-300 ${
                    sim.parentAnxietyIndex >= 65
                      ? 'bg-[#FF4500]'
                      : sim.parentAnxietyIndex >= 40
                      ? 'bg-amber-500'
                      : 'bg-emerald-500'
                  }`}
                  style={{ width: `${sim.parentAnxietyIndex}%` }}
                />
              </div>
              <p className="text-[11px] font-semibold text-amber-950">{anxietyLabel}</p>
              <div className="flex flex-wrap gap-1.5 pt-0.5">
                {sim.anxietyDrivers.map((d) => (
                  <button
                    key={d.key}
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenArtifact(d.artifactId);
                    }}
                    className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-full bg-white border border-amber-300 text-amber-900 hover:border-[#0079D3] cursor-pointer"
                  >
                    Verify: {d.label} →
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 5-Stage Interactive Timeline (Year 1 to +1 Yr Post-Grad) */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="font-bold text-sm text-[#1A1A1B] flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-[#0079D3]" />
                5-Year Interactive Parent &amp; Student Timeline (Click Any Year)
              </h4>
              <span className="text-xs text-gray-500">Year 1 – Year 4 + Post-Grad Year +1</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              {sim.timeline.map((step, idx) => {
                const isSelected = idx === activeStageIdx;
                const isPositive = step.annualOutflow < 0;
                return (
                  <button
                    key={step.stage}
                    type="button"
                    onClick={() => setActiveStageIdx(idx)}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'border-[#0079D3] bg-[#F0F7FF] ring-2 ring-[#0079D3]/20'
                        : 'border-[#EDEFF1] bg-white hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-extrabold text-[#1A1A1B]">{step.stage}</span>
                      <span className="text-[10px] font-semibold text-gray-500">
                        Stress {step.stressScore}
                      </span>
                    </div>
                    <div className="text-[11px] text-gray-500 truncate mt-0.5">{step.subtitle}</div>
                    <div
                      className={`text-sm font-extrabold mt-2 ${
                        isPositive ? 'text-emerald-700' : 'text-[#FF4500]'
                      }`}
                    >
                      {isPositive ? `+${formatINR(Math.abs(step.annualOutflow))} Saved` : formatINR(step.annualOutflow)}
                    </div>
                    <div className="text-[10px] text-gray-500 mt-0.5">
                      Cum: {formatINR(step.cumulativeOutflow)}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Stage Inspector */}
            <div className="rounded-xl border border-blue-200 bg-blue-50/40 p-4 flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1 flex-1 min-w-[240px]">
                <div className="text-xs font-extrabold uppercase text-[#0079D3]">
                  {activeStage.stage} — {activeStage.subtitle}
                </div>
                <p className="text-xs sm:text-sm text-gray-800 leading-relaxed">{activeStage.focus}</p>
              </div>
              <div className="grid grid-cols-3 gap-3 text-center shrink-0">
                <div className="bg-white rounded-lg px-3 py-2 border border-blue-100">
                  <div className="text-[10px] text-gray-500 font-semibold">Milestone / CTC</div>
                  <div className="text-xs font-extrabold text-[#1A1A1B] mt-0.5">{activeStage.ctcRange}</div>
                </div>
                <div className="bg-white rounded-lg px-3 py-2 border border-blue-100">
                  <div className="text-[10px] text-gray-500 font-semibold">Talegaon Visits</div>
                  <div className="text-xs font-extrabold text-[#0079D3] mt-0.5 flex items-center justify-center gap-1">
                    <MapPin className="w-3 h-3" /> {activeStage.visitsNeeded}/yr
                  </div>
                </div>
                <div className="bg-white rounded-lg px-3 py-2 border border-blue-100">
                  <div className="text-[10px] text-gray-500 font-semibold">Placement Odds</div>
                  <div className="text-xs font-extrabold text-emerald-700 mt-0.5">{activeStage.placementProb}%</div>
                </div>
              </div>
            </div>
          </div>

          {/* 3 Parallel Universes Comparison */}
          <div className="space-y-3">
            <h4 className="font-bold text-sm text-[#1A1A1B] flex items-center gap-2">
              <GitBranch className="w-4 h-4 text-[#FF4500]" />
              Parallel Universes: Side-by-Side 4-Year Outcome Comparison
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
              {sim.parallelUniverses.map((u, idx) => (
                <div
                  key={u.id}
                  className={`rounded-xl border p-4 space-y-2.5 ${
                    idx === 0
                      ? 'border-[#0079D3] bg-[#F8FAFF]'
                      : idx === 1
                      ? 'border-emerald-300 bg-emerald-50/30'
                      : 'border-[#EDEFF1] bg-[#FAFBFD]'
                  }`}
                >
                  <div className="text-[10px] font-extrabold uppercase tracking-wider text-gray-500">
                    {u.badge}
                  </div>
                  <h5 className="font-bold text-sm text-[#1A1A1B]">{u.title}</h5>

                  <div className="space-y-1.5 text-xs pt-1 border-t border-gray-200/70">
                    <div className="flex justify-between">
                      <span className="text-gray-600">4-Year Realistic Cost:</span>
                      <strong className="text-[#FF4500]">{formatINR(u.fourYearOutlay)}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Allotment Probability:</span>
                      <strong className="text-[#0079D3]">{u.allotmentProb}%</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Placement Odds (Final Yr):</span>
                      <strong className="text-emerald-700">{u.placementProb}% ({u.ctcRange})</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Parent Mental Load:</span>
                      <strong className="text-[#1A1A1B]">{u.stressScore}/100</strong>
                    </div>
                  </div>

                  <p className="text-[11px] text-gray-700 bg-white rounded-lg p-2 border border-gray-200">
                    {u.verdict}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Transparent Modeling Disclosure */}
          <div className="rounded-xl bg-[#F6F7F8] border border-[#EDEFF1] p-3 text-[11px] text-gray-600 flex items-start gap-2">
            <Info className="w-4 h-4 text-[#0079D3] shrink-0 mt-0.5" />
            <span>
              <strong>Model Assumptions:</strong> College tuition/development &amp; hostel fees use
              verified NMIET FRA &amp; nmiet.edu.in figures. Miscellaneous expenses (~₹12k–₹18k/yr),
              CAP allotment probabilities, Universe C private city PG benchmark, and post-graduation
              savings rate (~48%) are realistic planning estimates for family budgeting.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
