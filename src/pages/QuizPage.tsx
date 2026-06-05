import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuiz } from '../hooks/useQuiz';
import { ProgressBar } from '../components/ProgressBar';
import { QuestionCard } from '../components/QuestionCard';

export function QuizPage() {
  const navigate = useNavigate();
  const { currentQuestion, currentIndex, total, isComplete, selectOption, goBack, answers } = useQuiz();

  useEffect(() => {
    if (isComplete) {
      sessionStorage.setItem('quiz-answers', JSON.stringify(answers));
      navigate('/result');
    }
  }, [isComplete, navigate, answers]);

  return (
    <div className="min-h-screen bg-white px-4 py-8">
      <div className="max-w-md mx-auto">
        <ProgressBar current={currentIndex + 1} total={total} />

        <div className="mt-8">
          <QuestionCard
            key={currentQuestion.id}
            question={currentQuestion}
            onSelect={selectOption}
          />
        </div>

        {currentIndex > 0 && (
          <button
            onClick={goBack}
            className="mt-6 text-sm text-gray-400 hover:text-gray-600 transition-colors"
          >
            ← 上一题
          </button>
        )}
      </div>
    </div>
  );
}
