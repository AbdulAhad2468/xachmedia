import './globals.css';

export const metadata = {
  metadataBase: new URL('https://www.xachmedia.com'),
  applicationName: 'Xach Media',
  title: 'Xach Media | Social Media Management & Digital Marketing in Pakistan',
  description: 'Xach Media helps businesses in Pakistan and internationally digitalize through research-led social media management, content planning, video editing, SEO, and digital marketing.',
  authors: [{ name: 'Abdul Hadi Khan', url: '/about/abdul-hadi-khan' }],
  creator: 'Abdul Hadi Khan',
  publisher: 'Xach Media',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: 'Xach Media',
    title: 'Xach Media | Social Media Management & Digital Marketing in Pakistan',
    description: 'Research-led social media management, content planning, video editing, SEO, and digital marketing for businesses in Pakistan and internationally.',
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
      "url": "https://www.xachmedia.com/",
      "logo": "https://www.xachmedia.com/xach-purple-logo.png",
      "description": "Social media management and digital marketing agency helping businesses in Pakistan and internationally digitalize through research-led planning and structured delivery.",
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
      "url": "https://www.xachmedia.com/",
      "publisher": { "@id": "https://www.xachmedia.com/#organization" },
      "inLanguage": "en"
    }
  ]
};

export default function RootLayout({ children }) {
  return <html lang="en"><head><link rel="preconnect" href="https://fonts.googleapis.com" /><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" /></head><body><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(brandSchema).replace(/</g, "\\u003c") }} />{children}</body></html>;
}
