import { describe, expect, it } from 'vitest';
import { computeProjection } from './projection';

describe('projection with fictional fixtures', () => {
  it('withholds Hypothetical A below half coverage', () => {
    expect(computeProjection([40, null, null, null], [1, 1, 1, 1])).toBeNull();
  });
  it('computes Hypothetical B with weighted contributions at half coverage', () => {
    const result = computeProjection([40, -20, null, null], [1, 3, 1, 1]);
    expect(result?.value).toBe(-5);
    expect(result?.coverage).toBe(0.5);
    expect(result?.contributions.map(c => c.contribution)).toEqual([10, -15]);
  });
  it('excludes fictional conflicting evidence and requires calibration', () => {
    expect(computeProjection([40, { conflicting: true }, -20, null], [1, 100, 3, 1])?.value).toBe(-5);
    expect(computeProjection([40, 30, -20, null], null)).toBeNull();
    expect(computeProjection([{ conflicting: true }, 40, null, null], [1, 1, 1, 1])).toBeNull();
  });
});
