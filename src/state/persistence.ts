import type { Rank } from '../engine/types';

export interface CaseRecord {
  seed: number;
  villainId: string;
  rank: Rank;
  caught: boolean;
  date: string;
}

export interface SaveData {
  casesClosed: number;
  bestRank: Rank | null;
  history: CaseRecord[];
}

const KEY = 'investigators-globe-chase-v1';

const RANK_ORDER: Rank[] = ['Rookie', 'Agent', 'Special Agent', 'S.U.I.T. Legend'];

const EMPTY: SaveData = { casesClosed: 0, bestRank: null, history: [] };

export function loadSave(): SaveData {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return EMPTY;
    return { ...EMPTY, ...(JSON.parse(raw) as SaveData) };
  } catch {
    return EMPTY;
  }
}

export function recordCase(record: CaseRecord): SaveData {
  const save = loadSave();
  if (save.history.some((r) => r.seed === record.seed)) return save;

  const history = [...save.history, record].slice(-50);
  const bestRank = [record.rank, save.bestRank]
    .filter((r): r is Rank => r !== null)
    .sort((a, b) => RANK_ORDER.indexOf(b) - RANK_ORDER.indexOf(a))[0];

  const next: SaveData = {
    casesClosed: save.casesClosed + (record.caught ? 1 : 0),
    bestRank,
    history,
  };
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Private browsing or full storage — the game still works, it just forgets.
  }
  return next;
}
