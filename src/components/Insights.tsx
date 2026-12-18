import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Play, FileText } from 'lucide-react';
import {
  listRows,
  youtubeThumb,
  youtubeWatchUrl,
  type Publication,
  type Webinar,
} from '@/lib/api';
import { isSupabaseConfigured } from '@/lib/supabase';

const fallbackWebinar = {
  title: 'The Role of Effective Board Governance in Building a Stronger Healthcare System | WEBINAR SERIES',
  speakers: 'Healthcare Leadership Academy',
  youtube_url: '',
  dateLabel: 'Recorded August 30, 2025',
};

const fallbackPublications = [
  { title: 'The Power of Collaboration', meta: 'Policy Brief' },
  { title: 'Understanding and Leveraging Health Financing for Systems Strengthening.', meta: 'Working Paper' },
  { title: 'Leveraging Technology for Optimising Business Performance in Healthcare', meta: 'Case Study' },
];

export default function Insights() {
  const [webinar, setWebinar] = useState<Webinar | null>(null);
  const [publications, setPublications] = useState<Publication[]>([]);

  useEffect(() => {
    if (!isSupabaseConfigured) return;
    let cancelled = false;
    Promise.all([
      listRows<Webinar>('webinars').catch(() => [] as Webinar[]),
      listRows<Publication>('publications').catch(() => [] as Publication[]),
    ]).then(([webinars, pubs]) => {
      if (cancelled) return;
      setWebinar(webinars[0] ?? null);
      setPublications(pubs.slice(0, 3));
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const featured = webinar ?? null;
  const thumb = featured ? youtubeThumb(featured.youtube_url) : '';
  const watchUrl = featured ? youtubeWatchUrl(featured.youtube_url) : '/webinars';

  return (
    <section
      id="insights"
      className="w-full px-margin-mobile md:px-margin-desktop py-24 bg-background"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
        <div>
          <h2 className="font-headline-md text-headline-md text-on-background mb-4">Resources &amp; Insights</h2>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-xl">
            Latest research, policy briefs, and expert discussions shaping the future of African healthcare.
          </p>
        </div>
        <Link
          className="hidden md:inline-flex items-center justify-center font-label-bold text-label-bold text-primary border border-primary px-5 py-2.5 rounded whitespace-nowrap hover:bg-primary/5 transition-colors"
          to="/resources"
        >
          View All Resources
        </Link>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter">
        <div className="lg:col-span-2 bg-surface-container-lowest rounded-xl border border-surface-container-highest overflow-hidden shadow-sm flex flex-col sm:flex-row group">
          <a
            href={watchUrl}
            target={featured ? '_blank' : undefined}
            rel={featured ? 'noreferrer' : undefined}
            className="sm:w-2/5 relative block"
          >
            {thumb ? (
              <img
                src={thumb}
                alt={featured?.title ?? 'Featured webinar'}
                className="bg-cover bg-center w-full h-full min-h-[200px] object-cover"
              />
            ) : (
              <div className="flex h-full min-h-[200px] w-full items-center justify-center bg-surface-container-low">
                <Play size={48} className="text-primary" />
              </div>
            )}
            <div className="absolute inset-0 bg-primary/20 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
              <Play size={56} className="text-white bg-black/40 rounded-full p-2 backdrop-blur-sm" fill="white" />
            </div>
            <div className="absolute top-4 left-4 bg-primary text-white font-label-bold text-label-bold px-2 py-1 rounded text-xs">
              Latest Webinar
            </div>
          </a>
          <div className="p-8 sm:w-3/5 flex flex-col justify-center">
            <span className="font-label-bold text-label-bold text-outline mb-2">
              {featured ? featured.category : fallbackWebinar.dateLabel}
            </span>
            <h3 className="font-headline-sm text-headline-sm text-on-background mb-4">
              {featured ? featured.title : fallbackWebinar.title}
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant mb-6 line-clamp-2">
              {featured
                ? `A session with ${featured.speakers}.`
                : 'The webinar emphasised how crucial effective board governance is in driving healthcare sustainability and quality…'}
            </p>
            <Link
              to="/webinars"
              className="mt-auto inline-flex items-center justify-center self-start font-label-bold text-label-bold text-primary border border-primary px-5 py-2.5 rounded hover:bg-primary/5 transition-colors"
            >
              Watch Recording
            </Link>
          </div>
        </div>

        <div className="bg-surface-container-lowest rounded-xl border border-surface-container-highest p-6 shadow-sm flex flex-col">
          <h4 className="font-headline-sm text-headline-sm text-on-background mb-6 border-b border-surface-container-highest pb-4">
            Latest Publications
          </h4>
          <div className="space-y-6 flex-grow">
            {(publications.length > 0
              ? publications.map((pub) => ({
                  title: pub.title,
                  meta: [pub.categories?.[0], pub.pub_date].filter(Boolean).join(' • '),
                }))
              : fallbackPublications
            ).map((b) => (
              <Link key={b.title} to="/publications" className="group flex gap-4">
                <div className="flex-shrink-0 mt-1">
                  <FileText className="text-primary" size={22} />
                </div>
                <div>
                  <h5 className="font-label-bold text-label-bold text-on-background leading-tight mb-1 group-hover:text-primary transition-colors">
                    {b.title}
                  </h5>
                  <p className="font-body-sm text-body-sm text-on-surface-variant text-xs mb-2">{b.meta}</p>
                  <span className="inline-flex items-center justify-center font-label-bold text-label-bold text-primary border border-primary px-4 py-2 rounded text-xs">
                    Read more
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
