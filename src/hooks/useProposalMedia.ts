import { useCallback, useEffect, useRef, useState } from 'react';
import { MEDIA_CONFIG } from '../config/mediaConfig';

interface UseProposalMediaOptions {
  isAuthenticated: boolean;
  outcome: 'in_progress' | 'accepted' | 'rejected';
  currentStep: number;
}

export function useProposalMedia({
  isAuthenticated,
  outcome,
  currentStep,
}: UseProposalMediaOptions) {
  const audio1Ref = useRef<HTMLAudioElement | null>(null);
  const audio3Ref = useRef<HTMLAudioElement | null>(null);

  const [isMuted, setIsMuted] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);

  const stopAudio1 = useCallback(() => {
    const el = audio1Ref.current;
    if (!el) return;
    el.pause();
    el.currentTime = 0;
  }, []);

  const stopAudio3 = useCallback(() => {
    const el = audio3Ref.current;
    if (!el) return;
    el.pause();
    el.currentTime = 0;
  }, []);

  const playAudio1 = useCallback(async () => {
    const el = audio1Ref.current;
    if (!el || !MEDIA_CONFIG.AUDIO_1_URL) return;
    el.volume = 0.35;
    el.muted = isMuted;
    if (!el.paused) {
      setAutoplayBlocked(false);
      return;
    }
    try {
      await el.play();
      setAutoplayBlocked(false);
    } catch {
      setAutoplayBlocked(true);
    }
  }, [isMuted]);

  const playAudio3 = useCallback(async () => {
    const el = audio3Ref.current;
    if (!el || !MEDIA_CONFIG.AUDIO_3_URL) return;
    el.volume = 0.5;
    el.muted = isMuted;
    if (!el.paused) {
      setAutoplayBlocked(false);
      return;
    }
    try {
      await el.play();
      setAutoplayBlocked(false);
    } catch {
      setAutoplayBlocked(true);
    }
  }, [isMuted]);

  // Keep muted state synced to active audio elements
  useEffect(() => {
    if (audio1Ref.current) {
      audio1Ref.current.muted = isMuted;
    }
    if (audio3Ref.current) {
      audio3Ref.current.muted = isMuted;
    }
  }, [isMuted]);

  // Synchronize playback with current stage
  useEffect(() => {
    if (!isAuthenticated) {
      stopAudio1();
      stopAudio3();
      return;
    }

    if (outcome === 'rejected') {
      stopAudio1();
      stopAudio3();
      return;
    }

    if (outcome === 'accepted' || currentStep === 10) {
      stopAudio1();
      void playAudio3();
      return;
    }

    if (currentStep >= 1 && outcome === 'in_progress') {
      stopAudio3();
      void playAudio1();
    }
  }, [isAuthenticated, outcome, currentStep, playAudio1, playAudio3, stopAudio1, stopAudio3]);

  const toggleMute = useCallback(() => {
    // If browser blocked autoplay while unmuted, clicking the button unblocks & plays immediately
    if (autoplayBlocked && !isMuted && isAuthenticated) {
      if (outcome === 'accepted' || currentStep === 10) {
        const el3 = audio3Ref.current;
        if (el3 && MEDIA_CONFIG.AUDIO_3_URL) {
          el3.muted = false;
          el3.volume = 0.5;
          void el3.play().then(() => setAutoplayBlocked(false)).catch(() => {});
        }
      } else if (outcome === 'in_progress') {
        const el1 = audio1Ref.current;
        if (el1 && MEDIA_CONFIG.AUDIO_1_URL) {
          el1.muted = false;
          el1.volume = 0.35;
          void el1.play().then(() => setAutoplayBlocked(false)).catch(() => {});
        }
      }
      return;
    }

    setIsMuted((prev) => {
      const nextMuted = !prev;

      if (!nextMuted && isAuthenticated) {
        if (outcome === 'accepted' || currentStep === 10) {
          const el3 = audio3Ref.current;
          if (el3 && MEDIA_CONFIG.AUDIO_3_URL) {
            el3.muted = false;
            el3.volume = 0.5;
            void el3.play().then(() => setAutoplayBlocked(false)).catch(() => {});
          }
        } else if (outcome === 'in_progress') {
          const el1 = audio1Ref.current;
          if (el1 && MEDIA_CONFIG.AUDIO_1_URL) {
            el1.muted = false;
            el1.volume = 0.35;
            void el1.play().then(() => setAutoplayBlocked(false)).catch(() => {});
          }
        }
      }

      return nextMuted;
    });
  }, [autoplayBlocked, isMuted, isAuthenticated, outcome, currentStep]);

  const handleStartAudio1FromGesture = useCallback(() => {
    const el = audio1Ref.current;
    if (!el || !MEDIA_CONFIG.AUDIO_1_URL) return;
    el.volume = 0.35;
    el.muted = isMuted;
    void el.play().then(() => setAutoplayBlocked(false)).catch(() => setAutoplayBlocked(true));
  }, [isMuted]);

  const handleStartAudio3FromGesture = useCallback(() => {
    stopAudio1();
    const el = audio3Ref.current;
    if (!el || !MEDIA_CONFIG.AUDIO_3_URL) return;
    el.volume = 0.5;
    el.muted = isMuted;
    void el.play().then(() => setAutoplayBlocked(false)).catch(() => setAutoplayBlocked(true));
  }, [isMuted, stopAudio1]);

  const handleStopAllAudioFromGesture = useCallback(() => {
    stopAudio1();
    stopAudio3();
  }, [stopAudio1, stopAudio3]);

  return {
    audio1Ref,
    audio3Ref,
    isMuted,
    autoplayBlocked,
    toggleMute,
    handleStartAudio1FromGesture,
    handleStartAudio3FromGesture,
    handleStopAllAudioFromGesture,
  };
}
