import React from "react";
import { Link } from "react-router-dom";

const Header: React.FC = () => {
  return (
    <header className="relative pt-6">
      <div className="mx-auto w-full max-w-7xl px-6">
        <div className="glass-panel glow-border flex items-center justify-between rounded-2xl px-6 py-5 shadow-glow-md transition-transform duration-300 hover:-translate-y-1">
          <Link to="/" className="flex items-center gap-4">
            <div className="relative h-12 w-12 overflow-hidden rounded-xl bg-gradient-to-br from-neon-blue/80 via-neon-purple/70 to-neon-pink/80 shadow-glow-sm">
              <span className="absolute inset-0 animate-float bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.35),rgba(0,0,0,0))]"></span>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-neon-blue/70">
                MAL Explorer
              </p>
              <h1 className="text-2xl font-semibold text-transparent bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink bg-clip-text">
                Anime Search
              </h1>
            </div>
          </Link>

          <div className="hidden items-center gap-6 md:flex">
            <div className="flex items-center gap-2 rounded-full border border-neon-purple/30 bg-neon-purple/10 px-4 py-1.5 text-xs font-medium text-neon-purple">
              <span className="h-2 w-2 rounded-full bg-neon-pink"></span>
              <span>Powered by Jikan API</span>
            </div>
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full border border-slate-600/40 bg-slate-900/60 px-4 py-2 text-sm font-medium text-slate-200 transition-all duration-300 hover:border-neon-purple/40 hover:text-neon-purple">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}>
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M10.25 4.5H6.75A2.25 2.25 0 0 0 4.5 6.75v10.5A2.25 2.25 0 0 0 6.75 19.5h10.5A2.25 2.25 0 0 0 19.5 17.25v-3.5"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19.5 5.25A2.25 2.25 0 0 0 17.25 3h-4.5a2.25 2.25 0 0 0-2.25 2.25v4.5A2.25 2.25 0 0 0 12.75 12h4.5A2.25 2.25 0 0 0 19.5 9.75v-4.5Z"
                />
              </svg>
              <span>Search Library</span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
