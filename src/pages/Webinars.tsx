import { useEffect, useMemo, useState } from 'react';
import { Play, MonitorPlay } from 'lucide-react';
import { listRows, youtubeThumb, youtubeWatchUrl, type Webinar as WebinarRow } from '@/lib/api';
import { isSupabaseConfigured } from '@/lib/supabase';

const categories = ['All', 'Leadership', 'Governance', 'Clinical Excellence', 'Public Health Policy'] as const;

export default function WebinarsPage() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [rows, setRows] = useState<WebinarRow[]>([]);
  const [loading, setLoading] = useState(true);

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
          filtered.map((webinar) => (
            <article
              key={webinar.id}
              className="video-card bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden flex flex-col shadow-sm hover:shadow-md transition-shadow duration-300 group"
            >
              <div className="relative w-full aspect-video overflow-hidden bg-surface-container">
                <img
                  src={youtubeThumb(webinar.youtube_url)}
                  alt={webinar.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-primary/20 group-hover:bg-primary/10 transition-colors duration-300" />
                <a
                  href={youtubeWatchUrl(webinar.youtube_url)}
                  target="_blank"
                  rel="noreferrer"
                  className="play-button-overlay absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-on-primary rounded-full w-12 h-12 flex items-center justify-center shadow-lg transition-all duration-300 group-hover:bg-secondary"
                  aria-label={`Watch ${webinar.title}`}
                >
                  <Play size={24} fill="currentColor" />
                </a>
                <div className="absolute bottom-3 right-3 bg-primary/80 backdrop-blur-sm text-on-primary font-label-bold text-[10px] py-1 px-2 rounded flex items-center gap-1">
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
    </div>
  );
}
