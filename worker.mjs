import { resolveLocalDestination } from './src/utils/localPaidRouting.mjs';
import { CITY_IDS } from './src/config/localPaidGeoIds.mjs';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === 'GET' || request.method === 'HEAD') {
      const destination = resolveLocalDestination(url, CITY_IDS);
      if (destination) return new Response(null, { status: 302, headers: { Location: destination.href, 'Cache-Control': 'private, no-store' } });
    }
    return env.ASSETS.fetch(request);
  },
};
