import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { listRows, type Insight as InsightRow } from '@/lib/api';
import { isSupabaseConfigured } from '@/lib/supabase';
import { formatDateTime } from '@/lib/format';

const categories = ['All Insights', 'Leadership', 'Policy', 'Clinical Excellence', 'Innovation', 'News'] as const;

function initials(name: string) {
  return name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

export default function InsightsPage() {
  const [activeCategory, setActiveCategory] = useState<string>('All Insights');
  const [rows, setRows] = useState<InsightRow[]>([]);
  const [loading, setLoading] = useState(true);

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
              <div className="flex items-center justify-between gap-4 mt-auto flex-wrap">
                <div className="flex items-center space-x-3 min-w-0">
                  <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-primary font-bold shrink-0">
                    {initials(featured.author || 'HLA')}
                  </div>
                  <div className="min-w-0">
                    <span className="font-label-bold text-label-bold text-on-surface block">{featured.author}</span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant block">{formatDateTime(featured.created_at)}</span>
                  </div>
                </div>
                <Link
                  to={`/insights/${featured.id}`}
                  className="inline-flex items-center justify-center px-5 py-2.5 border border-secondary bg-secondary text-on-primary font-label-bold text-label-bold uppercase tracking-wider rounded hover:bg-transparent hover:text-secondary transition-colors duration-200 shrink-0"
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
            {filtered.map((article) => (
              <div
                key={article.id}
                className="group bg-surface-container-lowest border border-surface-variant rounded flex flex-col overflow-hidden transition-all duration-300 shadow-sm hover:shadow-[0px_4px_20px_rgba(11,37,69,0.05)]"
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
                  <div className="mt-auto flex items-center justify-between gap-3">
                    <p className="font-label-bold text-label-bold text-primary uppercase tracking-wider min-w-0 truncate">{article.author}</p>
                    <Link
                      to={`/insights/${article.id}`}
                      className="inline-flex items-center justify-center px-4 py-2 border border-secondary text-secondary font-label-bold text-label-bold uppercase tracking-wider rounded hover:bg-secondary hover:text-on-primary transition-colors duration-200 shrink-0"
                    >
                      Read More
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
