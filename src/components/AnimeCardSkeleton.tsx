import React from "react";

const AnimeCardSkeleton: React.FC = () => {
  return (
    <div className='relative h-full overflow-hidden rounded-3xl border border-slate-700/50 bg-slate-900/70 p-2 shadow-lg backdrop-blur-xl'>
      <div className='absolute inset-0 rounded-3xl bg-gradient-to-br from-neon-purple/8 via-transparent to-neon-blue/12 opacity-50'></div>
      <div className='relative flex h-full flex-col gap-4'>
        <div className='relative h-72 w-full overflow-hidden rounded-2xl bg-slate-800/70'>
          <div className='absolute inset-0 animate-shimmer bg-gradient-to-r from-transparent via-slate-600/40 to-transparent bg-[length:250%_100%]'></div>
        </div>
        <div className='space-y-4 px-4 pb-4'>
          <div className='h-6 rounded-full bg-slate-800/70'></div>
          <div className='flex gap-2'>
            <div className='h-5 w-20 rounded-full bg-slate-800/70'></div>
            <div className='h-5 w-20 rounded-full bg-slate-800/70'></div>
          </div>
          <div className='space-y-3'>
            <div className='h-4 w-3/4 rounded-full bg-slate-800/70'></div>
            <div className='h-4 w-2/3 rounded-full bg-slate-800/70'></div>
            <div className='h-4 w-1/2 rounded-full bg-slate-800/70'></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnimeCardSkeleton;
