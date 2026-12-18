import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Play, X } from 'lucide-react';
import { listRows, youtubeThumb, youtubeWatchUrl, type GalleryImage, type VideoArchive, type AlumniStory, type NewsPost } from '@/lib/api';
import { isSupabaseConfigured } from '@/lib/supabase';

type GalleryPreview = { title: string; date_label: string; image_url: string };

function CardShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-surface-container-lowest rounded-lg border border-surface-variant overflow-hidden hover:shadow-[0px_4px_20px_rgba(11,37,69,0.05)] transition-shadow duration-300 flex flex-col h-full">
      {children}
    </div>
  );
}

function CardBody({ children }: { children: React.ReactNode }) {
  return <div className="p-6 flex flex-col flex-grow text-left">{children}</div>;
}

const outlineBtn =
  'inline-flex items-center justify-center self-start px-4 py-2 border border-secondary text-secondary font-label-bold text-label-bold uppercase tracking-wider rounded hover:bg-secondary hover:text-on-primary transition-colors duration-200';

export default function ResourcesPage() {
  const [gallery, setGallery] = useState<GalleryImage[]>([]);
  const [videos, setVideos] = useState<VideoArchive[]>([]);
  const [alumni, setAlumni] = useState<AlumniStory[]>([]);
  const [news, setNews] = useState<NewsPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [preview, setPreview] = useState<GalleryPreview | null>(null);

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
    Promise.all([
      listRows<GalleryImage>('gallery_images'),
      listRows<VideoArchive>('video_archives'),
      listRows<AlumniStory>('alumni_stories'),
      listRows<NewsPost>('news_posts'),
    ])
      .then(([g, v, a, n]) => {
        if (!cancelled) {
          setGallery(g);
          setVideos(v);
          setAlumni(a);
          setNews(n);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setGallery([]);
          setVideos([]);
          setAlumni([]);
          setNews([]);
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!preview) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreview(null);
    };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [preview]);

  return (
    <div className="flex-grow">
      <header className="py-24 px-margin-mobile md:px-margin-desktop text-center">
        <h1 className="font-display-lg text-display-lg text-on-background mb-6">Resource Hub</h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl mx-auto">
          Access our comprehensive archive of training materials, impact stories, and organisational updates. Designed to
          support continued excellence in healthcare leadership.
        </p>
      </header>

      <main className="px-margin-mobile md:px-margin-desktop space-y-32 pb-32">
        <section>
          <div className="flex justify-between items-end mb-12 border-b border-outline-variant pb-4">
            <h2 className="font-headline-md text-headline-md text-on-background">Training in Action</h2>
          </div>
          {loading ? (
            <p className="text-on-surface-variant">Loading…</p>
          ) : gallery.length === 0 ? (
            <p className="text-on-surface-variant">No gallery items yet.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
              {gallery.map((item) => (
                <CardShell key={item.id}>
                  <button
                    type="button"
                    onClick={() => setPreview({ title: item.title, date_label: item.date_label, image_url: item.image_url })}
                    className="block w-full text-left"
                    aria-label={`View full image: ${item.title}`}
                  >
                    <img src={item.image_url} alt={item.title} className="h-48 w-full object-cover" />
                  </button>
                  <CardBody>
                    <span className="font-label-bold text-label-bold text-secondary block mb-2">{item.date_label}</span>
                    <h3 className="font-headline-sm text-base text-on-background">{item.title}</h3>
                    <div className="mt-auto pt-5">
                      <button
                        type="button"
                        onClick={() => setPreview({ title: item.title, date_label: item.date_label, image_url: item.image_url })}
                        className={outlineBtn}
                      >
                        View Image
                      </button>
                    </div>
                  </CardBody>
                </CardShell>
              ))}
            </div>
          )}
        </section>

        <section className="bg-surface-container-low -mx-margin-mobile px-margin-mobile md:-mx-margin-desktop md:px-margin-desktop py-24 border-y border-outline-variant">
          <div>
            <div className="flex justify-between items-end mb-12 border-b border-outline-variant pb-4">
              <h2 className="font-headline-md text-headline-md text-on-background">Video Archives</h2>
            </div>
            {loading ? (
              <p className="text-on-surface-variant">Loading…</p>
            ) : videos.length === 0 ? (
              <p className="text-on-surface-variant">No videos yet.</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
                {videos.map((video) => (
                  <a
                    key={video.id}
                    href={youtubeWatchUrl(video.youtube_url)}
                    target="_blank"
                    rel="noreferrer"
                    className="bg-surface-container-lowest rounded-lg border border-surface-variant overflow-hidden hover:shadow-[0px_4px_20px_rgba(11,37,69,0.05)] transition-shadow duration-300 flex flex-col h-full group"
                  >
                    <div className="relative h-48 bg-surface-variant">
                      <img src={youtubeThumb(video.youtube_url)} alt={video.title} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-primary/10 flex items-center justify-center group-hover:bg-primary/25 transition-colors duration-200">
                        <span className="bg-[#FF0000] text-white rounded-lg w-14 h-10 flex items-center justify-center shadow-lg">
                          <Play size={20} fill="currentColor" className="ml-0.5" />
                        </span>
                      </div>
                    </div>
                    <CardBody>
                      <h3 className="font-headline-sm text-base text-on-background line-clamp-2">{video.title}</h3>
                      <div className="mt-auto pt-5">
                        <span className={outlineBtn}>Watch on YouTube</span>
                      </div>
                    </CardBody>
                  </a>
                ))}
              </div>
            )}
          </div>
        </section>

        <section>
          <div className="flex justify-between items-end mb-12 border-b border-outline-variant pb-4">
            <h2 className="font-headline-md text-headline-md text-on-background">Alumni Impact Stories</h2>
          </div>
          {loading ? (
            <p className="text-on-surface-variant">Loading…</p>
          ) : alumni.length === 0 ? (
            <p className="text-on-surface-variant">No alumni stories yet.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
              {alumni.map((person) => (
                <CardShell key={person.id}>
                  <img src={person.image_url} alt={person.name} className="h-48 w-full object-cover" />
                  <CardBody>
                    <h3 className="font-headline-sm text-base text-on-background mb-2">{person.name}</h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">{person.designation}</p>
                    <div className="mt-auto pt-5">
                      <Link to={`/resources/alumni/${person.id}`} className={outlineBtn}>
                        Read Story
                      </Link>
                    </div>
                  </CardBody>
                </CardShell>
              ))}
            </div>
          )}
        </section>

        <section>
          <div className="flex justify-between items-end mb-12 border-b border-outline-variant pb-4">
            <h2 className="font-headline-md text-headline-md text-on-background">Academy News &amp; Announcements</h2>
          </div>
          {loading ? (
            <p className="text-on-surface-variant">Loading…</p>
          ) : news.length === 0 ? (
            <p className="text-on-surface-variant">No news yet.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
              {news.map((article) => (
                <CardShell key={article.id}>
                  <img src={article.image_url} alt={article.title} className="h-48 w-full object-cover" />
                  <CardBody>
                    <span className="font-label-bold text-label-bold text-secondary block mb-2">{article.date_label}</span>
                    <h3 className="font-headline-sm text-base text-on-background">{article.title}</h3>
                    <div className="mt-auto pt-5">
                      <Link to={`/resources/news/${article.id}`} className={outlineBtn}>
                        Read More
                      </Link>
                    </div>
                  </CardBody>
                </CardShell>
              ))}
            </div>
          )}
        </section>
      </main>

      {preview && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6">
          <div className="fixed inset-0 bg-on-surface/70 backdrop-blur-sm" onClick={() => setPreview(null)} />
          <div className="relative w-full max-w-5xl bg-surface-container-lowest rounded-xl border border-outline-variant shadow-[0_-20px_60px_rgba(25,28,30,0.35)] overflow-hidden">
            <div className="h-1.5 w-full bg-secondary" />
            <div className="flex items-start justify-between gap-4 px-5 md:px-6 py-4 border-b border-outline-variant">
              <div>
                <p className="font-label-bold text-label-bold text-secondary uppercase tracking-wider">{preview.date_label}</p>
                <h2 className="font-headline-sm text-headline-sm text-on-background mt-1">{preview.title}</h2>
              </div>
              <button
                type="button"
                onClick={() => setPreview(null)}
                aria-label="Close image"
                className="w-9 h-9 rounded-full bg-surface-container hover:bg-secondary hover:text-on-primary flex items-center justify-center text-on-surface transition-colors duration-200 shrink-0"
              >
                <X size={18} />
              </button>
            </div>
            <div className="p-4 md:p-6 bg-surface-container-low flex items-center justify-center">
              <img
                src={preview.image_url}
                alt={preview.title}
                className="max-h-[75vh] w-auto max-w-full object-contain rounded"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
