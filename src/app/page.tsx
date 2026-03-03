import { client } from '@/sanity/client';
import { ARTISTS_QUERY, EVENTS_QUERY, HERO_EVENTS_QUERY } from '@/sanity/queries';
import { SanityDocument } from 'next-sanity';
import HomePageClient from './HomePageClient';

export default async function IndexPage() {
  const [artists, events, heroEvents] = await Promise.all([
    client.fetch<SanityDocument[]>(ARTISTS_QUERY, {}, { next: { revalidate: 30 } }),
    client.fetch<SanityDocument[]>(EVENTS_QUERY, {}, { next: { revalidate: 30 } }),
    client.fetch<SanityDocument[]>(HERO_EVENTS_QUERY, {}, { next: { revalidate: 30 } })
  ]);

  const heroEvent =
    heroEvents.length > 0 ? heroEvents[Math.floor(Math.random() * heroEvents.length)] : null;

  return <HomePageClient artists={artists} events={events} heroEvent={heroEvent} />;
}