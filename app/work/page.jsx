import Link from 'next/link';
import { clientProjects } from '../../lib/client-projects.mjs';

const site = 'https://www.xachmedia.com';

export const metadata = {
  title: 'Client Work & Project Scopes | Xach Media',
  description: 'See how Xach Media works with Clean Wheels PK and Grid & Logic, with clear descriptions of each project scope and the studio’s role.',
  alternates: { canonical: '/work' },
  openGraph: {
    type: 'website',
    url: '/work',
    siteName: 'Xach Media',
    title: 'Client Work & Project Scopes | Xach Media',
    description: 'Current Xach Media client collaborations, described with clear project scopes and responsibilities.',
  },
};

export default function WorkPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${site}/work#collection`,
    url: `${site}/work`,
    name: 'Client Work & Project Scopes | Xach Media',
    description: 'Current Xach Media client collaborations with clearly described project scopes.',
    isPartOf: { '@id': `${site}/#website` },
    mainEntity: clientProjects.map((project) => ({
      '@type': 'CreativeWork',
      name: project.title,
      description: project.description,
      url: `${site}/work/${project.slug}`,
      creator: { '@id': `${site}/#organization` },
    })),
  };

  return <main className="editorial-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
    <header className="editorial-header">
      <Link className="wordmark" href="/" aria-label="Xach Media home"><span className="logo-crop"><img src="/xach-purple-logo.png" alt="" width="52" height="52" /></span><span>Xach<span className="wordmark-media">media</span></span></Link>
      <nav aria-label="Page navigation"><Link href="/#clients">Current clients</Link><Link href="/#services">Services</Link><Link className="button button-small" href="/#contact">Start a project</Link></nav>
    </header>
    <section className="editorial-content insights-index">
      <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span aria-current="page">Client work</span></nav>
      <span className="eyebrow">REAL COLLABORATIONS · CLEAR ROLES</span>
      <h1>Client work, with the scope made clear.</h1>
      <p className="editorial-body">These project notes explain what each client handles and what Xach Media contributes. They describe the work scope only; no performance figures or outcomes are implied.</p>
      <div className="insight-cards">{clientProjects.map((project, index) => <article className="insight-card" key={project.slug}>
        <span className="eyebrow">PROJECT NOTE · {String(index + 1).padStart(2, '0')} · {project.category.toUpperCase()}</span>
        <h2><Link href={`/work/${project.slug}`}>{project.client}</Link></h2>
        <p>{project.summary}</p>
        <Link className="text-link" href={`/work/${project.slug}`}>Read the project scope</Link>
      </article>)}</div>
      <footer className="editorial-footer"><span>© {new Date().getFullYear()} Xach Media · Led by Abdul Hadi Khan</span><Link href="/">Built for Growth. Structured for Scale.</Link></footer>
    </section>
  </main>;
}
