/* Koi Oracle — Ming Xin server (Cloudflare Worker).
   Relays chat messages from the app to the Claude API, so the API key never sits in the app.

   Setup (Cloudflare dashboard → Workers → Create → paste this file):
   1. Settings → Variables → add secret ANTHROPIC_API_KEY (from console.anthropic.com).
   2. Optional variables: MODEL (default claude-haiku-5-5), ALLOWED_ORIGIN (default the GitHub Pages site).
   3. Copy the worker address (https://….workers.dev) into oracle/js/config.js → aiEndpoint.

   Limits: 1 request in flight per user, max ~40 requests per IP per hour (basic protection of your API budget). */

const PER_HOUR = 40;
const hits = new Map();

export default {
  async fetch(req, env) {
    const origin = env.ALLOWED_ORIGIN || 'https://vladapecherskaya2006-coder.github.io';
    const cors = { 'access-control-allow-origin': origin, 'access-control-allow-methods': 'POST, OPTIONS', 'access-control-allow-headers': 'content-type', 'vary': 'origin' };
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (req.method !== 'POST') return new Response('Koi Oracle · Ming Xin', { headers: cors });
    const from = req.headers.get('origin') || '';
    if (from && from !== origin && !from.startsWith('android-app://')) return new Response('forbidden', { status: 403, headers: cors });

    const ip = req.headers.get('cf-connecting-ip') || 'x', now = Date.now();
    const h = (hits.get(ip) || []).filter(t => now - t < 3600e3);
    if (h.length >= PER_HOUR) return new Response(JSON.stringify({ error: 'rate' }), { status: 429, headers: { ...cors, 'content-type': 'application/json' } });
    h.push(now); hits.set(ip, h);

    let body;
    try { body = await req.json(); } catch (e) { return new Response('bad json', { status: 400, headers: cors }); }
    const messages = Array.isArray(body.messages) ? body.messages.slice(-24) : [];
    const tools = Array.isArray(body.tools) ? body.tools.slice(0, 8) : [];
    if (!messages.length || JSON.stringify(messages).length > 60000) return new Response('bad request', { status: 400, headers: cors });

    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'x-api-key': env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
      body: JSON.stringify({ model: env.MODEL || 'claude-haiku-5-5', max_tokens: 1200, messages, tools })
    });
    const out = await r.text();
    return new Response(out, { status: r.status, headers: { ...cors, 'content-type': 'application/json' } });
  }
};
