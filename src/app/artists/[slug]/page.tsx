import { client } from '@/sanity/client';
import { ARTIST_BY_SLUG_QUERY, EVENTS_BY_ARTIST_QUERY } from '@/sanity/queries';
import EventCard from '@/components/EventCard';
import { urlFor } from '@/sanity/image';
import { SanityDocument } from 'next-sanity';
import { notFound } from 'next/navigation';

export default async function ArtistDetailPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;

    const artist = await client.fetch<SanityDocument | null>(ARTIST_BY_SLUG_QUERY, { slug }, { next: { revalidate: 30 } });

    if (!artist) {
        notFound();
    }

    const events = await client.fetch<SanityDocument[]>(EVENTS_BY_ARTIST_QUERY, { slug }, { next: { revalidate: 30 } });
    const imageUrl = artist.photo?.asset ? urlFor(artist.photo).width(1200).height(800).url() : null;

    return (
        <div className="min-h-screen pb-20">
            <div className="relative h-[60vh] md:h-[70vh] w-full bg-zinc-900 border-b border-white/10">
                {imageUrl ? (
                    <img src={imageUrl} alt={artist.name} className="object-cover w-full h-full opacity-60 mix-blend-overlay" />
                ) : (
                    <div className="absolute inset-0 bg-gradient-to-tr from-purple-900/50 to-pink-900/50" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-[#09090b]/40 to-transparent"></div>

                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12 lg:p-16">
                    <div className="container mx-auto max-w-6xl">
                        <h1 className="text-5xl md:text-8xl font-extrabold text-white mb-3 drop-shadow-2xl tracking-tighter">
                            {artist.name}
                        </h1>
                        <p className="text-pink-400 font-medium tracking-widest uppercase text-sm">Artist Details</p>
                    </div>
                </div>
            </div>

            <div className="container mx-auto max-w-6xl px-6 pt-16">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
                    <div className="lg:col-span-2">
                        <h2 className="text-3xl font-bold text-white mb-10 border-b border-white/10 pb-4">
                            Upcoming Events
                        </h2>

                        {events.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {events.map((event) => (
                                    <EventCard key={event._id} event={event} />
                                ))}
                            </div>
                        ) : (
                            <div className="bg-zinc-900/50 rounded-2xl p-12 text-center border border-white/5 ring-1 ring-white/10 inset-0">
                                <p className="text-zinc-400 text-lg">No upcoming events scheduled for this artist yet.</p>
                                <div className="mt-4 text-sm text-zinc-500">Check back later for tour dates.</div>
                            </div>
                        )}
                    </div>

                    <div className="lg:col-span-1">
                        <div className="glass rounded-3xl p-8 sticky top-28 shadow-2xl">
                            <h3 className="text-xl font-bold text-white mb-6 flex items-center">
                                <span className="w-8 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mr-3"></span>
                                About {artist.name}
                            </h3>
                            {artist.description ? (
                                <div className="text-zinc-300 leading-relaxed whitespace-pre-wrap">
                                    {artist.description}
                                </div>
                            ) : (
                                <p className="text-zinc-500 italic">No description available for this artist at the moment.</p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
