import React, { useState, useEffect } from 'react';
import { X, Compass, Award, CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-react';
import { evaluateAdmissionEligibility, formatINR } from '../utils/calculatorUtils';

export default function EligibilityCheckerModal({
  isOpen,
  onClose,
  onApplyScholarshipToCalc,
}) {
  const [cetPct, setCetPct] = useState(89.5);
  const [twelfthPct, setTwelfthPct] = useState(84);
  const [incomeLpa, setIncomeLpa] = useState(6);
  const [category, setCategory] = useState('obc-ebc-ews');
  const [isFemale, setIsFemale] = useState(false);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const result = evaluateAdmissionEligibility({
    mhtCetPercentile: cetPct,
    twelfthPct,
    familyIncomeLpa: incomeLpa,
    category,
    isFemale,
  });

  const bestWaiver = result.bestScholarship;
  const estAnnualCollegeFee = Math.round(119130 * (1 - bestWaiver.tuitionWaiverPct)) + 17870;
  const estAnnualSave = Math.round(119130 * bestWaiver.tuitionWaiverPct);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#EDEFF1]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#1A1A1B] text-white px-5 py-4 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#0079D3] flex items-center justify-center">
              <Compass className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-base">NMIET CAP Cutoff & FRA Fee Eligibility Checker</h3>
              <p className="text-xs text-gray-300">
                Check DTE 6310 branch odds & Maharashtra MahaDBT / Girls tuition fee waiver
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-white/15 text-gray-300 cursor-pointer"
            aria-label="Close eligibility checker"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="bg-[#F6F7F8] p-3 rounded-xl border border-[#EDEFF1]">
              <label className="block text-[11px] font-bold uppercase text-gray-500 mb-1">
                MHT-CET %ile
              </label>
              <input
                type="number"
                min="0"
                max="100"
                step="0.5"
                value={cetPct}
                onChange={(e) => setCetPct(e.target.value)}
                className="w-full text-base font-extrabold bg-white border border-gray-300 rounded-lg px-2.5 py-1.5 outline-none focus:border-[#0079D3]"
              />
            </div>

            <div className="bg-[#F6F7F8] p-3 rounded-xl border border-[#EDEFF1]">
              <label className="block text-[11px] font-bold uppercase text-gray-500 mb-1">
                12th HSC %
              </label>
              <input
                type="number"
                min="0"
                max="100"
                step="0.5"
                value={twelfthPct}
                onChange={(e) => setTwelfthPct(e.target.value)}
                className="w-full text-base font-extrabold bg-white border border-gray-300 rounded-lg px-2.5 py-1.5 outline-none focus:border-[#0079D3]"
              />
            </div>

            <div className="bg-[#F6F7F8] p-3 rounded-xl border border-[#EDEFF1]">
              <label className="block text-[11px] font-bold uppercase text-gray-500 mb-1">
                Income (LPA)
              </label>
              <input
                type="number"
                min="0"
                max="100"
                step="0.5"
                value={incomeLpa}
                onChange={(e) => setIncomeLpa(e.target.value)}
                className="w-full text-base font-extrabold bg-white border border-gray-300 rounded-lg px-2.5 py-1.5 outline-none focus:border-[#0079D3]"
              />
            </div>

            <div className="bg-[#F6F7F8] p-3 rounded-xl border border-[#EDEFF1]">
              <label className="block text-[11px] font-bold uppercase text-gray-500 mb-1">
                CAP Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full text-xs font-bold bg-white border border-gray-300 rounded-lg px-2 py-2 outline-none focus:border-[#0079D3]"
              >
                <option value="open">OPEN / OMS</option>
                <option value="obc-ebc-ews">OBC / EBC / EWS</option>
                <option value="tfws">TFWS Seat</option>
                <option value="sc-st-vjnt">SC / ST / VJNT / SBC</option>
              </select>
            </div>
          </div>

          <label className="inline-flex items-center gap-2 text-xs font-semibold text-gray-700 cursor-pointer">
            <input
              type="checkbox"
              checked={isFemale}
              onChange={(e) => setIsFemale(e.target.checked)}
              className="w-4 h-4 accent-[#0079D3]"
            />
            Girl Student (Eligible for Maharashtra Govt 100% Tuition Waiver if Family Income ≤ ₹8 LPA)
          </label>

          <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 uppercase">
                <Award className="w-4 h-4" /> Estimated NMIET College Fee Category
              </div>
              <div className="text-sm sm:text-base font-extrabold text-[#1A1A1B]">
                {bestWaiver.label}
              </div>
              <p className="text-xs text-emerald-900">
                Estimated College Fee: <strong>{formatINR(estAnnualCollegeFee)}/yr</strong>{' '}
                {estAnnualSave > 0
                  ? `(Saves ${formatINR(estAnnualSave)}/yr or ${formatINR(estAnnualSave * 4)} over 4 yrs via MahaDBT/FRA)`
                  : '(Standard OPEN/OMS FRA rate)'}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onApplyScholarshipToCalc(bestWaiver.id)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FF4500] hover:bg-[#E03D00] text-white text-xs font-bold transition-colors cursor-pointer shrink-0"
            >
              Apply to Cost Calculator <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
              NMIET Branch Odds (Reference MHT-CET Closing %ile)
            </h4>
            <div className="space-y-2">
              {result.branchStatus.map((b) => (
                <div
                  key={b.id}
                  className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl border border-[#EDEFF1] bg-[#FAFBFD]"
                >
                  <div>
                    <div className="text-xs sm:text-sm font-bold text-[#1A1A1B]">{b.label}</div>
                    <div className="text-[11px] text-gray-500">
                      Reference CAP Cutoff: ~{b.cutoffMhtCet}%ile • Your Delta:{' '}
                      <strong className={b.gap >= 0 ? 'text-emerald-700' : 'text-amber-700'}>
                        {b.gap >= 0 ? `+${b.gap}` : b.gap}%ile
                      </strong>
                    </div>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold ${
                      b.status === 'Safe'
                        ? 'bg-emerald-100 text-emerald-800'
                        : b.status === 'Target'
                        ? 'bg-blue-100 text-[#0079D3]'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {b.status === 'Safe' ? (
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    ) : (
                      <AlertTriangle className="w-3.5 h-3.5" />
                    )}
                    {b.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
