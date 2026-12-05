import { useEffect, useState } from 'react';
import { Lock, Volume2, VolumeX } from 'lucide-react';
import { AdminModal } from './components/AdminModal';
import { CelebrationView } from './components/CelebrationView';
import { FarewellView } from './components/FarewellView';
import { FloatingRoses } from './components/FloatingRoses';
import { LoginScreen } from './components/LoginScreen';
import { StepFlow } from './components/StepFlow';
import { MEDIA_CONFIG } from './config/mediaConfig';
import { useProposalMedia } from './hooks/useProposalMedia';
import { proposalStorage } from './services/storageService';
import type { AnswerRecord, ProposalSession, StepNumber } from './types/proposal';

export default function App() {
  const [session, setSession] = useState<ProposalSession>(() => proposalStorage.loadSession());
  const [isAuthenticatedInCurrentView, setIsAuthenticatedInCurrentView] = useState<boolean>(() => {
    const initial = proposalStorage.loadSession();
    return (
      initial.hasLoggedIn &&
      !initial.isLocked &&
      initial.outcome === 'in_progress' &&
      !initial.seriousStageEntered &&
      proposalStorage.isCurrentTabActive()
    );
  });

  const [isAdminOpen, setIsAdminOpen] = useState<boolean>(
    () => window.location.hash.toLowerCase() === '#admin'
  );

  const {
    audio1Ref,
    audio3Ref,
    isMuted,
    autoplayBlocked,
    toggleMute,
    handleStartAudio1FromGesture,
    handleStartAudio3FromGesture,
    handleStopAllAudioFromGesture,
  } = useProposalMedia({
    isAuthenticated: isAuthenticatedInCurrentView,
    outcome: session.outcome,
    currentStep: session.currentStep,
  });

  // Sync #admin URL hash
  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash.toLowerCase() === '#admin') {
        setIsAdminOpen(true);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Lock session if Anika leaves after entering the serious stage (Step 6+)
  useEffect(() => {
    const handleUnload = () => {
      if (
        session.hasLoggedIn &&
        session.seriousStageEntered &&
        session.outcome === 'in_progress' &&
        !session.isLocked
      ) {
        proposalStorage.lockSession('exited_serious_stage');
      }
    };
    window.addEventListener('beforeunload', handleUnload);
    return () => window.removeEventListener('beforeunload', handleUnload);
  }, [session.hasLoggedIn, session.seriousStageEntered, session.outcome, session.isLocked]);

  const handleSuccessLogin = () => {
    const updated = proposalStorage.recordLogin();
    setSession(updated);
    if (!updated.isLocked) {
      setIsAuthenticatedInCurrentView(true);
      handleStartAudio1FromGesture();
    }
  };

  const handleAttemptBlockedLogin = () => {
    const locked = proposalStorage.lockSession('reentry_blocked');
    setSession(locked);
  };

  const handleAdvanceStep = (answer: AnswerRecord, nextStep: StepNumber) => {
    const updated = proposalStorage.recordAnswer(answer, nextStep);
    setSession(updated);
  };

  const handleEnterSeriousStage = () => {
    const updated = proposalStorage.markSeriousStageEntered();
    setSession(updated);
  };

  const handleAcceptProposal = (finalAnswer: AnswerRecord) => {
    handleStartAudio3FromGesture();
    const updated = proposalStorage.completeWithOutcome('accepted', finalAnswer);
    setSession(updated);
  };

  const handleRejectProposal = (finalAnswer: AnswerRecord) => {
    handleStopAllAudioFromGesture();
    const updated = proposalStorage.completeWithOutcome('rejected', finalAnswer);
    setSession(updated);
  };

  const handleResetAccess = () => {
    handleStopAllAudioFromGesture();
    const fresh = proposalStorage.resetSession();
    setSession(fresh);
    setIsAuthenticatedInCurrentView(false);
  };

  const handleCloseAdmin = () => {
    setIsAdminOpen(false);
    if (window.location.hash.toLowerCase() === '#admin') {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  };

  const isCelebration =
    isAuthenticatedInCurrentView && session.outcome === 'accepted' && session.currentStep === 10;
  const isFarewell = isAuthenticatedInCurrentView && session.outcome === 'rejected';
  const isBlockedOnLogin =
    !isAuthenticatedInCurrentView && (session.hasLoggedIn || session.isLocked);

  const showAudioToggle = isAuthenticatedInCurrentView && !isFarewell;

  return (
    <div className="romantic-canvas relative min-h-screen w-full flex flex-col justify-between overflow-x-hidden selection:bg-pink-500/40 selection:text-white">
      {/* Hidden audio elements for Audio 1 (Steps 1-9) & Audio 3 (Step 10) */}
      <audio
        ref={audio1Ref}
        src={MEDIA_CONFIG.AUDIO_1_URL || undefined}
        loop
        preload="auto"
        aria-hidden="true"
      />
      <audio
        ref={audio3Ref}
        src={MEDIA_CONFIG.AUDIO_3_URL || undefined}
        loop
        preload="auto"
        aria-hidden="true"
      />

      <FloatingRoses celebration={isCelebration} />

      {/* Top Controls: Visible Mute/Unmute Toggle + Discreet Admin Lock */}
      <div className="relative z-20 flex items-center justify-between px-4 pt-4 sm:px-6 sm:pt-5">
        <div>
          {showAudioToggle && (
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? 'সাউন্ড চালু করো' : 'সাউন্ড মিউট করো'}
              className="min-h-[44px] rounded-full px-4 py-2 glass-option text-xs sm:text-sm text-pink-100 inline-flex items-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-300"
            >
              {isMuted || autoplayBlocked ? (
                <>
                  <VolumeX className="h-4 w-4 text-pink-300 shrink-0" />
                  <span className="whitespace-nowrap">
                    {autoplayBlocked && !isMuted ? 'সাউন্ড চালু করো' : 'মিউটেড'}
                  </span>
                </>
              ) : (
                <>
                  <Volume2 className="h-4 w-4 text-pink-300 shrink-0" />
                  <span className="whitespace-nowrap">মিউজিক চালু</span>
                </>
              )}
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={() => setIsAdminOpen(true)}
          aria-label="Admin panel"
          title="Admin"
          className="flex h-11 w-11 items-center justify-center rounded-full text-pink-200/35 hover:text-pink-100/85 hover:bg-white/8 transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-300/60"
        >
          <Lock className="h-4 w-4" />
        </button>
      </div>

      {/* Main Centered Experience Stage */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-4 py-6 sm:px-6 sm:py-10">
        {!isAuthenticatedInCurrentView ? (
          <LoginScreen
            isBlocked={isBlockedOnLogin}
            onSuccessLogin={handleSuccessLogin}
            onAttemptBlockedLogin={handleAttemptBlockedLogin}
          />
        ) : isFarewell ? (
          <FarewellView isMuted={isMuted} />
        ) : isCelebration ? (
          <CelebrationView />
        ) : (
          <StepFlow
            currentStep={session.currentStep}
            onAdvanceStep={handleAdvanceStep}
            onEnterSeriousStage={handleEnterSeriousStage}
            onAcceptProposal={handleAcceptProposal}
            onRejectProposal={handleRejectProposal}
          />
        )}
      </main>

      <footer className="relative z-10 py-4 text-center text-xs text-pink-200/40">
        <span>অনিকা তাবাসসুম · ভালোবাসা ও আন্তরিকতার সাথে</span>
      </footer>

      <AdminModal
        isOpen={isAdminOpen}
        session={session}
        onClose={handleCloseAdmin}
        onResetAccess={handleResetAccess}
      />
    </div>
  );
}
