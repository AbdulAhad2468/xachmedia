/** @returns {import('next').MetadataRoute.Sitemap} */
export default function sitemap() {
  const pages = [
    '/',
    '/about/abdul-hadi-khan',
    '/insights',
    '/insights/social-media-management-pakistan-scope-guide',
    '/insights/choose-digital-platforms-pakistan-business',
    '/insights/choosing-digital-marketing-agency-pakistan',
    '/insights/seven-day-content-research-process',
    '/work',
    '/work/clean-wheels-pk-content-planning',
    '/work/grid-and-logic-social-content',
    '/Xach-Media-Portfolio.pdf',
    '/services/business-digitalization',
    '/services/research-content-planning',
    '/services/reel-production-editing',
    '/services/seo',
    '/services/paid-ads',
    '/services/social-media-management',
  ];
  return pages.map((page) => ({
    url: `https://www.xachmedia.com${page}`,
    ...(page === '/' ? { lastModified: new Date() } : {}),
  }));
}
