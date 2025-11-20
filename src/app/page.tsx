import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Eye, Trophy, BarChart3 } from 'lucide-react';

export default function Home() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4 space-y-8">
            <div className="text-center space-y-2">
                <h1 className="text-6xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600 drop-shadow-lg">
                    ANIME EYES
                </h1>
                <p className="text-slate-400 text-lg">Guess the character from their eyes</p>
            </div>

            <div className="grid gap-4 w-full max-w-md">
                <Link href="/daily" className="w-full">
                    <Button className="w-full h-20 text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 border-0 shadow-lg shadow-indigo-900/20 transition-all hover:scale-105">
                        <Eye className="mr-3 w-8 h-8" />
                        Daily Challenge
                    </Button>
                </Link>

                <Link href="/challenge" className="w-full">
                    <Button variant="outline" className="w-full h-16 text-lg bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700 hover:text-white transition-all">
                        <Trophy className="mr-3 w-6 h-6 text-yellow-500" />
                        Endless Mode
                    </Button>
                </Link>

                <Link href="/stats" className="w-full">
                    <Button variant="ghost" className="w-full text-slate-400 hover:text-slate-200">
                        <BarChart3 className="mr-2 w-5 h-5" />
                        View Stats
                    </Button>
                </Link>
            </div>

            <div className="text-xs text-slate-600 mt-12">
                New puzzles every day at midnight
            </div>
        </div>
    );
}
