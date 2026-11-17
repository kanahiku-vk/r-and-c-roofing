/**
 * Permanent (301) redirects for retired URLs. Keys are old paths without a
 * trailing slash; values must be final, live (200) paths — never another key.
 *
 * Consumed by astro.config.ts (dev + Astro routing), the Vercel canonical
 * redirect integration (single-hop production rules) and the sitemap filter.
 */
export const LEGACY_REDIRECTS: Record<string, string> = {
  // Pre-launch / early site structure
  '/insurance-claim-help': '/claims',
  '/insurance-claim-help/how-the-claim-process-works': '/claims/how-the-claim-process-works',
  '/insurance-claim-help/denied-or-underpaid-claims': '/claims/denied-or-underpaid-claims',
  '/my-roof-is-leaking': '/roof-problems/my-roof-is-leaking',
  '/storm-damage-on-my-roof': '/roof-problems/storm-damage-on-my-roof',
  '/my-roof-is-at-end-of-life': '/roof-problems/my-roof-is-at-end-of-life',
  '/my-insurance-claim-was-denied': '/roof-problems/my-insurance-claim-was-denied',
  '/buying-or-selling-a-home': '/roof-problems/buying-or-selling-a-home',
  '/preparing-for-hurricane-season': '/roof-problems/preparing-for-hurricane-season',
  '/roof-inspections/pre-listing-sellers-roof-inspection': '/roof-inspections/pre-listing-roof-inspection',
  '/roof-inspection': '/roof-inspections',
  '/services/roofing-materials/tile-roofing-clay-and-concrete': '/services/roofing-materials/tile-roofing',
  '/services/roofing-materials/slate-and-rubber-slate-roofing': '/services/roofing-materials/slate-roofing',
  '/privacy': '/privacy-policy',
  '/terms': '/terms-of-service',
  '/accessibility-statement': '/accessibility',
  '/about/gallery': '/about/our-story',
  '/about/reviews': '/reviews',
  '/gallery': '/about/our-story',
  '/sitemap-index.xml': '/sitemap.xml',
  '/sitemap-0.xml': '/sitemap.xml',

  // Previous (Drupal) site — paths still indexed/linked externally
  '/about': '/about/our-story',
  '/who-we-are': '/about/our-story',
  '/areas-we-service': '/service-areas',
  '/our-services': '/services',
  '/service/commercial-roofing': '/services/commercial-roofing',
  '/service/residential-roofing': '/services/residential-roofing',
  '/service/residential-roofing-hawaii': '/services/residential-roofing',
  '/service/roofing-insurance': '/claims',
  '/haag-certified-roof-inspector': '/roof-inspections/haag-certified-inspection',
  '/testimonial/rev-allan-fisher': '/reviews',
  '/content/free-estimate': '/contact',
  '/blogs/roofer': '/blog',
  '/blog/build': '/blog',
  '/blog/50-years-combined-roofing-experience-between-our-team-contractors': '/about/our-story',
  '/blog/complete-labor-and-material-warranty': '/services/roof-replacement-and-new-installation',
  '/blog/final-invoicing-your-insurance-company': '/claims/how-the-claim-process-works',
  '/blog/roof-replacement-assistance-program': '/services/roof-replacement-and-new-installation',
  '/content/how-find-good-roofer': '/blog/how-to-choose-a-roofing-contractor-in-hawaii-an-oahu-homeowner-s-guide',
  '/content/practical-guide-finding-good-roofing-contractor-hawaii':
    '/blog/how-to-choose-a-roofing-contractor-in-hawaii-an-oahu-homeowner-s-guide',
  '/content/roofer-good-know': '/blog/hiring-a-licensed-roofing-contractor-in-honolulu-a-homeowner-s-guide',
  '/content/when-doubt-get-roof-inspector-out':
    '/blog/residential-roof-inspections-in-honolulu-what-to-expect-and-when-to-schedule-one',
  '/content/your-ceiling-trying-tell-you-something': '/roof-problems/my-roof-is-leaking',
  '/content/another-perspective-home-hazard-preparedness': '/roof-problems/preparing-for-hurricane-season',
  '/content/rc-roofing-contractors-bia-hawaii-big-summer-home-building-remodeling-show-2018': '/about/our-story',
};

export const LEGACY_REDIRECT_PATHS = new Set(Object.keys(LEGACY_REDIRECTS));

/**
 * Mixed-case URLs that people or external sites link to. Vercel routing is
 * case-sensitive, so `/Home` and `/Contact` 404 unless matched here.
 * Patterns are regexes and must NOT match the lowercase canonical path
 * (`/contact`), or they would create a redirect loop.
 */
export const CASE_VARIANT_REDIRECTS: Array<{ pattern: string; to: string }> = [
  { pattern: '^/[Hh][Oo][Mm][Ee]/*$', to: '/' },
  { pattern: '^/C[Oo][Nn][Tt][Aa][Cc][Tt]/*$', to: '/contact' },
];
