"use server";

import { client } from '@/sanity/client';
import { SanityDocument } from 'next-sanity';

export async function getMoreArtists(offset: number, limit: number) {
  const query = `*[_type == "artist" && defined(photo.asset._ref)] | order(name asc)[${offset}...${offset + limit}] {
    _id, name, "slug": slug.current, photo
  }`;
  return await client.fetch<SanityDocument[]>(query);
}

export async function getMoreEvents(offset: number, limit: number) {
  const query = `*[_type == "event"] | order(date asc)[${offset}...${offset + limit}] {
    _id, name, "slug": slug.current, eventType, date, doorsOpen, image,
    venue->{name, city, country},
    headline->{name, "slug": slug.current, photo}
  }`;
  return await client.fetch<SanityDocument[]>(query);
}

export async function getMoreVenues(offset: number, limit: number) {
  const query = `*[_type == "venue"] | order(name asc)[${offset}...${offset + limit}] {
    _id, name, city, country,
    "upcomingEvents": *[_type == "event" && venue._ref == ^._id && date >= now() && defined(image.asset._ref)] | order(date asc)[0...3] {
      _id, name, "slug": slug.current, date, image
    },
    "eventCount": count(*[_type == "event" && venue._ref == ^._id])
  }`;
  return await client.fetch<SanityDocument[]>(query);
}

export async function searchSanity(term: string) {
  const query = `{
        "artists": *[_type == "artist" && name match $term + "*"][0...3] { _id, name, "slug": slug.current, photo },
        "events": *[_type == "event" && defined(image.asset._ref) && name match $term + "*"][0...3] { _id, name, "slug": slug.current, image },
        "venues": *[_type == "venue" && name match $term + "*"][0...3] { _id, name, city }
    }`;
  return await client.fetch<{ artists: SanityDocument[], events: SanityDocument[], venues: SanityDocument[] }>(query, { term });
}
