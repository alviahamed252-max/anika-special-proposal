import { useState, type FormEvent } from 'react';
import { CheckCircle2, Clock, Lock, RotateCcw, X, XCircle } from 'lucide-react';
import type { ProposalSession } from '../types/proposal';

interface AdminModalProps {
  isOpen: boolean;
  session: ProposalSession;
  onClose: () => void;
  onResetAccess: () => void;
}

const ADMIN_PASSWORD = '9039';

function formatTimestamp(iso: string | null): string {
  if (!iso) return '—';
  try {
    return new Date(iso).toLocaleString();
  } catch {
    return iso;
  }
}

export function AdminModal({
  isOpen,
  session,
  onClose,
  onResetAccess,
}: AdminModalProps) {
  const [adminInput, setAdminInput] = useState('');
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [error, setError] = useState('');
  const [resetConfirmed, setResetConfirmed] = useState(false);

  if (!isOpen) return null;

  const handleUnlock = (e: FormEvent) => {
    e.preventDefault();
    if (adminInput.trim() !== ADMIN_PASSWORD) {
      setError('Invalid admin password.');
      return;
    }
    setError('');
    setIsUnlocked(true);
  };

  const handleReset = () => {
    onResetAccess();
    setResetConfirmed(true);
    setTimeout(() => setResetConfirmed(false), 2500);
  };

  const handleClose = () => {
    setIsUnlocked(false);
    setAdminInput('');
    setError('');
    onClose();
  };

  const outcomeDisplay =
    session.outcome === 'accepted'
      ? { label: 'Accepted', Icon: CheckCircle2, colorClass: 'text-emerald-300' }
      : session.outcome === 'rejected'
        ? { label: 'Rejected', Icon: XCircle, colorClass: 'text-rose-300' }
        : { label: 'In Progress', Icon: Clock, colorClass: 'text-pink-200' };

  const OutcomeIcon = outcomeDisplay.Icon;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md"
    >
      <div className="glass-romantic w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-3xl p-6 sm:p-8 text-white">
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-pink-200/15">
          <div className="flex items-center gap-2.5">
            <Lock className="h-4 w-4 text-pink-300" />
            <h2 id="admin-modal-title" className="text-lg font-semibold">
              Admin Overview
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close admin panel"
            className="flex h-11 w-11 items-center justify-center rounded-xl text-pink-200 hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {!isUnlocked ? (
          <form onSubmit={handleUnlock} className="mt-6 space-y-4">
            <div>
              <label htmlFor="admin-pass" className="block text-sm text-pink-100/85 mb-2">
                Admin Password
              </label>
              <input
                id="admin-pass"
                type="password"
                inputMode="numeric"
                value={adminInput}
                onChange={(e) => {
                  setAdminInput(e.target.value);
                  if (error) setError('');
                }}
                placeholder="Enter admin password"
                className="w-full min-h-[46px] rounded-xl bg-white/8 border border-pink-200/25 px-4 py-2.5 text-white placeholder:text-pink-200/40 focus:outline-none focus:ring-2 focus:ring-pink-400"
              />
              {error && <p className="mt-2 text-sm text-rose-300">{error}</p>}
            </div>
            <button
              type="submit"
              className="btn-romantic min-h-[46px] w-full rounded-xl px-5 py-2.5 text-sm font-semibold text-white cursor-pointer"
            >
              Unlock Dashboard
            </button>
          </form>
        ) : (
          <div className="mt-6 space-y-6">
            {/* Summary Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <div className="rounded-2xl bg-white/6 border border-pink-200/15 p-4">
                <p className="text-xs text-pink-200/70 mb-1">Outcome</p>
                <div className={`flex items-center gap-2 font-semibold ${outcomeDisplay.colorClass}`}>
                  <OutcomeIcon className="h-4 w-4 shrink-0" />
                  <span>{outcomeDisplay.label}</span>
                </div>
              </div>

              <div className="rounded-2xl bg-white/6 border border-pink-200/15 p-4">
                <p className="text-xs text-pink-200/70 mb-1">Current Step</p>
                <p className="font-semibold tabular-nums">
                  {session.hasLoggedIn ? `Step ${session.currentStep} / 10` : 'Not Logged In'}
                </p>
              </div>

              <div className="rounded-2xl bg-white/6 border border-pink-200/15 p-4">
                <p className="text-xs text-pink-200/70 mb-1">Access Lock</p>
                <p className="font-semibold">
                  {session.isLocked ? `Locked (${session.lockReason ?? 'active'})` : session.hasLoggedIn ? 'Active Session' : 'Open'}
                </p>
              </div>
            </div>

            <div className="text-xs text-pink-100/70 flex flex-wrap gap-x-6 gap-y-1">
              <span>Login: {formatTimestamp(session.loginAt)}</span>
              <span>Updated: {formatTimestamp(session.updatedAt)}</span>
              {session.completedAt && <span>Completed: {formatTimestamp(session.completedAt)}</span>}
            </div>

            {/* Selected Answers */}
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-pink-100">
                Selected Answers ({session.answers.length})
              </h3>
              {session.answers.length === 0 ? (
                <p className="text-sm text-pink-200/65 rounded-2xl bg-white/5 border border-pink-200/10 p-4">
                  No answers recorded yet.
                </p>
              ) : (
                <div className="space-y-2.5">
                  {session.answers.map((item) => (
                    <div
                      key={`ans-${item.step}`}
                      className="rounded-2xl bg-white/6 border border-pink-200/15 p-4 space-y-1.5"
                    >
                      <div className="flex items-center justify-between text-xs text-pink-200/70">
                        <span className="tabular-nums">Step {item.step}</span>
                        <span>{formatTimestamp(item.answeredAt)}</span>
                      </div>
                      <p className="text-sm text-pink-100/85">{item.question}</p>
                      <p className="text-sm font-semibold text-white">{item.selectedLabel}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Reset Access */}
            <div className="pt-4 border-t border-pink-200/15 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-pink-200/75">
                {resetConfirmed
                  ? 'Access has been reset to Step 1.'
                  : 'Reset clears saved session lock and answers on this device.'}
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="min-h-[44px] rounded-xl px-4 py-2 text-sm font-medium bg-rose-500/20 hover:bg-rose-500/35 border border-rose-300/35 text-rose-100 inline-flex items-center gap-2 cursor-pointer transition"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Reset Access</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
