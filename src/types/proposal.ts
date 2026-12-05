export type ProposalOutcome = 'in_progress' | 'accepted' | 'rejected';

export type StepNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;

export interface StepOption {
  id: string;
  label: string;
  sublabel?: string;
  variant?: 'default' | 'primary' | 'soft' | 'muted';
}

export interface AnswerRecord {
  step: StepNumber;
  question: string;
  selectedOptionId: string;
  selectedLabel: string;
  answeredAt: string;
}

export interface ProposalSession {
  recipientName: string;
  hasLoggedIn: boolean;
  isLocked: boolean;
  lockReason: 'completed' | 'rejected' | 'exited_serious_stage' | 'reentry_blocked' | null;
  currentStep: StepNumber;
  seriousStageEntered: boolean;
  outcome: ProposalOutcome;
  answers: AnswerRecord[];
  loginAt: string | null;
  updatedAt: string | null;
  completedAt: string | null;
}

export interface ProposalStepContent {
  step: StepNumber;
  phaseLabel: string;
  title: string;
  subtitle?: string;
  body?: string;
  revealPrompt?: string;
  revealAnswer?: string;
  options?: StepOption[];
  ctaLabel?: string;
  audioCue?: string;
  videoCue?: string;
}
