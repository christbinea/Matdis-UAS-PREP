import { ALL_QUESTIONS, EXAM_PAPERS, SUB_CPMK_LIST } from '../data/exams';
import type {
  ExamPaperId,
  ExamQuestion,
  ProgressMap,
  QuestionStatus,
  SubCpmkId,
} from '../types/exam';

export const STORAGE_KEY = 'md-holy-prep:progress:v1';
export const THEME_STORAGE_KEY = 'md-holy-prep:theme:v1';
export const LAST_QUESTION_KEY = 'md-holy-prep:last-question:v1';

export interface QuestionFilter {
  paperId: ExamPaperId | 'all';
  subCpmkId: SubCpmkId | 'all';
  status: QuestionStatus | 'all';
  bookmarkedOnly: boolean;
  query: string;
}

export interface PaperStats {
  paperId: ExamPaperId;
  semesterLabel: string;
  shortYear: string;
  totalQuestions: number;
  doneQuestions: number;
  reviewQuestions: number;
  bookmarkedQuestions: number;
  totalPoints: number;
  donePoints: number;
  completionRate: number;
}

export interface SubCpmkStats {
  id: SubCpmkId;
  code: string;
  shortTitle: string;
  totalQuestions: number;
  doneQuestions: number;
  totalPoints: number;
  donePoints: number;
  completionRate: number;
}

export interface OverallStats {
  totalQuestions: number;
  doneQuestions: number;
  reviewQuestions: number;
  bookmarkedQuestions: number;
  unstartedQuestions: number;
  totalPoints: number;
  donePoints: number;
  completionRate: number;
}

export function getQuestionStatus(
  progress: ProgressMap,
  questionId: string
): QuestionStatus {
  return progress[questionId]?.status ?? 'unstarted';
}

export function getQuestionNotes(
  progress: ProgressMap,
  questionId: string
): string {
  return progress[questionId]?.notes ?? '';
}

export function isQuestionBookmarked(
  progress: ProgressMap,
  questionId: string
): boolean {
  return Boolean(progress[questionId]?.bookmarked);
}

export function getBookmarkedQuestions(progress: ProgressMap): ExamQuestion[] {
  return ALL_QUESTIONS.filter((q) => isQuestionBookmarked(progress, q.id));
}

export function filterQuestions(
  questions: ExamQuestion[],
  progress: ProgressMap,
  filter: QuestionFilter
): ExamQuestion[] {
  const normalizedQuery = filter.query.trim().toLowerCase();

  return questions.filter((q) => {
    if (filter.paperId !== 'all' && q.paperId !== filter.paperId) {
      return false;
    }
    if (filter.subCpmkId !== 'all' && !q.subCpmks.includes(filter.subCpmkId)) {
      return false;
    }
    if (filter.status !== 'all') {
      const currentStatus = getQuestionStatus(progress, q.id);
      if (currentStatus !== filter.status) {
        return false;
      }
    }
    if (filter.bookmarkedOnly && !isQuestionBookmarked(progress, q.id)) {
      return false;
    }
    if (normalizedQuery.length > 0) {
      const searchable = [
        q.headerTitle,
        q.paperShortLabel,
        getSubCpmkTopicNames(q.subCpmks),
        q.prompt ?? '',
        q.leadNote ?? '',
        q.footerNote ?? '',
        ...(q.promptBullets ?? []),
        ...(q.subQuestions?.map((sq) => sq.body) ?? []),
      ]
        .join(' ')
        .toLowerCase();
      if (!searchable.includes(normalizedQuery)) {
        return false;
      }
    }
    return true;
  });
}

export function computeOverallStats(progress: ProgressMap): OverallStats {
  const totalQuestions = ALL_QUESTIONS.length;
  let doneQuestions = 0;
  let reviewQuestions = 0;
  let bookmarkedQuestions = 0;
  let totalPoints = 0;
  let donePoints = 0;

  for (const q of ALL_QUESTIONS) {
    totalPoints += q.points;
    const status = getQuestionStatus(progress, q.id);
    if (status === 'done') {
      doneQuestions += 1;
      donePoints += q.points;
    } else if (status === 'review') {
      reviewQuestions += 1;
    }
    if (isQuestionBookmarked(progress, q.id)) {
      bookmarkedQuestions += 1;
    }
  }

  return {
    totalQuestions,
    doneQuestions,
    reviewQuestions,
    bookmarkedQuestions,
    unstartedQuestions: totalQuestions - doneQuestions - reviewQuestions,
    totalPoints,
    donePoints,
    completionRate:
      totalQuestions === 0
        ? 0
        : Math.round((doneQuestions / totalQuestions) * 100),
  };
}

