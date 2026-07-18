import { describe, expect, it } from 'vitest';
import { computeRank } from './scoring';

describe('computeRank', () => {
  it('awards S.U.I.T. Legend for a flawless case', () => {
    expect(
      computeRank({ wrongHops: 0, warrantCorrect: true, arrestFirstTap: true }),
    ).toBe('S.U.I.T. Legend');
  });

  it('awards Special Agent for at most one slip', () => {
    expect(
      computeRank({ wrongHops: 1, warrantCorrect: true, arrestFirstTap: true }),
    ).toBe('Special Agent');
    expect(
      computeRank({ wrongHops: 0, warrantCorrect: true, arrestFirstTap: false }),
    ).toBe('Special Agent');
  });

  it('awards Agent when the warrant was right but the chase was messy', () => {
    expect(
      computeRank({ wrongHops: 3, warrantCorrect: true, arrestFirstTap: false }),
    ).toBe('Agent');
  });

  it('awards Rookie when the warrant was wrong', () => {
    expect(
      computeRank({ wrongHops: 0, warrantCorrect: false, arrestFirstTap: true }),
    ).toBe('Rookie');
  });
});
