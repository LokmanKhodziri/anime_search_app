import React from "react";
import { Link } from "react-router-dom";
import { Anime } from "../types/anime";

interface AnimeCardProps {
  anime: Anime;
}

const AnimeCard: React.FC<AnimeCardProps> = ({ anime }) => {
  return (
    <Link
      to={`/anime/${anime.mal_id}`}
      className='group relative flex h-full flex-col overflow-hidden rounded-3xl border border-slate-700/50 bg-slate-900/70 p-2 shadow-lg backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-neon-purple/35 hover:shadow-glow-md'
    >
      <div className='absolute inset-0 rounded-3xl bg-gradient-to-br from-neon-purple/5 via-transparent to-neon-blue/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100'></div>

      <div className='relative overflow-hidden rounded-2xl'>
        <img
          src={anime.images.jpg.large_image_url}
          alt={anime.title}
          className='h-72 w-full rounded-2xl object-cover transition-transform duration-500 group-hover:scale-105'
        />
        <div className='absolute inset-x-0 bottom-0 flex justify-between gap-2 bg-gradient-to-t from-midnight-900 via-midnight-900/60 to-transparent px-4 pb-4 pt-16 text-xs uppercase tracking-widest text-slate-300/80'>
          <span>{anime.type}</span>
          <span>{anime.status}</span>
        </div>
        <div className='absolute top-4 right-4 flex items-center gap-1 rounded-full bg-slate-900/80 px-3 py-1 text-sm font-semibold text-neon-blue shadow-glow-sm'>
          <span>⭐</span>
          <span>{anime.score || "N/A"}</span>
        </div>
      </div>

      <div className='relative flex flex-grow flex-col p-4'>
        <h3 className='line-clamp-2 text-lg font-semibold text-slate-100 transition-colors duration-300 group-hover:text-neon-pink'>
          {anime.title}
        </h3>
        <div className='mt-3 flex flex-wrap gap-2'>
          {anime.genres.slice(0, 3).map((genre) => (
            <span
              key={genre.mal_id}
              className='rounded-full border border-slate-600/40 bg-slate-800/60 px-3 py-1 text-xs font-medium text-slate-300/80 transition-colors duration-300 group-hover:border-neon-purple/40 group-hover:text-neon-purple'
            >
              {genre.name}
            </span>
          ))}
        </div>
        <div className='mt-auto flex flex-wrap gap-4 pt-4 text-sm text-slate-400/90'>
          <p>
            <span className='font-semibold text-slate-300'>Episodes:</span> {anime.episodes || "N/A"}
          </p>
          <p>
            <span className='font-semibold text-slate-300'>Rank:</span> #{anime.rank || "-"}
          </p>
          <p>
            <span className='font-semibold text-slate-300'>Popularity:</span> #{anime.popularity || "-"}
          </p>
        </div>
      </div>
    </Link>
  );
};

export default AnimeCard;
