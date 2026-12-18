import { Link } from 'react-router-dom';

type ArticlePageProps = {
  eyebrow?: string;
  title: string;
  meta?: string;
  image?: string | null;
  content: string;
  backTo: string;
  backLabel: string;
};

export default function ArticlePage({
  eyebrow,
  title,
  meta,
  image,
  content,
  backTo,
  backLabel,
}: ArticlePageProps) {
  return (
    <article className="w-full pt-[120px] pb-16 md:pb-24 bg-surface">
      <div className="max-w-[980px] mx-auto px-margin-mobile md:px-margin-desktop">
        <Link
          to={backTo}
          className="inline-flex items-center justify-center px-5 py-2.5 border border-secondary text-secondary font-label-bold text-label-bold uppercase tracking-wider rounded hover:bg-secondary hover:text-on-primary transition-colors duration-200"
          aria-label={backLabel}
        >
          {backLabel}
        </Link>

        <header className="mt-10 md:mt-12">
          {eyebrow && (
            <p className="font-label-bold text-label-bold text-secondary uppercase tracking-wider mb-4">{eyebrow}</p>
          )}
          <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-background">
            {title}
          </h1>
          {meta && (
            <p className="mt-5 font-body-md text-body-md text-on-surface-variant">{meta}</p>
          )}
        </header>

        {image ? (
          <div className="mt-8 md:mt-10 rounded-lg border border-outline-variant overflow-hidden bg-surface-container-low">
            <img src={image} alt={title} className="w-full h-auto max-h-[560px] object-cover" loading="lazy" />
          </div>
        ) : null}

        <div className="mt-10 md:mt-12">
          {content && content.trim() ? (
            <div className="article-content font-body-lg text-body-lg text-on-surface" dangerouslySetInnerHTML={{ __html: content }} />
          ) : (
            <p className="font-body-lg text-body-lg text-on-surface-variant">
              The full content for this article is not available yet.
            </p>
          )}
        </div>

        <div className="mt-12 pt-8 border-t border-outline-variant">
          <Link
            to={backTo}
            className="inline-flex items-center justify-center px-5 py-2.5 bg-secondary text-on-primary border border-secondary font-label-bold text-label-bold uppercase tracking-wider rounded hover:bg-transparent hover:text-secondary transition-colors duration-200"
          >
            {backLabel}
          </Link>
        </div>
      </div>
    </article>
  );
}
