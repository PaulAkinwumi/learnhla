import { useEffect, useMemo, useState } from 'react';
import { Play, MonitorPlay } from 'lucide-react';
import { listRows, youtubeThumb, youtubeWatchUrl, type Webinar as WebinarRow } from '@/lib/api';
import { isSupabaseConfigured } from '@/lib/supabase';

const categories = ['All', 'Leadership', 'Governance', 'Clinical Excellence', 'Public Health Policy'] as const;
const PAGE_SIZE = 9; // 3 rows x 3 columns

export default function WebinarsPage() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [rows, setRows] = useState<WebinarRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setRows([]);
      setLoading(false);
      return;
    }
    let cancelled = false;
    listRows<WebinarRow>('webinars')
      .then((data) => {
        if (!cancelled) setRows(data);
      })
      .catch(() => {
        if (!cancelled) setRows([]);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return rows;
    return rows.filter((w) => w.category === activeCategory);
  }, [rows, activeCategory]);

  useEffect(() => {
    setPage(1);
  }, [activeCategory]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paged = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, currentPage]);

  const pageNumbers = useMemo(() => {
    const pages: (number | string)[] = [];
    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
      return pages;
    }
    pages.push(1);
    const start = Math.max(2, currentPage - 1);
    const end = Math.min(totalPages - 1, currentPage + 1);
    if (start > 2) pages.push('...');
    for (let i = start; i <= end; i++) pages.push(i);
    if (end < totalPages - 1) pages.push('...');
    pages.push(totalPages);
    return pages;
  }, [currentPage, totalPages]);

  return (
    <div className="flex-grow pt-[120px] pb-24 px-margin-mobile md:px-margin-desktop w-full flex flex-col gap-12">
      {/* Hero Section */}
      <section className="flex flex-col gap-4 max-w-3xl">
        <h1 className="font-display-lg-mobile text-display-lg-mobile md:font-display-lg md:text-display-lg text-on-background">
          Expert Perspectives on African Health Systems
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant">
          Join thought leaders, clinicians, and policymakers in our ongoing webinar series dedicated to advancing
          healthcare excellence across the continent.
        </p>
      </section>

      {/* Category Tabs */}
      <section className="border-b border-outline-variant overflow-x-auto whitespace-nowrap pb-2">
        <div className="flex gap-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`font-label-bold text-label-bold pb-2 px-1 transition-colors ${
                activeCategory === cat
                  ? 'text-secondary border-b-2 border-secondary'
                  : 'text-on-surface-variant'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Webinar Card Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
        {loading ? (
          <div className="col-span-full text-on-surface-variant font-body-md">Loading webinars…</div>
        ) : filtered.length === 0 ? (
          <div className="col-span-full text-on-surface-variant font-body-md">
            No webinars available yet.
          </div>
        ) : (
          paged.map((webinar) => (
            <article
              key={webinar.id}
              className="video-card bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden flex flex-col shadow-sm group"
            >
              <div className="relative w-full aspect-video overflow-hidden bg-surface-container">
                <img
                  src={youtubeThumb(webinar.youtube_url)}
                  alt={webinar.title}
                  className="w-full h-full object-cover transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/10" />
                <a
                  href={youtubeWatchUrl(webinar.youtube_url)}
                  target="_blank"
                  rel="noreferrer"
                  className="play-button-overlay absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#FF0000] text-white rounded-lg w-14 h-10 flex items-center justify-center shadow-lg"
                  aria-label={`Watch ${webinar.title}`}
                >
                  <Play size={20} fill="currentColor" className="ml-0.5" />
                </a>
                <div className="absolute bottom-3 right-3 bg-[#FF0000] text-white font-label-bold text-[10px] py-1 px-2 rounded flex items-center gap-1">
                  <MonitorPlay size={14} />
                  Watch on YouTube
                </div>
              </div>

              <div className="p-6 flex flex-col gap-3 flex-grow">
                <span className="font-label-bold text-label-bold text-secondary">#{webinar.category}</span>
                <h3 className="font-headline-sm text-headline-sm text-on-background">
                  {webinar.title}
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-auto">{webinar.speakers}</p>
              </div>
            </article>
          ))
        )}
      </section>

      {!loading && filtered.length > PAGE_SIZE && (
        <div className="flex justify-center items-center gap-2 flex-wrap">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="px-4 py-2 border border-outline-variant rounded font-label-bold text-label-bold text-on-surface-variant transition-colors disabled:opacity-50"
          >
            Previous
          </button>
          {pageNumbers.map((p, i) =>
            typeof p === 'string' ? (
              <span key={`ellipsis-${i}`} className="text-outline-variant px-2">
                ...
              </span>
            ) : (
              <button
                key={p}
                onClick={() => setPage(p)}
                className={`w-10 h-10 border font-label-bold text-label-bold rounded flex items-center justify-center transition-colors ${
                  p === currentPage
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-outline-variant text-on-surface-variant'
                }`}
              >
                {p}
              </button>
            ),
          )}
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="px-4 py-2 border border-outline-variant rounded font-label-bold text-label-bold text-on-surface-variant transition-colors disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
