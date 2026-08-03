'use client';

import { useApp } from '@/context/AppContext';
import { Screen } from '@/types';

const STAGES: { key: Screen; label: string }[] = [
  { key: 'request', label: 'Request' },
  { key: 'generating', label: 'Generate' },
  { key: 'review', label: 'Review' },
  { key: 'report', label: 'Report' },
];

export default function StageRail() {
  const { state, dispatch } = useApp();
  const currentIndex = STAGES.findIndex((s) => s.key === state.screen);

  return (
    <>
      {/* Desktop: vertical spine on the left */}
      <aside className="no-print hidden w-56 shrink-0 flex-col border-r border-white/10 bg-panel px-6 py-10 sm:flex">
        <p className="mb-10 font-mono text-xs uppercase tracking-[0.2em] text-muted">
          Case File
        </p>
        <ol className="space-y-8">
          {STAGES.map((stage, i) => {
            const isDone = i < currentIndex;
            const isCurrent = i === currentIndex;
            return (
              <li key={stage.key} className="flex items-start gap-3">
                <span
                  className={`mt-0.5 font-mono text-xs ${
                    isCurrent ? 'text-brass' : isDone ? 'text-muted' : 'text-muted/40'
                  }`}
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span
                  className={`font-display text-sm ${
                    isCurrent
                      ? 'font-medium text-cream'
                      : isDone
                      ? 'text-muted'
                      : 'text-muted/40'
                  }`}
                >
                  {stage.label}
                  {isDone && <span className="ml-2 text-brass">✓</span>}
                </span>
              </li>
            );
          })}
        </ol>

        <button
          onClick={() => dispatch({ type: 'OPEN_HISTORY' })}
          className={`mt-auto flex items-center justify-between rounded-sm border px-3 py-2.5 font-mono text-xs uppercase tracking-widest transition ${
            state.screen === 'history'
              ? 'border-brass text-brass'
              : 'border-white/10 text-muted hover:border-white/25 hover:text-cream'
          }`}
        >
          <span>Saved reports</span>
          <span className="ml-2 rounded-full bg-white/10 px-1.5 py-0.5 text-[10px]">
            {state.savedReports.length}
          </span>
        </button>
      </aside>

      {/* Mobile: compact horizontal bar */}
      <div className="no-print flex items-center gap-3 border-b border-white/10 bg-panel px-4 py-3 sm:hidden">
        <div className="flex flex-1 items-center gap-2">
          {STAGES.map((stage, i) => {
            const isDone = i < currentIndex;
            const isCurrent = i === currentIndex;
            return (
              <span
                key={stage.key}
                className={`h-1.5 flex-1 rounded-full ${
                  isCurrent || isDone ? 'bg-brass' : 'bg-white/10'
                }`}
              />
            );
          })}
        </div>
        <button
          onClick={() => dispatch({ type: 'OPEN_HISTORY' })}
          className="shrink-0 font-mono text-[10px] uppercase tracking-widest text-muted"
        >
          Saved ({state.savedReports.length})
        </button>
      </div>
    </>
  );
}
