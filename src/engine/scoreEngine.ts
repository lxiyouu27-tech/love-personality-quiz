import type { PersonalityType, QuizResult, UserAnswer } from '../types';
import { questions } from '../data/questions';

const ALL_TYPES: PersonalityType[] = [
  'charger', 'caretaker', 'ritualist', 'cuddler',
  'cheerleader', 'detective', 'moth',
  'cat', 'hedgehog', 'ice',
  'pushpull', 'tide',
];

export function calculateResult(answers: UserAnswer[]): QuizResult {
  const scores: Record<PersonalityType, number> = {} as Record<PersonalityType, number>;
  const layerScores: Record<PersonalityType, Record<string, number>> = {} as Record<PersonalityType, Record<string, number>>;
  const strongHitCount: Record<PersonalityType, number> = {} as Record<PersonalityType, number>;

  for (const t of ALL_TYPES) {
    scores[t] = 0;
    layerScores[t] = { attachment: 0, loveLanguage: 0, personality: 0 };
    strongHitCount[t] = 0;
  }

  for (const answer of answers) {
    const question = questions.find(q => q.id === answer.questionId);
    if (!question) continue;

    const option = question.options.find(o => o.id === answer.optionId);
    if (!option) continue;

    for (const rule of option.scores) {
      scores[rule.type] += rule.points;
      layerScores[rule.type][question.layer] += rule.points;
      if (rule.points === 2) {
        strongHitCount[rule.type]++;
      }
    }
  }

  const sorted = [...ALL_TYPES].sort((a, b) => {
    if (scores[b] !== scores[a]) return scores[b] - scores[a];
    if (layerScores[b].attachment !== layerScores[a].attachment) {
      return layerScores[b].attachment - layerScores[a].attachment;
    }
    return strongHitCount[b] - strongHitCount[a];
  });

  const primary = sorted[0];
  const secondary = sorted[1];

  const isTied =
    scores[primary] === scores[secondary] &&
    layerScores[primary].attachment === layerScores[secondary].attachment &&
    strongHitCount[primary] === strongHitCount[secondary];

  return {
    scores,
    primary,
    secondary,
    primaryScore: scores[primary],
    secondaryScore: scores[secondary],
    isTied,
    tiedRatio: isTied ? '70%主+30%副' : undefined,
  };
}
