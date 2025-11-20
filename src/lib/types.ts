export interface Character {
  id: string;
  name: string;
  anime: string;
  imageUrl: string; // URL to the eye image
  fullImageUrl?: string; // URL to the full character image (for results)
  hints: {
    hairColor: string;
    genre: string;
    studioOrTitle: string;
  };
}

export interface DailyChallenge {
  date: string; // YYYY-MM-DD
  characters: Character[];
}

export interface GameState {
  currentQuestionIndex: number; // 0-4
  lives: number; // Starts at 3 or 5
  score: number;
  history: {
    characterId: string;
    isCorrect: boolean;
    attempts: number;
    usedHints: boolean[]; // [hint1, hint2, hint3]
  }[];
  isGameOver: boolean;
  isWon: boolean;
}

export interface UserStats {
  gamesPlayed: number;
  gamesWon: number;
  currentStreak: number;
  maxStreak: number;
  winDistribution: number[]; // e.g., [0, 2, 5, 3, 1] wins with 1, 2, 3, 4, 5 lives left
  lastPlayedDate: string;
}
