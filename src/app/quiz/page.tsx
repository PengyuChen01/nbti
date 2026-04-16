'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { questions } from '@/data/questions';
import { calculateType } from '@/utils/calculate';

type AnswerValue = 'E' | 'I' | 'S' | 'N' | 'T' | 'F' | 'J' | 'P';

const dimensionConfig: Record<string, { label: string; description: string; color: string; badgeClass: string }> = {
  EI: {
    label: 'Mind',
    description: 'How you direct your energy',
    color: 'from-purple-500 to-violet-500',
    badgeClass: 'bg-purple-500/20 border-purple-400/30 text-purple-300',
  },
  SN: {
    label: 'Energy',
    description: 'How you process information',
    color: 'from-emerald-500 to-green-500',
    badgeClass: 'bg-emerald-500/20 border-emerald-400/30 text-emerald-300',
  },
  TF: {
    label: 'Nature',
    description: 'How you make decisions',
    color: 'from-blue-500 to-teal-500',
    badgeClass: 'bg-blue-500/20 border-blue-400/30 text-blue-300',
  },
  JP: {
    label: 'Tactics',
    description: 'How you approach the world',
    color: 'from-amber-400 to-yellow-500',
    badgeClass: 'bg-amber-500/20 border-amber-400/30 text-amber-300',
  },
};

export default function QuizPage() {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, AnswerValue>>({});
  const [selected, setSelected] = useState<AnswerValue | null>(null);
  const [animating, setAnimating] = useState(false);

  const question = questions[currentIndex];
  const progress = ((currentIndex) / questions.length) * 100;
  const progressFill = ((currentIndex + (selected ? 1 : 0)) / questions.length) * 100;
  const isLast = currentIndex === questions.length - 1;

  const dimConfig = dimensionConfig[question.dimension];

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
          <div className="flex items-center justify-between mb-5">
            <Link href="/">
              <span className="text-xl font-black bg-gradient-to-r from-purple-300 to-pink-300 bg-clip-text text-transparent">
                NBTI
              </span>
            </Link>
            <span className="text-sm text-white/50 tabular-nums">
              {currentIndex + 1} <span className="text-white/25">/</span> {questions.length}
            </span>
          </div>

          {/* Progress bar */}
          <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
            <div
              className={`h-1.5 rounded-full bg-gradient-to-r ${dimConfig.color} transition-all duration-500`}
              style={{ width: `${progressFill}%` }}
            />
          </div>

          {/* Dimension badge */}
          <div className="mt-3 flex items-center gap-2">
            <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 text-xs font-medium ${dimConfig.badgeClass}`}>
              {dimConfig.label}
            </span>
            <span className="text-xs text-white/30">{dimConfig.description}</span>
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
          <div className="flex flex-col gap-3">
            {question.answers.map((answer, idx) => {
              const isSelected = selected === answer.value;
              return (
                <button
                  key={idx}
                  onClick={() => handleSelect(answer.value)}
                  className={`group relative w-full rounded-2xl border p-5 text-left transition-all duration-200 ${
                    isSelected
                      ? `border-opacity-60 shadow-lg bg-white/10 border-white/40`
                      : 'border-white/15 bg-white/5 hover:border-white/30 hover:bg-white/10'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    {/* Indicator */}
                    <span
                      className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full text-sm font-bold transition-all duration-200 ${
                        isSelected
                          ? `bg-gradient-to-br ${dimConfig.color} text-white shadow-md`
                          : 'bg-white/10 text-white/60 group-hover:bg-white/20'
                      }`}
                    >
                      {isSelected ? '✓' : String.fromCharCode(65 + idx)}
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
            className={`flex items-center gap-2 rounded-full px-8 py-2.5 text-sm font-semibold text-white shadow-lg transition-all hover:scale-105 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100 bg-gradient-to-r ${dimConfig.color}`}
          >
            {isLast ? 'See Results' : 'Next'}
            <span>→</span>
          </button>
        </div>
      </div>
    </main>
  );
}
