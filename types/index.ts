export type Category = 'Business Leader' | 'Government Official';

export type SectionKey = 'background' | 'companyOverview' | 'quotes' | 'news';

export type SectionStatus = 'pending' | 'accepted';

export interface RequestFormData {
  name: string;
  company: string;
  country: string;
  category: Category | '';
}

export interface SectionState {
  content: string;
  status: SectionStatus;
  variantIndex: number;
}

export type Screen = 'request' | 'generating' | 'review' | 'report' | 'history';

export interface SavedReport {
  id: string;
  formData: RequestFormData;
  sections: Record<SectionKey, SectionState>;
  createdAt: string;
  updatedAt: string;
}

export interface AppState {
  screen: Screen;
  formData: RequestFormData;
  sections: Record<SectionKey, SectionState>;
  // Archive of completed reports, kept across "start new report" resets.
  savedReports: SavedReport[];
  // If set, the report currently being worked on updates this existing
  // saved report on Continue, instead of creating a new one.
  activeReportId: string | null;
}

export const SECTION_ORDER: SectionKey[] = [
  'background',
  'companyOverview',
  'quotes',
  'news',
];

export const SECTION_TITLES: Record<SectionKey, string> = {
  background: 'Background',
  companyOverview: 'Company Overview',
  quotes: 'Recent Quotes',
  news: 'Recent News',
};
