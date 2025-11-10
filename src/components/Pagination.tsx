import React from "react";
import { useAppDispatch, useAppSelector } from "../hooks/redux";
import { setCurrentPage, searchAnime } from "../store/animeSlice";

const Pagination: React.FC = () => {
  const dispatch = useAppDispatch();
  const { pagination, searchQuery, currentPage } = useAppSelector(
    (state) => state.anime
  );

  if (!pagination || pagination.last_visible_page <= 1) {
    return null;
  }

  const handlePageChange = (page: number) => {
    if (page !== currentPage) {
      dispatch(setCurrentPage(page));
      dispatch(searchAnime({ query: searchQuery, page }));
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const renderPageNumbers = () => {
    const pages = [];
    const totalPages = pagination.last_visible_page;
    const current = currentPage;
    const maxVisible = 5;

    let startPage = Math.max(1, current - Math.floor(maxVisible / 2));
    let endPage = Math.min(totalPages, startPage + maxVisible - 1);

    if (endPage - startPage + 1 < maxVisible) {
      startPage = Math.max(1, endPage - maxVisible + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(
        <button
          key={i}
          onClick={() => handlePageChange(i)}
          className={`relative rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 ${
            current === i
              ? "bg-gradient-to-r from-neon-purple via-neon-pink to-neon-blue text-white shadow-glow-sm"
              : "border border-slate-700/60 bg-slate-900/60 text-slate-300/80 hover:border-neon-purple/40 hover:text-neon-purple"
          }`}
        >
          {i}
        </button>
      );
    }

    return pages;
  };

  return (
    <div className='mt-12 mb-8 flex flex-wrap items-center justify-center gap-3'>
      <button
        onClick={() => handlePageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className='rounded-full border border-slate-700/50 bg-slate-900/70 px-4 py-2 text-sm font-medium text-slate-300/85 shadow transition-all duration-300 hover:border-neon-purple/35 hover:text-neon-blue disabled:cursor-not-allowed disabled:border-slate-800/60 disabled:text-slate-600'
      >
        Previous
      </button>

      {renderPageNumbers()}

      <button
        onClick={() => handlePageChange(currentPage + 1)}
        disabled={currentPage === pagination.last_visible_page}
        className='rounded-full border border-slate-700/50 bg-slate-900/70 px-4 py-2 text-sm font-medium text-slate-300/85 shadow transition-all duration-300 hover:border-neon-purple/35 hover:text-neon-blue disabled:cursor-not-allowed disabled:border-slate-800/60 disabled:text-slate-600'
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
