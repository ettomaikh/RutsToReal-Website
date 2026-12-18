import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import nodemailer from 'nodemailer';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const DEFAULT_RECIPIENT = 'contact@rutstoreal.com';

interface ContactPayload {
  fullName?: unknown;
  email?: unknown;
  inquiryType?: unknown;
  message?: unknown;
  privacyAccepted?: unknown;
  inquiryId?: unknown;
}

function stripHeaderNewlines(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isValidEmail(email: string): boolean {
  return email.length <= 160 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

async function createApp() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.post('/api/contact', async (req: Request, res: Response) => {
    const body = (req.body ?? {}) as ContactPayload;

    const rawName = typeof body.fullName === 'string' ? stripHeaderNewlines(body.fullName) : '';
    const rawEmail = typeof body.email === 'string' ? stripHeaderNewlines(body.email) : '';
    const rawInquiryType =
      typeof body.inquiryType === 'string' ? stripHeaderNewlines(body.inquiryType) : '';
    const rawMessage = typeof body.message === 'string' ? body.message.trim() : '';
    const rawInquiryId =
      typeof body.inquiryId === 'string' ? stripHeaderNewlines(body.inquiryId).slice(0, 80) : '';
    const privacyAccepted = body.privacyAccepted === true;

    if (rawName.length < 2 || rawName.length > 120) {
      res.status(400).json({ ok: false, error: 'Please provide a valid full name (2-120 characters).' });
      return;
    }
    if (!isValidEmail(rawEmail)) {
      res.status(400).json({ ok: false, error: 'Please provide a valid email address.' });
      return;
    }
    if (rawInquiryType.length < 2 || rawInquiryType.length > 120) {
      res.status(400).json({ ok: false, error: 'Please select a valid inquiry type.' });
      return;
    }
    if (rawMessage.length < 10 || rawMessage.length > 3000) {
      res.status(400).json({ ok: false, error: 'Please enter a message between 10 and 3000 characters.' });
      return;
    }
    if (!privacyAccepted) {
      res.status(400).json({ ok: false, error: 'Privacy Policy acknowledgement is required.' });
      return;
    }

    const recipient = stripHeaderNewlines(process.env.CONTACT_RECIPIENT_EMAIL || DEFAULT_RECIPIENT);
    const subject = `Ruts to Real Website Enquiry: ${rawInquiryType} — ${rawName}`;
    const textBody = [
      'New Contact Form Enquiry — Ruts to Real',
      '----------------------------------------',
      `Full Name: ${rawName}`,
      `Email: ${rawEmail}`,
      `Inquiry Type: ${rawInquiryType}`,
      ...(rawInquiryId ? [`Reference ID: ${rawInquiryId}`] : []),
      '',
      'Message:',
      rawMessage,
      '',
      'Privacy Policy acknowledged: Yes',
    ].join('\n');

    const htmlBody = `
      <div style="font-family: Georgia, serif; color: #261C33; max-width: 640px; padding: 24px; border: 1px solid #49365F25; background: #F5F1E9;">
        <h2 style="margin: 0 0 16px; color: #49365F;">New Contact Form Enquiry</h2>
        <p style="margin: 4px 0;"><strong>Full Name:</strong> ${escapeHtml(rawName)}</p>
        <p style="margin: 4px 0;"><strong>Email:</strong> ${escapeHtml(rawEmail)}</p>
        <p style="margin: 4px 0;"><strong>Type of Inquiry:</strong> ${escapeHtml(rawInquiryType)}</p>
        ${rawInquiryId ? `<p style="margin: 4px 0;"><strong>Reference ID:</strong> ${escapeHtml(rawInquiryId)}</p>` : ''}
        <hr style="border: none; border-top: 1px solid #49365F25; margin: 16px 0;" />
        <p style="margin: 0 0 8px;"><strong>Message:</strong></p>
        <p style="white-space: pre-wrap; line-height: 1.6; margin: 0;">${escapeHtml(rawMessage)}</p>
      </div>
    `;

    // Option A: Resend HTTPS API (recommended when RESEND_API_KEY is configured)
    const resendApiKey = process.env.RESEND_API_KEY?.trim();
    if (resendApiKey) {
      try {
        const fromAddress =
          process.env.RESEND_FROM?.trim() || 'Ruts to Real Website <onboarding@resend.dev>';
        const response = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${resendApiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: fromAddress,
            to: [recipient],
            reply_to: rawEmail,
            subject,
            text: textBody,
            html: htmlBody,
          }),
        });

        if (!response.ok) {
          console.error(`Resend API error: HTTP ${response.status}`);
          res.status(502).json({
            ok: false,
            emailDelivered: false,
            recipient,
            error: 'Email delivery failed via mail provider.',
          });
          return;
        }

        res.json({ ok: true, emailDelivered: true, recipient, provider: 'resend' });
        return;
      } catch (err) {
        console.error('Resend API request threw an error:', err instanceof Error ? err.message : err);
        res.status(502).json({
          ok: false,
          emailDelivered: false,
          recipient,
          error: 'Email delivery service is currently unreachable.',
        });
        return;
      }
    }

    // Option B: Nodemailer SMTP (when SMTP_HOST, SMTP_USER, SMTP_PASS are configured)
    const smtpHost = process.env.SMTP_HOST?.trim();
    const smtpUser = process.env.SMTP_USER?.trim();
    const smtpPass = process.env.SMTP_PASS?.trim();
    if (smtpHost && smtpUser && smtpPass) {
      try {
        const smtpPort = Number(process.env.SMTP_PORT || 587);
        const secure = process.env.SMTP_SECURE === 'true' || smtpPort === 465;
        const transporter = nodemailer.createTransport({
          host: smtpHost,
          port: smtpPort,
          secure,
          auth: {
            user: smtpUser,
            pass: smtpPass,
          },
        });

        const fromAddress = process.env.SMTP_FROM?.trim() || `"Ruts to Real Website" <${smtpUser}>`;
        await transporter.sendMail({
          from: fromAddress,
          to: recipient,
          replyTo: rawEmail,
          subject,
          text: textBody,
          html: htmlBody,
        });

        res.json({ ok: true, emailDelivered: true, recipient, provider: 'smtp' });
        return;
      } catch (err) {
        console.error('SMTP email dispatch failed:', err instanceof Error ? err.message : err);
        res.status(502).json({
          ok: false,
          emailDelivered: false,
          recipient,
          error: 'Email delivery failed via SMTP transport.',
        });
        return;
      }
    }

    // Option C: No mail credentials configured yet in environment
    res.json({
      ok: true,
      emailDelivered: false,
      recipient,
      reason: 'MAILER_NOT_CONFIGURED',
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (req: Request, res: Response) => {
      if (req.path.startsWith('/api/')) {
        res.status(404).json({ ok: false, error: 'Endpoint not found.' });
        return;
      }
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Ruts to Real server listening on http://0.0.0.0:${PORT}`);
  });
}

createApp().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
