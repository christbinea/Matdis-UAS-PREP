export type ExamPaperId =
  | 'gasal-25-26'
  | 'gasal-24-25'
  | 'gasal-23-24'
  | 'gasal-21-22';

export type SubCpmkId =
  | 'sub-cpmk-9'
  | 'sub-cpmk-10'
  | 'sub-cpmk-11'
  | 'sub-cpmk-12'
  | 'sub-cpmk-13'
  | 'sub-cpmk-14'
  | 'sub-cpmk-15';

export type QuestionStatus = 'unstarted' | 'review' | 'done';

export interface SubQuestionItem {
  label: string;
  pointsLabel?: string;
  body: string;
  bullets?: string[];
  subItems?: {
    label: string;
    body: string;
  }[];
  note?: string;
  solution?: string;
}

export interface ExamQuestion {
  id: string;
  paperId: ExamPaperId;
  paperShortLabel: string;
  number: number;
  headerTitle: string;
  points: number;
  subCpmks: SubCpmkId[];
  pdfPage: number;
  leadNote?: string;
  prompt?: string;
  promptBullets?: string[];
  subQuestions?: SubQuestionItem[];
  footerNote?: string;
  solution?: string;
}

export interface ExamPaper {
  id: ExamPaperId;
  courseCode: string;
  courseName: string;
  semesterLabel: string;
  shortYear: string;
  dateLabel: string;
  timeLabel: string;
  durationMinutes: number;
  lecturers: string;
  totalQuestions: number;
  totalPoints: number;
  pdfUrl: string;
  rulesSummary: string[];
  questions: ExamQuestion[];
}

export interface SubCpmkMeta {
  id: SubCpmkId;
  code: string;
  shortTitle: string;
  description: string;
}

export interface SetIdentityGroup {
  name: string;
  identities: string[];
}

export interface QuestionProgress {
  status: QuestionStatus;
  notes: string;
  bookmarked?: boolean;
  updatedAt?: number;
}

export type ProgressMap = Record<string, QuestionProgress>;

export type ActiveTab = 'archive' | 'practice' | 'cheatsheet' | 'progress';
