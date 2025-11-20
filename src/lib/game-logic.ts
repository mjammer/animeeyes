import { Character, GameState } from './types';
import { CHARACTERS } from './data';

// Simple seeded random number generator
function seededRandom(seed: number) {
    const x = Math.sin(seed++) * 10000;
    return x - Math.floor(x);
}

export function getDailyCharacters(dateStr: string): Character[] {
    // Create a seed from the date string (e.g., "2023-10-27")
    const seedString = dateStr.replace(/-/g, '');
    let seed = parseInt(seedString, 10);

    // Shuffle characters using the seed
    const shuffled = [...CHARACTERS].sort(() => 0.5 - seededRandom(seed++));

    // Return the first 5 characters
    return shuffled.slice(0, 5);
}

export function calculateScore(
    timeLeftSeconds: number,
    hintsUsed: number,
    streak: number
): number {
    const baseScore = 100;
    const timeBonus = Math.max(0, timeLeftSeconds); // Simple 1 point per second left
    const hintPenalty = hintsUsed * 20;
    const streakMultiplier = 1 + (streak * 0.1);

    let score = (baseScore + timeBonus - hintPenalty) * streakMultiplier;
    return Math.max(0, Math.floor(score));
}

export const INITIAL_GAME_STATE: GameState = {
    currentQuestionIndex: 0,
    lives: 3,
    score: 0,
    history: [],
    isGameOver: false,
    isWon: false,
};
