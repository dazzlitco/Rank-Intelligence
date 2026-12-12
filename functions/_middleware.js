// Host-based noindex: only rankintelligence.net is indexable.
// Every *.pages.dev response (production alias + preview deployments)
// carries X-Robots-Tag: noindex, nofollow, and robots.txt on that host
// disallows all crawlers. The custom domain is completely untouched.
export async function onRequest(context) {
  const url = new URL(context.request.url);
  const isPagesDev = url.hostname.endsWith('.pages.dev');

  if (isPagesDev && url.pathname === '/robots.txt') {
    return new Response('User-agent: *\nDisallow: /\n', {
      headers: {
        'content-type': 'text/plain; charset=utf-8',
        'x-robots-tag': 'noindex, nofollow',
      },
    });
  }

  const response = await context.next();
  if (!isPagesDev) return response;

  const tagged = new Response(response.body, response);
  tagged.headers.set('x-robots-tag', 'noindex, nofollow');
  return tagged;
}
