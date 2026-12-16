// Rank Intelligence — enquiry form endpoint (Cloudflare Pages Function)
// Sends each validated enquiry to hello@rankintelligence.net + owner personal mailbox via Resend.
// Requires the RESEND_API_KEY environment variable (Pages project settings).
// Optional: APPS_SCRIPT_URL mirrors each enquiry into a Google Sheet.
// Until it is set, returns 503 so the form shows an honest fallback
// message instead of a fake success.
export async function onRequestPost(context) {
  const { request, env } = context;
  const json = (obj, status) => new Response(JSON.stringify(obj), {
    status, headers: { 'Content-Type': 'application/json' }
  });
  let data;
  try { data = await request.json(); } catch { return json({ ok: false, error: 'bad_json' }, 400); }
  // honeypot: real visitors never fill this hidden field
  if (data.company_website_alt) return json({ ok: true });
  const clean = (v, n) => (v || '').toString().replace(/[\r\n]+/g, ' ').trim().slice(0, n);
  const name = clean(data.name, 120);
  const email = clean(data.email, 160);
  const url = clean(data.url, 300);
  if (!name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || !url.includes('.')) {
    return json({ ok: false, error: 'validation' }, 422);
  }
  if (!env.RESEND_API_KEY) return json({ ok: false, error: 'not_configured' }, 503);
  const services = Array.isArray(data.services)
    ? data.services.map(s => clean(s, 60)).filter(Boolean).join(', ') : '';
  const rows = [
    ['Name', name],
    ['Email', email],
    ['WhatsApp', clean(data.phone, 60)],
    ['Website', url],
    ['About the business', clean(data.business, 2000)],
    ['SEO activities managed', clean(data.managed, 120)],
    ['Services interested in', services],
    ['Submitted from page', clean(data.page, 300)],
    ['Submitted at', new Date().toISOString()]
  ];
  const text = 'New enquiry from the Rank Intelligence website\n\n' +
    rows.map(([k, v]) => k + ': ' + (v || '—')).join('\n') +
    '\n\nReply to this email to answer the enquiry (Reply-To is the visitor).';
  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': 'Bearer ' + env.RESEND_API_KEY,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: 'Rank Intelligence Website <enquiries@rankintelligence.net>',
        to: ['hello@rankintelligence.net', 'anjamjaved1@yahoo.com'],
        reply_to: email,
        subject: 'New enquiry — ' + name + ' — ' + url,
        text
      })
    });
    if (!r.ok) return json({ ok: false, error: 'send_failed' }, 502);
    // Also record the enquiry in the Google Sheet, when configured
    // (APPS_SCRIPT_URL env var). Fire-and-forget via waitUntil: a sheet
    // problem must never fail an enquiry that already reached the inbox.
    if (env.APPS_SCRIPT_URL) {
      const payload = {
        submitted_at: new Date().toISOString(),
        name, email,
        phone: clean(data.phone, 60),
        url,
        business: clean(data.business, 2000),
        managed: clean(data.managed, 120),
        services,
        page: clean(data.page, 300),
        source: 'website-lead-form',
        website_tab: 'Rank Intelligence'
      };
      context.waitUntil(fetch(env.APPS_SCRIPT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      }).catch(() => {}));
    }
    return json({ ok: true });
  } catch { return json({ ok: false, error: 'send_failed' }, 502); }
}
