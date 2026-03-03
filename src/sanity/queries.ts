import { defineQuery } from "next-sanity";

// Artists
export const ARTISTS_QUERY = defineQuery(
  `*[_type == "artist" && defined(photo.asset._ref)] | order(name asc) {
    _id, name, "slug": slug.current, photo
  }`
);

export const ARTIST_BY_SLUG_QUERY = defineQuery(
  `*[_type == "artist" && slug.current == $slug][0] {
    _id, name, "slug": slug.current, description, photo
  }`
);

// Events
export const EVENTS_QUERY = defineQuery(
  `*[_type == "event"] | order(date asc) {
    _id, name, "slug": slug.current, eventType, date, doorsOpen, image,
    venue->{name, city, country},
    headline->{name, "slug": slug.current, photo}
  }`
);

export const HERO_EVENTS_QUERY = defineQuery(
  `*[_type == "event" && defined(image.asset._ref)] | order(date asc) {
    _id, image
  }`
);

export const EVENT_BY_SLUG_QUERY = defineQuery(
  `*[_type == "event" && slug.current == $slug][0] {
    _id, name, "slug": slug.current, eventType, date, doorsOpen, image, details, tickets,
    venue->{name, city, country, location},
    headline->{name, "slug": slug.current, photo}
  }`
);

export const EVENTS_BY_ARTIST_QUERY = defineQuery(
  `*[_type == "event" && headline->slug.current == $slug && defined(image.asset._ref)] | order(date asc) {
    _id, name, "slug": slug.current, eventType, date, doorsOpen, image,
    venue->{name, city, country},
    headline->{name, "slug": slug.current, photo}
  }`
);

// Venues
export const VENUES_QUERY = defineQuery(
  `*[_type == "venue"] | order(name asc) {
    _id, name, city, country,
    "upcomingEvents": *[_type == "event" && venue._ref == ^._id && date >= now() && defined(image.asset._ref)] | order(date asc)[0...3] {
      _id, name, "slug": slug.current, date, image
    },
    "eventCount": count(*[_type == "event" && venue._ref == ^._id])
  }`
);

export const VENUE_BY_ID_QUERY = defineQuery(
  `*[_type == "venue" && _id == $id][0] {
    _id, name, city, country
  }`
);

export const EVENTS_BY_VENUE_QUERY = defineQuery(
  `*[_type == "event" && venue._ref == $id && defined(image.asset._ref)] | order(date asc) {
    _id, name, "slug": slug.current, eventType, date, doorsOpen, image,
    venue->{name, city, country},
    headline->{name, "slug": slug.current, photo}
  }`
);
