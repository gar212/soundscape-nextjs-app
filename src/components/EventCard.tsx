import { SanityDocument } from "next-sanity";
import Link from "next/link";
import { urlFor } from "@/sanity/image";

export default function EventCard({ event }: { event: SanityDocument }) {
    const imageUrl = event.image?.asset ? urlFor(event.image).width(600).height(400).url() : null;
    const eventDate = event.date
        ? new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
        : 'TBA';

    return (
        <Link href={`/events/${event.slug}`} className="group flex flex-col glass rounded-2xl overflow-hidden hover:border-pink-500/50 transition-all duration-200 h-full">
            <div className="aspect-video relative overflow-hidden bg-zinc-900">
                {imageUrl ? (
                    <img src={imageUrl} alt={event.name} className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300" />
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-zinc-600 font-medium tracking-wide">No Image</div>
                )}
                <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1 text-xs font-semibold tracking-wider text-white border border-white/10 rounded-md">
                    {eventDate}
                </div>
            </div>
            <div className="p-6 flex flex-col flex-grow">
                <div className="text-xs font-bold tracking-widest text-pink-500 uppercase mb-2">{event.eventType || 'Event'}</div>
                <h3 className="text-xl font-bold text-zinc-100 mb-1 group-hover:text-pink-400 transition-colors truncate" title={event.name}>{event.name}</h3>
                {event.headline && (
                    <p className="text-sm text-zinc-400 mb-4 font-medium truncate" title={`feat. ${event.headline.name}`}>feat. {event.headline.name}</p>
                )}
                <div className="mt-auto flex items-center text-sm text-zinc-500 pt-4 min-w-0">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                    <span className="truncate" title={event.venue?.name || 'Venue TBA'}>
                        {event.venue?.name || 'Venue TBA'}
                    </span>
                </div>
            </div>
        </Link>
    );
}
