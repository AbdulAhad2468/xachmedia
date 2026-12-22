import Link from 'next/link';
import { notFound } from 'next/navigation';
import { clientProjects } from '../../../lib/client-projects.mjs';

const site = 'https://www.xachmedia.com';

export function generateStaticParams() {
  return clientProjects.map(({ slug }) => ({ slug }));
}

function getProject(slug) {
  return clientProjects.find((project) => project.slug === slug);
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.client} Project Scope | Xach Media`,
    description: project.description,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      type: 'article',
      url: `/work/${project.slug}`,
      siteName: 'Xach Media',
      images: ['/xach-purple-services-banner.png'],
      title: `${project.client} Project Scope | Xach Media`,
      description: project.description,
    },
  };
}

export default async function ClientProjectPage({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    '@id': `${site}/work/${project.slug}#project`,
    url: `${site}/work/${project.slug}`,
    name: project.title,
    description: project.description,
    creator: { '@id': `${site}/#organization` },
    about: { '@type': 'Organization', name: project.client, sameAs: project.clientUrl },
    genre: project.category,
    isPartOf: { '@id': `${site}/work#collection` },
  };

  return <main className="editorial-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
    <header className="editorial-header">
      <Link className="wordmark" href="/" aria-label="Xach Media home"><span className="logo-crop"><img src="/xach-purple-logo.png" alt="" width="52" height="52" /></span><span>Xach<span className="wordmark-media">media</span></span></Link>
      <nav aria-label="Page navigation"><Link href="/work">Client work</Link><Link href="/#services">Services</Link><Link className="button button-small" href="/#contact">Start a project</Link></nav>
    </header>
    <article className="editorial-content founder-editorial">
      <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/work">Client work</Link><span>/</span><span aria-current="page">{project.client}</span></nav>
      <span className="eyebrow">{project.category.toUpperCase()} · XACH MEDIA</span>
      {project.logo && <img className="project-logo" src={project.logo} width="144" height="41" alt={project.client + " logo"} />}
        <h1>{project.title}</h1>
      <p className="editorial-deck">{project.summary}</p>
      <section className="editorial-copy">
        <span className="eyebrow">PROJECT CONTEXT</span>
        <h2>A collaboration shaped around the client’s workflow.</h2>
        <p>{project.context}</p>
        <h2>Xach Media’s role</h2>
        <p>{project.role}</p>
        <h2>What the work delivers</h2>
        <p>{project.delivery}</p>
        <h2>Where the scope sits</h2>
        <p>{project.boundary}</p>
      </section>
      <section className="editorial-panel"><span className="eyebrow">CLIENT PROFILE</span><h2>{project.client}</h2><p>View the client’s public profile for its current work and content.</p><a className="button button-outline" href={project.clientUrl} target="_blank" rel="noopener noreferrer">Visit {project.client} <span aria-hidden="true">↗</span></a></section>
      <nav className="related-services" aria-label="Related Xach Media services"><span className="eyebrow">RELATED SERVICES</span><div>{project.relatedServices.map((service) => <Link href={service.href} key={service.href}>{service.title}<span aria-hidden="true">↗</span></Link>)}</div></nav>
      <section className="editorial-cta"><span className="eyebrow">YOUR PROJECT</span><h2>Need a scope shaped around your team?</h2><p>Xach Media will agree the responsibilities, deliverables, duration, and investment before work begins.</p><div className="founder-actions"><Link className="button" href="/#contact">Discuss a project</Link><Link className="button button-outline" href="/work">View other client work</Link></div></section>
      <footer className="editorial-footer"><span>© {new Date().getFullYear()} Xach Media · Led by Abdul Hadi Khan</span><Link href="/">Built for Growth. Structured for Scale.</Link></footer>
    </article>
  </main>;
}
