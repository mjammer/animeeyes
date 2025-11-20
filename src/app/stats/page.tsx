import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

export default function StatsPage() {
    return (
        <div className="min-h-screen bg-slate-950 text-white p-4">
            <div className="mb-8">
                <Link href="/">
                    <Button variant="ghost" className="pl-0 text-slate-400 hover:text-white">
                        <ArrowLeft className="mr-2 w-4 h-4" /> Back
                    </Button>
                </Link>
            </div>

            <h1 className="text-3xl font-bold mb-8">Statistics</h1>

            <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 text-center">
                    <div className="text-4xl font-bold mb-2">0</div>
                    <div className="text-sm text-slate-400 uppercase tracking-wider">Played</div>
                </div>
                <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 text-center">
                    <div className="text-4xl font-bold mb-2">0%</div>
                    <div className="text-sm text-slate-400 uppercase tracking-wider">Win Rate</div>
                </div>
                <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 text-center">
                    <div className="text-4xl font-bold mb-2">0</div>
                    <div className="text-sm text-slate-400 uppercase tracking-wider">Current Streak</div>
                </div>
                <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 text-center">
                    <div className="text-4xl font-bold mb-2">0</div>
                    <div className="text-sm text-slate-400 uppercase tracking-wider">Max Streak</div>
                </div>
            </div>

            <div className="text-center text-slate-500 text-sm">
                Stats are stored locally on your device.
            </div>
        </div>
    );
}
