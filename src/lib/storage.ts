import { GameState, UserStats } from './types';

const STORAGE_KEYS = {
  GAME_STATE: 'ae_game_state',
  STATS: 'ae_stats',
  LAST_COMPLETED: 'ae_last_completed'
};

const DEFAULT_STATS: UserStats = {
  gamesPlayed: 0,
  gamesWon: 0,
  currentStreak: 0,
  maxStreak: 0,
  winDistribution: [0, 0, 0, 0, 0],
  lastPlayedDate: ''
};

export function loadGameState(): GameState | null {
  if (typeof window === 'undefined') return null;
  const data = localStorage.getItem(STORAGE_KEYS.GAME_STATE);
  return data ? JSON.parse(data) : null;
}

export function saveGameState(state: GameState) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEYS.GAME_STATE, JSON.stringify(state));
}

export function loadStats(): UserStats {
  if (typeof window === 'undefined') return DEFAULT_STATS;
  const data = localStorage.getItem(STORAGE_KEYS.STATS);
  return data ? JSON.parse(data) : DEFAULT_STATS;
}

export function saveStats(stats: UserStats) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEYS.STATS, JSON.stringify(stats));
}

export function clearGameState() {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(STORAGE_KEYS.GAME_STATE);
}
