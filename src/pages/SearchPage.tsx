import React from "react";
import { useAppSelector } from "../hooks/redux";
import SearchBar from "../components/SearchBar";
import AnimeCard from "../components/AnimeCard";
import Pagination from "../components/Pagination";
import AnimeCardSkeleton from "../components/AnimeCardSkeleton";

const glassSection =
  "glass-panel rounded-3xl border border-slate-700/50 p-8 shadow-lg";

const SearchPage: React.FC = () => {
  const { searchResults, loading, error, searchQuery } = useAppSelector(
    (state) => state.anime
  );

  const MAX_VISIBLE = 16;

  const renderContent = () => {
    if (loading) {
      return (
        <section className={`${glassSection} animate-pulse-soft`}>
          <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
            {Array.from({ length: 8 }).map((_, index) => (
              <AnimeCardSkeleton key={index} />
            ))}
          </div>
        </section>
      );
    }

    if (error) {
      return (
        <section className={`${glassSection} text-center`}>
          <div className='mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-red-400/40 bg-red-400/10 text-red-300'>
            ⚠️
          </div>
          <h2 className='text-2xl font-semibold text-red-300'>Something went wrong</h2>
          <p className='mt-3 text-slate-300/80'>Error: {error}</p>
          <p className='mt-1 text-sm text-slate-400'>Please try again later.</p>
        </section>
      );
    }

    if (!searchQuery) {
      return (
        <section className={`${glassSection} text-center`}>
          <div className='mx-auto mb-6 h-24 w-24 rounded-full bg-gradient-to-br from-neon-blue/20 via-neon-purple/20 to-neon-pink/20 p-[2px]'>
            <div className='flex h-full w-full items-center justify-center rounded-full bg-slate-900/80 text-4xl'>
              🎬
            </div>
          </div>
          <h2 className='text-3xl font-bold text-white'>Welcome to Anime Search</h2>
          <p className='mt-3 text-base text-slate-300/80'>
            Summon your next binge by typing a title, genre, or studio above.
          </p>
          <div className='mx-auto mt-6 h-1 w-40 rounded-full bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink opacity-70'></div>
        </section>
      );
    }

    if (searchResults.length === 0) {
      return (
        <section className={`${glassSection} text-center`}>
          <div className='mx-auto mb-6 h-20 w-20 rounded-full border border-slate-600/40 bg-slate-900/60 text-3xl'>
            <div className='flex h-full w-full items-center justify-center'>😕</div>
          </div>
          <h2 className='text-3xl font-semibold text-white'>No results found</h2>
          <p className='mt-3 text-slate-300/80'>
            Try different search terms or check your spelling.
          </p>
        </section>
      );
    }

    return (
      <>
        <section className={`${glassSection} backdrop-blur-xl shadow-glow-md`}>
          <div className='mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
            <div>
              <p className='text-xs font-semibold uppercase tracking-[0.3em] text-neon-blue/80'>
                Results
              </p>
              <h2 className='text-3xl font-semibold text-white'>
                Showing {Math.min(searchResults.length, MAX_VISIBLE)} of
                <span className='text-neon-pink'> {searchResults.length}</span> hits
              </h2>
            </div>
            <div className='flex items-center gap-2 rounded-full border border-slate-700/60 bg-slate-900/60 px-4 py-2 text-sm text-slate-300/80 shadow-inner shadow-slate-900/40'>
              <span className='h-2 w-2 rounded-full bg-neon-blue/80'></span>
              <span>Live data from MyAnimeList</span>
            </div>
          </div>
          <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
            {searchResults.slice(0, MAX_VISIBLE).map((anime) => (
              <AnimeCard key={anime.mal_id} anime={anime} />
            ))}
          </div>
        </section>
        <Pagination />
      </>
    );
  };

  return (
    <main className='relative z-10 flex-1 py-12'>
      <div className='mx-auto flex w-full max-w-7xl flex-col gap-10 px-6 lg:px-8'>
        <SearchBar />
        {renderContent()}
      </div>
    </main>
  );
};

export default SearchPage;
