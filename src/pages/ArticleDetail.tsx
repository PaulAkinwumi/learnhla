import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import ArticlePage from '@/components/ArticlePage';
import { getRow, type AlumniStory, type Insight, type NewsPost } from '@/lib/api';
import { formatDateTime } from '@/lib/format';

function ArticleState({ message }: { message: string }) {
  return (
    <div className="w-full pt-[120px] pb-16 md:pb-24 bg-surface">
      <div className="max-w-[980px] mx-auto px-margin-mobile md:px-margin-desktop">
        <p className="font-body-lg text-body-lg text-on-surface-variant">{message}</p>
      </div>
    </div>
  );
}

export function InsightArticlePage() {
  const { id } = useParams<{ id: string }>();
  const [row, setRow] = useState<Insight | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!id) {
      setNotFound(true);
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
    getRow<Insight>('insights', id)
      .then((data) => {
        if (cancelled) return;
        if (!data) {
          setNotFound(true);
          setRow(null);
          return;
        }
        setRow(data);
      })
      .catch(() => {
        if (!cancelled) setNotFound(true);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) return <ArticleState message="Loading insight…" />;
  if (notFound || !row) return <ArticleState message="Insight not found." />;

  const eyebrow = row.categories?.[0] ? `#${row.categories[0].replace(/\s+/g, '')}` : 'Insight';
  const date = row.created_at ? formatDateTime(row.created_at) : '';
  const meta = [row.author ? `By ${row.author}` : '', date].filter(Boolean).join(' • ');

  return (
    <ArticlePage
      eyebrow={eyebrow}
      title={row.title}
      meta={meta}
      image={row.image_url}
      content={row.content || row.excerpt}
      backTo="/insights"
      backLabel="Back to Insights"
    />
  );
}

export function AlumniStoryPage() {
  const { id } = useParams<{ id: string }>();
  const [row, setRow] = useState<AlumniStory | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!id) {
      setNotFound(true);
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
    getRow<AlumniStory>('alumni_stories', id)
      .then((data) => {
        if (cancelled) return;
        if (!data) {
          setNotFound(true);
          setRow(null);
          return;
        }
        setRow(data);
      })
      .catch(() => {
        if (!cancelled) setNotFound(true);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) return <ArticleState message="Loading story…" />;
  if (notFound || !row) return <ArticleState message="Story not found." />;

  return (
    <ArticlePage
      eyebrow="Alumni Impact Story"
      title={row.name}
      meta={row.designation}
      image={row.image_url}
      content={row.story}
      backTo="/resources"
      backLabel="Back to Resources"
    />
  );
}

export function NewsArticlePage() {
  const { id } = useParams<{ id: string }>();
  const [row, setRow] = useState<NewsPost | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!id) {
      setNotFound(true);
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
    getRow<NewsPost>('news_posts', id)
      .then((data) => {
        if (cancelled) return;
        if (!data) {
          setNotFound(true);
          setRow(null);
          return;
        }
        setRow(data);
      })
      .catch(() => {
        if (!cancelled) setNotFound(true);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) return <ArticleState message="Loading news article…" />;
  if (notFound || !row) return <ArticleState message="News article not found." />;

  return (
    <ArticlePage
      eyebrow={row.date_label || 'Academy News'}
      title={row.title}
      meta="Academy News & Announcements"
      image={row.image_url}
      content={row.content || `<p>${row.excerpt}</p>`}
      backTo="/resources"
      backLabel="Back to Resources"
    />
  );
}
