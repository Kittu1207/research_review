'use client';

import { useEffect, useState } from 'react';
import { useApp } from '@/context/AppContext';

const STEPS = [
  'Gathering public profile data…',
  'Cross-referencing recent news…',
  'Compiling quotes and statements…',
  'Finalizing report sections…',
];

const STEP_DURATION_MS = 750; // 4 steps x 750ms = 3s total

export default function GeneratingScreen() {
  const { state, dispatch } = useApp();
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    const stepInterval = setInterval(() => {
      setStepIndex((i) => Math.min(i + 1, STEPS.length - 1));
    }, STEP_DURATION_MS);

    const finishTimeout = setTimeout(() => {
      dispatch({ type: 'FINISH_GENERATING' });
    }, STEP_DURATION_MS * STEPS.length);

    return () => {
      clearInterval(stepInterval);
      clearTimeout(finishTimeout);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const progressPercent = Math.round(((stepIndex + 1) / STEPS.length) * 100);
  const personLabel = state.formData.name || 'this subject';

  return (
    <div className="mx-auto flex min-h-screen max-w-xl flex-col justify-center px-6 py-16 sm:px-12">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-brass">
        Case File — 02 / Compiling
      </p>
      <h1 className="mt-3 font-display text-2xl font-medium text-cream sm:text-3xl">
        Building the dossier on {personLabel}
      </h1>
      <p className="mt-2 text-sm text-muted">This usually takes a few seconds.</p>

      <div className="mt-8 rounded-sm border border-white/10 bg-panel px-5 py-6">
        <ul className="space-y-3 font-mono text-sm">
          {STEPS.map((step, i) => {
            const isDone = i < stepIndex;
            const isCurrent = i === stepIndex;
            return (
              <li key={step} className="flex items-center gap-3">
                <span
                  className={`inline-block w-4 text-xs ${
                    isDone ? 'text-brass' : isCurrent ? 'text-brass animate-pulse' : 'text-muted/30'
                  }`}
                >
                  {isDone ? '✓' : isCurrent ? '›' : '·'}
                </span>
                <span
                  className={
                    isDone ? 'text-muted' : isCurrent ? 'text-cream' : 'text-muted/30'
                  }
                >
                  {step}
                </span>
              </li>
            );
          })}
        </ul>

        <div className="mt-6 h-1 w-full overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-brass transition-all duration-500 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>
    </div>
  );
}
