"use client";

import { SanityDocument } from "next-sanity";
import Link from "next/link";
import { urlFor } from "@/sanity/image";
import { motion } from "framer-motion";

export default function ArtistCard({ artist, index = 0 }: { artist: SanityDocument; index?: number }) {
  const imageUrl = artist.photo?.asset ? urlFor(artist.photo).width(500).height(600).url() : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link href={`/artists/${artist.slug}`} className="group relative block overflow-hidden rounded-[2rem] bg-zinc-900 border border-white/5 hover:border-purple-500/30 transition-all duration-300 h-[400px]">

        {/* Glow effect on hover */}
        <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/20 to-pink-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />

        <div className="absolute inset-0 z-0">
          {imageUrl ? (
            <img src={imageUrl} alt={artist.name} className="object-cover w-full h-full group-hover:scale-110 group-hover:rotate-1 origin-center transition-transform duration-300 ease-out" />
          ) : (
            <div className="w-full h-full bg-zinc-800 flex items-center justify-center text-zinc-600 font-medium tracking-widest text-sm uppercase">No Image</div>
          )}
        </div>

        {/* Layered gradients for depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300 z-10" />

        <div className="absolute bottom-0 left-0 right-0 p-8 z-20 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 ease-out">
          <div className="w-10 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mb-4 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-75" />
          <h3 className="text-3xl font-extrabold text-white tracking-tight drop-shadow-xl truncate" title={artist.name}>{artist.name}</h3>

          <div className="mt-4 flex items-center text-sm font-bold tracking-widest uppercase text-pink-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
            View Profile <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
