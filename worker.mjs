import { resolveLocalDestination } from './src/utils/localPaidRouting.mjs';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === 'GET' || request.method === 'HEAD') {
      const destination = resolveLocalDestination(url);
      if (destination) return new Response(null, { status: 302, headers: { Location: destination.href, 'Cache-Control': 'private, no-store' } });
    }
    return env.ASSETS.fetch(request);
  },
};
