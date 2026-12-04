/// <reference types="bun" />

import { describe, expect, test } from 'bun:test';

import { OVERDRAG_LIMIT, rubberBand } from '../web/dom';

describe('rubberBand', () => {
  test('follows at 0.55 at first', () => {
    expect(rubberBand(1, 1000)).toBeCloseTo(0.55, 2);
  });

  test('lifts as far as a native iOS sheet', () => {
    // UISheetPresentationController lifted 68.5 to 70.5 pt for a 350 pt drag.
    const lift = rubberBand(350, OVERDRAG_LIMIT);
    expect(lift).toBeGreaterThan(65);
    expect(lift).toBeLessThan(75);
  });

  test('never reaches its limit', () => {
    expect(rubberBand(1e6, 400)).toBeLessThan(400);
  });

  test('does not move a sheet with no room above its detent', () => {
    expect(rubberBand(100, 0)).toBe(0);
  });
});
