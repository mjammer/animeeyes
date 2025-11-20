"use client"

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Character, GameState } from '@/lib/types';
import { CharacterCombobox } from './CharacterCombobox';
import { EyeCard } from './EyeCard';
import { HintDisplay } from './HintDisplay';
import { ResultModal } from './ResultModal';
import { CHARACTERS } from '@/lib/data';
import { calculateScore, INITIAL_GAME_STATE } from '@/lib/game-logic';
import { Heart, AlertCircle } from 'lucide-react';

interface GameInterfaceProps {
  dailyCharacters: Character[];
  date: string;
}

export function GameInterface({ dailyCharacters, date }: GameInterfaceProps) {
  // Initialize state
  const [gameState, setGameState] = useState<GameState>(INITIAL_GAME_STATE);
  const [showResult, setShowResult] = useState(false);

  // New state for Submit flow
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(null);
  const [attemptsLeft, setAttemptsLeft] = useState(3);
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);
  const [isRoundOver, setIsRoundOver] = useState(false); // True if guessed correctly or ran out of attempts

  // Current character
  const currentCharacter = dailyCharacters[gameState.currentQuestionIndex];
  const currentHistory = gameState.history[gameState.currentQuestionIndex] || {
    characterId: currentCharacter.id,
    isCorrect: false,
    attempts: 0,
    usedHints: [false, false, false]
  };

  // Reset round state when question changes
  useEffect(() => {
    setSelectedCharacter(null);
    setAttemptsLeft(3);
    setFeedbackMessage(null);
    setIsRoundOver(false);
  }, [gameState.currentQuestionIndex]);

  const handleSubmit = () => {
    if (!selectedCharacter || isRoundOver) return;

    const isCorrect = selectedCharacter.id === currentCharacter.id;

    // Update history
    const newHistory = [...gameState.history];
    if (!newHistory[gameState.currentQuestionIndex]) {
      newHistory[gameState.currentQuestionIndex] = {
        characterId: currentCharacter.id,
        isCorrect: false,
        attempts: 0,
        usedHints: [false, false, false]
      };
    }
    newHistory[gameState.currentQuestionIndex].attempts += 1;

    if (isCorrect) {
      // Correct guess
      newHistory[gameState.currentQuestionIndex].isCorrect = true;
      setFeedbackMessage("Correct!");
      setIsRoundOver(true);

      const newScore = gameState.score + calculateScore(60, currentHistory.usedHints.filter(h => h).length, 0);

      setGameState({
        ...gameState,
        score: newScore,
        history: newHistory
      });
    } else {
      // Wrong guess
      const newAttempts = attemptsLeft - 1;
      setAttemptsLeft(newAttempts);

      if (newAttempts <= 0) {
        // Failed this round
        setFeedbackMessage(`Out of attempts! It was ${currentCharacter.name}.`);
        setIsRoundOver(true);
        newHistory[gameState.currentQuestionIndex].isCorrect = false;
        setGameState({
          ...gameState,
          history: newHistory
        });
      } else {
        // Try again
        setFeedbackMessage("Wrong answer, try again!");
        setGameState({
          ...gameState,
          history: newHistory
        });
      }
    }
  };

  const handleNext = () => {
    if (gameState.currentQuestionIndex < dailyCharacters.length - 1) {
      setGameState({
        ...gameState,
        currentQuestionIndex: gameState.currentQuestionIndex + 1
      });
    } else {
      // Game Over
      setGameState({
        ...gameState,
        isGameOver: true,
        isWon: true // Technically finished, "Won" might depend on score but let's say finished = won for now
      });
      setShowResult(true);
    }
  };

  const handleRevealHint = (index: number) => {
    const newHistory = [...gameState.history];
    if (!newHistory[gameState.currentQuestionIndex]) {
      newHistory[gameState.currentQuestionIndex] = {
        characterId: currentCharacter.id,
        isCorrect: false,
        attempts: 0,
        usedHints: [false, false, false]
      };
    }
    newHistory[gameState.currentQuestionIndex].usedHints[index] = true;
    setGameState({
      ...gameState,
      history: newHistory
    });
  };

  // Progress
  const progress = ((gameState.currentQuestionIndex) / dailyCharacters.length) * 100;

  return (
    <div className="max-w-md mx-auto w-full p-4 flex flex-col min-h-[calc(100vh-140px)] justify-center">
      {/* Header Stats */}
      <div className="flex justify-between items-center mb-4 text-slate-200">
        <div className="flex items-center gap-1">
          {/* Replaced Lives with Attempts for current round */}
          <span className={`font-bold text-sm ${attemptsLeft === 1 ? 'text-red-500' : 'text-slate-400'}`}>
            Attempts: {attemptsLeft}/3
          </span>
        </div>
        <div className="text-sm font-mono">
          {gameState.currentQuestionIndex + 1} / {dailyCharacters.length}
        </div>
        <div className="font-bold text-purple-400">
          {gameState.score} pts
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-slate-800 h-2 rounded-full mb-6 overflow-hidden">
        <div className="bg-purple-600 h-full transition-all duration-300" style={{ width: `${progress}%` }} />
      </div>

      {/* Eye Card */}
      <EyeCard
        imageUrl={currentCharacter.imageUrl}
        fullImageUrl={currentCharacter.fullImageUrl}
        isRevealed={false} // Always keep eye image per user request
      />

      {/* Hints */}
      <HintDisplay
        hints={currentCharacter.hints}
        revealedHints={currentHistory.usedHints}
        onReveal={handleRevealHint}
        disabled={isRoundOver || gameState.isGameOver}
      />

      {/* Feedback Area */}
      {feedbackMessage && (
        <div className={`mb-4 p-3 rounded text-center font-bold ${feedbackMessage.includes("Correct") ? "bg-green-900/50 text-green-400" :
          feedbackMessage.includes("Out of attempts") ? "bg-red-900/50 text-red-400" :
            "bg-yellow-900/50 text-yellow-400"
          }`}>
          {feedbackMessage}
        </div>
      )}

      {/* Input Area */}
      {!isRoundOver ? (
        <div className="space-y-4">
          <CharacterCombobox
            characters={CHARACTERS}
            onSelect={setSelectedCharacter}
            disabled={false}
          />
          <div className="flex gap-2">
            <Button
              onClick={handleSubmit}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
              disabled={!selectedCharacter}
            >
              Submit Answer
            </Button>
            <Button
              variant="ghost"
              onClick={() => {
                // Skip = Fail round
                setAttemptsLeft(0);
                setFeedbackMessage(`Skipped!`); // Don't reveal name
                setIsRoundOver(true);

                const newHistory = [...gameState.history];
                if (!newHistory[gameState.currentQuestionIndex]) {
                  newHistory[gameState.currentQuestionIndex] = {
                    characterId: currentCharacter.id,
                    isCorrect: false,
                    attempts: 0,
                    usedHints: [false, false, false]
                  };
                }
                newHistory[gameState.currentQuestionIndex].isCorrect = false;
                setGameState({ ...gameState, history: newHistory });
              }}
              className="text-slate-400 hover:text-slate-200"
            >
              Skip
            </Button>
          </div>
        </div>
      ) : (
        <Button onClick={handleNext} className="w-full bg-purple-600 hover:bg-purple-700 text-white py-6 text-lg">
          {gameState.currentQuestionIndex < dailyCharacters.length - 1 ? 'Next Character' : 'See Results'}
        </Button>
      )}

      {/* Result Modal */}
      <ResultModal
        isOpen={showResult}
        gameState={gameState}
        characters={dailyCharacters}
        onClose={() => setShowResult(false)}
      />
    </div>
  );
}
