import Link from 'next/link';
import { personalityTypes } from '@/data/types';
import { notFound } from 'next/navigation';
import { ShareButton } from './ShareButton';

interface Props {
  params: Promise<{ type: string }>;
}

export default async function ResultPage({ params }: Props) {
  const { type } = await params;
  const typeKey = type.toUpperCase();
  const personality = personalityTypes[typeKey];

  if (!personality) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-violet-950 via-purple-900 to-indigo-900 text-white">
      <div className="mx-auto max-w-2xl px-4 py-12">
        {/* Logo */}
        <div className="mb-8 text-center">
          <span className="text-xl font-black bg-gradient-to-r from-purple-300 to-pink-300 bg-clip-text text-transparent">
            NBTI
          </span>
        </div>

        {/* Type Hero */}
        <div className={`mb-6 rounded-3xl bg-gradient-to-br ${personality.color} p-8 text-center shadow-2xl`}>
          <div className="mb-2 text-5xl">{personality.emoji}</div>
          <div className="mb-1 text-6xl font-black tracking-widest">{personality.type}</div>
          <div className="text-xl font-light text-white/80">{personality.title}</div>
        </div>

        {/* Description */}
        <div className="mb-6 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
          <h2 className="mb-3 text-lg font-semibold text-white/90">Who You Are</h2>
          <p className="text-white/70 leading-relaxed">{personality.description}</p>
        </div>

        {/* Traits */}
        <div className="mb-6 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
          <h2 className="mb-4 text-lg font-semibold text-white/90">Key Traits</h2>
          <div className="flex flex-wrap gap-2">
            {personality.traits.map((trait) => (
              <span
                key={trait}
                className="rounded-full border border-purple-400/30 bg-purple-500/20 px-4 py-1.5 text-sm text-purple-200"
              >
                {trait}
              </span>
            ))}
          </div>
        </div>

        {/* Strengths & Weaknesses */}
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
            <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-white/90">
              <span className="text-green-400">✓</span> Strengths
            </h2>
            <ul className="space-y-2">
              {personality.strengths.map((s) => (
                <li key={s} className="flex items-start gap-2 text-sm text-white/70">
                  <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-green-400" />
                  {s}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
            <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-white/90">
              <span className="text-amber-400">!</span> Growth Areas
            </h2>
            <ul className="space-y-2">
              {personality.weaknesses.map((w) => (
                <li key={w} className="flex items-start gap-2 text-sm text-white/70">
                  <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-amber-400" />
                  {w}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Famous People */}
        <div className="mb-8 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
          <h2 className="mb-4 text-lg font-semibold text-white/90">Famous {personality.type}s</h2>
          <div className="flex flex-wrap gap-2">
            {personality.famousPeople.map((person) => (
              <span
                key={person}
                className="rounded-full border border-indigo-400/30 bg-indigo-500/20 px-4 py-1.5 text-sm text-indigo-200"
              >
                {person}
              </span>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href="/quiz"
            className="flex flex-1 items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-medium text-white/80 transition-all hover:border-white/40 hover:text-white"
          >
            ↩ Retake Test
          </Link>
          <ShareButton type={personality.type} title={personality.title} />
        </div>
      </div>
    </main>
  );
}
