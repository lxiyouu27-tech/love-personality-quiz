import { useMemo, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { UserAnswer, QuizRecord } from '../types';
import { calculateResult } from '../engine/scoreEngine';
import { personalities } from '../data/personalities';
import { saveRecord } from '../utils/storage';
import { PersonalityCard } from '../components/PersonalityCard';

export function ResultPage() {
  const navigate = useNavigate();
  const [showToxicTruth, setShowToxicTruth] = useState(false);
  const savedRef = useRef(false);

  const answers = useMemo<UserAnswer[] | null>(() => {
    const raw = sessionStorage.getItem('quiz-answers');
    if (!raw) return null;
    try {
      return JSON.parse(raw) as UserAnswer[];
    } catch {
      return null;
    }
  }, []);

  const result = useMemo(() => {
    if (!answers || answers.length === 0) return null;
    return calculateResult(answers);
  }, [answers]);

  useEffect(() => {
    if (result && answers && !savedRef.current) {
      savedRef.current = true;
      const id = typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : Math.random().toString(36).slice(2) + Date.now().toString(36);
      const record: QuizRecord = {
        id,
        timestamp: Date.now(),
        answers,
        result,
      };
      saveRecord(record);
    }
  }, [result, answers]);

  if (!result) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white px-4">
        <div className="text-center">
          <p className="text-gray-500 mb-4">还没有测试结果</p>
          <button
            onClick={() => navigate('/quiz')}
            className="text-indigo-500 hover:text-indigo-600 font-medium"
          >
            去测试 →
          </button>
        </div>
      </div>
    );
  }

  const primary = personalities[result.primary];
  const secondary = personalities[result.secondary];

  return (
    <div className="min-h-screen bg-white px-4 py-8">
      <div className="max-w-md mx-auto space-y-8">
        {/* 主人格 */}
        <div className="text-center pt-4">
          <div className="text-6xl mb-4">{primary.emoji}</div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">{primary.name}</h1>
          <p className="text-gray-500 italic">{primary.os}</p>
          {result.isTied && (
            <p className="text-xs text-indigo-400 mt-2">
              并列结果：{result.tiedRatio}
            </p>
          )}
        </div>

        {/* 你是谁 */}
        <section>
          <h2 className="text-lg font-semibold text-gray-800 mb-3">你是谁</h2>
          <p className="text-gray-600 leading-relaxed text-sm">{primary.identity}</p>
        </section>

        {/* 恋爱中的你 */}
        <section>
          <h2 className="text-lg font-semibold text-gray-800 mb-3">恋爱中的你</h2>
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-medium text-green-600 mb-2">✅ 优势</h3>
              <ul className="space-y-2">
                {primary.inLove.strengths.map((s, i) => (
                  <li key={i} className="text-sm text-gray-600 pl-4 relative before:content-['•'] before:absolute before:left-0 before:text-green-400">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-medium text-amber-600 mb-2">⚠️ 预警</h3>
              <ul className="space-y-2">
                {primary.inLove.warnings.map((w, i) => (
                  <li key={i} className="text-sm text-gray-600 pl-4 relative before:content-['•'] before:absolute before:left-0 before:text-amber-400">
                    {w}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 毒舌真相 */}
        <section>
          <button
            onClick={() => setShowToxicTruth(!showToxicTruth)}
            className="flex items-center gap-2 text-lg font-semibold text-gray-800"
          >
            <span>毒舌真相</span>
            <span className="text-sm text-gray-400">{showToxicTruth ? '▲ 收起' : '▼ 展开'}</span>
          </button>
          {showToxicTruth && (
            <p className="mt-3 text-sm text-gray-600 leading-relaxed bg-red-50 p-4 rounded-xl">
              {primary.toxicTruth}
            </p>
          )}
        </section>

        {/* 关系指南 */}
        <section>
          <h2 className="text-lg font-semibold text-gray-800 mb-3">关系指南</h2>
          <div className="grid grid-cols-1 gap-3">
            <RelationshipItem
              label="最佳CP"
              emoji={primary.relationships.bestCP.emoji}
              name={primary.relationships.bestCP.name}
              reason={primary.relationships.bestCP.reason}
            />
            <RelationshipItem
              label="黄金搭档"
              emoji={primary.relationships.goldenPartner.emoji}
              name={primary.relationships.goldenPartner.name}
              reason={primary.relationships.goldenPartner.reason}
            />
            <RelationshipItem
              label="成长拍档"
              emoji={primary.relationships.growthPartner.emoji}
              name={primary.relationships.growthPartner.name}
              reason={primary.relationships.growthPartner.reason}
            />
            <RelationshipItem
              label="冤家CP"
              emoji={primary.relationships.nemesisCP.emoji}
              name={primary.relationships.nemesisCP.name}
              reason={primary.relationships.nemesisCP.reason}
            />
          </div>
        </section>

        {/* 副人格 */}
        <PersonalityCard profile={secondary} isSecondary />

        {/* 重新测试 */}
        <div className="pt-4 pb-8">
          <button
            onClick={() => navigate('/quiz')}
            className="w-full bg-indigo-500 hover:bg-indigo-600 text-white font-medium py-4 rounded-2xl text-lg transition-colors duration-200 active:scale-[0.97]"
          >
            重新测试
          </button>
        </div>
      </div>
    </div>
  );
}

function RelationshipItem({ label, emoji, name, reason }: { label: string; emoji: string; name: string; reason: string }) {
  return (
    <div className="flex items-start gap-3 bg-gray-50 rounded-xl p-4">
      <span className="text-2xl">{emoji}</span>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-xs text-indigo-500 font-medium">{label}</span>
          <span className="text-sm font-medium text-gray-700">{name}</span>
        </div>
        <p className="text-xs text-gray-500 mt-1">{reason}</p>
      </div>
    </div>
  );
}
