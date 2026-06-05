export type PersonalityType =
  | 'charger'
  | 'caretaker'
  | 'ritualist'
  | 'cuddler'
  | 'cheerleader'
  | 'detective'
  | 'moth'
  | 'cat'
  | 'hedgehog'
  | 'ice'
  | 'pushpull'
  | 'tide';

export type QuestionLayer = 'attachment' | 'loveLanguage' | 'personality';

export interface ScoreRule {
  type: PersonalityType;
  points: 1 | 2;
}

export interface Option {
  id: 'A' | 'B' | 'C' | 'D';
  text: string;
  scores: ScoreRule[];
}

export interface Question {
  id: number;
  layer: QuestionLayer;
  text: string;
  options: Option[];
}

export interface UserAnswer {
  questionId: number;
  optionId: 'A' | 'B' | 'C' | 'D';
}

export interface PersonalityProfile {
  id: PersonalityType;
  emoji: string;
  name: string;
  os: string;
  identity: string;
  inLove: {
    strengths: string[];
    warnings: string[];
  };
  toxicTruth: string;
  relationships: {
    bestCP: { type: PersonalityType; emoji: string; name: string; reason: string };
    goldenPartner: { type: PersonalityType; emoji: string; name: string; reason: string };
    growthPartner: { type: PersonalityType; emoji: string; name: string; reason: string };
    nemesisCP: { type: PersonalityType; emoji: string; name: string; reason: string };
  };
  oneLiner: string;
}

export interface QuizResult {
  scores: Record<PersonalityType, number>;
  primary: PersonalityType;
  secondary: PersonalityType;
  primaryScore: number;
  secondaryScore: number;
  isTied: boolean;
  tiedRatio?: string;
}

export interface QuizRecord {
  id: string;
  timestamp: number;
  answers: UserAnswer[];
  result: QuizResult;
}
