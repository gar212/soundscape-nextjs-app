"use client";

import { SanityDocument } from 'next-sanity';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function VenueCard({ venue, index = 0 }: { venue: SanityDocument; index?: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="h-full"
        >
            <Link href={`/venues/${venue._id}`} className="group flex flex-col h-full bg-zinc-900 border border-white/5 hover:border-pink-500/30 rounded-[2rem] p-8 transition-all duration-300 relative overflow-hidden">

                {/* Glow effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-tr from-pink-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0" />

                <div className="relative z-10 flex flex-col h-full">
                    <div className="w-16 h-16 rounded-2xl bg-black border border-white/10 flex items-center justify-center text-pink-400 mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300 shadow-xl">
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                    </div>

                    <h2 className="text-3xl font-extrabold text-white mb-2 tracking-tight group-hover:text-pink-400 transition-colors truncate" title={venue.name}>{venue.name}</h2>
                    <div className="text-zinc-400 font-medium mb-8 truncate" title={`${venue.city}${venue.country ? `, ${venue.country}` : ''}`}>
                        {venue.city}{venue.country ? `, ${venue.country}` : ''}
                    </div>

                    <div className="mt-auto">
                        {venue.eventCount > 0 ? (
                            <div>
                                <div className="text-sm font-bold tracking-widest uppercase text-zinc-500 mb-4 flex items-center">
                                    <span className="w-2 h-2 rounded-full bg-green-500 mr-2"></span>
                                    {venue.eventCount} Upcoming Event{venue.eventCount !== 1 ? 's' : ''}
                                </div>
                                <div className="flex flex-col gap-3">
                                    {venue.upcomingEvents?.map((evt: any) => (
                                        <div key={evt._id} className="text-sm text-zinc-300 bg-black/50 p-3 rounded-xl border border-white/5 truncate flex justify-between items-center group-hover:border-white/10 transition-colors">
                                            <span className="truncate pr-4 font-medium">{evt.name}</span>
                                            <span className="text-xs text-zinc-500 shrink-0">
                                                {evt.date ? new Date(evt.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) : 'TBA'}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ) : (
                            <div className="text-sm font-bold tracking-widest uppercase text-zinc-600 mb-4 flex items-center">
                                <span className="w-2 h-2 rounded-full bg-zinc-600 mr-2"></span>
                                No upcoming events
                            </div>
                        )}
                    </div>

                    <div className="mt-8 flex items-center text-sm font-bold tracking-widest uppercase text-purple-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        Venue Details <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                    </div>
                </div>
            </Link>
        </motion.div>
    );
}
