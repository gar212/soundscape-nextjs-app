"use client";

import { useState, useEffect, useRef } from 'react';
import { SanityDocument } from 'next-sanity';
import ArtistCard from './ArtistCard';
import EventCard from './EventCard';
import VenueCard from './VenueCard';

interface InfiniteScrollGridProps {
    initialItems: SanityDocument[];
    fetchMoreAction: (offset: number, limit: number) => Promise<SanityDocument[]>;
    itemType: 'artist' | 'event' | 'venue';
    limit?: number;
}

export default function InfiniteScrollGrid({ initialItems, fetchMoreAction, itemType, limit = 12 }: InfiniteScrollGridProps) {
    const [items, setItems] = useState<SanityDocument[]>(initialItems);
    const [hasMore, setHasMore] = useState(initialItems.length >= limit);
    const [isLoading, setIsLoading] = useState(false);
    const observerTarget = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            async (entries) => {
                if (entries[0].isIntersecting && hasMore && !isLoading) {
                    setIsLoading(true);
                    try {
                        const nextItems = await fetchMoreAction(items.length, limit);
                        if (nextItems.length > 0) {
                            setItems((prev) => [...prev, ...nextItems]);
                        }
                        if (nextItems.length < limit) {
                            setHasMore(false);
                        }
                    } catch (error) {
                        console.error("Failed to load more items:", error);
                    } finally {
                        setIsLoading(false);
                    }
                }
            },
            { threshold: 0.1 }
        );

        const currentTarget = observerTarget.current;
        if (currentTarget) {
            observer.observe(currentTarget);
        }

        return () => {
            if (currentTarget) {
                observer.unobserve(currentTarget);
            }
        };
    }, [hasMore, isLoading, items.length, fetchMoreAction, limit]);

    return (
        <>
            <div className={`grid gap-8 ${itemType === 'artist'
                    ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
                    : itemType === 'event'
                        ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                        : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
                }`}>
                {items.map((item, i) => {
                    if (itemType === 'artist') return <ArtistCard key={item._id} artist={item} index={i % limit} />;
                    if (itemType === 'event') return <EventCard key={item._id} event={item} />;
                    if (itemType === 'venue') return <VenueCard key={item._id} venue={item} index={i % limit} />;
                    return null;
                })}
            </div>

            {hasMore && (
                <div ref={observerTarget} className="flex justify-center mt-16 pb-8">
                    <div className="w-8 h-8 rounded-full border-4 border-white/20 border-t-pink-500 animate-spin"></div>
                </div>
            )}

            {!hasMore && items.length > 0 && (
                <div className="text-center mt-16 pb-8 text-zinc-500 font-medium tracking-wide">
                    You've reached the end.
                </div>
            )}
        </>
    );
}
