"use client"

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Share2, Check, X } from 'lucide-react';
import { Character, GameState } from '@/lib/types';

interface ResultModalProps {
    isOpen: boolean;
    gameState: GameState;
    characters: Character[];
    onClose: () => void;
}

export function ResultModal({ isOpen, gameState, characters, onClose }: ResultModalProps) {
    const [copied, setCopied] = useState(false);

    const handleShare = () => {
        const score = gameState.score;
        const icons = gameState.history.map(h => h.isCorrect ? '✅' : '❌').join(' ');
        const text = `AnimeEyes Daily ${score}pts\n👁️ ${icons}\nhttps://anime-eyes.com`;

        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="bg-slate-900 border-slate-700 text-white max-w-md">
                <DialogHeader>
                    <DialogTitle className="text-2xl font-bold text-center">
                        {gameState.isWon ? "Challenge Complete!" : "Game Over"}
                    </DialogTitle>
                </DialogHeader>

                <div className="text-center py-4">
                    <div className="text-4xl font-bold text-purple-400 mb-2">{gameState.score}</div>
                    <div className="text-sm text-slate-400 uppercase tracking-wider">Total Score</div>
                </div>

                <div className="space-y-4">
                    {gameState.history.map((entry, idx) => {
                        const char = characters.find(c => c.id === entry.characterId);
                        if (!char) return null;
                        return (
                            <div key={idx} className="flex items-center gap-3 bg-slate-800 p-2 rounded-lg">
                                <div className="w-12 h-12 rounded overflow-hidden relative">
                                    <img src={char.fullImageUrl || char.imageUrl} alt={char.name} className="object-cover w-full h-full" />
                                    <div className={`absolute inset-0 flex items-center justify-center bg-black/30 ${entry.isCorrect ? 'text-green-400' : 'text-red-400'}`}>
                                        {entry.isCorrect ? <Check size={20} /> : <X size={20} />}
                                    </div>
                                </div>
                                <div className="flex-1 text-left">
                                    <div className="font-bold text-sm">{char.name}</div>
                                    <div className="text-xs text-slate-400">{char.anime}</div>
                                </div>
                                <div className="text-xs text-slate-500">
                                    {entry.attempts} tries
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div className="mt-6 flex gap-3">
                    <Button
                        onClick={handleShare}
                        className={`flex-1 ${copied ? 'bg-green-600' : 'bg-purple-600 hover:bg-purple-700'}`}
                    >
                        {copied ? <span className="flex items-center gap-2"><Check size={16} /> Copied!</span> : <span className="flex items-center gap-2"><Share2 size={16} /> Share Result</span>}
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
}
