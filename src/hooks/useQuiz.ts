import { useState, useCallback, useMemo } from 'react';
import type { UserAnswer } from '../types';
import { questions } from '../data/questions';

export function useQuiz() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<UserAnswer[]>([]);

  const total = questions.length;
  const currentQuestion = questions[currentIndex];
  const progress = currentIndex / total;
  const isComplete = answers.length === total;

  const selectOption = useCallback((optionId: 'A' | 'B' | 'C' | 'D') => {
    const question = questions[currentIndex];
    setAnswers(prev => {
      const filtered = prev.filter(a => a.questionId !== question.id);
      return [...filtered, { questionId: question.id, optionId }];
    });
    if (currentIndex < total - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      setCurrentIndex(total - 1);
    }
  }, [currentIndex, total]);

  const goBack = useCallback(() => {
    if (currentIndex > 0) {
      const prevQuestion = questions[currentIndex - 1];
      setAnswers(prev => prev.filter(a => a.questionId !== prevQuestion.id));
      setCurrentIndex(prev => prev - 1);
    }
  }, [currentIndex]);

  const reset = useCallback(() => {
    setCurrentIndex(0);
    setAnswers([]);
  }, []);

  const isLastQuestion = currentIndex === total - 1;
  const hasAnsweredCurrent = useMemo(
    () => answers.some(a => a.questionId === questions[currentIndex]?.id),
    [answers, currentIndex]
  );

  return {
    currentQuestion,
    currentIndex,
    total,
    progress,
    answers,
    isComplete: isLastQuestion && hasAnsweredCurrent,
    selectOption,
    goBack,
    reset,
  };
}
