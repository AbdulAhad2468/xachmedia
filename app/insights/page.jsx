import Link from 'next/link';
import { insights } from '../../lib/insights.mjs';

export const metadata = {
  title: 'Digital Marketing Insights for Pakistan | Xach Media',
  description: 'Practical guidance from Xach Media on choosing a digital marketing agency, business digitalization, content research, and social media planning in Pakistan.',
  alternates: { canonical: '/insights' },
  openGraph: {
    type: 'website',
    url: '/insights',
    siteName: 'Xach Media',
    title: 'Digital Marketing Insights for Pakistan | Xach Media',
    description: 'Practical guidance on choosing a digital marketing agency, content research, social media planning, and business digitalization in Pakistan.',
    images: [{ url: '/xach-purple-services-banner.png', width: 2172, height: 724, alt: 'Xach Media digital marketing insights' }],
  },
};

export default function InsightsPage() {
  return <main className="editorial-page">
    <header className="editorial-header">
      <Link className="wordmark" href="/" aria-label="Xach Media home"><span className="logo-crop"><img src="/xach-purple-logo.png" alt="" width="52" height="52" /></span><span>Xach<span className="wordmark-media">media</span></span></Link>
      <nav aria-label="Page navigation"><Link href="/#services">Services</Link><Link href="/about/abdul-hadi-khan">About</Link><Link className="button button-small" href="/#contact">Start a project</Link></nav>
    </header>
    <section className="editorial-content insights-index">
      <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span aria-current="page">Insights</span></nav>
      <span className="eyebrow">NOTES FROM XACH MEDIA</span>
      <h1>Practical ideas.<br /><span>Clearer digital work.</span></h1>
      <p className="editorial-body">Guides from Xach Media on choosing a digital marketing agency, selecting digital platforms, researching content, and building a workable online presence in Pakistan. Written by Abdul Hadi Khan, Founder and CEO.</p>
      <div className="insight-cards">{insights.map((article) => <article className="insight-card" key={article.slug}>
        <span className="eyebrow">FIELD NOTE · {new Date(`${article.publishedOn}T12:00:00Z`).toLocaleDateString('en', { month: 'short', year: 'numeric', timeZone: 'UTC' })}</span>
        <h2><Link href={`/insights/${article.slug}`}>{article.title}</Link></h2>
        <p>{article.excerpt}</p>
        <Link className="text-link" href={`/insights/${article.slug}`}>Read the guide</Link>
      </article>)}</div>
      <div className="insights-founder"><span className="eyebrow">ABOUT THE AUTHOR</span><p><Link href="/about/abdul-hadi-khan">Abdul Hadi Khan</Link> is a student and the Founder &amp; CEO of Xach Media. <Link href="https://www.linkedin.com/in/abdul-hadi-khan-/" target="_blank" rel="noopener noreferrer">Connect with him on LinkedIn</Link>.</p></div>
      <footer className="editorial-footer"><span>© {new Date().getFullYear()} Xach Media · Led by Abdul Hadi Khan</span><Link href="/">Built for Growth. Structured for Scale.</Link></footer>
    </section>
  </main>;
}
