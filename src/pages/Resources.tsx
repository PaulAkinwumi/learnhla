import { useEffect, useState } from 'react';
import { ArrowRight, PlayCircle } from 'lucide-react';
import { listRows, youtubeThumb, youtubeWatchUrl, type GalleryImage, type VideoArchive, type AlumniStory, type NewsPost } from '@/lib/api';
import { isSupabaseConfigured } from '@/lib/supabase';

export default function ResourcesPage() {
  const [gallery, setGallery] = useState<GalleryImage[]>([]);
  const [videos, setVideos] = useState<VideoArchive[]>([]);
  const [alumni, setAlumni] = useState<AlumniStory[]>([]);
  const [news, setNews] = useState<NewsPost[]>([]);
  const [loading, setLoading] = useState(true);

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
  return (
    <div className="flex-grow">
      {/* Page Header */}
      <header className="py-24 px-margin-mobile md:px-margin-desktop text-center">
        <h1 className="font-display-lg text-display-lg text-on-background mb-6">Resource Hub</h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl mx-auto">
          Access our comprehensive archive of training materials, impact stories, and organizational updates. Designed to
          support continued excellence in healthcare leadership.
        </p>
      </header>

      {/* Main Content */}
      <main className="px-margin-mobile md:px-margin-desktop space-y-32 pb-32">
        {/* Training Photo Gallery */}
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
                <div
                  key={item.id}
                  className="bg-surface-container-lowest rounded-lg border border-surface-variant overflow-hidden hover:shadow-[0px_4px_20px_rgba(11,37,69,0.05)] transition-shadow duration-300"
                >
                  <img src={item.image_url} alt={item.title} className="w-full h-48 object-cover" />
                  <div className="p-6">
                    <span className="font-label-bold text-label-bold text-secondary block mb-2">{item.date_label}</span>
                    <h3 className="font-headline-sm text-headline-sm text-on-background">{item.title}</h3>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Training Video Library */}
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
                    className="bg-surface-container-lowest rounded-lg border border-surface-variant overflow-hidden group cursor-pointer block"
                  >
                    <div className="relative h-48 bg-surface-variant">
                      <img src={youtubeThumb(video.youtube_url)} alt={video.title} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-primary/20 flex items-center justify-center group-hover:bg-primary/40 transition-colors">
                        <PlayCircle size={56} className="text-on-primary opacity-90" fill="currentColor" />
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="font-headline-sm text-headline-sm text-on-background mb-4 line-clamp-2">{video.title}</h3>
                      <span className="font-label-bold text-label-bold text-secondary flex items-center">Watch on YouTube</span>
                    </div>
                  </a>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Alumni Impact Stories */}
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
                <div
                  key={person.id}
                  className="bg-surface-container-lowest p-8 rounded-lg border border-surface-variant flex flex-col items-center text-center hover:shadow-[0px_4px_20px_rgba(11,37,69,0.05)] transition-shadow duration-300 relative overflow-hidden"
                >
                  <div className="w-24 h-24 rounded-full overflow-hidden mb-6 border-4 border-surface-container-low">
                    <img src={person.image_url} alt={person.name} className="w-full h-full object-cover" />
                  </div>
                  <h3 className="font-headline-sm text-headline-sm text-on-background mb-2">{person.name}</h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mb-6">{person.designation}</p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-4">{person.story}</p>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Academy News & Announcements */}
      <section className="px-margin-mobile md:px-margin-desktop pb-32 space-y-12">
        <div className="flex justify-between items-end mb-12 border-b border-outline-variant pb-4">
          <h2 className="font-headline-md text-headline-md text-on-background">Academy News & Announcements</h2>
        </div>
        {loading ? (
          <p className="text-on-surface-variant">Loading…</p>
        ) : news.length === 0 ? (
          <p className="text-on-surface-variant">No news yet.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
            {news.map((article) => (
              <div
                key={article.id}
                className="bg-surface-container-lowest rounded-lg border border-surface-variant overflow-hidden hover:shadow-[0px_4px_20px_rgba(11,37,69,0.05)] transition-shadow duration-300 flex flex-col"
              >
                <img src={article.image_url} alt={article.title} className="w-full h-48 object-cover" />
                <div className="p-6 flex flex-col flex-grow">
                  <span className="font-label-bold text-label-bold text-secondary block mb-2">{article.date_label}</span>
                  <h3 className="font-headline-sm text-headline-sm text-on-background mb-4">{article.title}</h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mb-6 line-clamp-3">{article.excerpt}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
