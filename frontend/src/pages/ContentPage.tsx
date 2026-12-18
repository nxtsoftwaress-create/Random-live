import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowRight, ChevronRight } from "lucide-react";
import { Button } from "../components/ui/Button";
import { AdSlot } from "../components/AdSlot";
import { findArticle, GUIDES, type Article } from "../content/articles";

function Section({ heading, paragraphs, bullets }: Article["sections"][number]) {
  return (
    <section className="mt-8">
      <h2 className="font-display text-xl font-semibold text-white">{heading}</h2>
      {paragraphs.map((p) => (
        <p key={p.slice(0, 40)} className="mt-3 text-sm leading-relaxed text-slate-300">
          {p}
        </p>
      ))}
      {bullets && (
        <ul className="mt-3 space-y-2">
          {bullets.map((b) => (
            <li key={b.slice(0, 40)} className="flex gap-2 text-sm leading-relaxed text-slate-300">
              <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brand-light" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

/** A long-form content page, looked up by the current `slug` route param. */
export default function ContentPage({ slug }: { slug?: string }) {
  const params = useParams<{ slug: string }>();
  const article = findArticle(slug ?? params.slug ?? "");

  if (!article) return <Navigate to="/" replace />;

  const isGuide = article.slug.startsWith("guides/");
  // Rotate the related list by this article's position so every guide is
  // linked from other guides, not just the first three in the list.
  const guideIndex = GUIDES.findIndex((g) => g.slug === article.slug);
  const related =
    guideIndex >= 0
      ? [1, 2, 3].map((offset) => GUIDES[(guideIndex + offset) % GUIDES.length])
      : GUIDES.slice(0, 3);

  return (
    <div className="mx-auto w-full max-w-3xl px-6 py-10">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-xs text-slate-500">
        <Link to="/" className="transition-colors hover:text-slate-300">
          Home
        </Link>
        <ChevronRight className="h-3 w-3" />
        {isGuide ? (
          <>
            <Link to="/guides" className="transition-colors hover:text-slate-300">
              Guides
            </Link>
            <ChevronRight className="h-3 w-3" />
          </>
        ) : null}
        <span className="text-slate-400">{article.heading}</span>
      </nav>

      <article className="glass-strong mt-4 p-7 sm:p-9">
        <h1 className="font-display text-3xl font-semibold leading-tight text-white">
          {article.heading}
        </h1>
        <p className="mt-2 text-xs text-slate-500">Updated {article.updated}</p>
        <p className="mt-4 text-base leading-relaxed text-slate-300">{article.intro}</p>

        {article.sections.slice(0, 2).map((section) => (
          <Section key={section.heading} {...section} />
        ))}

        <div className="mt-8">
          <AdSlot placement="content" format="horizontal" style={{ minHeight: 90 }} />
        </div>

        {article.sections.slice(2).map((section) => (
          <Section key={section.heading} {...section} />
        ))}

        {article.faq && article.faq.length > 0 && (
          <section className="mt-10 border-t border-white/10 pt-6">
            <h2 className="font-display text-xl font-semibold text-white">Common questions</h2>
            <dl className="mt-4 space-y-4">
              {article.faq.map((item) => (
                <div key={item.q}>
                  <dt className="text-sm font-medium text-white">{item.q}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-slate-400">{item.a}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        <div className="mt-10 rounded-2xl border border-brand/30 bg-brand/10 p-6 text-center">
          <p className="font-display text-lg font-semibold text-white">
            Ready to meet someone?
          </p>
          <p className="mt-1 text-sm text-slate-300">
            Free one-to-one video or text chat. No signup, matched in seconds.
          </p>
          <Link to="/" className="mt-4 inline-block">
            <Button size="lg" className="group">
              Start chatting
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>
      </article>

      {related.length > 0 && (
        <aside className="mt-8">
          <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-slate-500">
            More guides
          </h2>
          <ul className="mt-3 grid gap-3 sm:grid-cols-3">
            {related.map((g) => (
              <li key={g.slug}>
                <Link
                  to={`/${g.slug}`}
                  className="glass block h-full p-4 text-sm text-slate-300 transition-colors hover:text-white"
                >
                  {g.heading}
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      )}
    </div>
  );
}
