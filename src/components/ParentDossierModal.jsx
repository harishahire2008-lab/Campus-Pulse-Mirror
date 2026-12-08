import React, { useRef, useEffect } from 'react';
import {
  X,
  FolderHeart,
  Download,
  Upload,
  Printer,
  RotateCcw,
  Bookmark,
  StickyNote,
  ExternalLink,
} from 'lucide-react';
import { formatINR } from '../utils/calculatorUtils';

export default function ParentDossierModal({
  isOpen,
  onClose,
  artifacts,
  savedIds,
  parentNotes,
  checklistState,
  lastEstimate,
  onOpenArtifact,
  onExportBackup,
  onImportBackup,
  onResetAllData,
}) {
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const savedArtifacts = artifacts.filter((a) => savedIds.includes(a.id));
  const notedArtifacts = artifacts.filter((a) => (parentNotes[a.id] || '').trim().length > 0);
  const completedChecklist = Object.values(checklistState).filter(Boolean).length;

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      onImportBackup(String(reader.result || ''));
    };
    reader.readAsText(file);
    e.target.value = '';
  };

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
              <FolderHeart className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-base">Parent Admission Dossier & Backup</h3>
              <p className="text-xs text-gray-300">
                Your saved artifacts, private notes, budget plan & cross-device backup
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-white/15 text-gray-300 cursor-pointer"
            aria-label="Close dossier modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-5">
          {/* Summary Stats */}
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-[#F6F7F8] rounded-xl p-3 border border-[#EDEFF1]">
              <div className="text-[11px] font-semibold text-gray-500">Shortlisted</div>
              <div className="text-lg font-extrabold text-[#1A1A1B]">{savedArtifacts.length} Artifacts</div>
            </div>
            <div className="bg-[#F6F7F8] rounded-xl p-3 border border-[#EDEFF1]">
              <div className="text-[11px] font-semibold text-gray-500">Private Notes</div>
              <div className="text-lg font-extrabold text-[#0079D3]">{notedArtifacts.length} Topics</div>
            </div>
            <div className="bg-[#F6F7F8] rounded-xl p-3 border border-[#EDEFF1]">
              <div className="text-[11px] font-semibold text-gray-500">Checklist Done</div>
              <div className="text-lg font-extrabold text-emerald-700">{completedChecklist}/5</div>
            </div>
          </div>

          {/* Last Fee Estimate */}
          {lastEstimate && (
            <div className="rounded-xl border border-[#FF4500]/25 bg-[#FFF1EB] p-3.5 flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="text-[11px] font-bold uppercase text-[#FF4500]">
                  Saved 4-Year Budget Plan
                </div>
                <div className="text-xs sm:text-sm font-bold text-[#1A1A1B]">
                  {lastEstimate.program?.label} • {lastEstimate.living?.label}
                </div>
                <div className="text-xs text-gray-600">
                  {lastEstimate.scholarship?.label}
                </div>
              </div>
              <div className="text-right">
                <div className="text-[11px] text-gray-500">4-Yr Net Total</div>
                <div className="text-base font-extrabold text-[#FF4500]">
                  {formatINR(lastEstimate.fourYearNet)}
                </div>
              </div>
            </div>
          )}

          {/* Shortlisted Artifacts */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2 flex items-center gap-1.5">
              <Bookmark className="w-3.5 h-3.5 text-amber-500" /> Saved Artifacts
            </h4>
            {savedArtifacts.length === 0 ? (
              <p className="text-xs text-gray-500 bg-[#F6F7F8] rounded-xl p-3">
                No artifacts saved yet. Click Save on any artifact card to bookmark it here.
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {savedArtifacts.map((a) => (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenArtifact(a.id);
                    }}
                    className="flex items-center justify-between p-2.5 rounded-xl border border-[#EDEFF1] hover:border-[#0079D3] bg-[#FAFBFD] text-left cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-[#0079D3]">{a.channel}</div>
                      <div className="text-xs text-gray-700 truncate">{a.category}</div>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Private Parent Notes */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2 flex items-center gap-1.5">
              <StickyNote className="w-3.5 h-3.5 text-[#0079D3]" /> Your Private Counseling Notes
            </h4>
            {notedArtifacts.length === 0 ? (
              <p className="text-xs text-gray-500 bg-[#F6F7F8] rounded-xl p-3">
                Open any artifact (such as Hostel Management) to jot down private family reminders or
                questions for reporting day.
              </p>
            ) : (
              <div className="space-y-2">
                {notedArtifacts.map((a) => (
                  <div
                    key={a.id}
                    className="p-3 rounded-xl border border-blue-100 bg-blue-50/50 text-xs space-y-1"
                  >
                    <div className="font-bold text-[#0079D3]">{a.channel}</div>
                    <p className="text-gray-800 whitespace-pre-line">{parentNotes[a.id]}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Actions: Print, Export, Import, Reset */}
          <div className="pt-3 border-t border-[#EDEFF1] flex flex-wrap items-center justify-between gap-2 print:hidden">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold bg-[#1A1A1B] hover:bg-gray-800 text-white cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" /> Print / Save PDF
              </button>
              <button
                type="button"
                onClick={onExportBackup}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold bg-[#0079D3] hover:bg-[#0062AA] text-white cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" /> Export Backup
              </button>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold bg-[#F6F7F8] hover:bg-gray-200 text-gray-800 border border-gray-300 cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5" /> Import Backup
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json,.json"
                onChange={handleFileChange}
                className="hidden"
              />
            </div>

            <button
              type="button"
              onClick={onResetAllData}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-full text-xs font-semibold text-rose-700 hover:bg-rose-50 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset Data
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
