'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { questions } from '@/data/questions';
import { calculateType } from '@/utils/calculate';

type AnswerValue = 'E' | 'I' | 'S' | 'N' | 'T' | 'F' | 'J' | 'P';

const dimensionLabels: Record<string, string> = {
  EI: 'Mind',
  SN: 'Energy',
  TF: 'Nature',
  JP: 'Tactics',
};

export default function QuizPage() {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, AnswerValue>>({});
  const [selected, setSelected] = useState<AnswerValue | null>(null);
  const [animating, setAnimating] = useState(false);

  const question = questions[currentIndex];
  const progress = ((currentIndex) / questions.length) * 100;
  const isLast = currentIndex === questions.length - 1;

  function handleSelect(value: AnswerValue) {
    setSelected(value);
  }

  function handleNext() {
    if (!selected || animating) return;

    const newAnswers = { ...answers, [question.id]: selected };
    setAnswers(newAnswers);

    if (isLast) {
      const type = calculateType(newAnswers);
      router.push(`/result/${type}`);
      return;
    }

    setAnimating(true);
    setTimeout(() => {
      setCurrentIndex((i) => i + 1);
      setSelected(null);
      setAnimating(false);
    }, 250);
  }

  function handleBack() {
    if (currentIndex === 0 || animating) return;
    setAnimating(true);
    setTimeout(() => {
      setCurrentIndex((i) => i - 1);
      setSelected(answers[questions[currentIndex - 1].id] ?? null);
      setAnimating(false);
    }, 200);
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-violet-950 via-purple-900 to-indigo-900 text-white flex flex-col">
      {/* Header */}
      <div className="px-6 pt-8 pb-4">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xl font-black bg-gradient-to-r from-purple-300 to-pink-300 bg-clip-text text-transparent">
              NBTI
            </span>
            <span className="text-sm text-white/50">
              {currentIndex + 1} / {questions.length}
            </span>
          </div>

          {/* Progress bar */}
          <div className="h-2 w-full rounded-full bg-white/10">
            <div
              className="h-2 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Dimension badge */}
          <div className="mt-3 flex items-center gap-2">
            <span className="inline-block rounded-full border border-white/20 bg-white/10 px-3 py-0.5 text-xs text-white/70">
              {dimensionLabels[question.dimension]}
            </span>
          </div>
        </div>
      </div>

      {/* Question Card */}
      <div className="flex flex-1 items-center justify-center px-4 py-8">
        <div
          className={`w-full max-w-2xl transition-all duration-250 ${
            animating ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'
          }`}
        >
          {/* Question */}
          <div className="mb-8 text-center">
            <h2 className="text-2xl font-bold text-white sm:text-3xl leading-snug">
              {question.text}
            </h2>
          </div>

          {/* Answer choices */}
          <div className="flex flex-col gap-4">
            {question.answers.map((answer, idx) => {
              const isSelected = selected === answer.value;
              return (
                <button
                  key={idx}
                  onClick={() => handleSelect(answer.value)}
                  className={`group relative w-full rounded-2xl border p-5 text-left transition-all duration-200 ${
                    isSelected
                      ? 'border-purple-400 bg-purple-500/30 shadow-lg shadow-purple-500/20'
                      : 'border-white/15 bg-white/5 hover:border-white/30 hover:bg-white/10'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    {/* Letter indicator */}
                    <span
                      className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full text-sm font-bold transition-colors ${
                        isSelected
                          ? 'bg-purple-500 text-white'
                          : 'bg-white/10 text-white/60 group-hover:bg-white/20'
                      }`}
                    >
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className="pt-0.5 text-base text-white/90 leading-relaxed">
                      {answer.text}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="px-6 pb-10">
        <div className="max-w-2xl mx-auto flex items-center justify-between gap-4">
          <button
            onClick={handleBack}
            disabled={currentIndex === 0}
            className="flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm text-white/60 transition-all hover:border-white/40 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed"
          >
            ← Back
          </button>

          <button
            onClick={handleNext}
            disabled={!selected}
            className="flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-500 to-indigo-500 px-8 py-2.5 text-sm font-semibold text-white shadow-lg shadow-purple-500/30 transition-all hover:shadow-purple-500/50 hover:scale-105 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            {isLast ? 'See Results' : 'Next'}
            <span>→</span>
          </button>
        </div>
      </div>
    </main>
  );
}
