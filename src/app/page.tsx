import Link from 'next/link';
import { typeGroups, personalityTypes } from '@/data/types';

const traits = [
  { icon: '🧠', label: 'Mind', desc: 'Introvert vs Extravert' },
  { icon: '👁️', label: 'Energy', desc: 'Intuitive vs Observant' },
  { icon: '⚖️', label: 'Nature', desc: 'Thinking vs Feeling' },
  { icon: '📅', label: 'Tactics', desc: 'Judging vs Prospecting' },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-violet-950 via-purple-900 to-indigo-900 text-white">
      {/* Hero Section */}
      <div className="flex flex-col items-center justify-center min-h-screen px-4 py-20">
        {/* Badge */}
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm backdrop-blur-sm">
          <span className="text-yellow-400">✨</span>
          <span className="text-white/80">Discover your true personality</span>
        </div>

        {/* Main Heading */}
        <h1 className="mb-4 text-center text-7xl font-black tracking-tight sm:text-8xl">
          <span className="bg-gradient-to-r from-purple-300 via-pink-300 to-indigo-300 bg-clip-text text-transparent">
            NBTI
          </span>
        </h1>
        <p className="mb-4 text-center text-2xl font-light text-white/70 sm:text-3xl">
          Discover Your Personality Type
        </p>
        <p className="mb-12 max-w-xl text-center text-base text-white/50 leading-relaxed">
          Answer 20 carefully crafted questions and unlock deep insights about how you think,
          feel, and interact with the world around you.
        </p>

        {/* CTA Button */}
        <Link
          href="/quiz"
          className="group relative inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-purple-500 to-indigo-500 px-10 py-4 text-lg font-semibold text-white shadow-2xl shadow-purple-500/30 transition-all duration-300 hover:shadow-purple-500/50 hover:scale-105 active:scale-100"
        >
          Start Test
          <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
        </Link>

        <p className="mt-4 text-sm text-white/40">Takes about 5 minutes · Free · No signup required</p>

        {/* Trait Cards */}
        <div className="mt-20 grid grid-cols-2 gap-4 sm:grid-cols-4 max-w-2xl w-full">
          {traits.map((trait) => (
            <div
              key={trait.label}
              className="flex flex-col items-center gap-2 rounded-2xl border border-white/10 bg-white/5 p-5 text-center backdrop-blur-sm"
            >
              <span className="text-3xl">{trait.icon}</span>
              <span className="text-sm font-semibold text-white/90">{trait.label}</span>
              <span className="text-xs text-white/50">{trait.desc}</span>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-16 flex gap-12 text-center">
          {[
            { value: '16', label: 'Personality Types' },
            { value: '20', label: 'Questions' },
            { value: '4', label: 'Dimensions' },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-3xl font-bold text-white">{stat.value}</div>
              <div className="text-sm text-white/50">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Type Groups Section */}
      <div className="px-4 pb-24 max-w-5xl mx-auto">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold text-white mb-3">The 16 NBTI Types</h2>
          <p className="text-white/50 text-base max-w-lg mx-auto">
            All 16 types fall into four groups, each defined by a shared way of engaging with the world.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
          {(Object.entries(typeGroups) as [keyof typeof typeGroups, typeof typeGroups[keyof typeof typeGroups]][]).map(([groupKey, group]) => (
            <div
              key={groupKey}
              className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm overflow-hidden"
            >
              {/* Group Header */}
              <div className={`bg-gradient-to-r ${group.color} p-5`}>
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{group.emoji}</span>
                  <div>
                    <h3 className="text-lg font-bold text-white">{group.label}</h3>
                    <p className="text-sm text-white/75">{group.description}</p>
                  </div>
                </div>
              </div>

              {/* Type Mini Cards */}
              <div className="grid grid-cols-2 gap-3 p-4">
                {group.types.map((typeCode) => {
                  const t = personalityTypes[typeCode];
                  return (
                    <Link
                      key={typeCode}
                      href={`/result/${typeCode.toLowerCase()}`}
                      className={`group rounded-2xl border ${group.borderColor} ${group.bgColor} p-4 transition-all duration-200 hover:scale-[1.03] hover:border-opacity-60`}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-lg">{t.emoji}</span>
                        <span className={`text-sm font-black tracking-widest ${group.textColor}`}>
                          {typeCode}
                        </span>
                      </div>
                      <div className="text-xs text-white/60 font-medium">{t.title}</div>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <p className="text-white/40 text-sm mb-4">Not sure which one you are?</p>
          <Link
            href="/quiz"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 px-8 py-3 text-sm font-medium text-white/80 transition-all hover:border-white/40 hover:text-white hover:bg-white/5"
          >
            Take the NBTI Test →
          </Link>
        </div>
      </div>
    </main>
  );
}
