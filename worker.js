const CANONICAL_ORIGIN = 'https://comhdháil.busylittlepixels.com';

const REDIRECT_HOSTS = new Set([
  'comhdail.busylittlepixels.com',
  'xn--comhdil-lwa.busylittlepixels.com',
]);

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (REDIRECT_HOSTS.has(url.hostname)) {
      return Response.redirect(`${CANONICAL_ORIGIN}${url.pathname}${url.search}`, 301);
    }

    return env.ASSETS.fetch(request);
  },
};