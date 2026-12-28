import { describe, it, expect } from 'vitest';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { makeData, reliability, conformal, softmax } from './lib/calibration.js';
import { search } from './lib/search.js';
import { projects } from './projects.js';
import App from './App.jsx';

const calib = makeData(2000, 1);
const test = makeData(2000, 2);

describe('calibration', () => {
  it('softmax sums to one', () => {
    expect(softmax([1, 2, 3]).reduce((a, b) => a + b)).toBeCloseTo(1);
  });
  it('correct temperature lowers calibration error', () => {
    expect(reliability(test, 2.2).ece).toBeLessThan(reliability(test, 1).ece / 2);
  });
  it('conformal sets reach the target coverage within sampling noise', () => {
    expect(conformal(calib, test, 1, 0.1).coverage).toBeGreaterThan(0.875);
  });
});

describe('search and app', () => {
  it('ranks the relevant project first', () => {
    expect(search(projects, 'dataset shift')[0].doc.name).toBe('shiftwatch');
    expect(search(projects, 'zzzz')).toEqual([]);
  });
  it('renders every project', () => {
    const html = renderToString(createElement(App));
    for (const p of projects) expect(html).toContain(p.repo);
  });
});
