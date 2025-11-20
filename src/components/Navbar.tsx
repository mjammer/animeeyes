import Link from "next/link";
import { Eye, Calendar, History, Info, Film, Trophy } from "lucide-react";

export function Navbar() {
    return (
        <nav className="bg-[#1a1a2e] text-white border-b-4 border-[#e94560] shadow-lg">
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between h-16">
                    {/* Logo / Brand */}
                    <Link href="/" className="flex items-center gap-2 group">
                        <div className="relative">
                            <Eye className="w-8 h-8 text-[#e94560] group-hover:text-[#ff6b81] transition-colors" />
                            <div className="absolute -top-1 -right-1 w-3 h-3 bg-[#0f3460] rounded-full border-2 border-[#e94560]" />
                        </div>
                        <div className="flex flex-col">
                            <span className="font-bold text-xl leading-none tracking-wider text-[#e94560] group-hover:text-[#ff6b81] transition-colors">
                                ANIME
                            </span>
                            <span className="text-xs font-bold tracking-widest text-[#16213e] bg-[#e94560] px-1 rounded-sm group-hover:bg-[#ff6b81] transition-colors">
                                EYES
                            </span>
                        </div>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-8">
                        <NavLink href="/" icon={<Eye className="w-5 h-5" />} label="Today's Character" />
                        <NavLink href="/challenge" icon={<Trophy className="w-5 h-5" />} label="Endless Mode" />
                        <NavLink href="/past" icon={<Calendar className="w-5 h-5" />} label="Past Characters" />
                        <NavLink href="/stats" icon={<History className="w-5 h-5" />} label="Stats & History" />
                        <NavLink href="/about" icon={<Info className="w-5 h-5" />} label="About & Policies" />
                    </div>

                    {/* Mobile Menu Button (Placeholder for now) */}
                    <div className="md:hidden">
                        <button className="p-2 rounded-md hover:bg-[#16213e] transition-colors">
                            <svg
                                className="w-6 h-6 text-[#e94560]"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M4 6h16M4 12h16M4 18h16"
                                />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
}

function NavLink({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
    return (
        <Link
            href={href}
            className="flex items-center gap-2 text-gray-300 hover:text-[#e94560] transition-all duration-300 font-medium group"
        >
            <span className="group-hover:scale-110 transition-transform duration-300">{icon}</span>
            <span>{label}</span>
        </Link>
    );
}
