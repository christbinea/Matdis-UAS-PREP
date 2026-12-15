import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Bookmark,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Eye,
  EyeOff,
  NotebookPen,
  Pause,
  Play,
  RotateCcw,
  Search,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ACCORDION_TRANSITION,
  COLLAPSE_VARIANTS,
  EDITORIAL_EASE,
  TAB_SPRING,
} from '../utils/motion';
import {
  ALL_QUESTIONS,
  EXAM_PAPERS,
  SET_IDENTITIES_APPENDIX,
  SUB_CPMK_LIST,
} from '../data/exams';
import type {
  ExamPaperId,
  ProgressMap,
  QuestionStatus,
  SubCpmkId,
} from '../types/exam';
import {
  computeOverallStats,
  filterQuestions,
  formatCountdown,
  getQuestionNotes,
  getQuestionStatus,
  getSubCpmkShortLabels,
  getSubCpmkTopicNames,
  isQuestionBookmarked,
  type QuestionFilter,
} from '../utils/practice';
import { MathText } from './MathText';

interface PracticeWorkspaceProps {
  progress: ProgressMap;
  filter: QuestionFilter;
  selectedQuestionId: string;
  isSimulation: boolean;
  simulationPaperId: ExamPaperId;
  simulationSecondsLeft: number;
  simulationRunning: boolean;
  onChangeFilter: (next: QuestionFilter) => void;
  onSelectQuestion: (questionId: string) => void;
  onUpdateStatus: (questionId: string, status: QuestionStatus) => void;
  onToggleBookmark: (questionId: string) => void;
  onUpdateNotes: (questionId: string, notes: string) => void;
  onToggleSimulationPause: () => void;
  onResetSimulationTimer: () => void;
  onExitSimulation: () => void;
}

const MATH_SYMBOLS = [
  '∈',
  '∉',
  '⊆',
  '∅',
  '∪',
  '∩',
  '⊕',
  '℘',
  'ℤ⁺',
  'ℝ⁺',
  '⌈ ⌉',
  '≤',
  '≥',
  '≠',
  '∑',
  '∘',
  '→',
  '∴',
];

const STATUS_OPTIONS: { value: QuestionStatus; label: string }[] = [
  { value: 'unstarted', label: 'Belum' },
  { value: 'review', label: 'Ragu' },
  { value: 'done', label: 'Selesai' },
];

