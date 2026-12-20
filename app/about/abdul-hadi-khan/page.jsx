import Link from 'next/link';

const site = 'https://www.xachmedia.com';

export const metadata = {
  title: 'Abdul Hadi Khan | Founder & CEO of Xach Media',
  description: 'Meet Abdul Hadi Khan, student entrepreneur and Founder & CEO of Xach Media. His prior freelance experience includes four clients served under confidentiality agreements.',
  alternates: { canonical: '/about/abdul-hadi-khan' },
  openGraph: {
    type: 'profile',
    url: '/about/abdul-hadi-khan',
    siteName: 'Xach Media',
    title: 'Abdul Hadi Khan | Founder & CEO of Xach Media',
    description: 'Student entrepreneur Abdul Hadi Khan founded Xach Media after freelance experience with four clients under confidentiality agreements.',
    images: [{ url: '/abdul-hadi-khan-banner.png', width: 1600, height: 900, alt: 'Abdul Hadi Khan, Founder and CEO of Xach Media' }],
  },
};

export default function FounderPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': `${site}/about/abdul-hadi-khan#profile`,
    url: `${site}/about/abdul-hadi-khan`,
    name: 'Abdul Hadi Khan — Student, Founder & CEO of Xach Media',
    mainEntity: {
      '@type': 'Person',
      '@id': `${site}/#abdul-hadi-khan`,
      name: 'Abdul Hadi Khan',
      description: 'Student entrepreneur and Founder & CEO of Xach Media. Abdul Hadi Khan previously served four freelance clients under confidentiality agreements.',
      jobTitle: 'Student, Founder and CEO',
      worksFor: { '@id': `${site}/#organization` },
      url: `${site}/about/abdul-hadi-khan`,
      sameAs: ['https://www.linkedin.com/in/abdul-hadi-khan-/'],
    },
  };

  return <main className="editorial-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
    <header className="editorial-header">
      <Link className="wordmark" href="/" aria-label="Xach Media home"><span className="logo-crop"><img src="/xach-purple-logo.png" alt="" width="52" height="52" /></span><span>Xach<span className="wordmark-media">media</span></span></Link>
      <nav aria-label="Page navigation"><Link href="/#services">Services</Link><Link href="/#studio">Studio</Link><Link className="button button-small" href="/#contact">Start a project</Link></nav>
    </header>
    <article className="editorial-content founder-editorial">
      <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/#studio">About</Link><span>/</span><span aria-current="page">Abdul Hadi Khan</span></nav>
      <span className="eyebrow">THE PERSON BEHIND XACH MEDIA</span>
      <h1>Abdul Hadi Khan</h1>
      <p className="editorial-deck">Student · Founder &amp; CEO, Xach Media · Four previous freelance clients served under NDA</p>
      <div className="founder-profile-card"><img src="/abdul-hadi-khan-banner.png" alt="Xach Media founder profile visual" width="1600" height="900" /><div><span className="eyebrow">XACH MEDIA</span><p>Built for Growth.<br />Structured for Scale.</p></div></div>
      <section className="editorial-copy">
        <span className="eyebrow">ABOUT</span>
        <h2>Building Xach Media around clear, considered work.</h2>
        <p>Abdul Hadi Khan is a student and the Founder and CEO of Xach Media (spelled X-A-C-H), a social media management and digital marketing agency serving businesses in Pakistan and internationally. Alongside his studies, he is building the agency around a clear goal: help businesses digitalize and develop an online presence suited to their goals.</p>
        <p>Before starting Xach Media, Abdul served four freelance clients under strict confidentiality agreements and says each was satisfied with the work. Their names and private project details remain confidential. This earlier experience encouraged him to build an agency around professional communication, research, a clear scope, and structured delivery.</p>
        <p>The studio’s process begins with business discovery and research, followed by a documented content direction and structured execution. Service platforms, deliverables, timelines, and investment are agreed with each client before work begins.</p>
        <p>Xach Media’s approach is captured in its guiding principle: <strong>Built for Growth. Structured for Scale.</strong></p>
      </section>
      <section className="editorial-panel" aria-labelledby="studio-ambition"><span className="eyebrow">THE LONG-TERM AMBITION</span><h2 id="studio-ambition">Build a trusted Pakistani studio for ambitious businesses everywhere.</h2><p>Xach Media aims to become one of Pakistan’s leading digital growth agencies and earn a strong reputation with international clients through thoughtful research, dependable delivery, and work clients are comfortable recommending.</p></section>
      <section className="editorial-panel" aria-labelledby="founder-focus"><span className="eyebrow">THE STUDIO’S FOCUS</span><h2 id="founder-focus">Work that starts with understanding.</h2><ul><li>Help businesses develop a useful digital presence</li><li>Research the business, niche, and goals before content production</li><li>Choose digital platforms based on the business, not a fixed package</li><li>Set clear scope, delivery expectations, and payment terms in writing</li><li>Keep client information and work private under a mutual NDA</li></ul></section>
      <section className="editorial-cta"><span className="eyebrow">CONNECT</span><h2>Learn more about Xach Media.</h2><p>Explore the studio’s services or reach out to discuss a project.</p><div className="founder-actions"><Link className="button" href="/#contact">Discuss a project</Link><a className="button button-outline" href="https://www.linkedin.com/in/abdul-hadi-khan-/" target="_blank" rel="noopener noreferrer">Connect on LinkedIn</a></div></section>
      <footer className="editorial-footer"><span>© {new Date().getFullYear()} Xach Media · Led by Abdul Hadi Khan</span><Link href="/">Built for Growth. Structured for Scale.</Link></footer>
    </article>
  </main>;
}
