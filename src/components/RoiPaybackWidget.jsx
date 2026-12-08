import React, { useState } from 'react';
import { TrendingUp, IndianRupee } from 'lucide-react';
import { formatINR } from '../utils/calculatorUtils';
import { getT } from '../utils/i18n';

const FEE_SLABS = [
  { id: 'open', label: 'OPEN (₹1.37L/yr)', fourYrFee: 137000 * 4 },
  { id: 'obc', label: 'OBC/EBC Boys (₹77.4k/yr)', fourYrFee: 77435 * 4 },
  { id: 'girls', label: 'Girls Waiver / TFWS (₹17.8k/yr)', fourYrFee: 17870 * 4 },
];

export default function RoiPaybackWidget({ lang = 'en' }) {
  const t = getT(lang);
  const [slabId, setSlabId] = useState('girls');
  const [ctcLpa, setCtcLpa] = useState(5.0);

  const slab = FEE_SLABS.find((s) => s.id === slabId) || FEE_SLABS[0];
  const monthlySalary = (ctcLpa * 100000) / 12;
  const paybackMonths = Math.max(1, Math.round((slab.fourYrFee / monthlySalary) * 10) / 10);
  const roiPct = Math.round(((ctcLpa * 100000 * 2) / slab.fourYrFee) * 100);

  return (
    <div className="bg-white rounded-xl border border-[#EDEFF1] p-4 shadow-2xs space-y-3">
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
          <TrendingUp className="w-4 h-4" />
        </div>
        <div>
          <h4 className="font-bold text-xs uppercase tracking-wider text-gray-800">
            {t.roiWidgetTitle}
          </h4>
          <p className="text-[11px] text-gray-500 leading-tight">{t.roiWidgetSub}</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-1">
        {FEE_SLABS.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setSlabId(s.id)}
            className={`px-2 py-1 rounded-md text-[11px] font-bold transition-colors cursor-pointer ${
              slabId === s.id
                ? 'bg-[#1A1A1B] text-white'
                : 'bg-[#F6F7F8] text-gray-600 hover:bg-gray-200'
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div>
        <div className="flex items-center justify-between text-xs mb-1">
          <span className="text-gray-600 font-medium">Expected Starting Package:</span>
          <span className="font-extrabold text-[#0079D3]">₹{ctcLpa.toFixed(1)} LPA</span>
        </div>
        <input
          type="range"
          min="3.5"
          max="12.0"
          step="0.5"
          value={ctcLpa}
          onChange={(e) => setCtcLpa(Number(e.target.value))}
          className="w-full accent-[#FF4500] cursor-pointer"
        />
      </div>

      <div className="rounded-xl bg-gradient-to-r from-emerald-50 to-sky-50 border border-emerald-200 p-3 space-y-1.5">
        <div className="flex items-center justify-between text-xs">
          <span className="text-gray-700">4-Yr College Fee:</span>
          <strong className="text-[#1A1A1B]">{formatINR(slab.fourYrFee)}</strong>
        </div>
        <div className="flex items-center justify-between text-xs">
          <span className="text-gray-700">Payback Time:</span>
          <span className="inline-flex items-center gap-1 font-extrabold text-emerald-700 text-sm">
            <IndianRupee className="w-3.5 h-3.5" />
            ~{paybackMonths} months
          </span>
        </div>
        <div className="w-full h-2 bg-white rounded-full overflow-hidden border border-emerald-200">
          <div
            className="h-full bg-gradient-to-r from-emerald-500 to-[#0079D3] transition-all duration-300"
            style={{ width: `${Math.min(100, Math.max(15, 100 - paybackMonths * 3.5))}%` }}
          />
        </div>
        <div className="text-[10px] text-emerald-800 font-semibold">
          2-Year Salary / 4-Yr Tuition Ratio: {roiPct}%
        </div>
      </div>
    </div>
  );
}
