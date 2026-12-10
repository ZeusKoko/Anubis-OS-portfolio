import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clampWindowPosition,
  countByCategory,
  filterCredits,
  filterProjects,
  formatDuration,
  getInitialWindowModeFromUrl,
  getSectionTitle,
  nextWindowModeOnAction,
} from './portfolioLogic';
import { PORTFOLIO_PROJECTS, WORK_CREDITS } from '../data/anubisData';

test('formatDuration converts seconds to m:ss', () => {
  assert.equal(formatDuration(0), '0:00');
  assert.equal(formatDuration(65), '1:05');
  assert.equal(formatDuration(164), '2:44');
  assert.equal(formatDuration(-10), '0:00');
});

test('filterProjects matches query and discipline category cleanly', () => {
  const shuga = filterProjects(PORTFOLIO_PROJECTS, 'shuga');
  assert.equal(shuga.length, 1);
  assert.equal(shuga[0].id, 'proj-shuga-mashariki');

  const mike = filterProjects(PORTFOLIO_PROJECTS, 'Mike Afwani');
  assert.equal(mike.length, 1);
  assert.equal(mike[0].id, 'proj-mike-afwani-eng');

  const gamingOnly = filterProjects(PORTFOLIO_PROJECTS, '', 'gaming');
  assert.equal(gamingOnly.length, 3);
  assert.ok(gamingOnly.every((p) => p.category === 'gaming'));

  const emptyResult = filterProjects(PORTFOLIO_PROJECTS, 'nonexistent-xyz');
  assert.equal(emptyResult.length, 0);
});

test('filterCredits finds matching credits case-insensitively', () => {
  const results = filterCredits(WORK_CREDITS, 'musika');
  assert.equal(results.length, 1);
  assert.equal(results[0].id, 'credit-musika');

  const engineer = filterCredits(WORK_CREDITS, 'mike afwani');
  assert.equal(engineer.length, 1);
  assert.equal(engineer[0].id, 'credit-mike-afwani');
});

test('countByCategory tallies all three creative pillars', () => {
  const counts = countByCategory(PORTFOLIO_PROJECTS);
  assert.equal(counts.film, 2);
  assert.equal(counts.gaming, 3);
  assert.equal(counts.music, 2);
});

test('nextWindowModeOnAction transitions Mac window states accurately', () => {
  assert.equal(nextWindowModeOnAction('closed', 'open'), 'open');
  assert.equal(nextWindowModeOnAction('open', 'minimize'), 'minimized');
  assert.equal(nextWindowModeOnAction('minimized', 'dockClick'), 'open');
  assert.equal(nextWindowModeOnAction('open', 'dockClick'), 'minimized');
  assert.equal(nextWindowModeOnAction('open', 'toggleMaximize'), 'maximized');
  assert.equal(nextWindowModeOnAction('maximized', 'toggleMaximize'), 'open');
  assert.equal(nextWindowModeOnAction('maximized', 'close'), 'closed');
});

test('clampWindowPosition keeps window reachable below top macOS menu bar', () => {
  const clampedTop = clampWindowPosition(200, -50, 1440, 900, 1080);
  assert.equal(clampedTop.y, 34);
  assert.equal(clampedTop.x, 200);

  const clampedBottomRight = clampWindowPosition(5000, 5000, 1440, 900, 1080);
  assert.equal(clampedBottomRight.x, 1320);
  assert.equal(clampedBottomRight.y, 790);
});

test('getInitialWindowModeFromUrl respects autostart query parameter', () => {
  assert.equal(getInitialWindowModeFromUrl(''), 'closed');
  assert.equal(getInitialWindowModeFromUrl('?autostart=1'), 'open');
  assert.equal(getSectionTitle('film'), 'Film & Production');
});
