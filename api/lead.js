// ==============================================================================
// VEQTRO AI — PRODUCTION INGESTION & LEAD STORAGE ENDPOINT
// ==============================================================================
// Serverless Edge / Node.js Endpoint deployed on Vercel
// Routes: POST /api/lead, GET /api/lead (Health check)

function escapeHtml(str) {
  if (!str || typeof str !== 'string') return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone) {
  const digits = String(phone || '').replace(/\D/g, '');
  return digits.length >= 8 && digits.length <= 15;
}

export default async function handler(req, res) {
  // CORS Headers (cookie-free public intake endpoint — never pair * with Allow-Credentials)
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // Health check endpoint
  if (req.method === 'GET') {
    const isTelegramConfigured = Boolean(process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID);
    const isSheetsConfigured = Boolean(process.env.GOOGLE_SHEETS_WEBHOOK_URL || process.env.SHEETDB_URL || 'https://sheetdb.io/api/v1/q4wba2cyyt3wr');
    return res.status(200).json({
      status: 'online',
      service: 'VEQTRO Revenue Intake Bridge',
      version: '2.5.0',
      telegram_configured: isTelegramConfigured,
      sheets_configured: isSheetsConfigured,
      timestamp: new Date().toISOString()
    });
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method Not Allowed' });
  }

  const startTime = Date.now();

  try {
    let payload = req.body;
    if (typeof payload === 'string') {
      try {
        payload = JSON.parse(payload);
      } catch (_) {
        payload = {};
      }
    }
    payload = payload || {};

    const type = payload.type || 'speed_test';

    // Honeypot bot filter — silently drop without logging or forwarding
    if (payload.website_confirm || payload._hp) {
      return res.status(200).json({ ok: true, dropped: true });
    }

    // First-party telemetry event beacon (cookie-free, zero PII)
    if (type === 'event') {
      try {
        console.log(JSON.stringify({
          event: 'VEQTRO_FIRST_PARTY_EVENT',
          name: String(payload.name || '').slice(0, 60),
          path: String(payload.path || '/').slice(0, 120),
          label: payload.label ? String(payload.label).slice(0, 80) : null,
          pillar: payload.pillar ? String(payload.pillar).slice(0, 40) : null,
          utm_source: payload.utm_source || null,
          utm_campaign: payload.utm_campaign || null,
          ts: payload.ts || new Date().toISOString()
        }));
      } catch (_) {}
      return res.status(204).end();
    }

    const nowIST = new Date().toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
      dateStyle: 'medium',
      timeStyle: 'medium'
    });

    const email = String(payload.email || '').trim();
    const phone = String(payload.phone || '').trim();
    const hasEmail = Boolean(email);
    const hasPhone = Boolean(phone);
    const consentEmail = payload.consent_email === true || payload.consent_email === 'true' || payload.consent_email === 'on';
    const consentWhatsApp = payload.consent_whatsapp === true || payload.consent_whatsapp === 'true' || payload.consent_whatsapp === 'on';
    const consentVersion = String(payload.consent_text_version || '2026-12-v2').slice(0, 40);
    const consentTs = String(payload.consent_ts || new Date().toISOString()).slice(0, 40);
    const budget = String(payload.budget || '').trim() || 'Not currently running paid ads.';

    // Validation
    if (type === 'speed_test') {
      if (!isValidPhone(phone)) {
        return res.status(400).json({
          ok: false,
          error: 'A valid business contact number with country code (8 to 15 digits) is required.',
          latency_ms: Date.now() - startTime
        });
      }
    } else if (type === 'audit_request') {
      const company = String(payload.company || '').trim();
      if (!company) {
        return res.status(400).json({
          ok: false,
          error: 'Please provide your business or clinic name.',
          latency_ms: Date.now() - startTime
        });
      }
      if (!hasEmail && !hasPhone) {
        return res.status(400).json({
          ok: false,
          error: 'Please provide at least one contact channel (email or WhatsApp number).',
          latency_ms: Date.now() - startTime
        });
      }
      if (hasEmail && !isValidEmail(email)) {
        return res.status(400).json({
          ok: false,
          error: 'Please provide a valid email address.',
          latency_ms: Date.now() - startTime
        });
      }
      if (hasPhone && !isValidPhone(phone)) {
        return res.status(400).json({
          ok: false,
          error: 'Please provide a valid WhatsApp number (8 to 15 digits).',
          latency_ms: Date.now() - startTime
        });
      }
      const hasSeparatedConsentFlags = ('consent_email' in payload) || ('consent_whatsapp' in payload);
      if (hasSeparatedConsentFlags) {
        const usableEmailConsent = hasEmail && consentEmail;
        const usableWaConsent = hasPhone && consentWhatsApp;
        if (!usableEmailConsent && !usableWaConsent) {
          return res.status(400).json({
            ok: false,
            error: 'Please confirm permission for at least one contact channel you provided (email or WhatsApp).',
            latency_ms: Date.now() - startTime
          });
        }
      } else if (payload.consent !== true && payload.consent !== 'on' && payload.consent !== 'true') {
        return res.status(400).json({
          ok: false,
          error: 'Explicit contact permission is required.',
          latency_ms: Date.now() - startTime
        });
      }
    }

    // Minimal non-PII operational log (never logs names, emails, phones, or URLs)
    try {
      console.log(JSON.stringify({
        event: 'VEQTRO_INBOUND_INTAKE_META',
        type,
        package: payload.package ? String(payload.package).slice(0, 60) : null,
        has_email: hasEmail,
        has_phone: hasPhone,
        has_budget: Boolean(String(payload.budget || '').trim()),
        consent_email: consentEmail,
        consent_whatsapp: consentWhatsApp,
        consent_text_version: consentVersion,
        consent_ts: consentTs,
        timestamp: nowIST
      }));
    } catch (_) {
      // Non-blocking
    }

    // -------------------------------------------------------------------------
    // 1. Google Sheets Persistent Lead Storage (SheetDB / Webhook)
    // -------------------------------------------------------------------------
    const sheetsWebhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL || process.env.SHEETDB_URL || 'https://sheetdb.io/api/v1/q4wba2cyyt3wr';
    let sheetsSaved = false;

    if (sheetsWebhookUrl) {
      try {
        const formattedPhone = phone.startsWith('+') ? `'${phone}` : phone;
        const defaultCompany = type === 'speed_test' ? 'Intake Request' : 'Website Lead';
        const consentSummary = `consent:${consentVersion}|email:${consentEmail ? 'yes' : 'no'}|wa:${consentWhatsApp ? 'yes' : 'no'}|ts:${consentTs}`;

        let sheetBody;
        if (sheetsWebhookUrl.includes('sheetdb.io')) {
          sheetBody = JSON.stringify({
            data: [
              {
                "Timestamp": nowIST,
                "Company": payload.company || defaultCompany,
                "Email": email,
                "Phone Number": formattedPhone,
                "Ad Budget": `${budget} [${payload.package || 'Audit'}] (${consentSummary})`
              }
            ]
          });
        } else {
          sheetBody = JSON.stringify({
            timestamp: nowIST,
            type,
            company: payload.company || defaultCompany,
            email,
            phone,
            website: payload.url || '',
            budget,
            package: payload.package || '',
            consent_email: consentEmail,
            consent_whatsapp: consentWhatsApp,
            consent_text_version: consentVersion,
            consent_ts: consentTs,
            page: payload.landing_path || payload.page || 'https://veqtro.vercel.app'
          });
        }

        const sheetRes = await fetch(sheetsWebhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          redirect: 'follow',
          body: sheetBody
        });

        if (sheetRes.ok) {
          sheetsSaved = true;
        } else {
          console.warn('[VEQTRO API] Lead storage responded with status:', sheetRes.status);
        }
      } catch (err) {
        console.warn('[VEQTRO API] Lead storage network error:', err.name || 'FetchError');
      }

      if (!sheetsSaved) {
        return res.status(502).json({
          ok: false,
          error: 'Automated intake storage is temporarily unavailable. Please use the prefilled WhatsApp or email fallback below.',
          latency_ms: Date.now() - startTime
        });
      }
    } else {
      console.warn('[VEQTRO API] GOOGLE_SHEETS_WEBHOOK_URL is not configured.');
    }

    // -------------------------------------------------------------------------
    // 2. Telegram Bot Mobile Alert
    // -------------------------------------------------------------------------
    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;
    let telegramDelivered = false;

    if (botToken && chatId) {
      let telegramText = '';

      if (type === 'speed_test') {
        const safePhone = escapeHtml(phone.slice(0, 30) || 'Not provided');
        const originPage = escapeHtml(String(payload.page || 'https://veqtro.vercel.app').slice(0, 150));
        telegramText = [
          `⚡ <b>VEQTRO WORKFLOW DEMO REQUEST</b>`,
          `━━━━━━━━━━━━━━━━━━━━━━━━`,
          `📱 <b>Phone:</b> <code>${safePhone}</code>`,
          `🕒 <b>Time:</b> ${nowIST} IST`,
          `🌐 <b>Origin:</b> ${originPage}`,
          `━━━━━━━━━━━━━━━━━━━━━━━━`,
          `🎯 <i>Action: Review manually before replying.</i>`
        ].join('\n');
      } else if (type === 'audit_request') {
        const company = escapeHtml(String(payload.company || 'Not provided').slice(0, 100));
        const siteUrl = escapeHtml(String(payload.url || 'Not provided').slice(0, 150));
        const safeEmail = escapeHtml(email.slice(0, 100) || 'Not provided');
        const safePhone = escapeHtml(phone.slice(0, 30) || 'Not provided');
        const safeBudget = escapeHtml(budget.slice(0, 60));
        const pkg = escapeHtml(String(payload.package || 'General Growth & Conversion Audit').slice(0, 60));
        telegramText = [
          `📑 <b>NEW INTAKE: ${pkg.toUpperCase()}</b>`,
          `━━━━━━━━━━━━━━━━━━━━━━━━`,
          `📦 <b>Target Scope:</b> <code>${pkg}</code>`,
          `🏢 <b>Company:</b> <b>${company}</b>`,
          `📱 <b>WhatsApp:</b> <code>${safePhone}</code> (Consent: ${consentWhatsApp ? 'Yes' : 'No'})`,
          `🌐 <b>Website:</b> ${siteUrl}`,
          `✉️ <b>Email:</b> <code>${safeEmail}</code> (Consent: ${consentEmail ? 'Yes' : 'No'})`,
          `💰 <b>Ad Budget:</b> ${safeBudget}`,
          `🔐 <b>Consent Ver:</b> ${escapeHtml(consentVersion)}`,
          `🕒 <b>Time:</b> ${nowIST} IST`,
          `━━━━━━━━━━━━━━━━━━━━━━━━`,
          `🚀 <i>Reply only via permitted channel(s) within one business day.</i>`
        ].join('\n');
      } else {
        telegramText = [
          `🔔 <b>VEQTRO GENERAL INTAKE</b>`,
          `Type: ${escapeHtml(type)} | Time: ${nowIST} IST`
        ].join('\n');
      }

      try {
        const teleUrl = `https://api.telegram.org/bot${botToken}/sendMessage`;
        const teleRes = await fetch(teleUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: chatId,
            text: telegramText,
            parse_mode: 'HTML',
            disable_web_page_preview: true
          })
        });

        const teleData = await teleRes.json();
        if (teleRes.ok && teleData.ok) {
          telegramDelivered = true;
        } else {
          console.warn('[VEQTRO API] Telegram dispatch returned status:', teleRes.status);
        }
      } catch (err) {
        console.warn('[VEQTRO API] Telegram dispatch error:', err.name || 'FetchError');
      }
    }

    const latencyMs = Date.now() - startTime;

    return res.status(200).json({
      ok: true,
      type,
      latency_ms: latencyMs,
      lead_stored: Boolean(sheetsSaved || !sheetsWebhookUrl),
      telegram_dispatched: telegramDelivered,
      consent_text_version: consentVersion,
      consent_ts: consentTs,
      status: 'received',
      message: 'Your audit request has been received.',
      timestamp: nowIST
    });
  } catch (error) {
    console.error('[VEQTRO API] Unhandled error in lead ingestion:', error.name || 'Error');
    return res.status(500).json({
      ok: false,
      error: 'Internal server error processing intake payload. Please use the WhatsApp or email fallback.',
      latency_ms: Date.now() - startTime
    });
  }
}
