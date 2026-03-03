import { getMoreVenues } from '@/app/actions';
import InfiniteScrollGrid from '@/components/InfiniteScrollGrid';

export default async function VenuesPage() {
    const initialVenues = await getMoreVenues(0, 12);

    return (
        <div className="pt-32 pb-32 px-6 min-h-screen">
            <div className="container mx-auto max-w-6xl">
                <div className="mb-16">
                    <div className="inline-flex items-center px-4 py-2 rounded-full bg-zinc-900 border border-white/10 mb-6">
                        <span className="text-sm font-bold tracking-widest uppercase text-pink-400">Locations</span>
                    </div>
                    <h1 className="text-6xl font-extrabold text-white mb-6 tracking-tighter">The Venues.</h1>
                    <p className="text-xl text-zinc-400 max-w-2xl font-medium leading-relaxed">
                        Explore locations hosting events. From intimate underground clubs to massive outdoor arenas.
                    </p>
                </div>

                {initialVenues.length > 0 ? (
                    <InfiniteScrollGrid initialItems={initialVenues} fetchMoreAction={getMoreVenues} itemType="venue" limit={12} />
                ) : (
                    <div className="glass rounded-[2rem] p-16 text-center text-zinc-400 border border-white/5">
                        <div className="w-20 h-20 rounded-full bg-zinc-900 mx-auto flex items-center justify-center mb-6">
                            <svg className="w-10 h-10 text-zinc-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path></svg>
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-2">No venues found</h3>
                        <p>Our scouts are currently looking for the next great location.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
