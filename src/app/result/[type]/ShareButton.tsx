'use client';

export function ShareButton({ type, title }: { type: string; title: string }) {
  async function handleShare() {
    const text = `I got ${type} - ${title} on the NBTI Personality Test! Take it yourself to discover your type.`;
    const url = window.location.href;

    if (navigator.share) {
      await navigator.share({ title: `My NBTI Result: ${type}`, text, url });
    } else {
      await navigator.clipboard.writeText(`${text}\n${url}`);
      alert('Result link copied to clipboard!');
    }
  }

  return (
    <button
      onClick={handleShare}
      className="flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-purple-500 to-indigo-500 px-6 py-3 text-sm font-semibold text-white shadow-lg transition-all hover:scale-105"
    >
      🔗 Share Result
    </button>
  );
}