export function computePaperStats(progress: ProgressMap): PaperStats[] {
  return EXAM_PAPERS.map((paper) => {
    let doneQuestions = 0;
    let reviewQuestions = 0;
    let bookmarkedQuestions = 0;
    let donePoints = 0;

    for (const q of paper.questions) {
      const status = getQuestionStatus(progress, q.id);
      if (status === 'done') {
        doneQuestions += 1;
        donePoints += q.points;
      } else if (status === 'review') {
        reviewQuestions += 1;
      }
      if (isQuestionBookmarked(progress, q.id)) {
        bookmarkedQuestions += 1;
      }
    }

    return {
      paperId: paper.id,
      semesterLabel: paper.semesterLabel,
      shortYear: paper.shortYear,
      totalQuestions: paper.questions.length,
      doneQuestions,
      reviewQuestions,
      bookmarkedQuestions,
      totalPoints: paper.totalPoints,
      donePoints,
      completionRate:
        paper.totalPoints > 0
          ? Math.round((donePoints / paper.totalPoints) * 100)
          : paper.questions.length === 0
          ? 0
          : Math.round((doneQuestions / paper.questions.length) * 100),
    };
  });
}

export function computeSubCpmkStats(progress: ProgressMap): SubCpmkStats[] {
  return SUB_CPMK_LIST.map((topic) => {
    const matching = ALL_QUESTIONS.filter((q) => q.subCpmks.includes(topic.id));
    let doneQuestions = 0;
    let totalPoints = 0;
    let donePoints = 0;

    for (const q of matching) {
      totalPoints += q.points;
      if (getQuestionStatus(progress, q.id) === 'done') {
        doneQuestions += 1;
        donePoints += q.points;
      }
    }

    return {
      id: topic.id,
      code: topic.code,
      shortTitle: topic.shortTitle,
      totalQuestions: matching.length,
      doneQuestions,
      totalPoints,
      donePoints,
      completionRate:
        matching.length === 0
          ? 0
          : Math.round((doneQuestions / matching.length) * 100),
    };
  });
}

export function formatCountdown(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const hours = Math.floor(clamped / 3600);
  const minutes = Math.floor((clamped % 3600) / 60);
  const seconds = clamped % 60;

  const hh = String(hours).padStart(2, '0');
  const mm = String(minutes).padStart(2, '0');
  const ss = String(seconds).padStart(2, '0');
  return `${hh}:${mm}:${ss}`;
}

export function serializeProgress(progress: ProgressMap): string {
  return JSON.stringify(progress);
}

export function parseProgress(raw: string | null): ProgressMap {
  if (!raw) return {};
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return {};
    }
    const clean: ProgressMap = {};
    for (const [key, val] of Object.entries(parsed)) {
      if (val && typeof val === 'object') {
        const record = val as Record<string, unknown>;
        const status =
          record.status === 'done' ||
          record.status === 'review' ||
          record.status === 'unstarted'
            ? record.status
            : 'unstarted';
        const notes = typeof record.notes === 'string' ? record.notes : '';
        const bookmarked = Boolean(record.bookmarked);
        const updatedAt =
          typeof record.updatedAt === 'number' ? record.updatedAt : undefined;
        clean[key] = { status, notes, bookmarked, updatedAt };
      }
    }
    return clean;
  } catch {
    return {};
  }
}

export function getSubCpmkShortLabels(subCpmkIds: SubCpmkId[]): string {
  return subCpmkIds
    .map((id) => SUB_CPMK_LIST.find((t) => t.id === id)?.code ?? id)
    .join(' · ');
}

export function getSubCpmkTopicNames(subCpmkIds: SubCpmkId[]): string {
  return subCpmkIds
    .map((id) => SUB_CPMK_LIST.find((t) => t.id === id)?.shortTitle ?? id)
    .join(' & ');
}
