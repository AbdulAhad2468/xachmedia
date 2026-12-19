import './globals.css';

export const metadata = {
  metadataBase: new URL('https://www.xachmedia.com'),
  applicationName: 'Xach Media',
  title: 'Xach Media | Social Media Management & Digital Growth',
  description: 'Xach Media helps businesses build a clearer digital presence through research-led content planning, social media management, video editing, SEO, and tailored platform support.',
  authors: [{ name: 'Abdul Hadi Khan', url: '/about/abdul-hadi-khan' }],
  creator: 'Abdul Hadi Khan',
  publisher: 'Xach Media',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: 'Xach Media',
    title: 'Xach Media | Social Media Management & Digital Growth',
    description: 'Research-led content planning, social media management, video editing, SEO, and tailored platform support for growing businesses.',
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
      "url": "https://www.xachmedia.com/",
      "logo": "https://www.xachmedia.com/xach-purple-logo.png",
      "slogan": "Built for Growth. Structured for Scale.",
      "email": "xachmedia@gmail.com",
      "telephone": "+923453186700",
      "sameAs": [
        "https://www.linkedin.com/company/xachmedia",
        "https://www.linkedin.com/in/abdul-hadi-khan-/"
      ],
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
