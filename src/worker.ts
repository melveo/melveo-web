/**
 * melveo-web Worker entry — serves the Android association and passes other
 * requests through to the static-assets binding.
 *
 * History: this file previously hosted POST /api/lead, a Resend-
 * backed inbox endpoint used by App Store "notify me" and Pilot
 * inquiry forms. Both forms were retired 2026-05-18 (audit cleanup
 * — the on-page lead UI was 582 lines of unrendered code; users
 * reach out via the `hello@melveo.app` mailto: link instead).
 * The handler, helpers and KV rate-limit plumbing were removed at
 * the same time to drop the maintenance + abuse surface.
 *
 * The Worker stays in place (vs. switching to pure Static Assets)
 * so a future API route can land here without re-wiring wrangler.
 * To add one, restore the `if (url.pathname === '/api/...')` branch
 * inside fetch().
 *
 * Static assets:
 *   env.ASSETS.fetch(request) hands off to the binding declared in
 *   wrangler.toml ([assets] block). All HTML / CSS / JS / images /
 *   the _headers + _redirects rules ship from there.
 */

interface Env {
  MELVEO_ANDROID_APP_SIGNING_SHA256?: string;
  ASSETS: { fetch: (req: Request) => Promise<Response> };
}

function androidAssetLinks(request: Request, rawFingerprints?: string): Response {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } });
  }
  const fingerprints = rawFingerprints?.split(',').map(value => value.trim().toUpperCase()) ?? [];
  const configured = fingerprints.length > 0 &&
    fingerprints.every(fingerprint => /^(?:[0-9A-F]{2}:){31}[0-9A-F]{2}$/.test(fingerprint));
  const relations = ['delegate_permission/common.handle_all_urls'];
  if (new URL(request.url).hostname === 'melveo.app') {
    relations.push('delegate_permission/common.get_login_creds');
  }
  const links = configured ? [{
    relation: relations,
    target: {
      namespace: 'android_app',
      package_name: 'app.melveo.android',
      sha256_cert_fingerprints: [...new Set(fingerprints)],
    },
  }] : [];
  return new Response(request.method === 'HEAD' ? null : JSON.stringify(links), {
    status: configured ? 200 : 404,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': configured ? 'public, max-age=300' : 'no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === '/library-content' && (request.method === 'GET' || request.method === 'HEAD')) {
      const target = new URL('/library-content', 'https://app.melveo.app');
      const id = url.searchParams.get('id');
      if (id !== null) target.searchParams.set('id', id);
      return new Response(null, {
        status: 302,
        headers: { Location: target.href, 'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer' },
      });
    }
    if (url.pathname === '/.well-known/assetlinks.json') {
      return androidAssetLinks(request, env.MELVEO_ANDROID_APP_SIGNING_SHA256);
    }
    return env.ASSETS.fetch(request);
  },
};
