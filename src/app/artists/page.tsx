import { getMoreArtists } from '@/app/actions';
import InfiniteScrollGrid from '@/components/InfiniteScrollGrid';

export default async function ArtistsPage() {
    const initialArtists = await getMoreArtists(0, 12);

    return (
        <div className="pt-32 pb-20 px-6 min-h-screen">
            <div className="container mx-auto max-w-6xl">
                <div className="mb-16">
                    <h1 className="text-6xl font-extrabold text-white mb-6 tracking-tighter">The Talent.</h1>
                    <p className="text-xl text-zinc-400 max-w-2xl font-medium leading-relaxed">
                        Discover the incredible artists shaping the soundscape. Browse our carefully curated roster.
                    </p>
                </div>

                <InfiniteScrollGrid initialItems={initialArtists} fetchMoreAction={getMoreArtists} itemType="artist" limit={12} />
            </div>
        </div>
    );
}
