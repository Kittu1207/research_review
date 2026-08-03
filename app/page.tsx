'use client';

import { useApp } from '@/context/AppContext';
import RequestForm from '@/components/RequestForm';
import GeneratingScreen from '@/components/GeneratingScreen';
import ReviewScreen from '@/components/ReviewScreen';
import ReportScreen from '@/components/ReportScreen';
import ReportHistory from '@/components/ReportHistory';
import StageRail from '@/components/StageRail';

// The screens are views over one shared AppState (see AppContext),
// switched here rather than via separate routes. That keeps navigation
// between them free — nothing is ever remounted or reset just by moving
// back and forth, since the state doesn't live in the screens themselves.
export default function Home() {
  const { state } = useApp();

  return (
    <main className="flex min-h-screen w-full flex-col sm:flex-row">
      <StageRail />
      <div className="flex-1">
        {state.screen === 'request' && <RequestForm />}
        {state.screen === 'generating' && <GeneratingScreen />}
        {state.screen === 'review' && <ReviewScreen />}
        {state.screen === 'report' && <ReportScreen />}
        {state.screen === 'history' && <ReportHistory />}
      </div>
    </main>
  );
}
