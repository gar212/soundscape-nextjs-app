import { client } from '@/sanity/client';
import { EVENT_BY_SLUG_QUERY } from '@/sanity/queries';
import { urlFor } from '@/sanity/image';
import { SanityDocument } from 'next-sanity';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { formatEventDateTime, getVenueMapUrls } from '@/lib/eventPresentation';

export default async function EventDetailPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const event = await client.fetch<SanityDocument | null>(EVENT_BY_SLUG_QUERY, { slug }, { next: { revalidate: 30 } });
    if (!event) {
        notFound();
    }

    const imageUrl = event.image?.asset ? urlFor(event.image).width(1200).height(800).url() : null;
    const { eventDate, eventTime } = formatEventDateTime(event.date);
    const { mapEmbedUrl, mapDirectionsUrl } = getVenueMapUrls(event.venue?.location);

    return (
        <div className="min-h-screen pb-20 pt-24 px-6">
            <div className="container mx-auto max-w-6xl">
                <Link href="/events" className="inline-flex items-center text-zinc-400 hover:text-white transition-colors mb-8 group font-medium">
                    <span className="mr-2 group-hover:-translate-x-1 transition-transform">←</span> Back to Events
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
                    <div className="relative aspect-4/3 sm:aspect-square lg:aspect-4/5 rounded-3xl overflow-hidden glass p-2 border-white/10 group">
                        <div className="absolute inset-0 bg-linear-to-tr from-purple-500/20 to-pink-500/20 opacity-50"></div>
                        {imageUrl ? (
                            <img src={imageUrl} alt={event.name} className="object-cover w-full h-full rounded-[1.25rem] group-hover:scale-[1.02] transition-transform duration-700" />
                        ) : (
                            <div className="w-full h-full rounded-[1.25rem] bg-zinc-900 flex items-center justify-center text-zinc-600 font-medium tracking-wide">
                                No Event Image
                            </div>
                        )}
                        <div className="absolute top-6 left-6 bg-black/80 backdrop-blur-md px-4 py-2 text-xs font-bold tracking-widest text-pink-500 uppercase rounded-lg border border-white/10 z-10">
                            {event.eventType || 'Live Event'}
                        </div>
                    </div>

                    <div className="flex flex-col justify-center">
                        <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight tracking-tight">
                            {event.name}
                        </h1>

                        <div className="flex flex-col gap-6 mb-10">
                            {/* Date & Time */}
                            <div className="flex items-start">
                                <div className="w-12 h-12 rounded-full glass flex items-center justify-center text-purple-400 mr-4 shrink-0">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                                </div>
                                <div>
                                    <h3 className="text-zinc-400 font-medium text-sm uppercase tracking-wider mb-1">Date & Time</h3>
                                    <p className="text-white font-semibold text-lg">{eventDate}</p>
                                    <p className="text-zinc-500">{eventTime} {event.doorsOpen ? `• Doors open: ${event.doorsOpen}:00` : ''}</p>
                                </div>
                            </div>

                            {/* Headline */}
                            {event.headline && (
                                <div className="flex items-start">
                                    <div className="w-12 h-12 rounded-full glass flex items-center justify-center text-blue-400 mr-4 shrink-0 overflow-hidden">
                                        {event.headline.photo?.asset ? (
                                            <img src={urlFor(event.headline.photo).width(100).height(100).url()} alt={event.headline.name} className="w-full h-full object-cover" />
                                        ) : (
                                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                                        )}
                                    </div>
                                    <div>
                                        <h3 className="text-zinc-400 font-medium text-sm uppercase tracking-wider mb-1">Headlining Artist</h3>
                                        <Link href={`/artists/${event.headline.slug}`} className="text-white font-semibold text-lg hover:text-purple-400 transition-colors">
                                            {event.headline.name}
                                        </Link>
                                    </div>
                                </div>
                            )}
                            {/* Venue */}
                            <div className="flex items-start">
                                <div className="w-12 h-12 rounded-full glass flex items-center justify-center text-pink-400 mr-4 shrink-0">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                                </div>
                                <div>
                                    <h3 className="text-zinc-400 font-medium text-sm uppercase tracking-wider mb-1">Venue</h3>
                                    <p className="text-white font-semibold text-lg">{event.venue?.name || 'TBA'}</p>
                                    <p className="text-zinc-500">{event.venue?.city ? `${event.venue.city}, ${event.venue.country || ''}` : ''}</p>
                                    {mapEmbedUrl && (
                            <div className="mb-10">
                                <div className="rounded-2xl overflow-hidden border border-white/10 bg-zinc-900 mt-3">
                                    <iframe
                                        title={`Map of ${event.venue?.name || 'venue'}`}
                                        src={mapEmbedUrl}
                                        className="w-full h-[320px]"
                                        loading="lazy"
                                        referrerPolicy="no-referrer-when-downgrade"
                                    />
                                </div>
                                {mapDirectionsUrl && (
                                    <a
                                        href={mapDirectionsUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center mt-4 text-sm font-semibold text-pink-400 hover:text-pink-300 transition-colors"
                                    >
                                        Open directions in Google Maps
                                    </a>
                                )}
                            </div>
                        )}
                                </div>
                            </div>

                 
                        </div>

                        {event.tickets && (
                            <a href={event.tickets} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto inline-flex justify-center items-center px-8 py-4 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold text-lg shadow-lg hover:shadow-[0_0_30px_rgba(219,39,119,0.5)] transition-all duration-300 hover:-translate-y-1 mb-10">
                                Get Tickets
                            </a>
                        )}

           

                        {event.details && event.details.length > 0 && (
                            <div className="pt-8 border-t border-white/10">
                                <h3 className="text-2xl font-bold text-white mb-4">Event Details</h3>
                                <div className="text-zinc-300 leading-relaxed whitespace-pre-wrap max-w-none">
                                    {/* Parsing Portable Text blocks manually to avoid dependency issues if next-sanity portable text isn't exported directly */}
                                    {event.details.map((block: any, i: number) => {
                                        if (block._type !== 'block' || !block.children) return null;
                                        return (
                                            <p key={i} className="mb-4 text-zinc-400">
                                                {block.children.map((child: any) => child.text).join('')}
                                            </p>
                                        );
                                    })}
                                </div>
                            </div>
                        )}

                    </div>
                </div>
            </div>
        </div>
    );
}
