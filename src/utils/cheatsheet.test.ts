import test from 'node:test';
import assert from 'node:assert/strict';
import { CHEATSHEET_CHAPTERS } from '../data/cheatsheet';
import { filterCheatsheetChapters } from './cheatsheet';

test('cheatsheet covers all 5 core Discrete Math 1 chapters with unique IDs', () => {
  assert.equal(CHEATSHEET_CHAPTERS.length, 5);

  const chapterIds = new Set<string>();
  const itemIds = new Set<string>();
  const stepIds = new Set<string>();

  for (const chapter of CHEATSHEET_CHAPTERS) {
    assert.ok(!chapterIds.has(chapter.id), `Duplicate chapter id: ${chapter.id}`);
    chapterIds.add(chapter.id);
    assert.ok(chapter.items.length >= 4, `Chapter ${chapter.id} should have rich concepts`);

    for (const item of chapter.items) {
      assert.ok(!itemIds.has(item.id), `Duplicate item id: ${item.id}`);
      itemIds.add(item.id);
      if (item.steps) {
        for (const step of item.steps) {
          assert.ok(!stepIds.has(step.id), `Duplicate step id: ${step.id}`);
          stepIds.add(step.id);
        }
      }
    }
  }
});

test('filterCheatsheetChapters returns all chapters when query is empty and narrows accurately when searching', () => {
  const all = filterCheatsheetChapters(CHEATSHEET_CHAPTERS, '');
  assert.equal(all.length, 5);

  const starsAndBars = filterCheatsheetChapters(CHEATSHEET_CHAPTERS, 'stars and bars');
  assert.equal(starsAndBars.length, 1);
  assert.equal(starsAndBars[0].id, 'combinatorics');
  assert.equal(starsAndBars[0].items.length, 1);
  assert.equal(starsAndBars[0].items[0].id, 'comb-stars-bars');

  const euclid = filterCheatsheetChapters(CHEATSHEET_CHAPTERS, 'euclid');
  assert.equal(euclid.length, 1);
  assert.equal(euclid[0].id, 'induction');
  assert.equal(euclid[0].items[0].id, 'ind-logic-tools');

  const noMatch = filterCheatsheetChapters(CHEATSHEET_CHAPTERS, 'qwertyxyz123');
  assert.equal(noMatch.length, 0);
});
