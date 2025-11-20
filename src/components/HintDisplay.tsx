"use client"

import React from 'react';
import { Button } from '@/components/ui/button';
import { Lock, Unlock } from 'lucide-react';
import { Character } from '@/lib/types';

interface HintDisplayProps {
    hints: Character['hints'];
    revealedHints: boolean[]; // [hint1, hint2, hint3]
    onReveal: (index: number) => void;
    disabled?: boolean;
}

export function HintDisplay({ hints, revealedHints, onReveal, disabled }: HintDisplayProps) {
    const hintLabels = [
        { label: "Hair/Eye Color", value: hints.hairColor },
        { label: "Genre", value: hints.genre },
        { label: "Studio/Title", value: hints.studioOrTitle },
    ];

    return (
        <div className="grid grid-cols-3 gap-2 mb-4">
            {hintLabels.map((hint, idx) => (
                <Button
                    key={idx}
                    variant={revealedHints[idx] ? "secondary" : "outline"}
                    className={`h-auto flex flex-col items-center justify-center p-2 text-xs ${revealedHints[idx]
                            ? "bg-slate-700 text-slate-200 border-slate-600"
                            : "bg-slate-800 text-slate-400 border-slate-700 hover:bg-slate-700 hover:text-slate-200"
                        }`}
                    onClick={() => !revealedHints[idx] && !disabled && onReveal(idx)}
                    disabled={revealedHints[idx] || disabled}
                >
                    {revealedHints[idx] ? (
                        <>
                            <span className="font-bold mb-1 text-purple-400">{hint.label}</span>
                            <span className="text-center leading-tight">{hint.value}</span>
                        </>
                    ) : (
                        <>
                            <Lock className="w-4 h-4 mb-1" />
                            <span>Hint {idx + 1}</span>
                        </>
                    )}
                </Button>
            ))}
        </div>
    );
}
