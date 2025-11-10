import React, { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../hooks/redux";
import {
  setSearchQuery,
  searchAnime,
  setCurrentPage,
} from "../store/animeSlice";
import { useDebounce } from "../hooks/useDebounce";

const SearchBar: React.FC = () => {
  const dispatch = useAppDispatch();
  const { searchQuery } = useAppSelector((state) => state.anime);
  const [localQuery, setLocalQuery] = useState(searchQuery);
  const debouncedQuery = useDebounce(localQuery, 250);

  useEffect(() => {
    dispatch(setSearchQuery(debouncedQuery));
    if (debouncedQuery.trim()) {
      dispatch(setCurrentPage(1));
      dispatch(searchAnime({ query: debouncedQuery, page: 1 }));
    }
  }, [debouncedQuery, dispatch]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLocalQuery(e.target.value);
  };

  return (
    <div className="relative w-full max-w-3xl mx-auto mb-12">
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-neon-purple/25 via-neon-blue/20 to-neon-pink/25 blur-2xl opacity-75"></div>
      <div className="relative flex items-center overflow-hidden rounded-2xl border border-slate-700/60 bg-slate-900/60 px-5 py-4 shadow-glow-sm backdrop-blur-xl transition-all duration-300 focus-within:border-neon-purple/50 focus-within:shadow-glow-md">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="mr-3 h-5 w-5 flex-shrink-0 text-neon-blue"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="m21 21-3.5-3.5M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16z"
          />
        </svg>
        <input
          type="text"
          placeholder="Search for anime worlds, heroes, or studios..."
          value={localQuery}
          onChange={handleChange}
          className="w-full bg-transparent text-lg text-slate-100 placeholder:text-slate-400 focus:outline-none"
        />
        <span className="hidden items-center gap-2 rounded-full bg-gradient-to-r from-neon-purple via-neon-pink to-neon-blue px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white shadow-glow-sm sm:flex">
          Press Enter
        </span>
      </div>
    </div>
  );
};

export default SearchBar;
