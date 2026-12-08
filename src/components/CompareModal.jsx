import React, { useState, useEffect } from 'react';
import { X, GitCompareArrows, BedDouble } from 'lucide-react';
import { LIVING_OPTIONS, formatINR } from '../utils/calculatorUtils';

export default function CompareModal({ isOpen, onClose }) {
  const [slotA, setSlotA] = useState('old-hostel');
  const [slotB, setSlotB] = useState('new-hostel');
  const [slotC, setSlotC] = useState('bus-pcmc');

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const selected = [slotA, slotB, slotC].map(
    (id) => LIVING_OPTIONS.find((o) => o.id === id) || LIVING_OPTIONS[0]
  );

  const setters = [setSlotA, setSlotB, setSlotC];
  const values = [slotA, slotB, slotC];

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#EDEFF1]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#1A1A1B] text-white px-5 py-4 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#FF4500] flex items-center justify-center">
              <GitCompareArrows className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-base">NMIET Hostel & Commute Comparison</h3>
              <p className="text-xs text-gray-300">
                Compare Old Hostel (₹1.14L), New Hostel (₹1.26L) & Day Scholar / Bus options
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-white/15 text-gray-300 cursor-pointer"
            aria-label="Close comparison modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {values.map((val, idx) => (
              <div key={idx} className="bg-[#F6F7F8] p-2.5 rounded-xl border border-[#EDEFF1]">
                <label className="block text-[10px] font-bold uppercase text-gray-500 mb-1">
                  Option {idx + 1}
                </label>
                <select
                  value={val}
                  onChange={(e) => setters[idx](e.target.value)}
                  className="w-full text-xs font-semibold bg-white border border-gray-300 rounded-lg px-2.5 py-2 outline-none focus:border-[#0079D3]"
                >
                  {LIVING_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>

          <div className="overflow-x-auto rounded-xl border border-[#EDEFF1]">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#F8FAFC] border-b border-[#EDEFF1]">
                  <th className="py-3 px-4 font-bold text-gray-500 uppercase text-[11px] w-44">
                    Parameter
                  </th>
                  {selected.map((opt, i) => (
                    <th key={i} className="py-3 px-4 font-bold text-[#1A1A1B]">
                      <div className="inline-flex items-center gap-1.5">
                        <BedDouble className="w-4 h-4 text-[#0079D3]" />
                        <span>{opt.label}</span>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EDEFF1]">
                <tr>
                  <td className="py-3 px-4 font-semibold text-gray-600">Annual Total</td>
                  {selected.map((opt, i) => (
                    <td key={i} className="py-3 px-4 font-extrabold text-[#0079D3]">
                      {formatINR(opt.annualCost)} / yr
                    </td>
                  ))}
                </tr>
                <tr className="bg-[#FAFBFD]">
                  <td className="py-3 px-4 font-semibold text-gray-600">Hostel / Mess Split</td>
                  {selected.map((opt, i) => (
                    <td key={i} className="py-3 px-4 text-gray-700">
                      {opt.hostelOnly
                        ? `${formatINR(opt.hostelOnly)} + ${formatINR(opt.messFee)} Mess`
                        : 'No Compulsory Mess'}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-gray-600">Est. Monthly Outlay</td>
                  {selected.map((opt, i) => (
                    <td key={i} className="py-3 px-4 font-semibold text-[#1A1A1B]">
                      {formatINR(Math.round(opt.annualCost / 12))} / mo
                    </td>
                  ))}
                </tr>
                <tr className="bg-[#FAFBFD]">
                  <td className="py-3 px-4 font-semibold text-gray-600">Room / Travel Spec</td>
                  {selected.map((opt, i) => (
                    <td key={i} className="py-3 px-4 text-gray-700">
                      {opt.roomSize}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-gray-600">Curfew / Schedule</td>
                  {selected.map((opt, i) => (
                    <td key={i} className="py-3 px-4 text-gray-700">
                      {opt.curfew}
                    </td>
                  ))}
                </tr>
                <tr className="bg-[#FAFBFD]">
                  <td className="py-3 px-4 font-semibold text-gray-600">Honest Student Take</td>
                  {selected.map((opt, i) => (
                    <td key={i} className="py-3 px-4 text-xs text-gray-700 leading-relaxed">
                      {opt.consensus}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
