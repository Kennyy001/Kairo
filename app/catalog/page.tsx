'use client';

import { Suspense, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { titles } from '@/lib/data';
import TitleCard from '@/components/TitleCard';

function CatalogContent() {
  const params = useSearchParams();
  const [filter, setFilter] = useState(params.get('type') || 'All');
  const [q, setQ] = useState('');

  const list = useMemo(
    () =>
      titles.filter(
        (t) =>
          (filter === 'All' || t.type === filter) &&
          t.title.toLowerCase().includes(q.toLowerCase())
      ),
    [filter, q]
  );

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-5 py-14">
      <p className="text-[10px] tracking-[.35em] text-red-400">THE KAIRO ARCHIVE</p>
      <h1 className="section-title mt-3 text-4xl">Explore library</h1>
      <p className="mt-3 text-sm text-zinc-500">Search across anime, manga, and manhwa.</p>
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search titles..."
        className="mt-8 w-full border border-white/15 bg-zinc-950 px-4 py-4 text-sm outline-none focus:border-red-700 md:max-w-md"
      />
      <div className="my-7 flex flex-wrap gap-2">
        {['All', 'Anime', 'Manga', 'Manhwa'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-5 py-2 text-xs uppercase tracking-widest ${
              filter === f
                ? 'bg-blood text-white'
                : 'border border-white/15 text-zinc-400 hover:border-red-700'
            }`}
          >
            {f}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
        {list.map((x) => (
          <TitleCard key={x.id} item={x} />
        ))}
      </div>
      {!list.length && (
        <p className="py-20 text-center text-zinc-500">No titles found. Try another search.</p>
      )}
    </main>
  );
}

export default function Catalog() {
  return (
    <Suspense fallback={
      <main className="mx-auto min-h-screen max-w-7xl px-5 py-14">
        <p className="text-sm text-zinc-500">Loading catalog...</p>
      </main>
    }>
      <CatalogContent />
    </Suspense>
  );
}
