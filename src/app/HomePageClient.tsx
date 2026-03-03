"use client";

import { useRef } from 'react';
import ArtistCard from '@/components/ArtistCard';
import EventCard from '@/components/EventCard';
import { SanityDocument } from 'next-sanity';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { urlFor } from '@/sanity/image';
import HorizontalCarousel from '@/components/HorizontalCarousel';

export default function HomePageClient({
    artists,
    events,
    heroEvent,
}: {
    artists: SanityDocument[];
    events: SanityDocument[];
    heroEvent: SanityDocument | null;
}) {
    const featuredArtists = artists.slice(0, 8);
    const upcomingEvents = events.slice(0, 6);

    const fallbackHeroEvent = upcomingEvents.find((event) => event?.image?.asset);
    const heroBackgroundEvent = heroEvent ?? fallbackHeroEvent ?? null;
    const heroImage = heroBackgroundEvent?.image?.asset
        ? urlFor(heroBackgroundEvent.image).width(1920).height(1080).url()
        : null;

    const heroSectionRef = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({
        target: heroSectionRef,
        offset: ['start start', 'end start'],
    });
    const heroBackgroundY = useTransform(scrollYProgress, [0, 1], [0, 170]);
    const heroContentY = useTransform(scrollYProgress, [0, 1], [0, -115]);
    const heroContentOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.7]);
        
    return (
        <div>
            {/* Hero Section */}
            <section ref={heroSectionRef} className="relative overflow-hidden pt-20 pb-10 px-4 sm:px-6 min-h-[90vh] flex flex-col justify-center">
                {heroImage ? (
                    <motion.div
                        initial={{ scale: 1.1, opacity: 0 }}
                        animate={{ scale: 1, opacity: 0.9 }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        className="absolute inset-0 bg-cover bg-center bg-no-repeat -z-20"
                        style={{ backgroundImage: `url(${heroImage})`, y: heroBackgroundY }}
                    />
                ) : (
                    <div className="absolute inset-0 bg-zinc-900 -z-20" />
                )}

                {/* Layered gradients for legibility */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/50 to-[#09090b] -z-10" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#09090b]/80 via-transparent to-transparent -z-10" />

                <div className="container mx-auto max-w-6xl z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        style={{ y: heroContentY, opacity: heroContentOpacity }}
                        className="max-w-3xl"
                    >
                        <h1 className="text-5xl sm:text-6xl md:text-8xl font-extrabold tracking-tighter mb-8 text-white leading-[1.1]">
                            Your gateway to <br />
                            <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 bg-clip-text text-transparent">live music.</span>
                        </h1>

                        <p className="text-lg md:text-2xl text-zinc-300 mb-9 font-medium max-w-2xl leading-relaxed">
                            Find and book tickets to unforgettable concerts, discover legendary artists, and explore iconic venues near you.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-6">
                            <Link href="/events" className="px-8 py-3 rounded-full bg-white text-black font-bold text-lg hover:scale-105 transition-transform duration-300 shadow-[0_0_40px_rgba(255,255,255,0.3)] text-center">
                                Explore Events
                            </Link>
                            <Link href="/artists" className="px-8 py-3 rounded-full glass text-white font-bold text-lg hover:bg-white/10 transition-colors text-center border border-white/20">
                                View Roster
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Featured Artists Section */}
            <section className="py-32 px-4 sm:px-6 border-t border-white/5 relative">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-900/10 rounded-full blur-[128px] -z-10" />

                <div className="container mx-auto max-w-6xl">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="flex flex-row justify-between items-end mb-12 gap-4"
                    >
                        <div>
                            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-2 md:mb-4 tracking-tight">Featured Artists</h2>
                            <p className="text-xl text-zinc-400">The icons currently dominating the stage.</p>
                        </div>
                        <Link href="/artists" className="group flex items-center justify-center w-16 h-16 rounded-full glass hover:bg-white/10 transition-colors shrink-0">
                            <svg className="w-6 h-6 text-white group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                        </Link>
                    </motion.div>

                    <HorizontalCarousel className="gap-6">
                        {featuredArtists.map((artist, i) => (
                            <div key={artist._id} className="w-[80vw] sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)] shrink-0 snap-start h-full">
                                <ArtistCard artist={artist} index={i} />
                            </div>
                        ))}
                    </HorizontalCarousel>
                </div>
            </section>

            {/* Upcoming Events Section */}
            <section className="py-32 px-4 sm:px-6 border-t border-white/5 bg-[#050505] relative">
                <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-pink-900/10 rounded-full blur-[128px] -z-10" />

                <div className="container mx-auto max-w-6xl">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="flex flex-row justify-between items-end mb-12 gap-4"
                    >
                        <div>
                            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-2 md:mb-4 tracking-tight">Next Up</h2>
                            <p className="text-xl text-zinc-400">Secure your tickets before they sell out.</p>
                        </div>
                        <Link href="/events" className="group flex items-center justify-center w-16 h-16 rounded-full glass hover:bg-white/10 transition-colors shrink-0">
                            <svg className="w-6 h-6 text-white group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                        </Link>
                    </motion.div>

                    <HorizontalCarousel className="gap-8">
                        {upcomingEvents.map((event, i) => (
                            <motion.div
                                key={event._id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1, duration: 0.5 }}
                                className="w-[80vw] md:w-[calc(33.333%-21.33px)] shrink-0 snap-start h-full"
                            >
                                <EventCard event={event} />
                            </motion.div>
                        ))}
                    </HorizontalCarousel>
                </div>
            </section>
        </div>
    );
}
