import type { CaseResult, Rank } from './types';

export function computeRank(result: CaseResult): Rank {
  if (!result.warrantCorrect) return 'Rookie';
  const flawless = result.wrongHops === 0 && result.arrestFirstTap;
  if (flawless) return 'S.U.I.T. Legend';
  if (result.wrongHops <= 1) return 'Special Agent';
  return 'Agent';
}
