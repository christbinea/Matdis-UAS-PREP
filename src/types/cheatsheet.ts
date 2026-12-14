export interface CheatsheetTable {
  headers: string[];
  rows: string[][];
}

export interface CheatsheetStep {
  id: string;
  /** Optional step number or short marker (e.g. "1", "2", "Contoh", "Tips") */
  badge?: string;
  /** Compact clickable label */
  title: string;
  /** Ultra-short inline preview shown while collapsed */
  preview?: string;
  /** Expanded explanation with KaTeX support */
  body: string;
  /** Optional compact table inside this step */
  table?: CheatsheetTable;
}

export interface CheatsheetItem {
  id: string;
  /** Concept name (Level 1 row title) */
  title: string;
  /** Core formula or 1-line essence visible immediately at Level 1 */
  formulaPreview: string;
  /** Concise core explanation shown when Level 2 is opened */
  summary: string;
  /** Optional key highlight / pitfall note */
  caution?: string;
  /** Optional structured reference table */
  table?: CheatsheetTable;
  /** Optional Level 3 clickable steps / deep-dive disclosures */
  steps?: CheatsheetStep[];
}

export interface CheatsheetChapter {
  id: string;
  number: string;
  title: string;
  englishTitle: string;
  /** Short 1-line overview of topics in this chapter */
  tagline: string;
  items: CheatsheetItem[];
}
