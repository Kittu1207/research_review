'use client';

import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { AppState, RequestFormData, SavedReport, SectionKey, SECTION_ORDER } from '@/types';
import { getSectionContent } from '@/data/mockData';

type Action =
  | { type: 'SUBMIT_REQUEST'; payload: RequestFormData }
  | { type: 'FINISH_GENERATING' }
  | { type: 'ACCEPT_SECTION'; payload: { key: SectionKey } }
  | { type: 'EDIT_SECTION'; payload: { key: SectionKey; content: string } }
  | { type: 'REGENERATE_SECTION'; payload: { key: SectionKey } }
  | { type: 'GO_TO_REPORT' }
  | { type: 'BACK_TO_REVIEW' }
  | { type: 'RESET' }
  | { type: 'OPEN_HISTORY' }
  | { type: 'EDIT_SAVED_REPORT'; payload: { id: string } }
  | { type: 'NEW_REPORT_FOR_PERSON'; payload: { id: string } };

function generateId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID();
  }
  return `report_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

const initialFormData: RequestFormData = {
  name: '',
  company: '',
  country: '',
  category: '',
};

const emptySections = () =>
  SECTION_ORDER.reduce((acc, key) => {
    acc[key] = { content: '', status: 'pending', variantIndex: 0 };
    return acc;
  }, {} as AppState['sections']);

const initialState: AppState = {
  screen: 'request',
  formData: initialFormData,
  sections: emptySections(),
  savedReports: [],
  activeReportId: null,
};

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'SUBMIT_REQUEST': {
      const category = action.payload.category;
      if (category === '') return state;

      const sections = SECTION_ORDER.reduce((acc, key) => {
        acc[key] = {
          content: getSectionContent(category, key, 0, action.payload),
          status: 'pending',
          variantIndex: 0,
        };
        return acc;
      }, {} as AppState['sections']);

      return {
        ...state,
        formData: action.payload,
        sections,
        screen: 'generating',
        // A freshly submitted request always produces a new report on save.
        activeReportId: null,
      };
    }

    case 'FINISH_GENERATING': {
      return { ...state, screen: 'review' };
    }

    case 'ACCEPT_SECTION': {
      const { key } = action.payload;
      return {
        ...state,
        sections: {
          ...state.sections,
          [key]: { ...state.sections[key], status: 'accepted' },
        },
      };
    }

    case 'EDIT_SECTION': {
      const { key, content } = action.payload;
      return {
        ...state,
        sections: {
          ...state.sections,
          // An edit changes the content, so it needs to be re-accepted.
          [key]: { ...state.sections[key], content, status: 'pending' },
        },
      };
    }

    case 'REGENERATE_SECTION': {
      const { key } = action.payload;
      const category = state.formData.category;
      if (category === '') return state;

      const nextVariantIndex = state.sections[key].variantIndex + 1;
      const nextContent = getSectionContent(
        category,
        key,
        nextVariantIndex,
        state.formData
      );

      return {
        ...state,
        sections: {
          ...state.sections,
          [key]: {
            content: nextContent,
            status: 'pending',
            variantIndex: nextVariantIndex,
          },
        },
      };
    }

    case 'GO_TO_REPORT': {
      const allAccepted = SECTION_ORDER.every(
        (key) => state.sections[key].status === 'accepted'
      );
      if (!allAccepted) return state;

      const now = new Date().toISOString();

      // Editing an existing saved report: update it in place.
      if (state.activeReportId) {
        const savedReports = state.savedReports.map((r) =>
          r.id === state.activeReportId
            ? { ...r, formData: state.formData, sections: state.sections, updatedAt: now }
            : r
        );
        return { ...state, screen: 'report', savedReports };
      }

      // A brand-new report: archive it and start tracking it as active,
      // so further edits in this session update the same entry.
      const newReport: SavedReport = {
        id: generateId(),
        formData: state.formData,
        sections: state.sections,
        createdAt: now,
        updatedAt: now,
      };
      return {
        ...state,
        screen: 'report',
        savedReports: [newReport, ...state.savedReports],
        activeReportId: newReport.id,
      };
    }

    case 'BACK_TO_REVIEW': {
      return { ...state, screen: 'review' };
    }

    case 'RESET': {
      // Clears the working draft but keeps the saved-reports archive.
      return {
        ...initialState,
        savedReports: state.savedReports,
      };
    }

    case 'OPEN_HISTORY': {
      return { ...state, screen: 'history' };
    }

    case 'EDIT_SAVED_REPORT': {
      const report = state.savedReports.find((r) => r.id === action.payload.id);
      if (!report) return state;
      return {
        ...state,
        formData: report.formData,
        sections: report.sections,
        activeReportId: report.id,
        screen: 'review',
      };
    }

    case 'NEW_REPORT_FOR_PERSON': {
      const report = state.savedReports.find((r) => r.id === action.payload.id);
      if (!report) return state;
      return {
        ...state,
        formData: report.formData,
        sections: emptySections(),
        activeReportId: null,
        screen: 'request',
      };
    }

    default:
      return state;
  }
}

interface AppContextValue {
  state: AppState;
  dispatch: React.Dispatch<Action>;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

// State lives here, above all screens, rather than inside each screen
// component. Screens are just views over this shared state, so moving
// between them (including the Report -> Review back link, or resuming a
// saved report) never loses anything.
export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
