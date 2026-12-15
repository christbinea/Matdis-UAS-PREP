import React, { useMemo, useState } from 'react';
import { ChevronRight, Minus, Plus, Search, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CHEATSHEET_CHAPTERS } from '../data/cheatsheet';
import type { CheatsheetStep, CheatsheetTable } from '../types/cheatsheet';
import { filterCheatsheetChapters } from '../utils/cheatsheet';
import {
  ACCORDION_TRANSITION,
  COLLAPSE_VARIANTS,
  EDITORIAL_EASE,
} from '../utils/motion';
import { InlineMathText, MathText } from './MathText';

const CompactTable: React.FC<{ table: CheatsheetTable }> = ({ table }) => (
  <div className="overflow-x-auto overflow-y-hidden no-scrollbar border-y border-neutral-200 dark:border-neutral-800">
    <table className="w-full text-left border-collapse text-[13px]">
      <thead>
        <tr className="border-b border-neutral-300 dark:border-neutral-700 text-[10px] font-mono uppercase tracking-[0.12em] text-neutral-500 dark:text-neutral-400">
          {table.headers.map((header, idx) => (
            <th
              key={idx}
              className="py-2.5 pr-4 first:pl-0 last:pr-0 font-normal whitespace-nowrap"
            >
              <InlineMathText text={header} />
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="divide-y divide-neutral-200/70 dark:divide-neutral-800/70">
        {table.rows.map((row, rowIdx) => (
          <tr key={rowIdx} className="align-top">
            {row.map((cell, cellIdx) => (
              <td
                key={cellIdx}
                className={`py-2.5 pr-4 first:pl-0 last:pr-0 leading-relaxed ${
                  cellIdx === 0
                    ? 'font-medium text-[#0A0A0A] dark:text-[#FAFAFA] whitespace-nowrap'
                    : 'text-neutral-700 dark:text-neutral-300'
                }`}
              >
                <InlineMathText text={cell} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

function stepMatchesQuery(step: CheatsheetStep, normalized: string): boolean {
  const parts = [step.badge ?? '', step.title, step.preview ?? '', step.body];
  if (step.table) {
    parts.push(...step.table.headers);
    for (const row of step.table.rows) {
      parts.push(...row);
    }
  }
  return parts.join(' ').toLowerCase().includes(normalized);
}

export const CheatsheetView: React.FC = () => {
  const [query, setQuery] = useState('');
  const [openChapters, setOpenChapters] = useState<Record<string, boolean>>({});
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({});
  const [openSteps, setOpenSteps] = useState<Record<string, boolean>>({});

  const normalizedQuery = query.trim().toLowerCase();
  const isSearching = normalizedQuery.length > 0;

  const filteredChapters = useMemo(
    () => filterCheatsheetChapters(CHEATSHEET_CHAPTERS, query),
    [query]
  );

  const hasAnyOpen = useMemo(
    () =>
      Object.values(openChapters).some(Boolean) ||
      Object.values(openItems).some(Boolean) ||
      Object.values(openSteps).some(Boolean),
    [openChapters, openItems, openSteps]
  );

  const toggleChapter = (chapterId: string) => {
    setOpenChapters((prev) => ({ ...prev, [chapterId]: !prev[chapterId] }));
  };

  const toggleItem = (itemId: string) => {
    setOpenItems((prev) => ({ ...prev, [itemId]: !prev[itemId] }));
  };

  const toggleStep = (stepId: string) => {
    setOpenSteps((prev) => ({ ...prev, [stepId]: !prev[stepId] }));
  };

  const handleCollapseAll = () => {
    setOpenChapters({});
    setOpenItems({});
    setOpenSteps({});
  };

  return (
    <main className="mx-auto max-w-[920px] px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      {/* Header & Compact Search */}
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-500 dark:text-neutral-400">
            CSGE601010 · Buku Petunjuk
          </p>
          <h1 className="mt-1.5 font-serif text-3xl sm:text-[34px] font-normal tracking-[-0.02em] text-[#0A0A0A] dark:text-[#FAFAFA]">
            Cheatsheet
          </h1>
          <p className="mt-2 text-[13px] text-neutral-500 dark:text-neutral-400">
            Klik bab untuk melihat konsep, lalu klik konsep atau langkah untuk detail penuh.
          </p>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-neutral-400 dark:text-neutral-500"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari rumus, hukum, konsep..."
              aria-label="Cari di cheatsheet"
              className="w-full border-b border-neutral-300 dark:border-neutral-700 bg-transparent py-1.5 pl-6 pr-6 text-[13px] text-[#0A0A0A] dark:text-[#FAFAFA] placeholder:text-neutral-400 dark:placeholder:text-neutral-500 focus:border-[#0A0A0A] dark:focus:border-[#FAFAFA] focus:outline-none transition-colors"
            />
            <AnimatePresence>
              {isSearching && (
                <motion.button
                  key="clear-search"
                  type="button"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.14 }}
                  onClick={() => setQuery('')}
                  aria-label="Hapus pencarian"
                  className="absolute right-0 top-1/2 -translate-y-1/2 p-1 text-neutral-400 hover:text-[#0A0A0A] dark:hover:text-[#FAFAFA] cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </motion.button>
              )}
            </AnimatePresence>
          </div>

          <AnimatePresence>
            {!isSearching && hasAnyOpen && (
              <motion.button
                key="collapse-all"
                type="button"
                initial={{ opacity: 0, x: 6 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 6 }}
                transition={{ duration: 0.16, ease: EDITORIAL_EASE }}
                whileTap={{ scale: 0.96 }}
                onClick={handleCollapseAll}
                className="text-xs font-mono text-neutral-500 hover:text-[#0A0A0A] dark:text-neutral-400 dark:hover:text-[#FAFAFA] whitespace-nowrap cursor-pointer transition-colors"
              >
                Tutup semua
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* Empty Search Result */}
      {filteredChapters.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
          className="border-y border-neutral-200 dark:border-neutral-800 py-14 text-center"
        >
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            Tidak ditemukan materi yang cocok dengan “{query}”.
          </p>
          <button
            type="button"
            onClick={() => setQuery('')}
            className="mt-3 text-xs font-mono underline underline-offset-4 text-[#0A0A0A] dark:text-[#FAFAFA] cursor-pointer"
          >
            Reset pencarian
          </button>
        </motion.div>
      ) : (
        /* Level 0: Compact 5-Chapter Index (All Collapsed by Default) */
        <section
          aria-label="Daftar bab cheatsheet"
          className="border-y border-neutral-200 dark:border-neutral-800 divide-y divide-neutral-200 dark:divide-neutral-800"
        >
          {filteredChapters.map((chapter, chapterIdx) => {
            const isChapterOpen = isSearching || Boolean(openChapters[chapter.id]);

            return (
              <motion.div
                key={chapter.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.26,
                  delay: chapterIdx * 0.04,
                  ease: EDITORIAL_EASE,
                }}
              >
                {/* Level 0 Button */}
                <button
                  type="button"
                  onClick={() => toggleChapter(chapter.id)}
                  aria-expanded={isChapterOpen}
                  className="group w-full py-5 flex items-start sm:items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0A0A0A] dark:focus-visible:outline-[#FAFAFA]"
                >
                  <div className="flex items-baseline gap-4 sm:gap-5 min-w-0">
                    <span className="font-mono text-xs text-neutral-400 dark:text-neutral-500 shrink-0 w-5">
                      {chapter.number}
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                        <span className="font-serif text-[19px] sm:text-[21px] font-normal tracking-[-0.01em] text-[#0A0A0A] dark:text-[#FAFAFA] group-hover:underline underline-offset-4 decoration-neutral-400 dark:decoration-neutral-600">
                          {chapter.title}
                        </span>
                        <span className="text-xs text-neutral-400 dark:text-neutral-500">
                          {chapter.englishTitle}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                        {chapter.tagline}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0 pt-1 sm:pt-0">
                    <span className="font-mono text-[11px] text-neutral-400 dark:text-neutral-500">
                      {chapter.items.length} topik
                    </span>
                    <motion.span
                      animate={{ rotate: isChapterOpen ? 180 : 0 }}
                      transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                      className="text-neutral-400 group-hover:text-[#0A0A0A] dark:text-neutral-500 dark:group-hover:text-[#FAFAFA] transition-colors inline-flex"
                    >
                      {isChapterOpen ? (
                        <Minus className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      )}
                    </motion.span>
                  </div>
                </button>

                {/* Level 1: Compact Concept List */}
                <AnimatePresence initial={false}>
                  {isChapterOpen && (
                    <motion.div
                      key={`${chapter.id}-content`}
                      initial="collapsed"
                      animate="expanded"
                      exit="collapsed"
                      variants={COLLAPSE_VARIANTS}
                      transition={ACCORDION_TRANSITION}
                      className="overflow-hidden"
                    >
                      <div className="pl-5 sm:pl-10 pb-5">
                        <div className="border-t border-neutral-200 dark:border-neutral-800 divide-y divide-neutral-200/70 dark:divide-neutral-800/70">
                          {chapter.items.map((item) => {
                            const isItemOpen =
                              (isSearching && chapter.items.length <= 4) ||
                              Boolean(openItems[item.id]);

                            return (
                              <div key={item.id}>
                                {/* Level 1 Concept Row */}
                                <button
                                  type="button"
                                  onClick={() => toggleItem(item.id)}
                                  aria-expanded={isItemOpen}
                                  className="group/item w-full py-3.5 flex items-start sm:items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0A0A0A] dark:focus-visible:outline-[#FAFAFA]"
                                >
                                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1.5 sm:gap-4 flex-1 min-w-0">
                                    <span className="text-[14px] sm:text-[15px] font-medium text-[#0A0A0A] dark:text-[#FAFAFA] group-hover/item:underline underline-offset-4 decoration-neutral-400 dark:decoration-neutral-600">
                                      <InlineMathText text={item.title} />
                                    </span>
                                    <span className="text-xs sm:text-[13px] leading-relaxed text-neutral-500 dark:text-neutral-400 sm:text-right sm:max-w-[54%]">
                                      <InlineMathText text={item.formulaPreview} />
                                    </span>
                                  </div>

                                  <motion.span
                                    animate={{ rotate: isItemOpen ? 90 : 0 }}
                                    transition={{ duration: 0.18, ease: EDITORIAL_EASE }}
                                    className="mt-1 sm:mt-0 shrink-0 inline-flex"
                                  >
                                    <ChevronRight
                                      aria-hidden="true"
                                      className={`h-3.5 w-3.5 transition-colors ${
                                        isItemOpen
                                          ? 'text-[#0A0A0A] dark:text-[#FAFAFA]'
                                          : 'text-neutral-400 group-hover/item:text-[#0A0A0A] dark:text-neutral-500 dark:group-hover/item:text-[#FAFAFA]'
                                      }`}
                                    />
                                  </motion.span>
                                </button>

                                {/* Level 2: Core Explanation, Caution, Table & Level 3 Steps */}
                                <AnimatePresence initial={false}>
                                  {isItemOpen && (
                                    <motion.div
                                      key={`${item.id}-detail`}
                                      initial="collapsed"
                                      animate="expanded"
                                      exit="collapsed"
                                      variants={COLLAPSE_VARIANTS}
                                      transition={ACCORDION_TRANSITION}
                                      className="overflow-hidden"
                                    >
                                      <div className="ml-1 border-l border-neutral-300 dark:border-neutral-700 pl-4 sm:pl-5 pb-5 pt-1 space-y-4">
                                        <MathText
                                          text={item.summary}
                                          className="text-[14px] text-neutral-700 dark:text-neutral-300 space-y-2"
                                        />

                                        {item.caution && (
                                          <div className="border-l-2 border-[#0A0A0A] dark:border-[#FAFAFA] pl-3.5 py-0.5 space-y-1">
                                            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#0A0A0A] dark:text-[#FAFAFA]">
                                              Catatan Penting
                                            </p>
                                            <MathText
                                              text={item.caution}
                                              className="text-[13px] text-neutral-700 dark:text-neutral-300 space-y-1.5"
                                            />
                                          </div>
                                        )}

                                        {item.table && <CompactTable table={item.table} />}

                                        {/* Level 3: Individual Clickable Steps / Deep-Dive Details */}
                                        {item.steps && item.steps.length > 0 && (
                                          <div className="pt-1 space-y-2">
                                            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-400 dark:text-neutral-500">
                                              Detail &amp; Langkah ({item.steps.length})
                                            </p>
                                            <div className="border-y border-neutral-200 dark:border-neutral-800 divide-y divide-neutral-200/70 dark:divide-neutral-800/70">
                                              {item.steps.map((step) => {
                                                const isStepOpen =
                                                  Boolean(openSteps[step.id]) ||
                                                  (isSearching &&
                                                    stepMatchesQuery(step, normalizedQuery));

                                                return (
                                                  <div key={step.id}>
                                                    <button
                                                      type="button"
                                                      onClick={() => toggleStep(step.id)}
                                                      aria-expanded={isStepOpen}
                                                      className="group/step w-full py-2.5 flex items-start sm:items-center justify-between gap-3 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0A0A0A] dark:focus-visible:outline-[#FAFAFA]"
                                                    >
                                                      <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3 flex-1 min-w-0">
                                                        {step.badge && (
                                                          <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-neutral-400 dark:text-neutral-500 sm:min-w-[4.25rem] shrink-0">
                                                            {step.badge}
                                                          </span>
                                                        )}
                                                        <span className="text-[13px] font-medium text-[#0A0A0A] dark:text-[#FAFAFA] group-hover/step:underline underline-offset-4 decoration-neutral-400 dark:decoration-neutral-600">
                                                          <InlineMathText text={step.title} />
                                                        </span>
                                                        {!isStepOpen && step.preview && (
                                                          <span className="text-xs leading-relaxed text-neutral-500 dark:text-neutral-400 sm:ml-auto sm:text-right sm:max-w-[50%]">
                                                            <InlineMathText text={step.preview} />
                                                          </span>
                                                        )}
                                                      </div>

                                                      <motion.span
                                                        animate={{ rotate: isStepOpen ? 180 : 0 }}
                                                        transition={{
                                                          duration: 0.18,
                                                          ease: EDITORIAL_EASE,
                                                        }}
                                                        className="text-neutral-400 group-hover/step:text-[#0A0A0A] dark:text-neutral-500 dark:group-hover/step:text-[#FAFAFA] shrink-0 pt-0.5 sm:pt-0 transition-colors inline-flex"
                                                      >
                                                        {isStepOpen ? (
                                                          <Minus
                                                            className="h-3.5 w-3.5"
                                                            aria-hidden="true"
                                                          />
                                                        ) : (
                                                          <Plus
                                                            className="h-3.5 w-3.5"
                                                            aria-hidden="true"
                                                          />
                                                        )}
                                                      </motion.span>
                                                    </button>

                                                    <AnimatePresence initial={false}>
                                                      {isStepOpen && (
                                                        <motion.div
                                                          key={`${step.id}-body`}
                                                          initial="collapsed"
                                                          animate="expanded"
                                                          exit="collapsed"
                                                          variants={COLLAPSE_VARIANTS}
                                                          transition={ACCORDION_TRANSITION}
                                                          className="overflow-hidden"
                                                        >
                                                          <div className="pb-3.5 pt-1 pl-2 sm:pl-[5rem] pr-1 space-y-3">
                                                            <MathText
                                                              text={step.body}
                                                              className="text-[13.5px] text-neutral-700 dark:text-neutral-300 space-y-2"
                                                            />
                                                            {step.table && (
                                                              <CompactTable table={step.table} />
                                                            )}
                                                          </div>
                                                        </motion.div>
                                                      )}
                                                    </AnimatePresence>
                                                  </div>
                                                );
                                              })}
                                            </div>
                                          </div>
                                        )}
                                      </div>
                                    </motion.div>
                                  )}
                                </AnimatePresence>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </section>
      )}
    </main>
  );
};
