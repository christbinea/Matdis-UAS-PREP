import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { ActiveTab } from '../types/exam';
import { EDITORIAL_EASE, TAB_SPRING } from '../utils/motion';

interface HeaderProps {
  activeTab: ActiveTab;
  isSimulation: boolean;
  isDark: boolean;
  onSelectTab: (tab: ActiveTab) => void;
  onToggleSimulation: () => void;
  onToggleTheme: () => void;
}

const NAV_ITEMS: { id: ActiveTab; label: string }[] = [
  { id: 'archive', label: 'Arsip' },
  { id: 'practice', label: 'Latihan' },
  { id: 'cheatsheet', label: 'Cheatsheet' },
  { id: 'progress', label: 'Progres' },
];

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  isSimulation,
  isDark,
  onSelectTab,
  onToggleSimulation,
  onToggleTheme,
}) => {
  return (
    <header className="sticky top-0 z-30 border-b border-neutral-200 dark:border-neutral-800 bg-[#FAFAFA]/95 dark:bg-[#0A0A0A]/95 backdrop-blur-sm transition-colors duration-200">
      <div className="mx-auto flex h-14 max-w-[1160px] items-center justify-between gap-4 md:gap-8 px-4 sm:px-6 lg:px-8">
        {/* Brand Wordmark */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.98 }}
          onClick={() => onSelectTab('archive')}
          className="font-sans text-[13px] font-semibold tracking-[0.12em] text-[#0A0A0A] dark:text-[#FAFAFA] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A0A0A] dark:focus-visible:outline-[#FAFAFA]"
        >
          MD HOLY PREP
        </motion.button>

        {/* Primary Navigation */}
        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-8 text-[13px]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A0A0A] dark:focus-visible:outline-[#FAFAFA] ${
                  isActive
                    ? 'font-medium text-[#0A0A0A] dark:text-[#FAFAFA]'
                    : 'text-neutral-500 hover:text-[#0A0A0A] dark:text-neutral-400 dark:hover:text-[#FAFAFA]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="header-nav-underline"
                    aria-hidden="true"
                    transition={TAB_SPRING}
                    className="absolute inset-x-0 -bottom-[17px] h-[1.5px] bg-[#0A0A0A] dark:bg-[#FAFAFA]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Controls: Primary Action + Icon-only Dark/Light Toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={onToggleSimulation}
            className={`px-3.5 py-1.5 text-xs font-medium tracking-[0.01em] whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A] dark:focus-visible:outline-[#FAFAFA] ${
              isSimulation
                ? 'border border-[#0A0A0A] dark:border-[#FAFAFA] text-[#0A0A0A] dark:text-[#FAFAFA] bg-transparent hover:bg-neutral-100 dark:hover:bg-neutral-900'
                : 'bg-[#0A0A0A] text-[#FAFAFA] hover:bg-neutral-800 dark:bg-[#FAFAFA] dark:text-[#0A0A0A] dark:hover:bg-neutral-200'
            }`}
          >
            {isSimulation ? 'Akhiri Simulasi' : 'Simulasi'}
          </motion.button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            onClick={onToggleTheme}
            aria-label={isDark ? 'Tema terang' : 'Tema gelap'}
            title={isDark ? 'Tema terang' : 'Tema gelap'}
            className="inline-flex h-8 w-8 items-center justify-center border border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-300 hover:border-[#0A0A0A] hover:text-[#0A0A0A] dark:hover:border-[#FAFAFA] dark:hover:text-[#FAFAFA] transition-colors cursor-pointer shrink-0 overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A] dark:focus-visible:outline-[#FAFAFA]"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={isDark ? 'sun' : 'moon'}
                initial={{ opacity: 0, rotate: -60, scale: 0.75 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 60, scale: 0.75 }}
                transition={{ duration: 0.18, ease: EDITORIAL_EASE }}
                className="inline-flex items-center justify-center"
              >
                {isDark ? (
                  <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </motion.span>
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      {/* Mobile compact navigation */}
      <nav
        aria-label="Navigasi seluler"
        className="flex md:hidden items-center justify-between border-t border-neutral-200 dark:border-neutral-800 px-4 h-10 text-xs overflow-x-auto overflow-y-hidden no-scrollbar"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative py-2 px-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                isActive
                  ? 'font-medium text-[#0A0A0A] dark:text-[#FAFAFA]'
                  : 'text-neutral-500 dark:text-neutral-400'
              }`}
            >
              {item.label}
              {isActive && (
                <motion.span
                  layoutId="mobile-nav-underline"
                  aria-hidden="true"
                  transition={TAB_SPRING}
                  className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[#0A0A0A] dark:bg-[#FAFAFA]"
                />
              )}
            </button>
          );
        })}
      </nav>
    </header>
  );
};
