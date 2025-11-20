import { GameInterface } from '@/components/GameInterface';
import { getDailyCharacters } from '@/lib/game-logic';

export default function DailyPage() {
    // In a real app, we'd get the date from the server or a robust time utility
    // For MVP, client-side date is acceptable or we can use a server component to get it
    const today = new Date().toISOString().split('T')[0];
    const dailyCharacters = getDailyCharacters(today);

    return (
        <div className="min-h-screen bg-slate-950 text-white">
            <div className="p-4 border-b border-slate-800 flex justify-between items-center">
                <h1 className="font-bold text-xl tracking-tight">Daily Challenge</h1>
                <div className="text-sm text-slate-400">{today}</div>
            </div>

            <GameInterface
                dailyCharacters={dailyCharacters}
                date={today}
            />
        </div>
    );
}
