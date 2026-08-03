'use client';

import { useApp } from '@/context/AppContext';
import { SECTION_ORDER } from '@/types';
import SectionCard from '@/components/SectionCard';

export default function ReviewScreen() {
  const { state, dispatch } = useApp();

  const allAccepted = SECTION_ORDER.every(
    (key) => state.sections[key].status === 'accepted'
  );
  const acceptedCount = SECTION_ORDER.filter(
    (k) => state.sections[k].status === 'accepted'
  ).length;

  return (
    <div className="mx-auto max-w-3xl px-6 py-10 sm:px-12 sm:py-16">
      <div className="mb-8">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-brass">
          Case File — 03 / Review
        </p>
        <h1 className="mt-3 font-display text-2xl font-medium text-cream sm:text-3xl">
          {state.formData.name}
        </h1>
        <p className="mt-1 text-sm text-muted">
          {state.formData.company} &middot; {state.formData.country} &middot;{' '}
          {state.formData.category}
        </p>
        <p className="mt-4 text-sm text-muted">
          Review each section below. Accept, edit, or regenerate as needed —
          Continue unlocks once all four are accepted.
        </p>
      </div>

      <div className="space-y-6">
        {SECTION_ORDER.map((key) => (
          <SectionCard key={key} sectionKey={key} />
        ))}
      </div>

      <div className="mt-10 flex items-center justify-between border-t border-white/10 pt-6">
        <p className="font-mono text-xs uppercase tracking-widest text-muted">
          {acceptedCount} / {SECTION_ORDER.length} accepted
        </p>
        <button
          onClick={() => dispatch({ type: 'GO_TO_REPORT' })}
          disabled={!allAccepted}
          className="rounded-sm bg-brass px-5 py-2.5 font-mono text-sm uppercase tracking-widest text-paperInk transition hover:bg-brass/90 disabled:cursor-not-allowed disabled:opacity-30"
        >
          Continue to report
        </button>
      </div>
    </div>
  );
}
