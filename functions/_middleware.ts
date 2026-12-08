// Pages Function middleware, runs before every request.
//  1. Any *.pages.dev host answers 301 to https://www.atechsolutions.org with the same path and query, and X-Robots-Tag: noindex.
//  2. A 404 under /en/ is answered with the English 404 page (Pages serves one 404.html, in French, for everything else).

interface Env {
  ASSETS: { fetch: (request: Request) => Promise<Response> };
}

const CANONICAL_ORIGIN = 'https://www.atechsolutions.org';

export const onRequest = async (context: { request: Request; env: Env; next: () => Promise<Response> }): Promise<Response> => {
  const url = new URL(context.request.url);

  if (url.hostname.endsWith('.pages.dev')) {
    return new Response(null, {
      status: 301,
      headers: { location: `${CANONICAL_ORIGIN}${url.pathname}${url.search}`, 'x-robots-tag': 'noindex' },
    });
  }

  const response = await context.next();
  if (response.status === 404 && (url.pathname === '/en' || url.pathname.startsWith('/en/')) && !url.pathname.startsWith('/en/404')) {
    const page = await context.env.ASSETS.fetch(new Request(new URL('/en/404', url), { headers: context.request.headers }));
    if (page.ok) return new Response(page.body, { status: 404, headers: page.headers });
  }
  return response;
};
