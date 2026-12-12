const LEGACY_HOST = 'comhdail.busylittlepixels.com';
const CANONICAL_ORIGIN = 'https://comhdáil.busylittlepixels.com';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.hostname === LEGACY_HOST) {
      return Response.redirect(`${CANONICAL_ORIGIN}${url.pathname}${url.search}`, 301);
    }

    return env.ASSETS.fetch(request);
  },
};