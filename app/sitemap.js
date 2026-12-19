/** @returns {import('next').MetadataRoute.Sitemap} */
export default function sitemap() {
  const pages = [
    '/',
    '/about/abdul-hadi-khan',
    '/insights',
    '/insights/choose-digital-platforms-pakistan-business',
    '/insights/seven-day-content-research-process',
    '/services/business-digitalization',
    '/services/research-content-planning',
    '/services/reel-production-editing',
    '/services/seo',
    '/services/paid-ads',
    '/services/social-media-management',
  ];
  return pages.map((page) => ({ url: `https://www.xachmedia.com${page}` }));
}
