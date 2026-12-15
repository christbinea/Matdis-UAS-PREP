import React from 'react';
import { ArrowRight, ArrowUpRight, Bookmark } from 'lucide-react';
import { motion } from 'motion/react';
import { ALL_QUESTIONS, EXAM_PAPERS, SUB_CPMK_LIST } from '../data/exams';
import type { ExamPaperId, ProgressMap, SubCpmkId } from '../types/exam';
import { EDITORIAL_EASE } from '../utils/motion';
import {
  computeOverallStats,
  computePaperStats,
  computeSubCpmkStats,
  getBookmarkedQuestions,
  getQuestionStatus,
  getSubCpmkTopicNames,
  isQuestionBookmarked,
} from '../utils/practice';

interface ArchiveViewProps {
  progress: ProgressMap;
  lastQuestionId: string | null;
  onOpenPaper: (paperId: ExamPaperId, questionId?: string) => void;
  onStartSimulation: (paperId: ExamPaperId) => void;
  onPracticeTopic: (subCpmkId: SubCpmkId) => void;
  onOpenBookmarked: (questionId?: string) => void;
}

export const ArchiveView: React.FC<ArchiveViewProps> = ({
  progress,
  lastQuestionId,
  onOpenPaper,
  onStartSimulation,
  onPracticeTopic,
  onOpenBookmarked,
}) => {
  const overall = computeOverallStats(progress);
  const paperStats = computePaperStats(progress);
  const topicStats = computeSubCpmkStats(progress);
  const bookmarkedQuestions = getBookmarkedQuestions(progress);
  const lastQuestion = lastQuestionId
    ? ALL_QUESTIONS.find((q) => q.id === lastQuestionId) ?? null
    : null;

  return (
    <main className="mx-auto max-w-[920px] px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-14">
      {/* Minimal Status Line + Optional Instant Resume */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-neutral-200 dark:border-neutral-800 pb-3.5">
          <span className="font-mono text-xs text-neutral-500 dark:text-neutral-400">
            CSGE601010 · Matematika Diskret 1
          </span>
          <span className="font-mono text-xs text-neutral-500 dark:text-neutral-400 tabular-figures">
            {overall.doneQuestions}/{overall.totalQuestions} selesai · {overall.donePoints}/
            {overall.totalPoints} poin
            {overall.bookmarkedQuestions > 0
              ? ` · ${overall.bookmarkedQuestions} ditandai`
              : ''}
          </span>
        </div>

        {lastQuestion && (
          <button
            type="button"
            onClick={() => onOpenPaper(lastQuestion.paperId, lastQuestion.id)}
            className="group w-full flex flex-wrap items-center justify-between gap-3 border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#0E0E0E] px-4 py-3 text-left hover:border-[#0A0A0A] dark:hover:border-[#FAFAFA] transition-colors cursor-pointer"
          >
            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5 min-w-0">
              <span className="font-mono text-[11px] text-neutral-400 dark:text-neutral-500">
                Terakhir dibuka
              </span>
              <span className="text-sm font-medium text-[#0A0A0A] dark:text-[#FAFAFA] truncate">
                {lastQuestion.paperShortLabel} — Soal {lastQuestion.number} (
                {getSubCpmkTopicNames(lastQuestion.subCpmks)})
              </span>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0A0A0A] dark:text-[#FAFAFA] shrink-0">
              <span>Lanjutkan</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </span>
          </button>
        )}
      </div>

      {/* Section 01: Official Exam Papers with Direct Question Jump Matrix */}
      <section aria-labelledby="archive-papers-heading" className="space-y-1">
        <div className="flex items-baseline justify-between border-b border-[#0A0A0A] dark:border-[#FAFAFA] pb-2.5">
          <h1
            id="archive-papers-heading"
            className="font-serif text-[22px] font-normal tracking-[-0.015em] text-[#0A0A0A] dark:text-[#FAFAFA]"
          >
            Berkas UAS
          </h1>
          <span className="font-mono text-xs text-neutral-500 dark:text-neutral-400 tabular-figures">
            2021–2025
          </span>
        </div>

        <div className="divide-y divide-neutral-200 dark:divide-neutral-800 border-b border-neutral-200 dark:border-neutral-800">
          {EXAM_PAPERS.map((paper, index) => {
            const stat = paperStats.find((s) => s.paperId === paper.id);
            const doneCount = stat?.doneQuestions ?? 0;
            const donePoints = stat?.donePoints ?? 0;

            return (
              <motion.article
                key={paper.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.28,
                  delay: index * 0.05,
                  ease: EDITORIAL_EASE,
                }}
                className="grid grid-cols-1 md:grid-cols-[40px_1fr_auto] gap-5 py-7 items-start"
              >
                <span className="hidden md:block font-mono text-xs text-neutral-400 dark:text-neutral-500 tabular-figures pt-1.5">
                  0{index + 1}
                </span>

                <div className="space-y-4 min-w-0">
                  <div className="space-y-1">
                    <h2 className="font-serif text-[20px] font-normal tracking-[-0.01em] text-[#0A0A0A] dark:text-[#FAFAFA]">
                      {paper.semesterLabel}
                    </h2>
                    <p className="font-mono text-xs text-neutral-500 dark:text-neutral-400 tabular-figures">
                      {paper.dateLabel} · {paper.totalQuestions} soal
                      {paper.totalPoints > 0 ? ` · ${paper.totalPoints} poin` : ''} ·{' '}
                      {doneCount}/{paper.totalQuestions} selesai
                      {paper.totalPoints > 0 ? ` (${donePoints}p)` : ''}
                    </p>
                  </div>

                  {/* Direct numbered question quick-jump strip */}
                  <div
                    role="group"
                    aria-label={`Pilih nomor soal ${paper.semesterLabel}`}
                    className="flex flex-wrap items-center gap-1.5"
                  >
                    {paper.questions.map((q) => {
                      const status = getQuestionStatus(progress, q.id);
                      const bookmarked = isQuestionBookmarked(progress, q.id);
                      const topicTitle = getSubCpmkTopicNames(q.subCpmks);
                      return (
                        <motion.button
                          key={q.id}
                          type="button"
                          whileHover={{ y: -1.5 }}
                          whileTap={{ scale: 0.93 }}
                          transition={{ duration: 0.14, ease: EDITORIAL_EASE }}
                          onClick={() => onOpenPaper(paper.id, q.id)}
                          title={`Soal ${q.number} · ${topicTitle}${q.points > 0 ? ` (${q.points} poin)` : ''}${bookmarked ? ' · Ditandai' : ''}`}
                          aria-label={`Buka ${paper.shortYear} Soal ${q.number}, ${topicTitle}${bookmarked ? ', ditandai' : ''}`}
                          className={`relative flex h-8 w-8 items-center justify-center font-mono text-xs tabular-figures transition-colors cursor-pointer ${
                            status === 'done'
                              ? 'bg-[#0A0A0A] text-[#FAFAFA] dark:bg-[#FAFAFA] dark:text-[#0A0A0A]'
                              : status === 'review'
                              ? 'border border-[#0A0A0A] dark:border-[#FAFAFA] text-[#0A0A0A] dark:text-[#FAFAFA] bg-neutral-100 dark:bg-neutral-900'
                              : 'border border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 hover:border-[#0A0A0A] hover:text-[#0A0A0A] dark:hover:border-[#FAFAFA] dark:hover:text-[#FAFAFA]'
                          }`}
                        >
                          <span>{q.number}</span>
                          {bookmarked && (
                            <span
                              aria-hidden="true"
                              className={`absolute top-1 right-1 h-1 w-1 ${
                                status === 'done'
                                  ? 'bg-[#FAFAFA] dark:bg-[#0A0A0A]'
                                  : 'bg-[#0A0A0A] dark:bg-[#FAFAFA]'
                              }`}
                            />
                          )}
                        </motion.button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex items-center gap-4 md:pt-1">
                  <button
                    type="button"
                    onClick={() => onStartSimulation(paper.id)}
                    className="text-xs text-neutral-500 dark:text-neutral-400 hover:text-[#0A0A0A] dark:hover:text-[#FAFAFA] underline-offset-4 hover:underline cursor-pointer whitespace-nowrap"
                  >
                    Simulasi
                  </button>

                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    onClick={() => onOpenPaper(paper.id)}
                    className="group/btn inline-flex items-center gap-2 bg-[#0A0A0A] dark:bg-[#FAFAFA] text-[#FAFAFA] dark:text-[#0A0A0A] px-4 py-2 text-xs font-medium hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Latihan</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-150 group-hover/btn:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </motion.button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* Section: Bookmarked Questions (Only shown when user has bookmarked items) */}
      {bookmarkedQuestions.length > 0 && (
        <section aria-labelledby="bookmarked-heading" className="space-y-1">
          <div className="flex items-baseline justify-between border-b border-[#0A0A0A] dark:border-[#FAFAFA] pb-2.5">
            <h2
              id="bookmarked-heading"
              className="font-serif text-[22px] font-normal tracking-[-0.015em] text-[#0A0A0A] dark:text-[#FAFAFA]"
            >
              Ditandai
            </h2>
            <button
              type="button"
              onClick={() => onOpenBookmarked()}
              className="inline-flex items-center gap-1 font-mono text-xs text-[#0A0A0A] dark:text-[#FAFAFA] hover:underline underline-offset-4 cursor-pointer whitespace-nowrap"
            >
              <span>Latih semua ({bookmarkedQuestions.length})</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="divide-y divide-neutral-200 dark:divide-neutral-800 border-b border-neutral-200 dark:border-neutral-800">
            {bookmarkedQuestions.map((q) => (
              <button
                key={q.id}
                type="button"
                onClick={() => onOpenBookmarked(q.id)}
                className="group w-full text-left grid grid-cols-[120px_1fr_auto] gap-4 py-3.5 items-center hover:bg-neutral-100/70 dark:hover:bg-neutral-900/50 px-2 -mx-2 transition-colors cursor-pointer"
              >
                <span className="inline-flex items-center gap-2 font-mono text-xs text-neutral-500 dark:text-neutral-400 tabular-figures">
                  <Bookmark
                    className="h-3 w-3 fill-current text-[#0A0A0A] dark:text-[#FAFAFA] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{q.paperShortLabel.replace('Gasal ', '')}</span>
                </span>

                <span className="text-sm font-medium text-[#0A0A0A] dark:text-[#FAFAFA] truncate">
                  Soal {q.number} · {getSubCpmkTopicNames(q.subCpmks)}
                </span>

                <span className="inline-flex items-center gap-3 font-mono text-xs text-neutral-500 dark:text-neutral-400 tabular-figures whitespace-nowrap">
                  {q.points > 0 && <span>{q.points} poin</span>}
                  <ArrowUpRight
                    className="h-3.5 w-3.5 text-neutral-400 group-hover:text-[#0A0A0A] dark:group-hover:text-[#FAFAFA]"
                    aria-hidden="true"
                  />
                </span>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Section 02: Compact Cross-Year Sub-CPMK Index */}
      <section aria-labelledby="archive-topics-heading" className="space-y-1">
        <div className="flex items-baseline justify-between border-b border-[#0A0A0A] dark:border-[#FAFAFA] pb-2.5">
          <h2
            id="archive-topics-heading"
            className="font-serif text-[22px] font-normal tracking-[-0.015em] text-[#0A0A0A] dark:text-[#FAFAFA]"
          >
            Topik
          </h2>
          <span className="font-mono text-xs text-neutral-500 dark:text-neutral-400 tabular-figures">
            Sub-CPMK 9–15
          </span>
        </div>

        <div className="divide-y divide-neutral-200 dark:divide-neutral-800 border-b border-neutral-200 dark:border-neutral-800">
          {SUB_CPMK_LIST.map((topic, idx) => {
            const stat = topicStats.find((t) => t.id === topic.id);
            return (
              <motion.button
                key={topic.id}
                type="button"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.24,
                  delay: 0.1 + idx * 0.025,
                  ease: EDITORIAL_EASE,
                }}
                onClick={() => onPracticeTopic(topic.id)}
                className="group w-full text-left grid grid-cols-[100px_1fr_auto] sm:grid-cols-[120px_1fr_auto] gap-4 py-3.5 items-center hover:bg-neutral-100/70 dark:hover:bg-neutral-900/50 px-2 -mx-2 transition-colors cursor-pointer"
              >
                <span className="font-mono text-xs text-neutral-500 dark:text-neutral-400 tabular-figures">
                  {topic.code}
                </span>

                <span className="text-sm font-medium text-[#0A0A0A] dark:text-[#FAFAFA] truncate">
                  {topic.shortTitle}
                </span>

                <span className="inline-flex items-center gap-3 font-mono text-xs text-neutral-500 dark:text-neutral-400 tabular-figures whitespace-nowrap">
                  <span>
                    {stat?.doneQuestions ?? 0}/{stat?.totalQuestions ?? 0} soal
                  </span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 text-neutral-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0A0A0A] dark:group-hover:text-[#FAFAFA]"
                    aria-hidden="true"
                  />
                </span>
              </motion.button>
            );
          })}
        </div>
      </section>
    </main>
  );
};
