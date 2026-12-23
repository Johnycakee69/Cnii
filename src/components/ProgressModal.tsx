import React, { useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  RotateCcw,
  Settings,
  Upload,
  X,
} from 'lucide-react';
import { useProgress } from '../store/progressStore';

interface ProgressModalProps {
  open: boolean;
  onClose: () => void;
  stats: {
    overallPercent: number;
    masteredCount: number;
    totalLessons: number;
    solvedProblems: number;
    totalProblems: number;
    correctQuestions: number;
    totalQuestions: number;
    streak: number;
  };
}

export const ProgressModal: React.FC<ProgressModalProps> = ({
  open,
  onClose,
  stats,
}) => {
  const { exportProgressJson, importProgressJson, resetAllProgress } = useProgress();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [statusMsg, setStatusMsg] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  if (!open) return null;

  const handleDownloadBackup = () => {
    const json = exportProgressJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const dateTag = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `c-bridge-progress-${dateTag}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMsg({
      type: 'success',
      text: 'Backup downloaded! Keep this .json file safe to restore anytime.',
    });
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const res = importProgressJson(text);
      if (res.ok) {
        setStatusMsg({
          type: 'success',
          text: 'Progress, drafts, bookmarks, and notes restored successfully!',
        });
      } else {
        setStatusMsg({
          type: 'error',
          text: res.error || 'Import failed.',
        });
      }
    } catch {
      setStatusMsg({
        type: 'error',
        text: 'Could not read the selected file.',
      });
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleReset = () => {
    resetAllProgress();
    setConfirmReset(false);
    setStatusMsg({
      type: 'success',
      text: 'All learning progress, drafts, bookmarks, and notes have been reset.',
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-plum-950/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-3xl border border-rose-200 bg-white shadow-2xl dark:border-plum-800 dark:bg-plum-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-rose-100 bg-gradient-to-r from-rose-50 to-violet-50 px-6 py-4 dark:border-plum-800 dark:from-[#261a29] dark:to-[#1f1727]">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-600 text-white">
              <Settings className="h-4.5 w-4.5" />
            </span>
            <div>
              <h2 className="text-lg font-bold text-rose-950 dark:text-rose-50">
                Progress & Backup
              </h2>
              <p className="text-xs text-rose-800/70 dark:text-rose-200/70">
                Auto-saved locally in your browser. Export anytime.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-2 text-rose-800 transition hover:bg-rose-100 dark:text-rose-200 dark:hover:bg-plum-800 cursor-pointer"
            aria-label="Close progress modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-5 p-6">
          {/* Stats Summary */}
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-rose-100 bg-blush-50 p-3.5 dark:border-plum-800 dark:bg-plum-850">
              <div className="text-xs font-medium text-rose-800/70 dark:text-rose-200/70">
                Overall Mastery
              </div>
              <div className="mt-1 text-2xl font-extrabold text-rose-700 dark:text-rose-300">
                {stats.overallPercent}%
              </div>
              <div className="text-[11px] text-rose-900/60 dark:text-rose-200/60">
                {stats.masteredCount}/{stats.totalLessons} lessons mastered
              </div>
            </div>
            <div className="rounded-2xl border border-emerald-100 bg-emerald-50/70 p-3.5 dark:border-emerald-900/40 dark:bg-emerald-950/20">
              <div className="text-xs font-medium text-emerald-800/80 dark:text-emerald-300/80">
                Hands-On Practice
              </div>
              <div className="mt-1 text-2xl font-extrabold text-emerald-700 dark:text-emerald-300">
                {stats.solvedProblems}/{stats.totalProblems}
              </div>
              <div className="text-[11px] text-emerald-900/70 dark:text-emerald-200/60">
                {stats.correctQuestions}/{stats.totalQuestions} quiz Qs • {stats.streak}d streak
              </div>
            </div>
          </div>

          {statusMsg && (
            <div
              className={`flex items-start gap-2 rounded-2xl border px-3.5 py-2.5 text-xs font-medium ${
                statusMsg.type === 'success'
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-800/50 dark:bg-emerald-950/30 dark:text-emerald-200'
                  : 'border-red-200 bg-red-50 text-red-800 dark:border-red-800/50 dark:bg-red-950/30 dark:text-red-200'
              }`}
            >
              {statusMsg.type === 'success' ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
              ) : (
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
              )}
              <span>{statusMsg.text}</span>
            </div>
          )}

          {/* Export / Import Actions */}
          <div className="space-y-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-rose-800/70 dark:text-rose-200/70">
              Portable Backup (JSON)
            </h3>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <button
                type="button"
                onClick={handleDownloadBackup}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-rose-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-rose-700 cursor-pointer"
              >
                <Download className="h-4 w-4" />
                <span>Export Progress</span>
              </button>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-rose-200 bg-white px-4 py-2.5 text-sm font-semibold text-rose-900 shadow-xs transition hover:bg-rose-50 dark:border-plum-800 dark:bg-plum-850 dark:text-rose-100 dark:hover:bg-plum-800 cursor-pointer"
              >
                <Upload className="h-4 w-4" />
                <span>Import Backup</span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept=".json,application/json"
                className="hidden"
                onChange={handleFileChange}
              />
            </div>
          </div>

          {/* Danger Zone */}
          <div className="rounded-2xl border border-red-200/80 bg-red-50/50 p-4 dark:border-red-900/50 dark:bg-red-950/20">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h4 className="text-sm font-bold text-red-900 dark:text-red-200">
                  Reset All Progress
                </h4>
                <p className="text-xs text-red-800/75 dark:text-red-300/75">
                  Clears solved problems, quiz scores, saved drafts, bookmarks, and notes.
                </p>
              </div>
              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-red-300 bg-white px-3 py-1.5 text-xs font-semibold text-red-700 transition hover:bg-red-50 dark:border-red-800 dark:bg-red-950/50 dark:text-red-200 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset...</span>
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="rounded-xl px-2.5 py-1.5 text-xs font-semibold text-rose-900 hover:bg-white/80 dark:text-rose-200 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="rounded-xl bg-red-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-red-700 cursor-pointer"
                  >
                    Yes, Reset Everything
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
