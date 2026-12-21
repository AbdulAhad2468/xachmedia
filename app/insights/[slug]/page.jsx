import Link from 'next/link';
import { notFound } from 'next/navigation';
import { insights } from '../../../lib/insights.mjs';

const site = 'https://www.xachmedia.com';

export function generateStaticParams() {
  return insights.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = insights.find((item) => item.slug === slug);
  if (!article) return {};
  return {
    title: `${article.title} | Xach Media`,
    description: article.description,
    alternates: { canonical: `/insights/${article.slug}` },
    openGraph: {
      type: 'article',
      url: `/insights/${article.slug}`,
      siteName: 'Xach Media',
      title: `${article.title} | Xach Media`,
      description: article.description,
      publishedTime: `${article.publishedOn}T12:00:00.000Z`,
      authors: ['https://www.xachmedia.com/about/abdul-hadi-khan'],
      images: [{ url: '/xach-purple-services-banner.png', width: 2172, height: 724, alt: 'Xach Media insights' }],
    },
  };
}

export default async function InsightArticlePage({ params }) {
  const { slug } = await params;
  const article = insights.find((item) => item.slug === slug);
  if (!article) notFound();

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${site}/insights/${article.slug}#article`,
    headline: article.title,
    description: article.description,
    datePublished: `${article.publishedOn}T12:00:00+00:00`,
    dateModified: `${article.publishedOn}T12:00:00+00:00`,
    mainEntityOfPage: `${site}/insights/${article.slug}`,
    author: { '@id': `${site}/#abdul-hadi-khan` },
    publisher: { '@id': `${site}/#organization` },
    image: `${site}/xach-purple-services-banner.png`,
    inLanguage: 'en',
  };

  return <main className="editorial-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
    <header className="editorial-header">
      <Link className="wordmark" href="/" aria-label="Xach Media home"><span className="logo-crop"><img src="/xach-purple-logo.png" alt="" width="52" height="52" /></span><span>Xach<span className="wordmark-media">media</span></span></Link>
      <nav aria-label="Page navigation"><Link href="/insights">All insights</Link><Link href="/about/abdul-hadi-khan">About</Link><Link className="button button-small" href="/#contact">Start a project</Link></nav>
    </header>
    <article className="editorial-content insight-article">
      <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/insights">Insights</Link><span>/</span><span aria-current="page">{article.title}</span></nav>
      <span className="eyebrow">XACH MEDIA · FIELD NOTE</span>
      <h1>{article.title}</h1>
      <p className="editorial-deck">{article.excerpt}</p>
      <p className="insight-byline">By <Link href="/about/abdul-hadi-khan">Abdul Hadi Khan</Link>, Founder &amp; CEO of Xach Media · <time dateTime={article.publishedOn}>{new Date(`${article.publishedOn}T12:00:00Z`).toLocaleDateString('en', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })}</time></p>
      <div className="insight-article-body">{article.sections.map((section) => <section key={section.heading}>
        <h2>{section.heading}</h2>
        {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        {section.items && <ul>{section.items.map((item) => <li key={item}>{item}</li>)}</ul>}
      </section>)}</div>
      {article.relatedLinks?.length > 0 && <nav className="related-services" aria-label="Related Xach Media pages"><span className="eyebrow">RELATED PAGES</span><div>{article.relatedLinks.map((item) => <Link href={item.href} key={item.href}>{item.title}<span aria-hidden="true">↗</span></Link>)}</div></nav>}
      <section className="editorial-cta"><span className="eyebrow">NEXT STEP</span><h2>Need a plan for your business?</h2><p>Explore Xach Media services and discuss a clear scope for your goals.</p><div className="founder-actions"><Link className="button" href="/#services">Explore services</Link><Link className="button button-outline" href="/#contact">Start a conversation</Link></div></section>
      <nav className="related-services" aria-label="More insights"><span className="eyebrow">MORE FROM XACH MEDIA</span><div>{insights.filter((item) => item.slug !== article.slug).map((item) => <Link href={`/insights/${item.slug}`} key={item.slug}>{item.title}<span aria-hidden="true">↗</span></Link>)}</div></nav>
      <footer className="editorial-footer"><span>© {new Date().getFullYear()} Xach Media · Led by Abdul Hadi Khan</span><Link href="/">Built for Growth. Structured for Scale.</Link></footer>
    </article>
  </main>;
}
