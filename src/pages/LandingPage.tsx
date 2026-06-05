import { useNavigate } from 'react-router-dom';

export function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-indigo-50 to-white px-4">
      <div className="max-w-md w-full text-center py-16">
        <div className="text-6xl mb-6">💕</div>
        <h1 className="text-3xl font-bold text-gray-800 mb-3">
          你在爱情里是什么人格？
        </h1>
        <p className="text-lg text-gray-500 mb-8">
          15道题，找到你的恋爱真相
        </p>
        <div className="text-sm text-gray-400 mb-10 space-y-1">
          <p>12种恋爱人格</p>
          <p>基于依恋理论 + 爱的五种语言</p>
        </div>
        <button
          onClick={() => navigate('/quiz')}
          className="w-full max-w-xs mx-auto block bg-indigo-500 hover:bg-indigo-600 text-white font-medium py-4 px-8 rounded-2xl text-lg transition-colors duration-200 active:scale-[0.97]"
        >
          开始测试
        </button>
      </div>
    </div>
  );
}
