import React, { useState, useEffect } from 'react';
import {
  X,
  Command,
  ShieldCheck,
  CalendarCheck,
  BellRing,
  HeartHandshake,
  Lock,
  Unlock,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
} from 'lucide-react';

const DEFAULT_COMMAND_STATE = {
  studentName: 'Aarav Kulkarni (FY Comp Engg)',
  feeStatus: {
    capAdvancePaid: true,
    fraBalancePaid: true,
    mahadbtSubmitted: false,
  },
  attendancePct: 82,
  cgpa: 8.1,
  dsaSolved: 85,
  silentGuardian: {
    attendanceBelow75: true,
    hostelLateAfter1030: true,
    mahadbtDeadlineAlert: true,
  },
  futureLetter: '',
  letterSealed: false,
};

export default function ParentCommandCenterModal({
  isOpen,
  onClose,
  commandState = DEFAULT_COMMAND_STATE,
  onUpdateCommandState,
  onShowToast,
  lang = 'en',
}) {
  const [state, setState] = useState({ ...DEFAULT_COMMAND_STATE, ...commandState });
  const [revealSealed, setRevealSealed] = useState(false);

  useEffect(() => {
    setState({ ...DEFAULT_COMMAND_STATE, ...commandState });
  }, [commandState]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const updateAndPersist = (updater) => {
    setState((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : { ...prev, ...updater };
      onUpdateCommandState?.(next);
      return next;
    });
  };

  const placementReadiness = Math.min(
    99,
    Math.round((state.cgpa / 10) * 45 + (Math.min(state.dsaSolved, 200) / 200) * 35 + (state.attendancePct >= 75 ? 20 : 8))
  );

  const shouldVisitReason =
    state.attendancePct < 75
      ? 'Recommended Visit: Attendance dipped below SPPU 75% norm — align with mentor & student.'
      : !state.feeStatus.mahadbtSubmitted
      ? 'Optional Check-In: Remind student to submit MahaDBT documents at NMIET Student Section.'
      : 'No Urgent Visit Needed: Attendance, fees & campus progress are green — plan a casual monthly visit.';

  const titleText =
    lang === 'mr'
      ? 'पालक कमांड सेंटर आणि सायलेंट गार्डियन (प्रवेशानंतर)'
      : lang === 'hi'
      ? 'अभिभावक कमांड सेंटर और साइलेंट गार्जियन (प्रवेश उपरांत)'
      : 'Parent Command Center & Silent Guardian (Post-Admission Console)';

  return (
    <div
      className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-[#EDEFF1]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-gradient-to-r from-[#0F172A] to-[#1E3A5F] text-white px-5 py-4 flex items-center justify-between sticky top-0 z-20">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#0079D3] flex items-center justify-center">
              <Command className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-sm sm:text-base">{titleText}</h3>
              <p className="text-xs text-slate-300">
                Opt-in tracking preview: Fees, 75% attendance, placement readiness &amp; Graduation Letter
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-white/15 text-slate-300 cursor-pointer"
            aria-label="Close Command Center"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 sm:p-6 space-y-5">
          {/* Student Header + Weekend Visit Advisor */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            <div className="rounded-xl border border-[#EDEFF1] bg-[#F8FAFC] p-4 space-y-2">
              <div className="text-[11px] font-bold uppercase text-gray-500">
                Student Profile (Demo / Editable)
              </div>
              <input
                type="text"
                value={state.studentName}
                onChange={(e) => updateAndPersist({ studentName: e.target.value })}
                className="w-full text-sm font-bold bg-white border border-gray-300 rounded-lg px-3 py-1.5"
              />
              <div className="grid grid-cols-3 gap-2 pt-1">
                <div>
                  <label className="text-[10px] font-bold text-gray-500">Attendance %</label>
                  <input
                    type="number"
                    min="40"
                    max="100"
                    value={state.attendancePct}
                    onChange={(e) => updateAndPersist({ attendancePct: Number(e.target.value) })}
                    className="w-full text-xs font-extrabold bg-white border border-gray-300 rounded px-2 py-1"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-gray-500">Current CGPA</label>
                  <input
                    type="number"
                    min="4"
                    max="10"
                    step="0.1"
                    value={state.cgpa}
                    onChange={(e) => updateAndPersist({ cgpa: Number(e.target.value) })}
                    className="w-full text-xs font-extrabold bg-white border border-gray-300 rounded px-2 py-1"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-gray-500">DSA Problems</label>
                  <input
                    type="number"
                    min="0"
                    max="500"
                    value={state.dsaSolved}
                    onChange={(e) => updateAndPersist({ dsaSolved: Number(e.target.value) })}
                    className="w-full text-xs font-extrabold bg-white border border-gray-300 rounded px-2 py-1"
                  />
                </div>
              </div>
            </div>

            {/* Should I Visit This Weekend? */}
            <div
              className={`rounded-xl border p-4 space-y-2 ${
                state.attendancePct < 75
                  ? 'border-amber-300 bg-amber-50'
                  : 'border-emerald-200 bg-emerald-50/70'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase text-gray-800 flex items-center gap-1.5">
                  <CalendarCheck className="w-4 h-4 text-[#0079D3]" />
                  “Should I Visit Talegaon This Weekend?”
                </span>
                <span className="text-xs font-extrabold text-[#0079D3]">
                  Placement Readiness: {placementReadiness}%
                </span>
              </div>
              <p className="text-xs sm:text-sm font-semibold text-gray-800 leading-relaxed">
                {shouldVisitReason}
              </p>
              <div className="w-full h-2 bg-white rounded-full overflow-hidden border border-gray-200">
                <div
                  className="h-full bg-[#0079D3] transition-all duration-300"
                  style={{ width: `${placementReadiness}%` }}
                />
              </div>
            </div>
          </div>

          {/* Fee Status + Silent Guardian Opt-in Triggers */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl border border-[#EDEFF1] p-4 space-y-2.5">
              <h4 className="font-bold text-xs uppercase tracking-wider text-gray-600 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600" /> Fee &amp; MahaDBT Milestones
              </h4>
              {[
                { key: 'capAdvancePaid', label: 'CAP Seat Acceptance Receipt Confirmed' },
                { key: 'fraBalancePaid', label: 'NMIET Year 1 FRA Fee + Hostel Paid' },
                { key: 'mahadbtSubmitted', label: 'MahaDBT Scholarship Form Submitted' },
              ].map((item) => {
                const ok = !!state.feeStatus[item.key];
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() =>
                      updateAndPersist((prev) => ({
                        ...prev,
                        feeStatus: { ...prev.feeStatus, [item.key]: !ok },
                      }))
                    }
                    className="w-full flex items-center justify-between p-2.5 rounded-lg bg-[#F6F7F8] hover:bg-gray-200 text-xs font-semibold cursor-pointer"
                  >
                    <span className="flex items-center gap-2">
                      {ok ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      ) : (
                        <AlertTriangle className="w-4 h-4 text-amber-600" />
                      )}
                      {item.label}
                    </span>
                    <span className={ok ? 'text-emerald-700 font-bold' : 'text-amber-700 font-bold'}>
                      {ok ? 'Done' : 'Pending'}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="rounded-xl border border-[#EDEFF1] p-4 space-y-2.5">
              <h4 className="font-bold text-xs uppercase tracking-wider text-gray-600 flex items-center gap-1.5">
                <BellRing className="w-4 h-4 text-[#FF4500]" /> Silent Guardian Opt-In Triggers
              </h4>
              {[
                { key: 'attendanceBelow75', label: 'Alert if subject attendance drops below 75%' },
                { key: 'hostelLateAfter1030', label: 'Alert if hostel entry is missed past 10:30 PM' },
                { key: 'mahadbtDeadlineAlert', label: 'Alert 7 days before MahaDBT / SPPU exam deadline' },
              ].map((trig) => {
                const active = !!state.silentGuardian[trig.key];
                return (
                  <label
                    key={trig.key}
                    className="flex items-center justify-between p-2.5 rounded-lg bg-[#F6F7F8] text-xs font-semibold cursor-pointer"
                  >
                    <span>{trig.label}</span>
                    <input
                      type="checkbox"
                      checked={active}
                      onChange={() =>
                        updateAndPersist((prev) => ({
                          ...prev,
                          silentGuardian: { ...prev.silentGuardian, [trig.key]: !active },
                        }))
                      }
                      className="w-4 h-4 accent-[#FF4500]"
                    />
                  </label>
                );
              })}
            </div>
          </div>

          {/* Future Self Graduation Letter System */}
          <div className="rounded-xl border border-purple-200 bg-gradient-to-r from-purple-50 to-amber-50/60 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <HeartHandshake className="w-5 h-5 text-purple-700" />
                <div>
                  <h4 className="font-bold text-sm text-[#1A1A1B]">
                    Future-Self Graduation Letter (Time-Capsule for 2030)
                  </h4>
                  <p className="text-xs text-gray-600">
                    Write a personal admission-day letter from parent to child, sealed for Final Year Placement / Graduation Day.
                  </p>
                </div>
              </div>
              {state.letterSealed && (
                <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full bg-purple-700 text-white">
                  <Lock className="w-3 h-3" /> Sealed Until 2030
                </span>
              )}
            </div>

            {state.letterSealed && !revealSealed ? (
              <div className="bg-white rounded-xl border border-purple-200 p-4 flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs text-gray-700">
                  Your time-capsule letter for <strong>{state.studentName}</strong> is safely sealed in this browser/dossier.
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setRevealSealed(true)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold bg-purple-100 text-purple-800 cursor-pointer"
                  >
                    <Unlock className="w-3.5 h-3.5" /> Preview Sealed Letter
                  </button>
                  <button
                    type="button"
                    onClick={() => updateAndPersist({ letterSealed: false })}
                    className="px-3 py-1.5 rounded-full text-xs font-semibold text-gray-600 hover:bg-gray-100 cursor-pointer"
                  >
                    Edit
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-2">
                <textarea
                  rows={3}
                  value={state.futureLetter}
                  onChange={(e) => updateAndPersist({ futureLetter: e.target.value })}
                  placeholder="Dear Beta, Today we dropped you off at NMIET Talegaon for your engineering journey..."
                  className="w-full text-xs sm:text-sm bg-white border border-purple-200 rounded-xl p-3 outline-none focus:border-purple-500"
                />
                <div className="flex justify-end gap-2">
                  {revealSealed && (
                    <button
                      type="button"
                      onClick={() => setRevealSealed(false)}
                      className="px-3 py-1.5 rounded-full text-xs font-semibold bg-gray-100 text-gray-700 cursor-pointer"
                    >
                      Re-Lock Preview
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      if (!state.futureLetter.trim()) return;
                      updateAndPersist({ letterSealed: true });
                      setRevealSealed(false);
                      onShowToast?.('Graduation Time-Capsule Letter sealed for 2030');
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold bg-purple-700 hover:bg-purple-800 text-white cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5" /> Seal Graduation Letter
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
