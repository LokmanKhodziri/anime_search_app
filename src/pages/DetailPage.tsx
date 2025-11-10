import React, { useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../hooks/redux";
import { getAnimeDetails, clearError } from "../store/animeSlice";

const DetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { currentAnime, loading, error } = useAppSelector(
    (state) => state.anime
  );

  useEffect(() => {
    if (id) {
      dispatch(getAnimeDetails(parseInt(id)));
    }
  }, [id, dispatch]);

  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => {
        dispatch(clearError());
        navigate("/");
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [error, dispatch, navigate]);

  if (loading) {
    return (
      <div className='relative z-10 py-12'>
        <div className='mx-auto w-full max-w-6xl px-6'>
          <div className='glass-panel glow-border rounded-3xl border border-slate-700/60 p-10 shadow-glow-md'>
            <div className='flex animate-pulse-soft flex-col gap-10 lg:flex-row'>
              <div className='h-96 w-full rounded-2xl bg-slate-800/70 lg:w-1/3'></div>
              <div className='flex flex-1 flex-col gap-4'>
                <div className='h-8 w-2/3 rounded-full bg-slate-800/70'></div>
                <div className='h-4 w-1/2 rounded-full bg-slate-800/70'></div>
                <div className='h-4 w-3/4 rounded-full bg-slate-800/70'></div>
                <div className='h-4 w-full rounded-full bg-slate-800/70'></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className='relative z-10 py-12'>
        <div className='mx-auto w-full max-w-4xl px-6'>
          <div className='glass-panel rounded-3xl border border-red-400/30 p-12 text-center text-red-200 shadow-lg'>
            <h2 className='text-2xl font-semibold'>Error: {error}</h2>
            <p className='mt-3 text-sm text-red-200/80'>Redirecting to home page...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!currentAnime) {
    return (
      <div className='relative z-10 py-12'>
        <div className='mx-auto w-full max-w-4xl px-6 text-center'>
          <div className='glass-panel rounded-3xl border border-slate-700/50 p-12 shadow-lg'>
            <div className='text-slate-200'>Anime not found.</div>
            <Link
              to='/'
              className='mt-6 inline-flex items-center gap-2 rounded-full border border-slate-600/60 bg-slate-900/60 px-5 py-2 text-sm font-medium text-neon-blue transition-all duration-300 hover:border-neon-purple/40 hover:text-neon-purple'
            >
              <span>Back to Search</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className='relative z-10 py-12'>
      <div className='mx-auto w-full max-w-6xl px-6'>
        <Link
          to='/'
          className='mb-6 inline-flex items-center gap-2 text-sm font-semibold text-neon-blue transition-colors duration-300 hover:text-neon-pink'
        >
          <svg
            xmlns='http://www.w3.org/2000/svg'
            className='h-5 w-5'
            viewBox='0 0 20 20'
            fill='currentColor'
          >
            <path
              fillRule='evenodd'
              d='M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H15a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z'
              clipRule='evenodd'
            />
          </svg>
          Back to Search
        </Link>

        <div className='glass-panel overflow-hidden rounded-3xl border border-slate-700/50 shadow-glow-md'>
          <div className='grid gap-10 p-10 lg:grid-cols-[320px_minmax(0,1fr)]'>
            <div className='relative overflow-hidden rounded-2xl'>
              <img
                src={currentAnime.images.jpg.large_image_url}
                alt={currentAnime.title}
                className='w-full rounded-2xl object-cover shadow-glow-md'
              />
              <div className='absolute inset-x-4 bottom-4 flex items-center justify-between rounded-2xl border border-slate-500/30 bg-slate-900/70 px-4 py-2 text-sm text-slate-300/80'>
                <span>Episodes: {currentAnime.episodes || "N/A"}</span>
                <span>{currentAnime.rating}</span>
              </div>
            </div>

            <div className='flex flex-col gap-8'>
              <div>
                <p className='text-xs font-semibold uppercase tracking-[0.3em] text-neon-blue/80'>
                  Anime Overview
                </p>
                <div className='mt-3 flex flex-wrap items-end gap-3'>
                  <h1 className='text-4xl font-bold text-white'>
                    {currentAnime.title}
                  </h1>
                  {currentAnime.title_english &&
                    currentAnime.title_english !== currentAnime.title && (
                      <span className='rounded-full border border-slate-600/40 bg-slate-900/60 px-3 py-1 text-sm text-slate-300/80'>
                        {currentAnime.title_english}
                      </span>
                    )}
                </div>
              </div>

              <div className='flex flex-wrap items-center gap-4 text-sm text-slate-300/80'>
                <div className='inline-flex items-center gap-2 rounded-full border border-slate-600/40 bg-slate-900/65 px-4 py-2 text-base font-semibold text-neon-blue shadow-glow-sm'>
                  ⭐ {currentAnime.score || "N/A"}
                </div>
                <span className='rounded-full border border-slate-600/35 bg-slate-900/60 px-4 py-2'>
                  Rank #{currentAnime.rank || "-"}
                </span>
                <span className='rounded-full border border-slate-600/40 bg-slate-900/60 px-4 py-2'>
                  Popularity #{currentAnime.popularity || "-"}
                </span>
                <span className='rounded-full border border-slate-600/40 bg-slate-900/60 px-4 py-2'>
                  Members {currentAnime.members ? currentAnime.members.toLocaleString() : "N/A"}
                </span>
              </div>

              <div className='flex flex-wrap gap-2'>
                {currentAnime.genres.map((genre) => (
                  <span
                    key={genre.mal_id}
                    className='rounded-full border border-neon-purple/30 bg-neon-purple/10 px-3 py-1 text-sm font-medium text-neon-purple'
                  >
                    {genre.name}
                  </span>
                ))}
                {currentAnime.studios.map((studio) => (
                  <span
                    key={studio.mal_id}
                    className='rounded-full border border-neon-blue/30 bg-neon-blue/10 px-3 py-1 text-sm font-medium text-neon-blue'
                  >
                    {studio.name}
                  </span>
                ))}
              </div>

              {currentAnime.synopsis && (
                <div>
                  <h3 className='text-lg font-semibold text-white'>Synopsis</h3>
                  <div className='mt-3 h-1 w-20 bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink opacity-70'></div>
                  <p className='mt-4 leading-relaxed text-slate-300/90'>
                    {currentAnime.synopsis}
                  </p>
                </div>
              )}

              <div className='rounded-2xl border border-slate-700/50 bg-slate-900/65 p-6 shadow-inner shadow-slate-900/40'>
                <h3 className='text-lg font-semibold text-white'>Information</h3>
                <div className='mt-4 grid gap-4 text-sm text-slate-300/80 sm:grid-cols-2'>
                  <div>
                    <p className='text-slate-400'>Type</p>
                    <p className='font-medium text-slate-200'>{currentAnime.type}</p>
                  </div>
                  <div>
                    <p className='text-slate-400'>Episodes</p>
                    <p className='font-medium text-slate-200'>
                      {currentAnime.episodes || "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className='text-slate-400'>Status</p>
                    <p className='font-medium text-slate-200'>{currentAnime.status}</p>
                  </div>
                  <div>
                    <p className='text-slate-400'>Aired</p>
                    <p className='font-medium text-slate-200'>
                      {currentAnime.aired.string}
                    </p>
                  </div>
                  <div>
                    <p className='text-slate-400'>Duration</p>
                    <p className='font-medium text-slate-200'>{currentAnime.duration}</p>
                  </div>
                  <div>
                    <p className='text-slate-400'>Rating</p>
                    <p className='font-medium text-slate-200'>{currentAnime.rating}</p>
                  </div>
                </div>
              </div>

              {currentAnime.background && (
                <div>
                  <h3 className='text-lg font-semibold text-white'>Background</h3>
                  <div className='mt-3 h-1 w-24 bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink opacity-70'></div>
                  <p className='mt-4 leading-relaxed text-slate-300/90'>
                    {currentAnime.background}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailPage;
