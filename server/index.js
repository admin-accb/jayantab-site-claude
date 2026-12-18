const path = require('path');
// Settings can come from Plesk's environment variables, or from a .env file in the
// application root (next to app.js) or in server/. The file is never committed.
require('dotenv').config({ path: [path.join(__dirname, '..', '.env'), path.join(__dirname, '.env')], quiet: true });
const express = require('express');
const { rateLimit } = require('express-rate-limit');
const nodemailer = require('nodemailer');

const app = express();
app.set('trust proxy', 1);
app.use(express.json({ limit: '20kb' }));

const PORT = process.env.PORT || 5000;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Email is only sent if SMTP settings are present in .env.
// Without them, messages are printed to the console (useful in development).
// SMTP_HOST=localhost (port 25) uses the mail server on this same machine; its
// certificate is issued for the server's public name, so it is not checked locally.
const isLocalMail = ['localhost', '127.0.0.1', '::1'].includes(process.env.SMTP_HOST);
const transporter = process.env.SMTP_HOST
  ? nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: Number(process.env.SMTP_PORT) === 465,
      ...(process.env.SMTP_USER ? { auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } } : {}),
      ...(isLocalMail ? { tls: { rejectUnauthorized: false } } : {}),
    })
  : null;

const contactLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 5, standardHeaders: true, legacyHeaders: false });

app.get('/api/health', (req, res) => res.json({ ok: true }));

app.post('/api/contact', contactLimiter, async (req, res) => {
  const { name = '', email = '', message = '', website = '' } = req.body || {};

  // Honeypot filled in → almost certainly a bot. Pretend success.
  if (website) return res.json({ ok: true });

  if (!EMAIL_RE.test(email) || email.length > 200) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }
  if (!message.trim() || message.length > 5000) {
    return res.status(400).json({ error: 'Please enter a message (up to 5,000 characters).' });
  }

  const clip = (v, n = 300) => String(v || '').slice(0, n).trim();
  const isInvite = req.body.kind === 'speaking';
  const details = isInvite
    ? [
        ['Organisation', clip(req.body.organisation)],
        ['Event', clip(req.body.event)],
        ['Date(s)', clip(req.body.eventDate)],
        ['Location', clip(req.body.location)],
        ['Topic', clip(req.body.topic)],
        ['Format', clip(req.body.format)],
        ['Audience', clip(req.body.audience)],
      ]
        .map(([k, v]) => `${k}: ${v || '—'}`)
        .join('\n') + '\n\n'
    : '';
  const text = `${isInvite ? 'SPEAKING INVITATION\n\n' : ''}From: ${name.slice(0, 200) || '(no name)'} <${email}>\n\n${details}${message}`;

  try {
    if (transporter) {
      await transporter.sendMail({
        from: process.env.MAIL_FROM || process.env.SMTP_USER,
        to: process.env.CONTACT_TO,
        replyTo: email,
        subject: `${isInvite ? 'Speaking invitation' : 'Website message'} from ${name.slice(0, 100) || email}`,
        text,
      });
    } else {
      console.log('--- Contact form (SMTP not configured) ---\n' + text);
    }
    res.json({ ok: true });
  } catch (err) {
    console.error('Failed to send contact email:', err);
    res.status(500).json({ error: 'Sorry, the message could not be sent. Please try again later.' });
  }
});

// Latest Substack essays, cached for an hour. Returns { items: [] } if the feed is unreachable.
const FEED_URL = process.env.SUBSTACK_FEED || 'https://jayantabsarma.substack.com/feed';
let essayCache = { at: 0, items: [] };

function decodeEntities(str) {
  return str
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
}

function parseFeed(xml) {
  const tag = (block, name) => {
    const m = block.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`));
    return m ? decodeEntities(m[1]).trim() : '';
  };
  return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].slice(0, 6).map(([, block]) => {
    const date = new Date(tag(block, 'pubDate'));
    return {
      title: tag(block, 'title'),
      link: tag(block, 'link'),
      summary: tag(block, 'description').replace(/<[^>]+>/g, '').slice(0, 200),
      date: isNaN(date) ? '' : date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }),
    };
  }).filter((i) => i.title && i.link.startsWith('https://'));
}

app.get('/api/essays', async (req, res) => {
  if (Date.now() - essayCache.at < 60 * 60 * 1000 && essayCache.items.length) {
    return res.json({ items: essayCache.items });
  }
  try {
    const r = await fetch(FEED_URL, { signal: AbortSignal.timeout(6000) });
    if (!r.ok) throw new Error(`Feed returned ${r.status}`);
    const items = parseFeed(await r.text());
    essayCache = { at: Date.now(), items };
    res.json({ items });
  } catch (err) {
    console.error('Could not load Substack feed:', err.message);
    res.json({ items: essayCache.items });
  }
});

module.exports.parseFeed = parseFeed;

// In production, serve the built React app from client/dist.
const dist = path.join(__dirname, '..', 'client', 'dist');
app.use(express.static(dist));
// Page addresses get the React app; a missing file (anything ending in .jpg,
// .pdf, .js…) gets a plain 404 so browsers know it isn't there.
app.get(/^(?!\/api)(?!.*\.[A-Za-z0-9]{2,5}$).*/, (req, res, next) => {
  res.sendFile(path.join(dist, 'index.html'), (err) => err && next());
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
