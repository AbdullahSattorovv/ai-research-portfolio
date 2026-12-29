import { similarity } from './similarity';

test('similarity is symmetric, 1 on the diagonal, and 0 without shared terms', () => {
  const doc = (t) => ({ title: t, description: '', result: '', tags: '' });
  const m = similarity([doc('drift monitoring'), doc('drift detection'), doc('chess agent')]);
  expect(m[0][0]).toBeCloseTo(1);
  expect(m[0][1]).toBeCloseTo(m[1][0]);
  expect(m[0][1]).toBeGreaterThan(0);
  expect(m[0][2]).toBe(0);
});
