import Link from 'next/link';
import SearchBar from './SearchBar';

export default function Navbar() {
    return (
        <nav className="sticky top-0 z-50 w-full glass">
            <div className="container mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
                <Link href="/" className="text-xl sm:text-2xl font-bold tracking-tighter bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent hover:opacity-80 transition-opacity shrink-0">
                    Soundscape.
                </Link>

                <div className="hidden md:block flex-grow max-w-md mx-4">
                    <SearchBar />
                </div>

                <div className="flex gap-4 sm:gap-6 text-sm font-medium shrink-0">
                    <Link href="/artists" className="text-zinc-300 hover:text-white transition-colors">Artists</Link>
                    <Link href="/venues" className="text-zinc-300 hover:text-white transition-colors">Venues</Link>
                    <Link href="/events" className="text-zinc-300 hover:text-white transition-colors">Events</Link>
                </div>
            </div>
            {/* Mobile Search Bar - shown below nav items on very small screens */}
            <div className="md:hidden px-4 pb-3 border-t border-white/5 pt-3">
                <SearchBar />
            </div>
        </nav>
    );
}
