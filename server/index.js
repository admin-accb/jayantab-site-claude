require('dotenv').config();
const path = require('path');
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
const transporter = process.env.SMTP_HOST
  ? nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: Number(process.env.SMTP_PORT) === 465,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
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

  const text = `From: ${name.slice(0, 200) || '(no name)'} <${email}>\n\n${message}`;

  try {
    if (transporter) {
      await transporter.sendMail({
        from: process.env.MAIL_FROM || process.env.SMTP_USER,
        to: process.env.CONTACT_TO,
        replyTo: email,
        subject: `Website message from ${name.slice(0, 100) || email}`,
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

// In production, serve the built React app from client/dist.
const dist = path.join(__dirname, '..', 'client', 'dist');
app.use(express.static(dist));
app.get(/^(?!\/api).*/, (req, res, next) => {
  res.sendFile(path.join(dist, 'index.html'), (err) => err && next());
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
