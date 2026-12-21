import './globals.css';
import { faqs } from '../lib/faqs.mjs';

const title = 'Xach Media | Built for Growth. Structured for Scale.';
const description = 'Xach Media is a Pakistan-based social media, business digitalization, SEO, paid ads, and Reel production agency led by CEO Abdul Hadi Khan. Built for Growth. Structured for Scale.';

export const metadata = {
  metadataBase: new URL('https://www.xachmedia.com'),
  applicationName: 'Xach Media',
  title,
  description,
  authors: [{ name: 'Abdul Hadi Khan', url: '/about/abdul-hadi-khan' }],
  creator: 'Abdul Hadi Khan',
  publisher: 'Xach Media',
  alternates: { canonical: 'https://www.xachmedia.com/' },
  openGraph: {
    type: 'website',
    url: 'https://www.xachmedia.com/',
    siteName: 'Xach Media',
    title,
    description,
    images: [{ url: '/xach-purple-services-banner.png', width: 2172, height: 724, alt: 'Xach Media — Built for Growth. Structured for Scale.' }],
  },
  twitter: { card: 'summary_large_image', title, description },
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
      "disambiguatingDescription": "Xach Media is a distinct Pakistan-based digital agency led by CEO Abdul Hadi Khan.",
      "url": "https://www.xachmedia.com/",
      "logo": "https://www.xachmedia.com/xach-purple-logo.png",
      "description": "Xach Media provides social media management, business digitalization, SEO, paid ads, 7-day research and content planning, and Reel production for businesses in Pakistan and remote clients.",
      "slogan": "Built for Growth. Structured for Scale.",
      "email": "xachmedia@gmail.com",
      "telephone": "+92 3453186700",
      "areaServed": [{ "@type": "Country", "name": "Pakistan" }, { "@type": "City", "name": "Karachi" }, { "@type": "City", "name": "Lahore" }, "Remote"],
      "founder": { "@id": "https://www.xachmedia.com/#abdul-hadi-khan" },
      "employee": { "@id": "https://www.xachmedia.com/#abdul-hadi-khan" }
    },
    {
      "@type": "Person",
      "@id": "https://www.xachmedia.com/#abdul-hadi-khan",
      "name": "Abdul Hadi Khan",
      "description": "Student and Founder & CEO of Xach Media, a social media management and digital marketing agency focused on helping businesses digitalize.",
      "jobTitle": "CEO",
      "worksFor": { "@id": "https://www.xachmedia.com/#organization" },
      "url": "https://www.xachmedia.com/about/abdul-hadi-khan",
      "mainEntityOfPage": "https://www.xachmedia.com/about/abdul-hadi-khan",
      "knowsAbout": ["Social media management", "Digital marketing", "Business digitalization", "Content research and planning"],
    },
    {
      "@type": "WebSite",
      "@id": "https://www.xachmedia.com/#website",
      "name": "Xach Media",
      "alternateName": "XachMedia",
      "disambiguatingDescription": "The official website of Xach Media, the Pakistan-based digital agency led by CEO Abdul Hadi Khan.",
      "url": "https://www.xachmedia.com/",
      "description": "Official website of Xach Media, a social media and digital marketing agency led by CEO Abdul Hadi Khan.",
      "publisher": { "@id": "https://www.xachmedia.com/#organization" },
      "mentions": [
        { "@type": "Organization", "name": "Clean Wheels PK", "sameAs": "https://www.instagram.com/clean_wheels.pk/" },
        { "@type": "Organization", "name": "Grid & Logic", "sameAs": "https://www.instagram.com/gridandlogic/" }
      ],
      "inLanguage": "en"
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.xachmedia.com/#faq",
      "mainEntity": faqs.map(([question, answer]) => ({
        "@type": "Question",
        "name": question,
        "acceptedAnswer": { "@type": "Answer", "text": answer }
      }))
    }
  ]
};

export default function RootLayout({ children }) {
  return <html lang="en"><head><link rel="preconnect" href="https://fonts.googleapis.com" /><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(brandSchema).replace(/</g, "\\u003c") }} /></head><body>{children}</body></html>;
}
