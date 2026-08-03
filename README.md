# Research Review

A small internal tool for requesting a mocked AI research report on a person,
reviewing it section by section, and producing a clean final report.

Built with Next.js (App Router) + TypeScript + Tailwind CSS. All data is
mocked — no backend, no real AI calls.

## Running locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Structure

```
app/
  layout.tsx        Root layout, wraps the app in AppProvider
  page.tsx           Switches between the 4 screens based on shared state
  globals.css         Tailwind + print styles
context/
  AppContext.tsx      Single source of truth: form data, section state,
                       current screen, and the reducer that drives it all
data/
  mockData.ts          All mocked research content (incl. regenerate
                       alternates) in one place, keyed by category
components/
  RequestForm.tsx      Screen 1
  GeneratingScreen.tsx Screen 2
  ReviewScreen.tsx     Screen 3 (renders SectionCard per section)
  SectionCard.tsx      Accept / Edit / Regenerate for one section
  ReportScreen.tsx     Screen 4, print-friendly, bullet-point content
  ReportHistory.tsx    Archive screen: past reports, Edit / New report
  StageRail.tsx        Persistent progress rail + link to the archive
types/
  index.ts             Shared types + section ordering/titles
```

## Design notes

- The screens are rendered from a single page (`app/page.tsx`) based on a
  `screen` field in shared state, rather than as separate routes. State
  (form data, section content/status, and the saved-reports archive) lives
  in `AppContext`, one level above every screen, so navigating between
  screens never loses anything — there's nothing to lose, since the
  screens don't own any of it.
- Editing a section resets its status to "pending" (it needs to be
  re-accepted), since the accepted content is what flows into the final
  report and it should always reflect what was actually approved.
- Regenerate cycles through alternate mock variants defined per section in
  `data/mockData.ts`, and also resets status to "pending".
- Each section's content is stored as newline-separated bullet points and
  rendered as a bullet list on both the Review and Report screens
  (`toBulletLines` in `data/mockData.ts`).

## Saved reports archive

Completing a report (Continue to report) saves a snapshot into
`state.savedReports`, keyed by an id tracked in `state.activeReportId`.
From the archive (the "Saved reports" link in the rail):

- **Edit** loads that report's data back into the working state and
  reopens it on the Review screen — the exact same Accept/Edit/Regenerate
  flow as a fresh report. Continuing from there updates that same saved
  entry in place, rather than creating a duplicate.
- **New report** pre-fills the Request form with that person's
  name/company/country/category so you can re-generate a fresh report for
  them, saved as a separate archive entry.

"Start new report" / "+ New request" clear the working draft but always
keep the archive intact.
