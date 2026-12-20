import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { listRows, type Insight as InsightRow } from '@/lib/api';
import { isSupabaseConfigured } from '@/lib/supabase';

const categories = ['All Insights', 'Leadership', 'Policy', 'Clinical Excellence', 'Innovation', 'News'] as const;
const PAGE_SIZE = 9;

export default function InsightsPage() {
  const [activeCategory, setActiveCategory] = useState<string>('All Insights');
  const [rows, setRows] = useState<InsightRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setRows([]);
      setLoading(false);
      return;
    }
    let cancelled = false;
    listRows<InsightRow>('insights')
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

  const featured = rows[0] ?? null;
  const rest = rows.slice(1);

  const filtered = useMemo(() => {
    if (activeCategory === 'All Insights') return rest;
    return rest.filter((a) => a.categories.includes(activeCategory));
  }, [rest, activeCategory]);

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
    <div className="flex-grow flex flex-col w-full">
      {featured && (
        <section className="w-full px-margin-mobile md:px-margin-desktop py-10 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter bg-surface-container-lowest border border-surface-variant rounded-lg overflow-hidden shadow-sm">
            <div className="lg:col-span-7 h-64 md:h-96 lg:h-auto bg-surface-container flex items-center justify-center text-on-surface-variant overflow-hidden">
              {featured.image_url ? (
                <img src={featured.image_url} alt={featured.title} className="w-full h-full object-cover" />
              ) : (
                <span className="font-label-bold">Insight</span>
              )}
            </div>
            <div className="lg:col-span-5 p-8 lg:p-12 flex flex-col justify-center">
              <span className="font-label-bold text-label-bold text-secondary uppercase tracking-wider mb-4 block">
                {featured.categories?.[0] ? `#${featured.categories[0].replace(/\s+/g, '')}` : 'Insight'}
              </span>
              <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-background mb-6">
                {featured.title}
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-8">
                {featured.excerpt}
              </p>
              <div className="mt-auto">
                <Link
                  to={`/insights/${featured.id}`}
                  className="inline-flex items-center justify-center px-5 py-2.5 border border-secondary bg-secondary text-white font-label-bold text-label-bold uppercase tracking-wider rounded"
                >
                  Read More
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="w-full px-margin-mobile md:px-margin-desktop py-8 border-b border-surface-variant">
        <div className="flex overflow-x-auto pb-4 gap-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`font-label-bold text-label-bold uppercase tracking-wider whitespace-nowrap pb-1 ${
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

      <section className="w-full px-margin-mobile md:px-margin-desktop py-16">
        {loading ? (
          <p className="text-on-surface-variant font-body-md">Loading insights…</p>
        ) : filtered.length === 0 ? (
          <p className="text-on-surface-variant font-body-md">No insights published yet.</p>
        ) : (
          <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
            {paged.map((article) => (
              <div
                key={article.id}
                className="group bg-surface-container-lowest border border-surface-variant rounded flex flex-col overflow-hidden transition-all duration-300 shadow-sm"
              >
                <div className="h-48 w-full overflow-hidden bg-surface-container flex items-center justify-center text-on-surface-variant">
                  {article.image_url ? (
                    <img src={article.image_url} alt={article.title} className="w-full h-full object-cover" loading="lazy" />
                  ) : (
                    <span className="font-label-bold">Insight</span>
                  )}
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex justify-between items-center mb-3">
                    <span className="font-label-bold text-label-bold text-secondary uppercase tracking-wider">
                      {article.categories?.[0] ? `#${article.categories[0].replace(/\s+/g, '')}` : '#Insight'}
                    </span>
                  </div>
                  <h3 className="font-headline-sm text-headline-sm text-on-background mb-3">{article.title}</h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mb-6 flex-grow">{article.excerpt}</p>
                  <div className="mt-auto">
                    <p className="font-label-bold text-label-bold text-primary uppercase tracking-wider mb-4">{article.author}</p>
                    <Link
                      to={`/insights/${article.id}`}
                      className="inline-flex items-center justify-center px-4 py-2 border border-secondary text-secondary font-label-bold text-label-bold uppercase tracking-wider rounded"
                    >
                      Read More
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filtered.length > PAGE_SIZE && (
            <div className="mt-12 flex justify-center items-center gap-2 flex-wrap">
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
          </>
        )}
      </section>
    </div>
  );
}
