import './globals.css';

export const metadata = {
  metadataBase: new URL('https://www.xachmedia.com'),
  applicationName: 'Xach Media',
  title: 'Xach Media (X-A-C-H) | Digital Marketing Agency in Pakistan',
  description: 'Xach Media (X-A-C-H) is a remote-first digital marketing agency led by Abdul Hadi Khan, offering research-led social media management and creative support in Pakistan and internationally.',
  authors: [{ name: 'Abdul Hadi Khan', url: '/about/abdul-hadi-khan' }],
  creator: 'Abdul Hadi Khan',
  publisher: 'Xach Media',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: 'Xach Media',
    title: 'Xach Media (X-A-C-H) | Digital Marketing Agency in Pakistan',
    description: 'Research-led social media management, content strategy, and digital marketing for businesses in Pakistan and internationally.',
    images: [{ url: '/xach-purple-services-banner.png', width: 2172, height: 724, alt: 'Xach Media — Built for Growth. Structured for Scale.' }],
  },
  twitter: { card: 'summary_large_image' },
  icons: {
    icon: [
      { url: '/favicon-96.png', type: 'image/png', sizes: '96x96' },
      { url: '/favicon-48.png', type: 'image/png', sizes: '48x48' },
      { url: '/favicon.ico', type: 'image/x-icon', sizes: '32x32 48x48 96x96' },
    ],
    shortcut: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
};

const brandSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.xachmedia.com/#organization",
      "name": "Xach Media",
      "alternateName": "XachMedia",
      "disambiguatingDescription": "Xach Media, spelled X-A-C-H, is the remote-first digital marketing agency founded by Abdul Hadi Khan.",
      "url": "https://www.xachmedia.com/",
      "logo": "https://www.xachmedia.com/xach-purple-logo.png",
      "description": "Xach Media is a remote-first digital marketing and social media management agency led by Abdul Hadi Khan, serving businesses in Pakistan and internationally.",
      "slogan": "Built for Growth. Structured for Scale.",
      "email": "xachmedia@gmail.com",
      "telephone": "+923453186700",
      "sameAs": [
        "https://www.linkedin.com/company/xachmedia"
      ],
      "areaServed": [{ "@type": "Country", "name": "Pakistan" }, "International clients"],
      "founder": { "@id": "https://www.xachmedia.com/#abdul-hadi-khan" },
      "employee": { "@id": "https://www.xachmedia.com/#abdul-hadi-khan" }
    },
    {
      "@type": "Person",
      "@id": "https://www.xachmedia.com/#abdul-hadi-khan",
      "name": "Abdul Hadi Khan",
      "description": "Student and Founder & CEO of Xach Media, a social media management and digital marketing agency focused on helping businesses digitalize.",
      "jobTitle": "Student, Founder and CEO",
      "worksFor": { "@id": "https://www.xachmedia.com/#organization" },
      "url": "https://www.xachmedia.com/about/abdul-hadi-khan",
      "mainEntityOfPage": "https://www.xachmedia.com/about/abdul-hadi-khan",
      "knowsAbout": ["Social media management", "Digital marketing", "Business digitalization", "Content research and planning"],
      "sameAs": ["https://www.linkedin.com/in/abdul-hadi-khan-/"]
    },
    {
      "@type": "WebSite",
      "@id": "https://www.xachmedia.com/#website",
      "name": "Xach Media",
      "alternateName": "XachMedia",
      "disambiguatingDescription": "The official website of Xach Media, spelled X-A-C-H, the digital marketing agency founded by Abdul Hadi Khan.",
      "url": "https://www.xachmedia.com/",
      "description": "Official website of Xach Media, a digital marketing agency led by Abdul Hadi Khan.",
      "publisher": { "@id": "https://www.xachmedia.com/#organization" },
      "mentions": [
        { "@type": "Organization", "name": "Clean Wheels PK", "sameAs": "https://www.instagram.com/clean_wheels.pk/" },
        { "@type": "Organization", "name": "Grid & Logic", "sameAs": "https://www.instagram.com/gridandlogic/" }
      ],
      "inLanguage": "en"
    }
  ]
};

export default function RootLayout({ children }) {
  return <html lang="en"><head><link rel="preconnect" href="https://fonts.googleapis.com" /><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" /></head><body><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(brandSchema).replace(/</g, "\\u003c") }} />{children}</body></html>;
}
