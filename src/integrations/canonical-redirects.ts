import fs from 'node:fs';
import type { AstroIntegration } from 'astro';

interface VercelRoute {
  src?: string;
  has?: Array<{ type: string; value: string }>;
  headers?: Record<string, string>;
  status?: number;
  [key: string]: unknown;
}

const escapeRegex = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * Prepends single-hop 301 rules to the Vercel Build Output routes so every
 * non-canonical URL (apex host, trailing slash, retired path, or any mix)
 * lands on the final https://www URL in one redirect.
 *
 * Must run after @astrojs/vercel writes `.vercel/output/config.json`; Astro
 * runs the adapter's hooks first. The apex domain must be attached to the
 * Vercel project without a domain-level redirect, otherwise Vercel's own
 * apex → www hop fires before these routes.
 */
export default function canonicalRedirects(options: {
  origin: string;
  redirects: Record<string, string>;
  caseVariants?: Array<{ pattern: string; to: string }>;
}): AstroIntegration {
  const origin = options.origin.replace(/\/+$/, '');
  const canonicalHost = new URL(origin).hostname;
  const apexHost = canonicalHost.replace(/^www\./, '');

  let root: URL;

  return {
    name: 'canonical-redirects',
    hooks: {
      'astro:config:done': ({ config }) => {
        root = config.root;
      },
      'astro:build:done': ({ logger }) => {
        const configPath = new URL('./.vercel/output/config.json', root);
        if (!fs.existsSync(configPath)) {
          logger.info('No Vercel build output found; skipping canonical redirect rules.');
          return;
        }

        const config = JSON.parse(fs.readFileSync(configPath, 'utf8')) as { routes?: VercelRoute[] };

        const legacyRoutes: VercelRoute[] = Object.entries(options.redirects).map(([from, to]) => ({
          src: `^${escapeRegex(from.replace(/\/+$/, ''))}/*$`,
          headers: { Location: `${origin}${to}` },
          status: 301,
        }));

        const caseVariantRoutes: VercelRoute[] = (options.caseVariants ?? []).map(({ pattern, to }) => ({
          src: pattern,
          headers: { Location: `${origin}${to}` },
          status: 301,
        }));

        const canonicalRoutes: VercelRoute[] = [
          ...legacyRoutes,
          ...caseVariantRoutes,
          {
            src: '^/(.*?)/*$',
            has: [{ type: 'host', value: apexHost }],
            headers: { Location: `${origin}/$1` },
            status: 301,
          },
          {
            src: '^/(?!api/)(.+?)/+$',
            headers: { Location: `${origin}/$1` },
            status: 301,
          },
        ];

        config.routes = [...canonicalRoutes, ...(config.routes ?? [])];
        fs.writeFileSync(configPath, JSON.stringify(config, null, 2));
        logger.info(`Added ${canonicalRoutes.length} single-hop canonical redirect rules.`);
      },
    },
  };
}
