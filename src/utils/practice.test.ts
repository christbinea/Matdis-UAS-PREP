import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ALL_QUESTIONS,
  EXAM_PAPERS,
  SET_IDENTITIES_APPENDIX,
  SUB_CPMK_LIST,
} from '../data/exams';
import {
  computeOverallStats,
  computePaperStats,
  computeSubCpmkStats,
  filterQuestions,
  formatCountdown,
  getBookmarkedQuestions,
  isQuestionBookmarked,
  parseProgress,
  serializeProgress,
} from './practice';

test('dataset integrity: all four UAS papers have exact counts and official points', () => {
  assert.equal(EXAM_PAPERS.length, 4);

  const expected = [
    { id: 'gasal-25-26', count: 7, points: 100 },
    { id: 'gasal-24-25', count: 7, points: 100 },
    { id: 'gasal-23-24', count: 9, points: 100 },
    { id: 'gasal-21-22', count: 9, points: 0 },
  ];

  for (const exp of expected) {
    const paper = EXAM_PAPERS.find((p) => p.id === exp.id);
    assert.ok(paper, `Missing paper ${exp.id}`);
    assert.equal(paper.questions.length, exp.count);
    assert.equal(paper.totalQuestions, exp.count);
    const pointSum = paper.questions.reduce((acc, q) => acc + q.points, 0);
    assert.equal(pointSum, exp.points);
    assert.equal(paper.totalPoints, exp.points);
  }

  assert.equal(ALL_QUESTIONS.length, 32);
  assert.equal(SUB_CPMK_LIST.length, 7);
  assert.equal(SET_IDENTITIES_APPENDIX.length, 12);
});

test('filterQuestions filters accurately by paper, Sub-CPMK, status, bookmarkedOnly, and keyword', () => {
  const progress = {
    '25-26-q1': { status: 'done' as const, notes: 'Selesai', bookmarked: true },
    '24-25-q3': { status: 'review' as const, notes: 'Perlu cek induksi', bookmarked: false },
    '21-22-q9': { status: 'unstarted' as const, notes: '', bookmarked: true },
  };

  const only2122 = filterQuestions(ALL_QUESTIONS, progress, {
    paperId: 'gasal-21-22',
    subCpmkId: 'all',
    status: 'all',
    bookmarkedOnly: false,
    query: '',
  });
  assert.equal(only2122.length, 9);

  const onlyBinomial = filterQuestions(ALL_QUESTIONS, progress, {
    paperId: 'all',
    subCpmkId: 'sub-cpmk-15',
    status: 'all',
    bookmarkedOnly: false,
    query: '',
  });
  assert.equal(onlyBinomial.length, 3);

  const onlyBookmarked = filterQuestions(ALL_QUESTIONS, progress, {
    paperId: 'all',
    subCpmkId: 'all',
    status: 'all',
    bookmarkedOnly: true,
    query: '',
  });
  assert.equal(onlyBookmarked.length, 2);
  assert.equal(isQuestionBookmarked(progress, '25-26-q1'), true);
  assert.equal(getBookmarkedQuestions(progress).length, 2);

  const keywordMatch = filterQuestions(ALL_QUESTIONS, progress, {
    paperId: 'all',
    subCpmkId: 'all',
    status: 'all',
    bookmarkedOnly: false,
    query: 'riddiculus',
  });
  assert.equal(keywordMatch.length, 1);
  assert.equal(keywordMatch[0].id, '21-22-q9');
});

test('computeOverallStats, computePaperStats, and computeSubCpmkStats aggregate bookmarks and unweighted papers', () => {
  const progress = {
    '25-26-q1': { status: 'done' as const, notes: '', bookmarked: true },
    '25-26-q3': { status: 'review' as const, notes: '', bookmarked: true },
    '21-22-q1': { status: 'done' as const, notes: '', bookmarked: false },
  };

  const overall = computeOverallStats(progress);
  assert.equal(overall.totalQuestions, 32);
  assert.equal(overall.doneQuestions, 2);
  assert.equal(overall.reviewQuestions, 1);
  assert.equal(overall.bookmarkedQuestions, 2);
  assert.equal(overall.totalPoints, 300);
  assert.equal(overall.donePoints, 15);
  assert.equal(overall.completionRate, Math.round((2 / 32) * 100));

  const paperStats = computePaperStats(progress);
  const p2526 = paperStats.find((p) => p.paperId === 'gasal-25-26');
  assert.ok(p2526);
  assert.equal(p2526.donePoints, 15);
  assert.equal(p2526.bookmarkedQuestions, 2);

  const p2122 = paperStats.find((p) => p.paperId === 'gasal-21-22');
  assert.ok(p2122);
  assert.equal(p2122.doneQuestions, 1);
  assert.equal(p2122.completionRate, Math.round((1 / 9) * 100));

  const topicStats = computeSubCpmkStats(progress);
  const cpmk9 = topicStats.find((t) => t.id === 'sub-cpmk-9');
  assert.ok(cpmk9);
  assert.equal(cpmk9.doneQuestions, 2);
  assert.equal(cpmk9.totalQuestions, 6);
});

test('formatCountdown handles hours, minutes, seconds, and negative clamps', () => {
  assert.equal(formatCountdown(9000), '02:30:00');
  assert.equal(formatCountdown(3661), '01:01:01');
  assert.equal(formatCountdown(0), '00:00:00');
  assert.equal(formatCountdown(-42), '00:00:00');
});

test('progress serialization preserves bookmarked state and handles invalid inputs defensively', () => {
  const original = {
    '25-26-q1': {
      status: 'done' as const,
      notes: 'A - (A - B) = A ∩ B',
      bookmarked: true,
      updatedAt: 1700000000,
    },
  };
  const parsed = parseProgress(serializeProgress(original));
  assert.deepEqual(parsed, original);
  assert.deepEqual(parseProgress(null), {});
  assert.deepEqual(parseProgress('not-json'), {});
  assert.deepEqual(parseProgress('[]'), {});
});
