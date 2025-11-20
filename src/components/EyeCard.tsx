"use client"

import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { ZoomIn } from 'lucide-react';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';

interface EyeCardProps {
    imageUrl: string;
    fullImageUrl?: string;
    isRevealed: boolean;
}

export function EyeCard({ imageUrl, fullImageUrl, isRevealed }: EyeCardProps) {
    const [isOpen, setIsOpen] = useState(false);

    const displayImage = isRevealed && fullImageUrl ? fullImageUrl : imageUrl;

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <Card className="bg-slate-800 border-slate-700 overflow-hidden mb-6 shadow-lg shadow-purple-900/20">
                <CardContent className="p-0 relative aspect-video bg-black flex items-center justify-center group cursor-pointer" onClick={() => setIsOpen(true)}>
                    <img
                        src={displayImage}
                        alt="Character Eye"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                        <ZoomIn className="text-white w-8 h-8 drop-shadow-lg" />
                    </div>
                </CardContent>
            </Card>

            <DialogContent className="max-w-3xl bg-slate-900 border-slate-700 p-0 overflow-hidden">
                <img
                    src={displayImage}
                    alt="Zoomed View"
                    className="w-full h-auto"
                />
            </DialogContent>
        </Dialog>
    );
}
