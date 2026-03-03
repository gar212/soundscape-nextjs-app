import { client } from '@/sanity/client';
import { VENUE_BY_ID_QUERY, EVENTS_BY_VENUE_QUERY } from '@/sanity/queries';
import EventCard from '@/components/EventCard';
import { SanityDocument } from 'next-sanity';
import { notFound } from 'next/navigation';
import Link from 'next/link';

export default async function VenueDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;

    const venue = await client.fetch<SanityDocument | null>(VENUE_BY_ID_QUERY, { id }, { next: { revalidate: 30 } });

    if (!venue) {
        notFound();
    }

    const events = await client.fetch<SanityDocument[]>(EVENTS_BY_VENUE_QUERY, { id }, { next: { revalidate: 30 } });

    return (
        <div className="min-h-screen pb-32 pt-32 px-6">
            <div className="container mx-auto max-w-6xl">
                <Link href="/venues" className="inline-flex items-center text-zinc-400 hover:text-white transition-colors mb-12 group font-medium bg-zinc-900 px-6 py-3 rounded-full border border-white/5 hover:border-white/20">
                    <span className="mr-2 group-hover:-translate-x-1 transition-transform">←</span> Back to Venues
                </Link>

                <div className="mb-16 pb-16 border-b border-white/10">
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
                        <div className="flex items-center">
                            <div className="w-24 h-24 rounded-3xl bg-black border border-white/10 flex items-center justify-center text-pink-400 mr-8 shadow-2xl relative overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-tr from-pink-500/20 to-purple-500/20 opacity-50 z-0"></div>
                                <svg className="w-12 h-12 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                            </div>
                            <div>
                                <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-2 tracking-tighter">
                                    {venue.name}
                                </h1>
                                <p className="text-xl text-zinc-400 font-medium tracking-wide">
                                    {venue.city}{venue.country ? `, ${venue.country}` : ''}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div>
                    <h2 className="text-3xl font-extrabold text-white mb-10 tracking-tight flex items-center">
                        <span className="w-8 h-8 rounded-full bg-pink-500/20 text-pink-400 flex items-center justify-center text-sm mr-4">
                            {events.length}
                        </span>
                        Events at this Location
                    </h2>

                    {events.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {events.map((event) => (
                                <EventCard key={event._id} event={event} />
                            ))}
                        </div>
                    ) : (
                        <div className="bg-zinc-900 border border-white/5 rounded-[2rem] p-16 text-center shadow-xl">
                            <p className="text-2xl font-bold text-white mb-4">No events scheduled.</p>
                            <p className="text-zinc-400">There are currently no upcoming events explicitly tied to this venue.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
