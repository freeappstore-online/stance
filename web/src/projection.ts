export type ProjectionScore = number | null | { conflicting: true };
export type Projection = { value: number; coverage: number; contributions: { axis: number; score: number; weight: number; contribution: number }[] };

// Calibration weights must be positive and supplied for every axis; null means no calibration.
export function computeProjection(scores: readonly ProjectionScore[], weights: readonly number[] | null): Projection | null {
  if (!weights || scores.length === 0 || weights.length !== scores.length || weights.some(w => !Number.isFinite(w) || w <= 0)) return null;
  const included = scores.flatMap((score, axis) => typeof score === 'number' && Number.isFinite(score) ? [{ axis, score, weight: weights[axis] }] : []);
  const coverage = included.length / scores.length;
  if (coverage < 0.5) return null;
  const totalWeight = included.reduce((sum, item) => sum + item.weight, 0);
  const contributions = included.map(item => ({ ...item, contribution: item.score * item.weight / totalWeight }));
  return { value: contributions.reduce((sum, item) => sum + item.contribution, 0), coverage, contributions };
}
