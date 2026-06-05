import type { Question } from '../types';
import { OptionButton } from './OptionButton';

interface QuestionCardProps {
  question: Question;
  onSelect: (optionId: 'A' | 'B' | 'C' | 'D') => void;
}

export function QuestionCard({ question, onSelect }: QuestionCardProps) {
  return (
    <div className="w-full">
      <h2 className="text-lg font-semibold text-gray-800 mb-6 leading-relaxed">
        {question.text}
      </h2>
      <div className="space-y-3">
        {question.options.map(option => (
          <OptionButton
            key={option.id}
            label={option.id}
            text={option.text}
            onClick={() => onSelect(option.id)}
          />
        ))}
      </div>
    </div>
  );
}
