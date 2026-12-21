import Link from 'next/link';
import { notFound } from 'next/navigation';
import { servicePages } from '../../../lib/service-pages.mjs';

const site = 'https://www.xachmedia.com';

export function generateStaticParams() {
  return servicePages.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = servicePages.find((item) => item.slug === slug);
  if (!service) return {};
  return {
    title: `${service.title} | Xach Media`,
    description: service.description,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      type: 'article',
      url: `/services/${service.slug}`,
      siteName: 'Xach Media',
      title: `${service.title} | Xach Media`,
      description: service.description,
      images: [{ url: '/xach-purple-services-banner.png', width: 2172, height: 724, alt: 'Xach Media services' }],
    },
  };
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const service = servicePages.find((item) => item.slug === slug);
  if (!service) notFound();

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.description,
    url: `${site}/services/${service.slug}`,
    provider: { '@id': `${site}/#organization` },
    areaServed: service.areaServed || [{ '@type': 'Country', name: 'Pakistan' }, 'Remote clients'],
  };

  return <main className="editorial-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
    <header className="editorial-header">
      <Link className="wordmark" href="/" aria-label="Xach Media home"><span className="logo-crop"><img src="/xach-purple-logo.png" alt="" width="52" height="52" /></span><span>Xach<span className="wordmark-media">media</span></span></Link>
      <nav aria-label="Page navigation"><Link href="/#services">All services</Link><Link href="/about/abdul-hadi-khan">About</Link><Link className="button button-small" href="/#contact">Start a project</Link></nav>
    </header>
    <article className="editorial-content">
      <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/#services">Services</Link><span>/</span><span aria-current="page">{service.title}</span></nav>
      <span className="eyebrow">XACH MEDIA · {service.nav.toUpperCase()}</span>
      <h1>{service.title}</h1>
      <p className="editorial-deck">{service.intro}</p>
      <p className="editorial-body">{service.body}</p>
      <section className="editorial-panel" aria-labelledby="service-scope">
        <span className="eyebrow">A CLEAR SCOPE, FROM THE START</span>
        <h2 id="service-scope">What the work can include</h2>
        <ul>{service.points.map((point) => <li key={point}>{point}</li>)}</ul>
      </section>
      <section className="editorial-copy" aria-labelledby="service-approach">
        <span className="eyebrow">HOW WE WORK</span>
        <h2 id="service-approach">Built around your business.</h2>
        <p>{service.approach}</p>
      </section>
      <section className="editorial-copy editorial-faq" aria-labelledby="service-questions">
        <span className="eyebrow">GOOD QUESTIONS</span>
        <h2 id="service-questions">A few useful details.</h2>
        {service.faq.map((entry) => {
          const [question, answer] = entry.split('? ');
          return <div className="editorial-answer" key={entry}><h3>{question}?</h3><p>{answer}</p></div>;
        })}
      </section>
      <section className="editorial-cta"><span className="eyebrow">A GOOD PLACE TO START</span><h2>Let’s scope the right next step.</h2><p>Share your goals and we’ll discuss the work, timeline, and investment that fit.</p><Link className="button" href="/#contact">Discuss {service.nav.toLowerCase()}</Link></section>
      {service.relatedProjects?.length > 0 && <nav className="related-services" aria-label="Related client project notes"><span className="eyebrow">SEE HOW THIS WORK IS SCOPED</span><div>{service.relatedProjects.map((project) => <Link href={project.href} key={project.href}>{project.title}<span aria-hidden="true">↗</span></Link>)}</div></nav>}
      <nav className="related-services" aria-label="Other services"><span className="eyebrow">EXPLORE MORE</span><div>{servicePages.filter((item) => item.slug !== service.slug).map((item) => <Link href={`/services/${item.slug}`} key={item.slug}>{item.title}<span aria-hidden="true">↗</span></Link>)}</div></nav>
      <footer className="editorial-footer"><span>© {new Date().getFullYear()} Xach Media · Led by Abdul Hadi Khan</span><Link href="/">Built for Growth. Structured for Scale.</Link></footer>
    </article>
  </main>;
}
