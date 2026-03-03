import { getMoreEvents } from '@/app/actions';
import InfiniteScrollGrid from '@/components/InfiniteScrollGrid';

export default async function EventsPage() {
    const initialEvents = await getMoreEvents(0, 12);

    return (
        <div className="pt-32 pb-20 px-6 min-h-screen">
            <div className="container mx-auto max-w-6xl">
                <div className="mb-12">
                    <h1 className="text-5xl font-extrabold text-white mb-4 tracking-tight">Events</h1>
                    <p className="text-xl text-zinc-400 max-w-2xl">
                        Check out our upcoming events. Secure your tickets and get ready for an unforgettable night.
                    </p>
                </div>

                <InfiniteScrollGrid initialItems={initialEvents} fetchMoreAction={getMoreEvents} itemType="event" limit={12} />
            </div>
        </div>
    );
}
