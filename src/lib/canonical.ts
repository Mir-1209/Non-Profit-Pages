import { site } from '../config/site';

/**
 * One domain for the whole site. The repository is also connected to other
 * hosting projects (extra Vercel projects, Netlify, Cloudflare), each with its
 * own address. Anyone landing on one of those is forwarded to the official
 * address in `site.url`, keeping the page they asked for.
 * Preview links for the main Vercel project and Netlify deploy previews are
 * left alone so pull requests can still be reviewed. Custom domains are never
 * redirected.
 */
export function redirectToCanonicalHost() {
  if (typeof window === 'undefined') return false;
  const canonical = new URL(site.url);
  const host = window.location.hostname;
  if (host === canonical.hostname) return false;

  const project = canonical.hostname.split('.')[0]; // e.g. "gcl-tm67"
  const isPreview =
    (host.startsWith(`${project}-`) && host.endsWith('.vercel.app')) || /^deploy-preview-\d+--/.test(host);
  const isHostingSubdomain = ['.vercel.app', '.netlify.app', '.workers.dev', '.pages.dev'].some((d) => host.endsWith(d));

  if (isHostingSubdomain && !isPreview) {
    const { pathname, search, hash } = window.location;
    window.location.replace(`${canonical.origin}${pathname}${search}${hash}`);
    return true;
  }
  return false;
}
