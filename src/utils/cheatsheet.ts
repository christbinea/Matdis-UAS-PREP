import type { CheatsheetChapter, CheatsheetItem } from '../types/cheatsheet';

export interface FilteredCheatsheetChapter extends CheatsheetChapter {
  matchedItemIds: string[];
}

function itemMatchesQuery(item: CheatsheetItem, normalized: string): boolean {
  const parts: string[] = [
    item.title,
    item.formulaPreview,
    item.summary,
    item.caution ?? '',
  ];

  if (item.table) {
    parts.push(...item.table.headers);
    for (const row of item.table.rows) {
      parts.push(...row);
    }
  }

  if (item.steps) {
    for (const step of item.steps) {
      parts.push(step.badge ?? '', step.title, step.preview ?? '', step.body);
      if (step.table) {
        parts.push(...step.table.headers);
        for (const row of step.table.rows) {
          parts.push(...row);
        }
      }
    }
  }

  return parts.join(' ').toLowerCase().includes(normalized);
}

export function filterCheatsheetChapters(
  chapters: CheatsheetChapter[],
  query: string
): FilteredCheatsheetChapter[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return chapters.map((chapter) => ({
      ...chapter,
      matchedItemIds: chapter.items.map((item) => item.id),
    }));
  }

  const results: FilteredCheatsheetChapter[] = [];

  for (const chapter of chapters) {
    const chapterHeaderMatches = [
      chapter.number,
      chapter.title,
      chapter.englishTitle,
      chapter.tagline,
    ]
      .join(' ')
      .toLowerCase()
      .includes(normalized);

    const matchingItems = chapter.items.filter((item) =>
      itemMatchesQuery(item, normalized)
    );

    if (matchingItems.length > 0) {
      results.push({
        ...chapter,
        items: matchingItems,
        matchedItemIds: matchingItems.map((i) => i.id),
      });
    } else if (chapterHeaderMatches) {
      results.push({
        ...chapter,
        matchedItemIds: chapter.items.map((i) => i.id),
      });
    }
  }

  return results;
}
