import React, { useState } from 'react';
import { ArrowUpRight, RotateCcw } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { ExamPaperId, ProgressMap, SubCpmkId } from '../types/exam';
import { EDITORIAL_EASE } from '../utils/motion';
import {
  computeOverallStats,
  computePaperStats,
  computeSubCpmkStats,
} from '../utils/practice';

interface ProgressViewProps {
  progress: ProgressMap;
  onOpenPaper: (paperId: ExamPaperId) => void;
  onPracticeTopic: (subCpmkId: SubCpmkId) => void;
  onOpenBookmarked: () => void;
  onResetAll: () => void;
}

export const ProgressView: React.FC<ProgressViewProps> = ({
  progress,
  onOpenPaper,
  onPracticeTopic,
  onOpenBookmarked,
  onResetAll,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);

  const overall = computeOverallStats(progress);
  const paperStats = computePaperStats(progress);
  const topicStats = computeSubCpmkStats(progress);

  const hasAnyProgress =
    overall.doneQuestions > 0 ||
    overall.reviewQuestions > 0 ||
    overall.bookmarkedQuestions > 0;

  return (
    <main className="mx-auto max-w-[920px] px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-14">
      {/* Header & Summary */}
      <section className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <p className="font-mono text-xs text-neutral-500 dark:text-neutral-400">
              Tersimpan Lokal di Perangkat
            </p>
            <h1 className="font-serif text-3xl font-normal tracking-[-0.02em] text-[#0A0A0A] dark:text-[#FAFAFA]">
              Progres Latihan
            </h1>
          </div>

          <div className="shrink-0">
            <AnimatePresence mode="wait" initial={false}>
              {!confirmReset ? (
                <motion.button
                  key="reset-btn"
                  type="button"
                  initial={{ opacity: 0, y: 3 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -3 }}
                  transition={{ duration: 0.15, ease: EDITORIAL_EASE }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setConfirmReset(true)}
                  disabled={!hasAnyProgress}
                  className="inline-flex items-center gap-2 border border-neutral-300 dark:border-neutral-700 px-3.5 py-2 text-xs font-medium text-neutral-700 dark:text-neutral-300 hover:border-[#0A0A0A] hover:text-[#0A0A0A] dark:hover:border-[#FAFAFA] dark:hover:text-[#FAFAFA] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors whitespace-nowrap"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reset Progres</span>
                </motion.button>
              ) : (
                <motion.div
                  key="reset-confirm"
                  initial={{ opacity: 0, y: 3 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -3 }}
                  transition={{ duration: 0.15, ease: EDITORIAL_EASE }}
                  className="flex items-center gap-2"
                >
                  <span className="text-xs text-neutral-600 dark:text-neutral-400">
                    Hapus semua status, tanda &amp; catatan?
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      onResetAll();
                      setConfirmReset(false);
                    }}
                    className="bg-[#0A0A0A] dark:bg-[#FAFAFA] text-[#FAFAFA] dark:text-[#0A0A0A] px-3 py-1.5 text-xs font-medium cursor-pointer"
                  >
                    Ya, Hapus
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="border border-neutral-300 dark:border-neutral-700 px-3 py-1.5 text-xs text-neutral-600 dark:text-neutral-300 cursor-pointer"
                  >
                    Batal
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Clean monochrome metric ledger */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border-y border-neutral-200 dark:border-neutral-800 divide-y lg:divide-y-0 lg:divide-x divide-neutral-200 dark:divide-neutral-800">
          <div className="py-5 lg:pr-6 space-y-1">
            <p className="text-xs text-neutral-500 dark:text-neutral-400">Soal Selesai</p>
            <p className="font-serif text-3xl font-normal text-[#0A0A0A] dark:text-[#FAFAFA] tabular-figures">
              {overall.doneQuestions}
              <span className="text-lg text-neutral-400 dark:text-neutral-600">
                /{overall.totalQuestions}
              </span>
            </p>
          </div>
          <div className="py-5 lg:px-6 space-y-1">
            <p className="text-xs text-neutral-500 dark:text-neutral-400">Poin Dikuasai</p>
            <p className="font-serif text-3xl font-normal text-[#0A0A0A] dark:text-[#FAFAFA] tabular-figures">
              {overall.donePoints}
              <span className="text-lg text-neutral-400 dark:text-neutral-600">
                /{overall.totalPoints}
              </span>
            </p>
          </div>
          <div className="py-5 lg:px-6 space-y-1">
            <p className="text-xs text-neutral-500 dark:text-neutral-400">Ditandai</p>
            <div className="flex items-baseline justify-between gap-2">
              <p className="font-serif text-3xl font-normal text-[#0A0A0A] dark:text-[#FAFAFA] tabular-figures">
                {overall.bookmarkedQuestions}
              </p>
              {overall.bookmarkedQuestions > 0 && (
                <button
                  type="button"
                  onClick={onOpenBookmarked}
                  className="text-xs text-neutral-600 dark:text-neutral-400 hover:text-[#0A0A0A] dark:hover:text-[#FAFAFA] underline underline-offset-4 cursor-pointer"
                >
                  Latih
                </button>
              )}
            </div>
          </div>
          <div className="py-5 lg:pl-6 space-y-1">
            <p className="text-xs text-neutral-500 dark:text-neutral-400">Kesiapan</p>
            <p className="font-serif text-3xl font-normal text-[#0A0A0A] dark:text-[#FAFAFA] tabular-figures">
              {overall.completionRate}%
            </p>
          </div>
        </div>
      </section>

      {/* Per Exam Paper Breakdown */}
      <section aria-labelledby="paper-progress-heading" className="space-y-5">
        <div className="flex items-baseline justify-between border-b border-[#0A0A0A] dark:border-[#FAFAFA] pb-3">
          <h2
            id="paper-progress-heading"
            className="font-serif text-xl font-medium text-[#0A0A0A] dark:text-[#FAFAFA]"
          >
            Kesiapan per Paket UAS
          </h2>
          <span className="font-mono text-xs text-neutral-500 dark:text-neutral-400 tabular-figures">
            {paperStats.length} Tahun Akademik
          </span>
        </div>

        <div className="divide-y divide-neutral-200 dark:divide-neutral-800 border-b border-neutral-200 dark:border-neutral-800">
          {paperStats.map((paper, idx) => (
            <motion.div
              key={paper.paperId}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.25,
                delay: idx * 0.045,
                ease: EDITORIAL_EASE,
              }}
              className="grid grid-cols-1 md:grid-cols-[1.4fr_1fr_auto] gap-4 py-5 items-center"
            >
              <div className="space-y-1">
                <p className="font-serif text-lg text-[#0A0A0A] dark:text-[#FAFAFA]">
                  {paper.semesterLabel}
                </p>
                <p className="font-mono text-xs text-neutral-500 dark:text-neutral-400 tabular-figures">
                  {paper.doneQuestions}/{paper.totalQuestions} soal selesai
                  {paper.totalPoints > 0
                    ? ` · ${paper.donePoints}/${paper.totalPoints} poin`
                    : ''}
                  {paper.reviewQuestions > 0 ? ` · ${paper.reviewQuestions} ditandai ragu` : ''}
                </p>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between font-mono text-xs text-neutral-500 dark:text-neutral-400 tabular-figures">
                  <span>{paper.totalPoints > 0 ? 'Progres poin' : 'Progres soal'}</span>
                  <span>{paper.completionRate}%</span>
                </div>
                <div className="h-[2px] w-full bg-neutral-200 dark:bg-neutral-800 overflow-hidden">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: paper.completionRate / 100 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.1 + idx * 0.05,
                      ease: EDITORIAL_EASE,
                    }}
                    className="h-full w-full origin-left bg-[#0A0A0A] dark:bg-[#FAFAFA]"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={() => onOpenPaper(paper.paperId)}
                className="group inline-flex items-center justify-self-start md:justify-self-end gap-1 text-xs font-medium text-[#0A0A0A] dark:text-[#FAFAFA] hover:underline underline-offset-4 cursor-pointer whitespace-nowrap"
              >
                <span>Buka paket</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Per Sub-CPMK Breakdown */}
      <section aria-labelledby="topic-progress-heading" className="space-y-5">
        <div className="flex items-baseline justify-between border-b border-[#0A0A0A] dark:border-[#FAFAFA] pb-3">
          <h2
            id="topic-progress-heading"
            className="font-serif text-xl font-medium text-[#0A0A0A] dark:text-[#FAFAFA]"
          >
            Penguasaan per Sub-CPMK
          </h2>
          <span className="font-mono text-xs text-neutral-500 dark:text-neutral-400 tabular-figures">
            Sub-CPMK 9–15
          </span>
        </div>

        <div className="overflow-x-auto overflow-y-hidden no-scrollbar">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-neutral-200 dark:border-neutral-800 font-mono text-xs text-neutral-500 dark:text-neutral-400">
                <th className="py-3 pr-4 font-normal">Kode</th>
                <th className="py-3 px-4 font-normal">Topik</th>
                <th className="py-3 px-4 font-normal text-right">Soal Selesai</th>
                <th className="py-3 px-4 font-normal text-right">Poin</th>
                <th className="py-3 pl-4 font-normal text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800 text-sm">
              {topicStats.map((topic) => (
                <tr key={topic.id} className="hover:bg-neutral-50 dark:hover:bg-neutral-900/40">
                  <td className="py-4 pr-4 font-mono text-xs text-neutral-500 dark:text-neutral-400 whitespace-nowrap tabular-figures">
                    {topic.code}
                  </td>
                  <td className="py-4 px-4 font-medium text-[#0A0A0A] dark:text-[#FAFAFA]">
                    {topic.shortTitle}
                  </td>
                  <td className="py-4 px-4 text-right font-mono text-xs text-neutral-700 dark:text-neutral-300 tabular-figures">
                    {topic.doneQuestions}/{topic.totalQuestions}
                  </td>
                  <td className="py-4 px-4 text-right font-mono text-xs text-neutral-700 dark:text-neutral-300 tabular-figures">
                    {topic.donePoints}/{topic.totalPoints}
                  </td>
                  <td className="py-4 pl-4 text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => onPracticeTopic(topic.id)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#0A0A0A] dark:text-[#FAFAFA] hover:underline underline-offset-4 cursor-pointer"
                    >
                      <span>Latih</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
};
