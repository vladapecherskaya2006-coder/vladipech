/* Koi Oracle — Ming Xin outside Claude: talks to our own server (KOI_CONFIG.aiEndpoint),
   with the same call shape as Claude's "sample" capability, so the chat code stays the same.
   Tools (tarot, runes, I Ching, dream book) still run here in the app; the server only relays to the AI. */
(function () {
  const ep = () => (window.KOI_CONFIG && window.KOI_CONFIG.aiEndpoint) || '';
  async function call(messages, tools) {
    const r = await fetch(ep(), { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ messages, tools }) });
    if (!r.ok) { const e = new Error('ai ' + r.status); e.text = r.status === 429 ? '⏳' : null; throw e; }
    return r.json();
  }
  async function remoteAI(messages, opts = {}) {
    const tools = (opts.tools || []).map(t => ({ name: t.name, description: t.description, input_schema: t.inputSchema || { type: 'object', properties: {} } }));
    const byName = Object.fromEntries((opts.tools || []).map(t => [t.name, t]));
    const msgs = messages.map(m => ({ role: m.role, content: m.content }));
    let text = '';
    for (let step = 0; step < 4; step++) {
      const res = await call(msgs, tools);
      const blocks = res.content || [];
      blocks.filter(b => b.type === 'text').forEach(b => { text += (text ? '\n\n' : '') + b.text; });
      if (opts.onText && text) opts.onText({ text });
      const uses = blocks.filter(b => b.type === 'tool_use');
      if (res.stop_reason !== 'tool_use' || !uses.length) break;
      msgs.push({ role: 'assistant', content: blocks });
      msgs.push({ role: 'user', content: uses.map(u => { let out; try { out = byName[u.name] ? byName[u.name].execute(u.input || {}) : { error: 'unknown tool' }; } catch (e) { out = { error: String(e) }; } return { type: 'tool_result', tool_use_id: u.id, content: JSON.stringify(out) }; }) });
    }
    return { text };
  }
  remoteAI.limits = async () => ({ images: false });
  window.KoiRemoteAI = { available: () => !!ep(), ai: remoteAI };
})();
