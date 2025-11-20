import React from 'react';
import { Trophy, Info, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Header() {
  return (
    <header className="flex items-center justify-between px-4 py-3 bg-slate-900 border-b border-slate-800 text-white">
      <div className="flex items-center gap-2">
        <span className="text-xl font-bold bg-gradient-to-r from-green-400 to-blue-500 text-transparent bg-clip-text">
          AnimeEyes
        </span>
      </div>
      <nav className="flex items-center gap-1">
        <Button variant="ghost" size="icon" className="text-slate-300 hover:text-white hover:bg-slate-800">
           <Calendar className="h-5 w-5" />
        </Button>
        <Button variant="ghost" size="icon" className="text-slate-300 hover:text-white hover:bg-slate-800">
           <Trophy className="h-5 w-5" />
        </Button>
        <Button variant="ghost" size="icon" className="text-slate-300 hover:text-white hover:bg-slate-800">
           <Info className="h-5 w-5" />
        </Button>
      </nav>
    </header>
  );
}
