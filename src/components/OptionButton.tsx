interface OptionButtonProps {
  label: string;
  text: string;
  onClick: () => void;
}

export function OptionButton({ label, text, onClick }: OptionButtonProps) {
  return (
    <button
      onClick={onClick}
      className="w-full text-left p-4 rounded-xl border border-gray-200 hover:border-indigo-400 hover:bg-indigo-50 transition-colors duration-200 active:scale-[0.98]"
    >
      <span className="inline-block w-7 h-7 rounded-full bg-indigo-100 text-indigo-600 text-sm font-medium text-center leading-7 mr-3">
        {label}
      </span>
      <span className="text-gray-700">{text}</span>
    </button>
  );
}
