'use client';

import { useApp } from '@/context/AppContext';
import { SECTION_ORDER, SECTION_TITLES } from '@/types';
import { toBulletLines } from '@/data/mockData';

export default function ReportScreen() {
  const { state, dispatch } = useApp();
  const { formData, sections } = state;

  return (
    <div className="mx-auto max-w-3xl px-6 py-10 sm:px-12 sm:py-16">
      <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={() => dispatch({ type: 'BACK_TO_REVIEW' })}
          className="font-mono text-xs uppercase tracking-widest text-muted hover:text-cream"
        >
          ← Back to review
        </button>
        <div className="flex gap-2 font-mono text-xs uppercase tracking-widest">
          <button
            onClick={() => window.print()}
            className="rounded-sm border border-white/15 px-4 py-2 text-muted hover:border-white/30 hover:text-cream"
          >
            Print
          </button>
          <button
            onClick={() => dispatch({ type: 'RESET' })}
            className="rounded-sm bg-brass px-4 py-2 text-paperInk hover:bg-brass/90"
          >
            Start new report
          </button>
        </div>
      </div>

      <p className="no-print mb-3 font-mono text-xs uppercase tracking-[0.2em] text-brass">
        Case File — 04 / Final Report
      </p>

      {/* The finished dossier, rendered as an actual printed page */}
      <article className="print-area rounded-sm bg-paper p-8 text-paperInk shadow-[0_0_0_1px_rgba(0,0,0,0.06)] sm:p-12">
        <header className="mb-8 border-b border-paperInk/15 pb-6">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-paperInk/60">
            Research Report
          </p>
          <h1 className="mt-2 font-display text-3xl font-medium text-paperInk">
            {formData.name}
          </h1>
          <p className="mt-2 text-sm text-paperInk/70">
            {formData.company} &middot; {formData.country} &middot; {formData.category}
          </p>
        </header>

        <div className="space-y-8">
          {SECTION_ORDER.map((key) => (
            <section key={key}>
              <h2 className="mb-2 font-display text-lg font-medium text-paperInk">
                {SECTION_TITLES[key]}
              </h2>
              <ul className="space-y-1.5 font-body text-sm leading-relaxed text-paperInk/80">
                {toBulletLines(sections[key].content).map((line, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-paperInk/50" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </article>
    </div>
  );
}
