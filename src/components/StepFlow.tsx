import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Heart, ShieldAlert, Sparkles } from 'lucide-react';
import {
  PROPOSAL_STEPS,
  STEP_7_NO_SWEET_NOTE,
  STEP_8_SOFT_WARM_NOTE,
} from '../data/proposalSteps';
import type { AnswerRecord, StepNumber, StepOption } from '../types/proposal';

interface StepFlowProps {
  currentStep: StepNumber;
  onAdvanceStep: (answer: AnswerRecord, nextStep: StepNumber) => void;
  onEnterSeriousStage: () => void;
  onAcceptProposal: (finalAnswer: AnswerRecord) => void;
  onRejectProposal: (finalAnswer: AnswerRecord) => void;
}

const TOTAL_STEPS = 10;

export function StepFlow({
  currentStep,
  onAdvanceStep,
  onEnterSeriousStage,
  onAcceptProposal,
  onRejectProposal,
}: StepFlowProps) {
  const [step4Revealed, setStep4Revealed] = useState(false);
  const [step7NoNoteVisible, setStep7NoNoteVisible] = useState(false);
  const [step8SoftNoteVisible, setStep8SoftNoteVisible] = useState(false);
  const [pendingAnswer, setPendingAnswer] = useState<AnswerRecord | null>(null);

  const stepData = PROPOSAL_STEPS[currentStep];
  const progressPercent = Math.round((currentStep / TOTAL_STEPS) * 100);

  const buildAnswer = (optionId: string, label: string): AnswerRecord => ({
    step: currentStep,
    question: stepData.title,
    selectedOptionId: optionId,
    selectedLabel: label,
    answeredAt: new Date().toISOString(),
  });

  const handleOptionClick = (option: StepOption) => {
    const answer = buildAnswer(option.id, option.label);

    // Step 1, 2, 3 -> direct advance
    if (currentStep === 1 || currentStep === 2 || currentStep === 3) {
      onAdvanceStep(answer, (currentStep + 1) as StepNumber);
      return;
    }

    // Step 7: Yes advances immediately; No shows a sweet line first (never locks)
    if (currentStep === 7) {
      if (option.id === 'yes') {
        onAdvanceStep(answer, 8);
      } else {
        setPendingAnswer(answer);
        setStep7NoNoteVisible(true);
      }
      return;
    }

    // Step 8: Yes -> Step 9; Soft Sub-option -> warm message then Step 9; No -> Rejection lock
    if (currentStep === 8) {
      if (option.id === 'yes') {
        onAdvanceStep(answer, 9);
      } else if (option.id === 'soft_future') {
        setPendingAnswer(answer);
        setStep8SoftNoteVisible(true);
      } else {
        onRejectProposal(answer);
      }
      return;
    }

    // Step 9: Main Proposal -> Yes -> Step 10 Celebration; No -> Rejection lock
    if (currentStep === 9) {
      if (option.id === 'yes') {
        onAcceptProposal(answer);
      } else {
        onRejectProposal(answer);
      }
    }
  };

  const handlePrimaryCta = () => {
    if (currentStep === 4) {
      onAdvanceStep(buildAnswer('revealed_heartfelt', stepData.revealAnswer ?? ''), 5);
      return;
    }
    if (currentStep === 5) {
      onAdvanceStep(buildAnswer('continue_bridge', stepData.ctaLabel ?? 'সামনে এগোই'), 6);
      return;
    }
    if (currentStep === 6) {
      onEnterSeriousStage();
      onAdvanceStep(buildAnswer('ready_confirmed', stepData.ctaLabel ?? 'আমি প্রস্তুত'), 7);
    }
  };

  const standardOptions = (stepData.options ?? []).filter((opt) => opt.variant !== 'soft');
  const softOptions = (stepData.options ?? []).filter((opt) => opt.variant === 'soft');

  return (
    <div className="w-full max-w-2xl mx-auto">
      <AnimatePresence mode="wait">
        <motion.div
          key={`step-${currentStep}`}
          initial={{ opacity: 0, y: 18, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -14, scale: 0.985 }}
          transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
          className="glass-romantic rounded-3xl p-6 sm:p-10"
        >
          {/* Clean unboxed step progress metadata */}
          <div className="mb-7">
            <div className="flex items-center justify-between gap-4 text-xs sm:text-sm text-pink-200/80 mb-3">
              <span>{stepData.phaseLabel}</span>
              <span className="tabular-nums font-medium text-pink-100">
                ধাপ {String(currentStep).padStart(2, '0')} / {TOTAL_STEPS}
              </span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-purple-400 via-pink-400 to-rose-400 transition-all duration-500 ease-out"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Step 4: Special Heartfelt Reveal */}
          {currentStep === 4 ? (
            <div className="space-y-6 text-center py-2">
              <h2 className="text-2xl sm:text-3xl font-bold text-white leading-snug text-balance">
                {stepData.revealPrompt}
              </h2>

              {!step4Revealed ? (
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setStep4Revealed(true)}
                    className="btn-romantic min-h-[48px] rounded-xl px-7 py-3.5 text-base font-semibold text-white inline-flex items-center justify-center gap-2.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-200"
                  >
                    <Sparkles className="h-4 w-4" />
                    <span>উত্তরটা জানতে ক্লিক করো</span>
                  </button>
                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-6"
                >
                  <div className="rounded-2xl bg-gradient-to-br from-pink-500/20 via-purple-500/20 to-fuchsia-500/15 border border-pink-300/35 p-6 sm:p-7 shadow-inner">
                    <Heart className="h-6 w-6 text-pink-300 fill-pink-300/40 mx-auto mb-3" />
                    <p className="text-lg sm:text-xl font-medium text-pink-50 leading-relaxed">
                      “{stepData.revealAnswer}”
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handlePrimaryCta}
                    className="btn-romantic min-h-[48px] rounded-xl px-8 py-3.5 text-base font-semibold text-white inline-flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-200"
                  >
                    <span className="font-display-serif text-lg tracking-wide">
                      {stepData.ctaLabel}
                    </span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </motion.div>
              )}
            </div>
          ) : currentStep === 5 ? (
            /* Step 5: Romantic Bridge */
            <div className="space-y-6 text-center py-2">
              <h2 className="text-2xl sm:text-3xl font-bold text-white leading-snug text-balance">
                {stepData.title}
              </h2>
              <p className="text-base sm:text-lg text-pink-100/90 leading-relaxed max-w-xl mx-auto">
                {stepData.body}
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={handlePrimaryCta}
                  className="btn-romantic min-h-[48px] rounded-xl px-8 py-3.5 text-base font-semibold text-white inline-flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-200"
                >
                  <span>{stepData.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          ) : currentStep === 6 ? (
            /* Step 6: Serious Warning */
            <div className="space-y-6 text-center py-2">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-rose-500/20 border border-pink-300/35 text-pink-200">
                <ShieldAlert className="h-7 w-7" />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-pink-100 leading-snug">
                {stepData.title}
              </h2>
              <div className="rounded-2xl bg-purple-950/50 border border-pink-300/25 p-6">
                <p className="text-base sm:text-lg text-white/95 leading-relaxed">
                  {stepData.body}
                </p>
              </div>
              <div className="pt-1">
                <button
                  type="button"
                  onClick={handlePrimaryCta}
                  className="btn-romantic min-h-[48px] rounded-xl px-8 py-3.5 text-base font-semibold text-white inline-flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-200"
                >
                  <span>{stepData.ctaLabel}</span>
                  <Heart className="h-4 w-4 fill-current" />
                </button>
              </div>
            </div>
          ) : currentStep === 7 && step7NoNoteVisible ? (
            /* Step 7 gentle continuation after "No" */
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6 text-center py-3"
            >
              <Heart className="h-8 w-8 text-pink-300 mx-auto" />
              <p className="text-lg sm:text-xl text-pink-50 leading-relaxed max-w-lg mx-auto">
                {STEP_7_NO_SWEET_NOTE}
              </p>
              <button
                type="button"
                onClick={() => {
                  if (pendingAnswer) {
                    setStep7NoNoteVisible(false);
                    onAdvanceStep(pendingAnswer, 8);
                    setPendingAnswer(null);
                  }
                }}
                className="btn-romantic min-h-[48px] rounded-xl px-8 py-3.5 text-base font-semibold text-white inline-flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-200"
              >
                <span>পরবর্তী প্রশ্নে যাই</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </motion.div>
          ) : currentStep === 8 && step8SoftNoteVisible ? (
            /* Step 8 warm reassurance after selecting the soft sub-option */
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6 text-center py-3"
            >
              <Heart className="h-9 w-9 text-pink-300 fill-pink-300/35 mx-auto" />
              <p className="text-lg sm:text-xl text-pink-50 leading-relaxed max-w-lg mx-auto">
                {STEP_8_SOFT_WARM_NOTE}
              </p>
              <button
                type="button"
                onClick={() => {
                  if (pendingAnswer) {
                    setStep8SoftNoteVisible(false);
                    onAdvanceStep(pendingAnswer, 9);
                    setPendingAnswer(null);
                  }
                }}
                className="btn-romantic min-h-[48px] rounded-xl px-8 py-3.5 text-base font-semibold text-white inline-flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-200"
              >
                <span>শেষ ধাপে যাই</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </motion.div>
          ) : (
            /* Standard Option Steps: 1, 2, 3, 7, 8, 9 */
            <div className="space-y-6">
              <div className="space-y-3 text-center sm:text-left">
                <h2 className="text-xl sm:text-2xl font-bold text-white leading-snug text-balance">
                  {stepData.title}
                </h2>
                {stepData.body && (
                  <p className="text-base sm:text-lg text-pink-100/90 leading-relaxed">
                    {stepData.body}
                  </p>
                )}
                {stepData.subtitle && (
                  <p className="text-sm text-pink-200/75">{stepData.subtitle}</p>
                )}
              </div>

              {/* Primary / Standard Options */}
              <div
                className={
                  currentStep === 8 || currentStep === 9
                    ? 'grid grid-cols-1 sm:grid-cols-2 gap-3.5'
                    : 'grid grid-cols-1 gap-3'
                }
              >
                {standardOptions.map((option) => {
                  const isPrimary = option.variant === 'primary';
                  const isMuted = option.variant === 'muted';
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => handleOptionClick(option)}
                      className={`min-h-[52px] w-full rounded-2xl px-5 py-3.5 text-left flex items-center justify-between gap-3 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-300 ${
                        isPrimary
                          ? 'btn-romantic text-white font-semibold'
                          : isMuted
                            ? 'glass-option text-pink-100/80 hover:bg-rose-950/40 hover:border-rose-300/35'
                            : 'glass-option text-pink-50 font-medium'
                      }`}
                    >
                      <span className="text-base leading-snug">{option.label}</span>
                      <ArrowRight className="h-4 w-4 shrink-0 opacity-70" />
                    </button>
                  );
                })}
              </div>

              {/* Gentle Soft Sub-Option specifically below Yes/No on Step 8 */}
              {softOptions.length > 0 && (
                <div className="pt-2 border-t border-pink-200/15">
                  {softOptions.map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => handleOptionClick(option)}
                      className="w-full min-h-[54px] rounded-2xl px-5 py-4 text-center bg-gradient-to-r from-purple-500/15 via-pink-500/15 to-rose-500/15 hover:from-purple-500/25 hover:via-pink-500/25 hover:to-rose-500/25 border border-pink-200/25 hover:border-pink-300/45 text-sm sm:text-base text-pink-100 leading-relaxed transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-300"
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
