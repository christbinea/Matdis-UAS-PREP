import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { ArchiveView } from './components/ArchiveView';
import { CheatsheetView } from './components/CheatsheetView';
import { Header } from './components/Header';
import { PracticeWorkspace } from './components/PracticeWorkspace';
import { ProgressView } from './components/ProgressView';
import { ALL_QUESTIONS, EXAM_PAPERS } from './data/exams';
import { PAGE_TRANSITION } from './utils/motion';
import type {
  ActiveTab,
  ExamPaperId,
  ProgressMap,
  QuestionStatus,
  SubCpmkId,
} from './types/exam';
import {
  filterQuestions,
  getBookmarkedQuestions,
  LAST_QUESTION_KEY,
  parseProgress,
  serializeProgress,
  STORAGE_KEY,
  THEME_STORAGE_KEY,
  type QuestionFilter,
} from './utils/practice';

const DEFAULT_SIMULATION_SECONDS = 150 * 60;

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('archive');
  const [progress, setProgress] = useState<ProgressMap>(() => {
    try {
      return parseProgress(window.localStorage.getItem(STORAGE_KEY));
    } catch {
      return {};
    }
  });

  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem(THEME_STORAGE_KEY) === 'dark';
    } catch {
      return false;
    }
  });

  const [lastQuestionId, setLastQuestionId] = useState<string | null>(() => {
    try {
      return window.localStorage.getItem(LAST_QUESTION_KEY);
    } catch {
      return null;
    }
  });

  const [filter, setFilter] = useState<QuestionFilter>({
    paperId: 'gasal-25-26',
    subCpmkId: 'all',
    status: 'all',
    bookmarkedOnly: false,
    query: '',
  });
  const [selectedQuestionId, setSelectedQuestionId] = useState<string>('25-26-q1');

  // Simulation state
  const [isSimulation, setIsSimulation] = useState(false);
  const [simulationPaperId, setSimulationPaperId] =
    useState<ExamPaperId>('gasal-25-26');
  const [simulationSecondsLeft, setSimulationSecondsLeft] = useState<number>(
    DEFAULT_SIMULATION_SECONDS
  );
  const [simulationRunning, setSimulationRunning] = useState<boolean>(false);

  // Sync dark mode class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  }, [isDark]);

  // Persist practice progress to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, serializeProgress(progress));
    } catch {
      // Ignore storage errors
    }
  }, [progress]);

  // Countdown tick during simulation
  useEffect(() => {
    if (!isSimulation || !simulationRunning) return;
    const interval = window.setInterval(() => {
      setSimulationSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(interval);
  }, [isSimulation, simulationRunning]);

  // Support ?autostart=1 to jump directly into practice workspace
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') {
      setActiveTab('practice');
    }
  }, []);

  const recordLastQuestion = (questionId: string) => {
    setSelectedQuestionId(questionId);
    setLastQuestionId(questionId);
    try {
      window.localStorage.setItem(LAST_QUESTION_KEY, questionId);
    } catch {
      // Ignore storage errors
    }
  };

  const handleUpdateStatus = (questionId: string, status: QuestionStatus) => {
    setProgress((prev) => ({
      ...prev,
      [questionId]: {
        status,
        notes: prev[questionId]?.notes ?? '',
        bookmarked: prev[questionId]?.bookmarked ?? false,
        updatedAt: Date.now(),
      },
    }));
  };

  const handleToggleBookmark = (questionId: string) => {
    setProgress((prev) => ({
      ...prev,
      [questionId]: {
        status: prev[questionId]?.status ?? 'unstarted',
        notes: prev[questionId]?.notes ?? '',
        bookmarked: !prev[questionId]?.bookmarked,
        updatedAt: Date.now(),
      },
    }));
  };

  const handleUpdateNotes = (questionId: string, notes: string) => {
    setProgress((prev) => ({
      ...prev,
      [questionId]: {
        status: prev[questionId]?.status ?? 'unstarted',
        notes,
        bookmarked: prev[questionId]?.bookmarked ?? false,
        updatedAt: Date.now(),
      },
    }));
  };

  const handleOpenPaper = (paperId: ExamPaperId, specificQuestionId?: string) => {
    const paper = EXAM_PAPERS.find((p) => p.id === paperId);
    setIsSimulation(false);
    setSimulationRunning(false);
    setFilter({
      paperId,
      subCpmkId: 'all',
      status: 'all',
      bookmarkedOnly: false,
      query: '',
    });
    const targetId = specificQuestionId ?? paper?.questions[0]?.id;
    if (targetId) {
      recordLastQuestion(targetId);
    }
    setActiveTab('practice');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePracticeTopic = (subCpmkId: SubCpmkId) => {
    setIsSimulation(false);
    setSimulationRunning(false);
    const nextFilter: QuestionFilter = {
      paperId: 'all',
      subCpmkId,
      status: 'all',
      bookmarkedOnly: false,
      query: '',
    };
    setFilter(nextFilter);
    const matches = filterQuestions(ALL_QUESTIONS, progress, nextFilter);
    if (matches.length > 0) {
      recordLastQuestion(matches[0].id);
    }
    setActiveTab('practice');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenBookmarked = (specificQuestionId?: string) => {
    setIsSimulation(false);
    setSimulationRunning(false);
    const nextFilter: QuestionFilter = {
      paperId: 'all',
      subCpmkId: 'all',
      status: 'all',
      bookmarkedOnly: true,
      query: '',
    };
    setFilter(nextFilter);
    const bookmarked = getBookmarkedQuestions(progress);
    const targetId = specificQuestionId ?? bookmarked[0]?.id;
    if (targetId) {
      recordLastQuestion(targetId);
    }
    setActiveTab('practice');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartSimulation = (paperId: ExamPaperId) => {
    const paper = EXAM_PAPERS.find((p) => p.id === paperId);
    setSimulationPaperId(paperId);
    setSimulationSecondsLeft(DEFAULT_SIMULATION_SECONDS);
    setIsSimulation(true);
    setSimulationRunning(true);
    if (paper && paper.questions.length > 0) {
      recordLastQuestion(paper.questions[0].id);
    }
    setActiveTab('practice');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleHeaderSimulation = () => {
    if (isSimulation) {
      setIsSimulation(false);
      setSimulationRunning(false);
    } else {
      const targetPaperId =
        filter.paperId !== 'all' ? filter.paperId : 'gasal-25-26';
      handleStartSimulation(targetPaperId);
    }
  };

  const handleChangeFilter = (next: QuestionFilter) => {
    setFilter(next);
    const matches = filterQuestions(ALL_QUESTIONS, progress, next);
    if (matches.length > 0 && !matches.some((q) => q.id === selectedQuestionId)) {
      recordLastQuestion(matches[0].id);
    }
  };

  const handleResetAll = () => {
    setProgress({});
    setLastQuestionId(null);
    try {
      window.localStorage.removeItem(LAST_QUESTION_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#FAFAFA] dark:bg-[#0A0A0A] text-[#0A0A0A] dark:text-[#FAFAFA]">
        <Header
          activeTab={activeTab}
          isSimulation={isSimulation}
          isDark={isDark}
          onSelectTab={(tab) => {
            setActiveTab(tab);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onToggleSimulation={handleToggleHeaderSimulation}
          onToggleTheme={() => setIsDark((prev) => !prev)}
        />

        <div className="flex-1">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={PAGE_TRANSITION}
            >
              {activeTab === 'archive' && (
                <ArchiveView
                  progress={progress}
                  lastQuestionId={lastQuestionId}
                  onOpenPaper={handleOpenPaper}
                  onStartSimulation={handleStartSimulation}
                  onPracticeTopic={handlePracticeTopic}
                  onOpenBookmarked={handleOpenBookmarked}
                />
              )}

              {activeTab === 'practice' && (
                <PracticeWorkspace
                  progress={progress}
                  filter={filter}
                  selectedQuestionId={selectedQuestionId}
                  isSimulation={isSimulation}
                  simulationPaperId={simulationPaperId}
                  simulationSecondsLeft={simulationSecondsLeft}
                  simulationRunning={simulationRunning}
                  onChangeFilter={handleChangeFilter}
                  onSelectQuestion={recordLastQuestion}
                  onUpdateStatus={handleUpdateStatus}
                  onToggleBookmark={handleToggleBookmark}
                  onUpdateNotes={handleUpdateNotes}
                  onToggleSimulationPause={() =>
                    setSimulationRunning((prev) => !prev)
                  }
                  onResetSimulationTimer={() => {
                    setSimulationSecondsLeft(DEFAULT_SIMULATION_SECONDS);
                    setSimulationRunning(true);
                  }}
                  onExitSimulation={() => {
                    setIsSimulation(false);
                    setSimulationRunning(false);
                  }}
                />
              )}

              {activeTab === 'cheatsheet' && <CheatsheetView />}

              {activeTab === 'progress' && (
                <ProgressView
                  progress={progress}
                  onOpenPaper={(paperId) => handleOpenPaper(paperId)}
                  onPracticeTopic={handlePracticeTopic}
                  onOpenBookmarked={() => handleOpenBookmarked()}
                  onResetAll={handleResetAll}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <footer className="border-t border-neutral-200 dark:border-neutral-800 py-6 mt-12">
          <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-neutral-500 dark:text-neutral-400">
            <p className="font-sans text-[11px] font-semibold tracking-[0.12em] text-[#0A0A0A] dark:text-[#FAFAFA]">
              MD HOLY PREP
            </p>
            <p className="font-mono text-[11px]">
              CSGE601010 · UAS Gasal 2021/2022 – 2025/2026
            </p>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
