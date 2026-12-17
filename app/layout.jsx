import './globals.css';

export const metadata = {
  metadataBase: new URL('https://www.xachmedia.com'),
  title: 'Xach Media | Built for Growth. Structured for Scale.',
  description: 'Business digitalization, seven-day research and content planning, Reel production, SEO, paid ads, and social media management by Xach Media.',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: 'Xach Media',
    title: 'Xach Media | Built for Growth. Structured for Scale.',
    description: 'Business digitalization, seven-day research and content planning, Reel production, SEO, paid ads, and social media management.',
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
      "employee": { "@type": "Person", "name": "Abdul Hadi Khan", "jobTitle": "CEO" }
    },
    {
      "@type": "WebSite",
      "@id": "https://www.xachmedia.com/#website",
      "name": "Xach Media",
      "url": "https://www.xachmedia.com/",
      "publisher": { "@id": "https://www.xachmedia.com/#organization" }
    }
  ]
};

export default function RootLayout({ children }) {
  return <html lang="en"><head><link rel="preconnect" href="https://fonts.googleapis.com" /><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" /></head><body><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(brandSchema).replace(/</g, "\\u003c") }} />{children}</body></html>;
}
