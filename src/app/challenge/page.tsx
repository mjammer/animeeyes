"use client"

import { GameInterface } from '@/components/GameInterface';
import { CHARACTERS } from '@/lib/data';
import { useMemo } from 'react';

export default function ChallengePage() {
    // For endless mode, we just shuffle all characters
    // In a real app, we'd fetch a random set or have infinite scrolling logic
    const randomCharacters = useMemo(() => {
        return [...CHARACTERS].sort(() => Math.random() - 0.5).slice(0, 10);
    }, []);

    return (
        <div className="min-h-screen bg-slate-950 text-white">
            <div className="p-4 border-b border-slate-800 flex justify-between items-center">
                <h1 className="font-bold text-xl tracking-tight text-yellow-500">Endless Mode</h1>
                <div className="text-sm text-slate-400">10 Rounds</div>
            </div>

            <GameInterface
                dailyCharacters={randomCharacters}
                date="challenge-mode" // Special ID for storage if we want to save it
            />
        </div>
    );
}
