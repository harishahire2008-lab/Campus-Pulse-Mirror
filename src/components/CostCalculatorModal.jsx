import React, { useState, useEffect } from 'react';
import { X, Calculator, BadgeIndianRupee, Sparkles, GitCompareArrows, Check } from 'lucide-react';
import {
  PROGRAMS,
  LIVING_OPTIONS,
  SCHOLARSHIPS,
  calculateFourYearCost,
  formatINR,
} from '../utils/calculatorUtils';

export default function CostCalculatorModal({
  isOpen,
  onClose,
  initialScholarshipId = 'open',
  onSaveEstimate,
  onOpenCompare,
}) {
  const [programId, setProgramId] = useState('comp');
  const [livingId, setLivingId] = useState('new-hostel');
  const [scholarshipId, setScholarshipId] = useState(initialScholarshipId);

  useEffect(() => {
    if (initialScholarshipId) {
      setScholarshipId(initialScholarshipId);
    }
  }, [initialScholarshipId]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const estimate = calculateFourYearCost({ programId, livingId, scholarshipId });

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-[#EDEFF1]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#1A1A1B] text-white px-5 py-4 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#FF4500] flex items-center justify-center">
              <Calculator className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-base">NMIET 4-Year Cost & FRA Scholarship Estimator</h3>
              <p className="text-xs text-gray-300">Based on official FRA fees & NMIET Talegaon hostel tariffs</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-white/15 text-gray-300 cursor-pointer"
            aria-label="Close fee calculator"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wide text-gray-500 mb-1.5">
              1. Select NMIET B.Tech Branch
            </label>
            <select
              value={programId}
              onChange={(e) => setProgramId(e.target.value)}
              className="w-full text-sm font-medium bg-[#F6F7F8] border border-gray-300 rounded-xl px-3.5 py-2.5 outline-none focus:border-[#0079D3]"
            >
              {PROGRAMS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-bold uppercase tracking-wide text-gray-500">
                2. Select NMIET Hostel / Commute Option
              </label>
              {onOpenCompare && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenCompare();
                  }}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0079D3] hover:underline cursor-pointer"
                >
                  <GitCompareArrows className="w-3.5 h-3.5" /> Compare Hostels
                </button>
              )}
            </div>
            <select
              value={livingId}
              onChange={(e) => setLivingId(e.target.value)}
              className="w-full text-sm font-medium bg-[#F6F7F8] border border-gray-300 rounded-xl px-3.5 py-2.5 outline-none focus:border-[#0079D3]"
            >
              {LIVING_OPTIONS.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.label} ({formatINR(l.annualCost)}/yr)
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wide text-gray-500 mb-1.5">
              3. Select Maharashtra FRA Admission Category
            </label>
            <select
              value={scholarshipId}
              onChange={(e) => setScholarshipId(e.target.value)}
              className="w-full text-sm font-medium bg-[#F6F7F8] border border-gray-300 rounded-xl px-3.5 py-2.5 outline-none focus:border-[#0079D3]"
            >
              {SCHOLARSHIPS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>

          <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 space-y-2.5">
            <div className="flex items-center justify-between text-xs text-gray-600">
              <span>Net Annual Tuition (after {Math.round(estimate.scholarship.tuitionWaiverPct * 100)}% waiver)</span>
              <span className="font-bold text-[#1A1A1B]">{formatINR(estimate.netTuition)}</span>
            </div>
            <div className="flex items-center justify-between text-xs text-gray-600">
              <span>FRA Development Fee + SPPU Exam Fee</span>
              <span className="font-bold text-[#1A1A1B]">
                {formatINR(estimate.program.developmentFee + estimate.program.sppuExamFee)}
              </span>
            </div>
            <div className="flex items-center justify-between text-xs text-gray-600">
              <span>NMIET Hostel + Compulsory Mess / Commute</span>
              <span className="font-bold text-[#1A1A1B]">
                {formatINR(estimate.living.annualCost)}
              </span>
            </div>
            {estimate.oneTimeYear1 > 0 && (
              <div className="flex items-center justify-between text-xs text-gray-600">
                <span>Year 1 Hostel Caution Deposit (Refundable)</span>
                <span className="font-bold text-[#1A1A1B]">{formatINR(estimate.oneTimeYear1)}</span>
              </div>
            )}

            <div className="pt-2.5 border-t border-gray-200 grid grid-cols-3 gap-2.5">
              <div className="bg-white rounded-lg p-2.5 border border-gray-200">
                <div className="text-[10px] font-semibold text-gray-500">Year 1 Total</div>
                <div className="text-sm sm:text-base font-extrabold text-[#1A1A1B] mt-0.5">
                  {formatINR(estimate.year1Total)}
                </div>
              </div>
              <div className="bg-white rounded-lg p-2.5 border border-gray-200">
                <div className="text-[10px] font-semibold text-gray-500">Avg Monthly</div>
                <div className="text-sm sm:text-base font-extrabold text-[#0079D3] mt-0.5">
                  {formatINR(estimate.monthlyEquivalent)}
                </div>
              </div>
              <div className="bg-[#FFF1EB] rounded-lg p-2.5 border border-[#FF4500]/25">
                <div className="text-[10px] font-semibold text-[#FF4500]">4-Year Grand Total</div>
                <div className="text-sm sm:text-base font-extrabold text-[#FF4500] mt-0.5">
                  {formatINR(estimate.fourYearNet)}
                </div>
              </div>
            </div>

            {estimate.fourYearSavings > 0 && (
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2">
                <Sparkles className="w-4 h-4 shrink-0" />
                Total 4-Year Govt / FRA Tuition Savings: {formatINR(estimate.fourYearSavings)}
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-[11px] text-gray-500 flex items-center gap-1.5 flex-1">
              <BadgeIndianRupee className="w-3.5 h-3.5 text-[#0079D3] shrink-0" />
              Official FRA College Fee: {formatINR(estimate.collegeAnnualFee)}/yr + SPPU charges ~₹1,005.
            </p>
            {onSaveEstimate && (
              <button
                type="button"
                onClick={() => onSaveEstimate(estimate)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0079D3] hover:bg-[#0062AA] text-white text-xs font-bold cursor-pointer shrink-0"
              >
                <Check className="w-3.5 h-3.5" /> Save to Dossier
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
