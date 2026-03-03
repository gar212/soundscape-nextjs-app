"use client";

import { useState, useEffect, useRef } from "react";
import { searchSanity } from "@/app/actions";
import Link from "next/link";
import { SanityDocument } from "next-sanity";
import { urlFor } from "@/sanity/image";

export default function SearchBar() {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState<{ artists: SanityDocument[], events: SanityDocument[], venues: SanityDocument[] } | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const wrapperRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    useEffect(() => {
        const fetchResults = async () => {
            if (query.trim().length < 2) {
                setResults(null);
                setIsOpen(false);
                return;
            }

            setIsLoading(true);
            setIsOpen(true);
            try {
                const data = await searchSanity(query);
                setResults(data);
            } catch (error) {
                console.error("Search failed:", error);
            } finally {
                setIsLoading(false);
            }
        };

        const debounceTimer = setTimeout(fetchResults, 300);
        return () => clearTimeout(debounceTimer);
    }, [query]);

    // Handle close and clear
    const handleSelect = () => {
        setIsOpen(false);
        setQuery("");
    };

    return (
        <div className="relative w-full max-w-none md:max-w-sm" ref={wrapperRef}>
            <div className="relative">
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search artists, events..."
                    className="w-full bg-black/40 border border-white/10 rounded-full px-5 py-2 text-sm text-white focus:outline-none focus:border-pink-500/50 focus:bg-black/60 transition-all placeholder:text-zinc-500"
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 flex items-center">
                    {isLoading ? (
                        <div className="w-4 h-4 border-2 border-zinc-500 border-t-pink-500 rounded-full animate-spin"></div>
                    ) : (
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                    )}
                </div>
            </div>

            {isOpen && results && (query.trim().length >= 2) && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-[#09090b] border border-white/10 rounded-2xl shadow-2xl overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="max-h-[60vh] overflow-y-auto">

                        {/* Artists */}
                        {results.artists.length > 0 && (
                            <div className="p-3 border-b border-white/5 mx-2">
                                <div className="text-xs font-bold tracking-widest uppercase text-pink-500 mb-3 px-2">Artists</div>
                                {results.artists.map(artist => (
                                    <Link key={artist._id} href={`/artists/${artist.slug}`} onClick={handleSelect} className="flex items-center gap-3 p-2 rounded-xl hover:bg-white/5 transition-colors">
                                        <div className="w-8 h-8 rounded-full bg-zinc-800 overflow-hidden shrink-0 border border-white/10">
                                            {artist.photo?.asset ? (
                                                <img src={urlFor(artist.photo).width(32).height(32).url()} alt={artist.name} className="w-full h-full object-cover" />
                                            ) : null}
                                        </div>
                                        <span className="text-sm font-medium text-white truncate">{artist.name}</span>
                                    </Link>
                                ))}
                            </div>
                        )}

                        {/* Events */}
                        {results.events.length > 0 && (
                            <div className="p-3 border-b border-white/5 mx-2">
                                <div className="text-xs font-bold tracking-widest uppercase text-pink-500 mb-3 px-2">Events</div>
                                {results.events.map(event => (
                                    <Link key={event._id} href={`/events/${event.slug}`} onClick={handleSelect} className="flex items-center gap-3 p-2 rounded-xl hover:bg-white/5 transition-colors">
                                        <div className="w-8 h-8 rounded-sm bg-zinc-800 overflow-hidden shrink-0 border border-white/10">
                                            {event.image?.asset ? (
                                                <img src={urlFor(event.image).width(32).height(32).url()} alt={event.name} className="w-full h-full object-cover" />
                                            ) : null}
                                        </div>
                                        <span className="text-sm font-medium text-white truncate">{event.name}</span>
                                    </Link>
                                ))}
                            </div>
                        )}

                        {/* Venues */}
                        {results.venues.length > 0 && (
                            <div className="p-3 mx-2 mb-2">
                                <div className="text-xs font-bold tracking-widest uppercase text-pink-500 mb-3 px-2">Venues</div>
                                {results.venues.map(venue => (
                                    <Link key={venue._id} href={`/venues/${venue._id}`} onClick={handleSelect} className="flex items-center gap-3 p-2 rounded-xl hover:bg-white/5 transition-colors">
                                        <div className="w-8 h-8 rounded-sm bg-black border border-white/10 flex items-center justify-center shrink-0">
                                            <svg className="w-4 h-4 text-zinc-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path></svg>
                                        </div>
                                        <div className="flex flex-col truncate">
                                            <span className="text-sm font-medium text-white truncate">{venue.name}</span>
                                            {venue.city && <span className="text-xs text-zinc-500 truncate">{venue.city}</span>}
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        )}

                        {/* Empty State */}
                        {(results.artists.length === 0 && results.events.length === 0 && results.venues.length === 0) && (
                            <div className="p-8 text-center text-zinc-500 text-sm">
                                No results found for "{query}"
                            </div>
                        )}

                    </div>
                </div>
            )}
        </div>
    );
}