export const PracticeWorkspace: React.FC<PracticeWorkspaceProps> = ({
  progress,
  filter,
  selectedQuestionId,
  isSimulation,
  simulationPaperId,
  simulationSecondsLeft,
  simulationRunning,
  onChangeFilter,
  onSelectQuestion,
  onUpdateStatus,
  onToggleBookmark,
  onUpdateNotes,
  onToggleSimulationPause,
  onResetSimulationTimer,
  onExitSimulation,
}) => {
  const [showSolution, setShowSolution] = useState(false);
  const [showNotes, setShowNotes] = useState(false);
  const [showIdentitiesRail, setShowIdentitiesRail] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const overallStats = useMemo(() => computeOverallStats(progress), [progress]);

  const effectiveQuestions = useMemo(() => {
    if (isSimulation) {
      const simPaper = EXAM_PAPERS.find((p) => p.id === simulationPaperId);
      return simPaper ? simPaper.questions : [];
    }
    return filterQuestions(ALL_QUESTIONS, progress, filter);
  }, [isSimulation, simulationPaperId, progress, filter]);

  const currentIndex = useMemo(() => {
    const idx = effectiveQuestions.findIndex((q) => q.id === selectedQuestionId);
    return idx >= 0 ? idx : 0;
  }, [effectiveQuestions, selectedQuestionId]);

  const currentQuestion = effectiveQuestions[currentIndex] ?? null;
  const activeNotes = currentQuestion
    ? getQuestionNotes(progress, currentQuestion.id)
    : '';
  const activeStatus = currentQuestion
    ? getQuestionStatus(progress, currentQuestion.id)
    : 'unstarted';
  const activeBookmarked = currentQuestion
    ? isQuestionBookmarked(progress, currentQuestion.id)
    : false;

  // Reset disclosure states when switching question; auto-open notes if saved notes exist
  useEffect(() => {
    setShowSolution(false);
    if (currentQuestion) {
      setShowNotes(getQuestionNotes(progress, currentQuestion.id).trim().length > 0);
    } else {
      setShowNotes(false);
    }
  }, [currentQuestion?.id, isSimulation]);

  // Keyboard shortcuts when not focused in inputs: ArrowLeft/Right, B (tandai), S (selesai), P (pembahasan)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'TEXTAREA' ||
          target.tagName === 'INPUT' ||
          target.tagName === 'SELECT')
      ) {
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.key === 'ArrowRight' && currentIndex < effectiveQuestions.length - 1) {
        onSelectQuestion(effectiveQuestions[currentIndex + 1].id);
      } else if (e.key === 'ArrowLeft' && currentIndex > 0) {
        onSelectQuestion(effectiveQuestions[currentIndex - 1].id);
      } else if (currentQuestion && (e.key === 'b' || e.key === 'B')) {
        onToggleBookmark(currentQuestion.id);
      } else if (currentQuestion && (e.key === 's' || e.key === 'S')) {
        const nextStatus = activeStatus === 'done' ? 'unstarted' : 'done';
        onUpdateStatus(currentQuestion.id, nextStatus);
      } else if (!isSimulation && currentQuestion && (e.key === 'p' || e.key === 'P')) {
        setShowSolution((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    currentIndex,
    effectiveQuestions,
    currentQuestion,
    activeStatus,
    isSimulation,
    onSelectQuestion,
    onToggleBookmark,
    onUpdateStatus,
  ]);

  const handleInsertSymbol = (symbol: string) => {
    if (!currentQuestion) return;
    const currentNotes = getQuestionNotes(progress, currentQuestion.id);
    const el = textareaRef.current;
    if (!el) {
      onUpdateNotes(currentQuestion.id, `${currentNotes}${symbol}`);
      return;
    }
    const start = el.selectionStart ?? currentNotes.length;
    const end = el.selectionEnd ?? currentNotes.length;
    const nextValue =
      currentNotes.slice(0, start) + symbol + currentNotes.slice(end);
    onUpdateNotes(currentQuestion.id, nextValue);
    requestAnimationFrame(() => {
      el.focus();
      const caret = start + symbol.length;
      el.setSelectionRange(caret, caret);
    });
  };

  const simPaperMeta = EXAM_PAPERS.find((p) => p.id === simulationPaperId);

  return (
    <div className="min-h-[calc(100vh-56px)]">
      {/* Workspace Utility Strip */}
      <div className="border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#0D0D0D]">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8 py-2.5">
          {isSimulation ? (
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-0.5">
                <p className="text-sm font-medium text-[#0A0A0A] dark:text-[#FAFAFA]">
                  {simPaperMeta?.semesterLabel}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <div
                  aria-label="Sisa waktu simulasi"
                  className="font-mono text-base font-medium tracking-tight text-[#0A0A0A] dark:text-[#FAFAFA] tabular-figures pr-2"
                >
                  {formatCountdown(simulationSecondsLeft)}
                </div>

                <button
                  type="button"
                  onClick={onToggleSimulationPause}
                  className="inline-flex items-center gap-1.5 border border-neutral-300 dark:border-neutral-700 px-3 py-1.5 text-xs font-medium text-[#0A0A0A] dark:text-[#FAFAFA] hover:border-[#0A0A0A] dark:hover:border-[#FAFAFA] cursor-pointer whitespace-nowrap"
                >
                  {simulationRunning ? (
                    <>
                      <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Jeda</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Lanjut</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={onResetSimulationTimer}
                  aria-label="Reset timer simulasi"
                  className="inline-flex items-center gap-1.5 border border-neutral-300 dark:border-neutral-700 px-2.5 py-1.5 text-xs text-neutral-600 dark:text-neutral-300 hover:border-[#0A0A0A] dark:hover:border-[#FAFAFA] cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <div className="relative">
                  <label className="sr-only" htmlFor="filter-paper">
                    Filter Tahun UAS
                  </label>
                  <select
                    id="filter-paper"
                    value={filter.paperId}
                    onChange={(e) =>
                      onChangeFilter({
                        ...filter,
                        paperId: e.target.value as ExamPaperId | 'all',
                      })
                    }
                    className="appearance-none border border-neutral-200 dark:border-neutral-800 bg-transparent pl-3 pr-8 py-1.5 text-xs font-medium text-[#0A0A0A] dark:text-[#FAFAFA] focus:border-[#0A0A0A] dark:focus:border-[#FAFAFA] focus:outline-none cursor-pointer"
                  >
                    <option value="all" className="bg-white dark:bg-[#0D0D0D]">
                      Semua Paket ({ALL_QUESTIONS.length})
                    </option>
                    {EXAM_PAPERS.map((p) => (
                      <option
                        key={p.id}
                        value={p.id}
                        className="bg-white dark:bg-[#0D0D0D]"
                      >
                        Gasal {p.shortYear} ({p.totalQuestions})
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-neutral-400"
                    aria-hidden="true"
                  />
                </div>

                <div className="relative">
                  <label className="sr-only" htmlFor="filter-topic">
                    Filter Sub-CPMK
                  </label>
                  <select
                    id="filter-topic"
                    value={filter.subCpmkId}
                    onChange={(e) =>
                      onChangeFilter({
                        ...filter,
                        subCpmkId: e.target.value as SubCpmkId | 'all',
                      })
                    }
                    className="appearance-none border border-neutral-200 dark:border-neutral-800 bg-transparent pl-3 pr-8 py-1.5 text-xs font-medium text-[#0A0A0A] dark:text-[#FAFAFA] focus:border-[#0A0A0A] dark:focus:border-[#FAFAFA] focus:outline-none cursor-pointer"
                  >
                    <option value="all" className="bg-white dark:bg-[#0D0D0D]">
                      Semua Topik
                    </option>
                    {SUB_CPMK_LIST.map((t) => (
                      <option
                        key={t.id}
                        value={t.id}
                        className="bg-white dark:bg-[#0D0D0D]"
                      >
                        {t.code} — {t.shortTitle}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-neutral-400"
                    aria-hidden="true"
                  />
                </div>

                <div className="relative">
                  <label className="sr-only" htmlFor="filter-status">
                    Filter Status
                  </label>
                  <select
                    id="filter-status"
                    value={filter.status}
                    onChange={(e) =>
                      onChangeFilter({
                        ...filter,
                        status: e.target.value as QuestionStatus | 'all',
                      })
                    }
                    className="appearance-none border border-neutral-200 dark:border-neutral-800 bg-transparent pl-3 pr-8 py-1.5 text-xs font-medium text-[#0A0A0A] dark:text-[#FAFAFA] focus:border-[#0A0A0A] dark:focus:border-[#FAFAFA] focus:outline-none cursor-pointer"
                  >
                    <option value="all" className="bg-white dark:bg-[#0D0D0D]">
                      Semua Status
                    </option>
                    <option value="unstarted" className="bg-white dark:bg-[#0D0D0D]">
                      Belum
                    </option>
                    <option value="review" className="bg-white dark:bg-[#0D0D0D]">
                      Ragu
                    </option>
                    <option value="done" className="bg-white dark:bg-[#0D0D0D]">
                      Selesai
                    </option>
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-neutral-400"
                    aria-hidden="true"
                  />
                </div>

                <button
                  type="button"
                  aria-pressed={filter.bookmarkedOnly}
                  onClick={() =>
                    onChangeFilter({
                      ...filter,
                      bookmarkedOnly: !filter.bookmarkedOnly,
                    })
                  }
                  className={`inline-flex items-center gap-1.5 border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap tabular-figures ${
                    filter.bookmarkedOnly
                      ? 'border-[#0A0A0A] bg-[#0A0A0A] text-[#FAFAFA] dark:border-[#FAFAFA] dark:bg-[#FAFAFA] dark:text-[#0A0A0A]'
                      : 'border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 hover:border-[#0A0A0A] hover:text-[#0A0A0A] dark:hover:border-[#FAFAFA] dark:hover:text-[#FAFAFA]'
                  }`}
                >
                  <Bookmark
                    className={`h-3 w-3 ${filter.bookmarkedOnly ? 'fill-current' : ''}`}
                    aria-hidden="true"
                  />
                  <span>Ditandai ({overallStats.bookmarkedQuestions})</span>
                </button>
              </div>

              <div className="relative w-full sm:w-52">
                <Search
                  className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-neutral-400"
                  aria-hidden="true"
                />
                <label className="sr-only" htmlFor="search-questions">
                  Cari soal
                </label>
                <input
                  id="search-questions"
                  type="search"
                  value={filter.query}
                  onChange={(e) =>
                    onChangeFilter({ ...filter, query: e.target.value })
                  }
                  placeholder="Cari soal..."
                  className="w-full border border-neutral-200 dark:border-neutral-800 bg-transparent pl-8 pr-3 py-1.5 text-xs text-[#0A0A0A] dark:text-[#FAFAFA] placeholder:text-neutral-400 focus:border-[#0A0A0A] dark:focus:border-[#FAFAFA] focus:outline-none"
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Main Asymmetric Exam Layout */}
      <main className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        {!currentQuestion ? (
          <div className="max-w-md py-20 space-y-4">
            <h1 className="font-serif text-2xl font-normal text-[#0A0A0A] dark:text-[#FAFAFA]">
              Tidak ada soal yang sesuai.
            </h1>
            <p className="text-sm text-neutral-500 dark:text-neutral-400">
              {filter.bookmarkedOnly
                ? 'Belum ada soal yang ditandai pada filter ini.'
                : 'Coba ubah kata kunci pencarian atau reset filter.'}
            </p>
            <button
              type="button"
              onClick={() =>
                onChangeFilter({
                  paperId: 'all',
                  subCpmkId: 'all',
                  status: 'all',
                  bookmarkedOnly: false,
                  query: '',
                })
              }
              className="border border-[#0A0A0A] dark:border-[#FAFAFA] px-4 py-2 text-xs font-medium text-[#0A0A0A] dark:text-[#FAFAFA] hover:bg-[#0A0A0A] hover:text-[#FAFAFA] dark:hover:bg-[#FAFAFA] dark:hover:text-[#0A0A0A] transition-colors cursor-pointer"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_288px] gap-12 lg:gap-14 items-start">
            {/* Left: Authentic Exam Sheet Column */}
            <article className="max-w-[720px] space-y-8">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={currentQuestion.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18, ease: EDITORIAL_EASE }}
                  className="space-y-8"
                >
                  {/* Quiet metadata line + Tandai (Bookmark) Button */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 dark:border-neutral-800 pb-3.5">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-neutral-500 dark:text-neutral-400 tabular-figures">
                      <span>{currentQuestion.paperShortLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{getSubCpmkShortLabels(currentQuestion.subCpmks)}</span>
                    </div>

                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.94 }}
                      aria-pressed={activeBookmarked}
                      onClick={() => onToggleBookmark(currentQuestion.id)}
                      className={`inline-flex items-center gap-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        activeBookmarked
                          ? 'text-[#0A0A0A] dark:text-[#FAFAFA]'
                          : 'text-neutral-500 dark:text-neutral-400 hover:text-[#0A0A0A] dark:hover:text-[#FAFAFA]'
                      }`}
                    >
                      <motion.span
                        key={activeBookmarked ? 'marked' : 'unmarked'}
                        initial={{ scale: 0.8 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                        className="inline-flex"
                      >
                        <Bookmark
                          className={`h-3.5 w-3.5 ${activeBookmarked ? 'fill-current' : ''}`}
                          aria-hidden="true"
                        />
                      </motion.span>
                      <span>{activeBookmarked ? 'Ditandai' : 'Tandai'}</span>
                    </motion.button>
                  </div>

                  {/* Verbatim Question Content */}
                  <div className="space-y-6">
                <h1 className="font-serif text-[26px] sm:text-[30px] font-medium leading-[1.2] tracking-[-0.02em] text-[#0A0A0A] dark:text-[#FAFAFA]">
                  {currentQuestion.headerTitle}
                </h1>

                {currentQuestion.leadNote && (
                  <p className="text-[14.5px] italic leading-relaxed text-neutral-600 dark:text-neutral-400">
                    {currentQuestion.leadNote}
                  </p>
                )}

                {currentQuestion.prompt && (
                  <div className="text-[15.5px] text-[#171717] dark:text-[#E5E5E5]">
                    <MathText text={currentQuestion.prompt} />
                  </div>
                )}

                {currentQuestion.promptBullets && currentQuestion.promptBullets.length > 0 && (
                  <ul className="space-y-2 pl-4 text-[15.5px] text-[#171717] dark:text-[#E5E5E5]">
                    {currentQuestion.promptBullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-baseline gap-3">
                        <span
                          aria-hidden="true"
                          className="text-neutral-400 dark:text-neutral-600 select-none"
                        >
                          –
                        </span>
                        <div className="flex-1">
                          <MathText text={bullet} className="space-y-1" />
                        </div>
                      </li>
                    ))}
                  </ul>
                )}

                {currentQuestion.subQuestions && currentQuestion.subQuestions.length > 0 && (
                  <div className="space-y-5 pt-1">
                    {currentQuestion.subQuestions.map((sq) => (
                      <div
                        key={sq.label}
                        className="grid grid-cols-[28px_1fr] gap-2.5 text-[15.5px] text-[#171717] dark:text-[#E5E5E5]"
                      >
                        <span className="font-medium text-[#0A0A0A] dark:text-[#FAFAFA] pt-[2px]">
                          {sq.label}
                        </span>
                        <div className="space-y-3 min-w-0">
                          <MathText
                            text={sq.body}
                            className="space-y-2.5"
                            prefix={
                              sq.pointsLabel ? (
                                <span className="font-mono text-xs text-neutral-500 dark:text-neutral-400 mr-2 tabular-figures">
                                  {sq.pointsLabel}
                                </span>
                              ) : undefined
                            }
                          />

                          {sq.bullets && sq.bullets.length > 0 && (
                            <ul className="space-y-1.5 pl-2">
                              {sq.bullets.map((item, idx) => (
                                <li key={idx} className="flex items-baseline gap-3">
                                  <span
                                    aria-hidden="true"
                                    className="text-neutral-400 dark:text-neutral-600 text-xs select-none"
                                  >
                                    •
                                  </span>
                                  <div className="flex-1">
                                    <MathText text={item} className="space-y-0" />
                                  </div>
                                </li>
                              ))}
                            </ul>
                          )}

                          {sq.subItems && sq.subItems.length > 0 && (
                            <div className="space-y-3 pl-2 pt-1">
                              {sq.subItems.map((sub) => (
                                <div
                                  key={sub.label}
                                  className="grid grid-cols-[28px_1fr] gap-2"
                                >
                                  <span className="font-mono text-xs text-neutral-600 dark:text-neutral-400 pt-1">
                                    {sub.label}
                                  </span>
                                  <MathText text={sub.body} className="space-y-1" />
                                </div>
                              ))}
                            </div>
                          )}

                          {sq.note && (
                            <p className="text-sm italic text-neutral-500 dark:text-neutral-400">
                              {sq.note}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {currentQuestion.footerNote && (
                  <div className="pt-1 text-[14.5px] italic leading-relaxed text-neutral-600 dark:text-neutral-400">
                    <MathText text={currentQuestion.footerNote} />
                  </div>
                )}
              </div>
                </motion.div>
              </AnimatePresence>

              {/* Immediate Study Action Bar — directly below the question */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-5 border-t border-neutral-200 dark:border-neutral-800">
                <div
                  role="group"
                  aria-label="Status pengerjaan soal"
                  className="inline-flex border border-neutral-200 dark:border-neutral-800 bg-neutral-100/70 dark:bg-neutral-900 p-0.5"
                >
                  {STATUS_OPTIONS.map((opt) => {
                    const isActive = activeStatus === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() =>
                          onUpdateStatus(currentQuestion.id, opt.value)
                        }
                        className={`relative px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                          isActive
                            ? 'text-[#FAFAFA] dark:text-[#0A0A0A]'
                            : 'text-neutral-600 dark:text-neutral-400 hover:text-[#0A0A0A] dark:hover:text-[#FAFAFA]'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="practice-status-segment"
                            aria-hidden="true"
                            transition={TAB_SPRING}
                            className="absolute inset-0 bg-[#0A0A0A] dark:bg-[#FAFAFA]"
                          />
                        )}
                        <span className="relative z-10">{opt.label}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    aria-expanded={showNotes}
                    onClick={() => setShowNotes((prev) => !prev)}
                    className={`inline-flex items-center gap-1.5 border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      showNotes || activeNotes.trim().length > 0
                        ? 'border-[#0A0A0A] dark:border-[#FAFAFA] text-[#0A0A0A] dark:text-[#FAFAFA]'
                        : 'border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 hover:border-[#0A0A0A] hover:text-[#0A0A0A] dark:hover:border-[#FAFAFA] dark:hover:text-[#FAFAFA]'
                    }`}
                  >
                    <NotebookPen className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {activeNotes.trim().length > 0 ? 'Catatan *' : 'Catatan'}
                    </span>
                  </button>

                  {isSimulation ? (
                    <button
                      type="button"
                      onClick={onExitSimulation}
                      className="text-xs text-neutral-500 dark:text-neutral-400 hover:text-[#0A0A0A] dark:hover:text-[#FAFAFA] underline underline-offset-4 cursor-pointer whitespace-nowrap pl-1"
                    >
                      Akhiri simulasi untuk pembahasan
                    </button>
                  ) : (
                    <button
                      type="button"
                      aria-expanded={showSolution}
                      onClick={() => setShowSolution((prev) => !prev)}
                      className={`inline-flex items-center gap-1.5 border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        showSolution
                          ? 'border-[#0A0A0A] bg-[#0A0A0A] text-[#FAFAFA] dark:border-[#FAFAFA] dark:bg-[#FAFAFA] dark:text-[#0A0A0A]'
                          : 'border-neutral-300 dark:border-neutral-700 text-[#0A0A0A] dark:text-[#FAFAFA] hover:border-[#0A0A0A] dark:hover:border-[#FAFAFA]'
                      }`}
                    >
                      {showSolution ? (
                        <>
                          <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Tutup Pembahasan</span>
                        </>
                      ) : (
                        <>
                          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Pembahasan</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>

              {/* Expandable Scratchpad & Math Symbol Toolbar */}
              <AnimatePresence initial={false}>
                {showNotes && (
                  <motion.div
                    key="notes-drawer"
                    initial="collapsed"
                    animate="expanded"
                    exit="collapsed"
                    variants={COLLAPSE_VARIANTS}
                    transition={ACCORDION_TRANSITION}
                    className="overflow-hidden"
                  >
                    <section
                      aria-labelledby="scratchpad-label"
                      className="border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#0E0E0E] p-4 sm:p-5 space-y-3"
                    >
                      <div className="flex items-baseline justify-between gap-4">
                        <label
                          id="scratchpad-label"
                          htmlFor="answer-scratchpad"
                          className="text-xs font-medium text-[#0A0A0A] dark:text-[#FAFAFA]"
                        >
                          Catatan &amp; Coretan
                        </label>
                        <span className="font-mono text-[11px] text-neutral-400 dark:text-neutral-500 tabular-figures">
                          {activeNotes.trim().length > 0
                            ? `Tersimpan · ${activeNotes.length} karakter`
                            : 'Tersimpan otomatis'}
                        </span>
                      </div>

                      <div
                        role="toolbar"
                        aria-label="Sisipkan simbol matematika"
                        className="flex flex-wrap items-center gap-1"
                      >
                        {MATH_SYMBOLS.map((sym) => (
                          <motion.button
                            key={sym}
                            type="button"
                            whileTap={{ scale: 0.92 }}
                            onClick={() => handleInsertSymbol(sym)}
                            className="min-w-[28px] h-7 px-1.5 border border-neutral-200 dark:border-neutral-800 bg-[#FAFAFA] dark:bg-[#141414] font-mono text-xs text-neutral-700 dark:text-neutral-300 hover:border-[#0A0A0A] hover:text-[#0A0A0A] dark:hover:border-[#FAFAFA] dark:hover:text-[#FAFAFA] transition-colors cursor-pointer"
                          >
                            {sym}
                          </motion.button>
                        ))}
                      </div>

                      <textarea
                        ref={textareaRef}
                        id="answer-scratchpad"
                        rows={5}
                        value={activeNotes}
                        onChange={(e) =>
                          onUpdateNotes(currentQuestion.id, e.target.value)
                        }
                        placeholder="Tulis langkah pembuktian atau catatan penting di sini..."
                        className="w-full border border-neutral-200 dark:border-neutral-800 bg-[#FAFAFA] dark:bg-[#0A0A0A] p-3.5 font-mono text-xs sm:text-sm leading-relaxed text-[#0A0A0A] dark:text-[#FAFAFA] placeholder:text-neutral-400 dark:placeholder:text-neutral-600 focus:border-[#0A0A0A] dark:focus:border-[#FAFAFA] focus:outline-none resize-y"
                      />
                    </section>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Progressive Disclosure Solution */}
              <AnimatePresence initial={false}>
                {!isSimulation && showSolution && (
                  <motion.div
                    key="solution-drawer"
                    initial="collapsed"
                    animate="expanded"
                    exit="collapsed"
                    variants={COLLAPSE_VARIANTS}
                    transition={ACCORDION_TRANSITION}
                    className="overflow-hidden"
                  >
                    <section
                      aria-label="Pembahasan"
                      className="border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#0E0E0E] p-6 sm:p-7 space-y-6"
                    >
                      <div className="border-b border-neutral-200 dark:border-neutral-800 pb-3">
                        <h2 className="font-serif text-lg font-medium text-[#0A0A0A] dark:text-[#FAFAFA]">
                          Pembahasan
                        </h2>
                      </div>

                      {currentQuestion.solution && (
                        <div className="text-[14.5px] text-neutral-800 dark:text-neutral-200">
                          <MathText text={currentQuestion.solution} />
                        </div>
                      )}

                      {currentQuestion.subQuestions &&
                        currentQuestion.subQuestions.some((sq) => sq.solution) && (
                          <div className="space-y-6">
                            {currentQuestion.subQuestions.map((sq) =>
                              sq.solution ? (
                                <div
                                  key={sq.label}
                                  className="space-y-2 border-t first:border-t-0 border-neutral-100 dark:border-neutral-900 pt-4 first:pt-0"
                                >
                                  <p className="font-mono text-xs font-medium text-[#0A0A0A] dark:text-[#FAFAFA]">
                                    Bagian {sq.label}
                                  </p>
                                  <div className="text-[14.5px] text-neutral-800 dark:text-neutral-200">
                                    <MathText text={sq.solution} />
                                  </div>
                                </div>
                              ) : null
                            )}
                          </div>
                        )}
                    </section>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Previous / Next Navigation + Quiet Shortcut Legend */}
              <div className="space-y-4 pt-5 border-t border-neutral-200 dark:border-neutral-800">
                <div className="flex items-center justify-between">
                  <button
                    type="button"
                    disabled={currentIndex === 0}
                    onClick={() =>
                      onSelectQuestion(effectiveQuestions[currentIndex - 1].id)
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0A0A0A] dark:text-[#FAFAFA] hover:underline underline-offset-4 disabled:opacity-35 disabled:no-underline disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    <span>Sebelumnya</span>
                  </button>

                  <span className="font-mono text-xs text-neutral-400 dark:text-neutral-500 tabular-figures">
                    {currentIndex + 1} / {effectiveQuestions.length}
                  </span>

                  <button
                    type="button"
                    disabled={currentIndex >= effectiveQuestions.length - 1}
                    onClick={() =>
                      onSelectQuestion(effectiveQuestions[currentIndex + 1].id)
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0A0A0A] dark:text-[#FAFAFA] hover:underline underline-offset-4 disabled:opacity-35 disabled:no-underline disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
                  >
                    <span>Berikutnya</span>
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <p className="hidden sm:block text-center font-mono text-[11px] text-neutral-400 dark:text-neutral-600">
                  ←/→ pindah · B tandai · S selesai{!isSimulation ? ' · P pembahasan' : ''}
                </p>
              </div>
            </article>

            {/* Right Rail: Scannable Question Index with Topic Titles & Bookmarks */}
            <aside
              aria-label="Navigasi daftar soal"
              className="lg:sticky lg:top-20 space-y-8 border-t lg:border-t-0 lg:border-l border-neutral-200 dark:border-neutral-800 pt-8 lg:pt-0 lg:pl-7"
            >
              <div className="space-y-3">
                <div className="flex items-baseline justify-between">
                  <h2 className="font-mono text-xs text-neutral-500 dark:text-neutral-400">
                    Daftar Soal
                  </h2>
                  <span className="font-mono text-xs text-neutral-500 dark:text-neutral-400 tabular-figures">
                    {effectiveQuestions.length} soal
                  </span>
                </div>

                <ul className="divide-y divide-neutral-200/80 dark:divide-neutral-800/80 border-y border-neutral-200 dark:border-neutral-800 max-h-[560px] overflow-y-auto overflow-x-hidden thin-scrollbar">
                  {effectiveQuestions.map((q) => {
                    const isSelected = q.id === currentQuestion.id;
                    const qStatus = getQuestionStatus(progress, q.id);
                    const qBookmarked = isQuestionBookmarked(progress, q.id);
                    const statusText =
                      qStatus === 'done'
                        ? 'Selesai'
                        : qStatus === 'review'
                        ? 'Ragu'
                        : '';

                    return (
                      <li key={q.id}>
                        <button
                          type="button"
                          onClick={() => onSelectQuestion(q.id)}
                          aria-current={isSelected ? 'true' : undefined}
                          className={`w-full text-left flex items-start justify-between gap-2.5 py-2.5 px-2.5 text-xs transition-colors cursor-pointer ${
                            isSelected
                              ? 'bg-[#0A0A0A] text-[#FAFAFA] dark:bg-[#FAFAFA] dark:text-[#0A0A0A]'
                              : 'hover:bg-neutral-100 dark:hover:bg-neutral-900 text-[#0A0A0A] dark:text-[#FAFAFA]'
                          }`}
                        >
                          <div className="min-w-0 space-y-0.5">
                            <div className="flex items-center gap-1.5 font-medium">
                              <span className="tabular-figures">Soal {q.number}</span>
                              {filter.paperId === 'all' && !isSimulation && (
                                <span
                                  className={`font-mono text-[10px] ${
                                    isSelected
                                      ? 'text-neutral-300 dark:text-neutral-600'
                                      : 'text-neutral-400 dark:text-neutral-500'
                                  }`}
                                >
                                  {q.paperShortLabel.replace('Gasal ', '')}
                                </span>
                              )}
                            </div>
                            <div
                              className={`text-[11px] truncate ${
                                isSelected
                                  ? 'text-neutral-300 dark:text-neutral-600'
                                  : 'text-neutral-500 dark:text-neutral-400'
                              }`}
                            >
                              {getSubCpmkTopicNames(q.subCpmks)}
                            </div>
                          </div>

                          <div className="flex flex-col items-end gap-1 shrink-0 pt-0.5">
                            <div className="flex items-center gap-1.5">
                              {qBookmarked && (
                                <Bookmark
                                  className="h-3 w-3 fill-current"
                                  aria-label="Ditandai"
                                />
                              )}
                              {q.points > 0 && (
                                <span
                                  className={`font-mono text-[11px] tabular-figures ${
                                    isSelected
                                      ? 'text-neutral-300 dark:text-neutral-600'
                                      : 'text-neutral-400 dark:text-neutral-500'
                                  }`}
                                >
                                  {q.points}p
                                </span>
                              )}
                            </div>
                            {statusText && (
                              <span
                                className={`font-mono text-[10px] ${
                                  isSelected
                                    ? 'text-neutral-200 dark:text-neutral-700'
                                    : qStatus === 'done'
                                    ? 'text-[#0A0A0A] dark:text-[#FAFAFA] font-medium'
                                    : 'text-neutral-500 dark:text-neutral-400'
                                }`}
                              >
                                {statusText}
                              </span>
                            )}
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Quick Set Identities Accordion */}
              <div className="border-t border-neutral-200 dark:border-neutral-800 pt-5 space-y-3">
                <button
                  type="button"
                  aria-expanded={showIdentitiesRail}
                  onClick={() => setShowIdentitiesRail((prev) => !prev)}
                  className="w-full flex items-center justify-between text-xs font-medium text-[#0A0A0A] dark:text-[#FAFAFA] cursor-pointer"
                >
                  <span>Set Identities</span>
                  {showIdentitiesRail ? (
                    <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>

                <AnimatePresence initial={false}>
                  {showIdentitiesRail && (
                    <motion.div
                      key="identities-rail"
                      initial="collapsed"
                      animate="expanded"
                      exit="collapsed"
                      variants={COLLAPSE_VARIANTS}
                      transition={ACCORDION_TRANSITION}
                      className="overflow-hidden"
                    >
                      <div className="space-y-3 pt-1 max-h-[340px] overflow-y-auto overflow-x-hidden thin-scrollbar pr-1 text-xs">
                        {SET_IDENTITIES_APPENDIX.map((group) => (
                          <div
                            key={group.name}
                            className="border-b border-neutral-200/70 dark:border-neutral-800/70 pb-2.5 last:border-b-0 space-y-1"
                          >
                            <p className="text-[11px] text-neutral-500 dark:text-neutral-400">
                              {group.name}
                            </p>
                            {group.identities.map((idn) => (
                              <MathText
                                key={idn}
                                text={idn}
                                className="space-y-0 text-[13px]"
                              />
                            ))}
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </aside>
          </div>
        )}
      </main>
    </div>
  );
};
