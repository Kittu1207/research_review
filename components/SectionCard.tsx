'use client';

import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { SECTION_TITLES, SectionKey } from '@/types';
import { toBulletLines } from '@/data/mockData';

export default function SectionCard({ sectionKey }: { sectionKey: SectionKey }) {
  const { state, dispatch } = useApp();
  const section = state.sections[sectionKey];
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(section.content);

  const isAccepted = section.status === 'accepted';

  function startEdit() {
    setDraft(section.content);
    setIsEditing(true);
  }

  function saveEdit() {
    dispatch({ type: 'EDIT_SECTION', payload: { key: sectionKey, content: draft } });
    setIsEditing(false);
  }

  function cancelEdit() {
    setIsEditing(false);
  }

  function accept() {
    dispatch({ type: 'ACCEPT_SECTION', payload: { key: sectionKey } });
  }

  function regenerate() {
    dispatch({ type: 'REGENERATE_SECTION', payload: { key: sectionKey } });
    setIsEditing(false);
  }

  return (
    <div className="relative rounded-sm border border-white/10 bg-panel p-5 pt-6 transition">
      {/* ink-stamp status badge */}
      <span
        className={`absolute -top-3 right-5 rotate-[-4deg] rounded-sm border-2 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest ${
          isAccepted
            ? 'border-brass bg-panel text-brass'
            : 'border-dashed border-muted/50 bg-panel text-muted/70'
        }`}
      >
        {isAccepted ? 'Accepted' : 'Pending'}
      </span>

      <h2 className="mb-3 font-display text-base font-medium text-cream">
        {SECTION_TITLES[sectionKey]}
      </h2>

      {isEditing ? (
        <>
          <textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            rows={5}
            className="w-full rounded-sm border border-white/15 bg-panelRaised p-3 text-sm text-cream outline-none focus:border-brass"
            autoFocus
          />
          <p className="mt-1.5 font-mono text-[11px] uppercase tracking-widest text-muted/60">
            One bullet per line
          </p>
        </>
      ) : (
        <ul className="space-y-1.5 font-body text-sm leading-relaxed text-muted">
          {toBulletLines(section.content).map((line, i) => (
            <li key={i} className="flex gap-2">
              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brass" />
              <span>{line}</span>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-4 flex flex-wrap gap-2 font-mono text-xs uppercase tracking-wider">
        {isEditing ? (
          <>
            <button
              onClick={saveEdit}
              className="rounded-sm bg-brass px-3 py-1.5 font-medium text-paperInk hover:bg-brass/90"
            >
              Save
            </button>
            <button
              onClick={cancelEdit}
              className="rounded-sm border border-white/15 px-3 py-1.5 text-muted hover:border-white/30 hover:text-cream"
            >
              Cancel
            </button>
          </>
        ) : (
          <>
            <button
              onClick={accept}
              disabled={isAccepted}
              className="rounded-sm bg-brass px-3 py-1.5 font-medium text-paperInk transition hover:bg-brass/90 disabled:cursor-not-allowed disabled:opacity-30"
            >
              Accept
            </button>
            <button
              onClick={startEdit}
              className="rounded-sm border border-white/15 px-3 py-1.5 text-muted hover:border-white/30 hover:text-cream"
            >
              Edit
            </button>
            <button
              onClick={regenerate}
              className="rounded-sm border border-white/15 px-3 py-1.5 text-muted hover:border-white/30 hover:text-cream"
            >
              Regenerate
            </button>
          </>
        )}
      </div>
    </div>
  );
}
