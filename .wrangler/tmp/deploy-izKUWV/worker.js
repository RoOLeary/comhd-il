// worker.js
var CANONICAL_HOST = "comhd\xE1il.busylittlepixels.com";
var LEGACY_HOST = "comhdail.busylittlepixels.com";
var worker_default = {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === LEGACY_HOST) {
      url.hostname = CANONICAL_HOST;
      return Response.redirect(url.toString(), 301);
    }
    return env.ASSETS.fetch(request);
  }
};
export {
  worker_default as default
};
//# sourceMappingURL=worker.js.map
