'use client';

import { useApp } from '@/context/AppContext';

function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export default function ReportHistory() {
  const { state, dispatch } = useApp();
  const { savedReports } = state;

  return (
    <div className="mx-auto max-w-3xl px-6 py-10 sm:px-12 sm:py-16">
      <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-brass">
            Archive
          </p>
          <h1 className="mt-3 font-display text-2xl font-medium text-cream sm:text-3xl">
            Saved reports
          </h1>
          <p className="mt-2 text-sm text-muted">
            Every report you&apos;ve completed. Edit one in place, or start a
            fresh report for the same person.
          </p>
        </div>
        <button
          onClick={() => dispatch({ type: 'RESET' })}
          className="rounded-sm bg-brass px-4 py-2 font-mono text-xs uppercase tracking-widest text-paperInk hover:bg-brass/90"
        >
          + New request
        </button>
      </div>

      {savedReports.length === 0 ? (
        <div className="rounded-sm border border-dashed border-white/15 px-6 py-12 text-center">
          <p className="font-mono text-xs uppercase tracking-widest text-muted">
            No reports yet
          </p>
          <p className="mt-2 text-sm text-muted">
            Complete a report from the Request screen and it will show up here.
          </p>
        </div>
      ) : (
        <ul className="space-y-4">
          {savedReports.map((report) => (
            <li
              key={report.id}
              className="rounded-sm border border-white/10 bg-panel p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="font-display text-lg font-medium text-cream">
                    {report.formData.name}
                  </h2>
                  <p className="mt-1 text-sm text-muted">
                    {report.formData.company} &middot; {report.formData.country}{' '}
                    &middot; {report.formData.category}
                  </p>
                  <p className="mt-2 font-mono text-[11px] uppercase tracking-widest text-muted/70">
                    Updated {formatDate(report.updatedAt)}
                  </p>
                </div>
                <div className="flex shrink-0 gap-2 font-mono text-xs uppercase tracking-widest">
                  <button
                    onClick={() =>
                      dispatch({ type: 'EDIT_SAVED_REPORT', payload: { id: report.id } })
                    }
                    className="rounded-sm border border-white/15 px-3 py-1.5 text-muted hover:border-white/30 hover:text-cream"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() =>
                      dispatch({
                        type: 'NEW_REPORT_FOR_PERSON',
                        payload: { id: report.id },
                      })
                    }
                    className="rounded-sm bg-brass px-3 py-1.5 text-paperInk hover:bg-brass/90"
                  >
                    New report
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
