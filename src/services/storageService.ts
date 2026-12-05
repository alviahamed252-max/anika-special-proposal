import type { AnswerRecord, ProposalOutcome, ProposalSession, StepNumber } from '../types/proposal';

const STORAGE_KEY = 'anika_proposal_session_v1';
const ACTIVE_TAB_KEY = 'anika_proposal_active_tab_v1';

export const createInitialSession = (): ProposalSession => ({
  recipientName: 'Anika Tabassum',
  hasLoggedIn: false,
  isLocked: false,
  lockReason: null,
  currentStep: 1,
  seriousStageEntered: false,
  outcome: 'in_progress',
  answers: [],
  loginAt: null,
  updatedAt: null,
  completedAt: null,
});

/**
 * Storage adapter interface structured so Firebase Firestore can replace
 * LocalStorageProposalAdapter cleanly in the next iteration.
 */
export interface ProposalStorageAdapter {
  loadSession(): ProposalSession;
  saveSession(session: ProposalSession): ProposalSession;
  markTabActive(): void;
  isCurrentTabActive(): boolean;
  recordLogin(): ProposalSession;
  recordAnswer(answer: AnswerRecord, nextStep: StepNumber): ProposalSession;
  markSeriousStageEntered(): ProposalSession;
  completeWithOutcome(
    outcome: Exclude<ProposalOutcome, 'in_progress'>,
    finalAnswer?: AnswerRecord
  ): ProposalSession;
  lockSession(reason: NonNullable<ProposalSession['lockReason']>): ProposalSession;
  resetSession(): ProposalSession;
}

class LocalStorageProposalAdapter implements ProposalStorageAdapter {
  loadSession(): ProposalSession {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return createInitialSession();
      }
      const parsed = JSON.parse(raw) as Partial<ProposalSession>;
      return {
        ...createInitialSession(),
        ...parsed,
        answers: Array.isArray(parsed.answers) ? parsed.answers : [],
      };
    } catch {
      return createInitialSession();
    }
  }

  saveSession(session: ProposalSession): ProposalSession {
    const next: ProposalSession = {
      ...session,
      updatedAt: new Date().toISOString(),
    };
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors cleanly
    }
    return next;
  }

  markTabActive(): void {
    try {
      window.sessionStorage.setItem(ACTIVE_TAB_KEY, 'true');
    } catch {
      // Ignore sessionStorage restrictions
    }
  }

  isCurrentTabActive(): boolean {
    try {
      return window.sessionStorage.getItem(ACTIVE_TAB_KEY) === 'true';
    } catch {
      return false;
    }
  }

  recordLogin(): ProposalSession {
    const current = this.loadSession();
    if (current.hasLoggedIn) {
      return this.lockSession(current.lockReason ?? 'reentry_blocked');
    }
    this.markTabActive();
    const now = new Date().toISOString();
    return this.saveSession({
      ...current,
      hasLoggedIn: true,
      loginAt: now,
      currentStep: 1,
      outcome: 'in_progress',
    });
  }

  recordAnswer(answer: AnswerRecord, nextStep: StepNumber): ProposalSession {
    const current = this.loadSession();
    const filteredAnswers = current.answers.filter((item) => item.step !== answer.step);
    return this.saveSession({
      ...current,
      answers: [...filteredAnswers, answer],
      currentStep: nextStep,
    });
  }

  markSeriousStageEntered(): ProposalSession {
    const current = this.loadSession();
    return this.saveSession({
      ...current,
      seriousStageEntered: true,
    });
  }

  completeWithOutcome(
    outcome: Exclude<ProposalOutcome, 'in_progress'>,
    finalAnswer?: AnswerRecord
  ): ProposalSession {
    const current = this.loadSession();
    const answers = finalAnswer
      ? [...current.answers.filter((item) => item.step !== finalAnswer.step), finalAnswer]
      : current.answers;

    const now = new Date().toISOString();
    return this.saveSession({
      ...current,
      answers,
      outcome,
      currentStep: outcome === 'accepted' ? 10 : current.currentStep,
      isLocked: true,
      lockReason: outcome === 'accepted' ? 'completed' : 'rejected',
      completedAt: now,
    });
  }

  lockSession(reason: NonNullable<ProposalSession['lockReason']>): ProposalSession {
    const current = this.loadSession();
    return this.saveSession({
      ...current,
      isLocked: true,
      lockReason: current.lockReason ?? reason,
    });
  }

  resetSession(): ProposalSession {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
      window.sessionStorage.removeItem(ACTIVE_TAB_KEY);
    } catch {
      // Ignore storage errors
    }
    return createInitialSession();
  }
}

export const proposalStorage: ProposalStorageAdapter = new LocalStorageProposalAdapter();
