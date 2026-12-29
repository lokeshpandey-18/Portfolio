import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

function localContactApiPlugin() {
  return {
    name: 'local-contact-api',
    configureServer(server: any) {
      server.middlewares.use('/api/contact', async (req: any, res: any, next: any) => {
        if (req.method !== 'POST') {
          res.statusCode = 405;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: 'Method not allowed.' }));
          return;
        }

        let rawBody = '';
        req.on('data', (chunk: Buffer) => {
          rawBody += chunk.toString();
        });

        req.on('end', async () => {
          res.setHeader('Content-Type', 'application/json');
          try {
            const body = JSON.parse(rawBody || '{}');
            const name = String(body.name || '').trim();
            const email = String(body.email || '').trim();
            const subject = String(body.subject || '').trim();
            const message = String(body.message || '').trim();
            const website = String(body.website || '').trim();

            if (website !== '') {
              res.statusCode = 400;
              res.end(JSON.stringify({ error: 'Spam detected.' }));
              return;
            }
            if (name.length < 2 || name.length > 120) {
              res.statusCode = 400;
              res.end(JSON.stringify({ error: 'Please provide a valid name.' }));
              return;
            }
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
              res.statusCode = 400;
              res.end(JSON.stringify({ error: 'Please provide a valid email address.' }));
              return;
            }
            if (subject.length < 3 || subject.length > 160) {
              res.statusCode = 400;
              res.end(JSON.stringify({ error: 'Please provide a valid subject.' }));
              return;
            }
            if (message.length < 10 || message.length > 4000) {
              res.statusCode = 400;
              res.end(JSON.stringify({ error: 'Message must be between 10 and 4000 characters.' }));
              return;
            }

            const env = loadEnv('development', process.cwd(), '');
            const apiKey = env.RESEND_API_KEY || process.env.RESEND_API_KEY;
            const toEmail = (env.CONTACT_TO_EMAIL || process.env.CONTACT_TO_EMAIL || 'lokeshpandey523@gmail.com')
              .trim()
              .toLowerCase();
            const fromEmail =
              env.CONTACT_FROM_EMAIL ||
              process.env.CONTACT_FROM_EMAIL ||
              'Portfolio <onboarding@resend.dev>';

            if (!apiKey) {
              res.statusCode = 503;
              res.end(
                JSON.stringify({
                  error: 'Missing RESEND_API_KEY in .env.local.',
                })
              );
              return;
            }

            const emailResponse = await fetch('https://api.resend.com/emails', {
              method: 'POST',
              headers: {
                Authorization: `Bearer ${apiKey}`,
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({
                from: fromEmail,
                to: [toEmail],
                reply_to: email,
                subject: `[Portfolio] ${subject}`,
                text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
              }),
            });

            if (!emailResponse.ok) {
              const errText = await emailResponse.text();
              res.statusCode = 502;
              res.end(
                JSON.stringify({
                  error: `Resend rejected the email (${emailResponse.status}). ${errText}`,
                })
              );
              return;
            }

            res.statusCode = 200;
            res.end(JSON.stringify({ ok: true }));
          } catch (err) {
            res.statusCode = 500;
            res.end(
              JSON.stringify({
                error: err instanceof Error ? err.message : 'Internal server error.',
              })
            );
          }
        });
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), localContactApiPlugin()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'three-vendor': ['three', '@react-three/fiber', '@react-three/drei'],
          'motion-vendor': ['framer-motion', 'gsap'],
          'react-vendor': ['react', 'react-dom'],
        },
      },
    },
    chunkSizeWarningLimit: 1200,
  },
  optimizeDeps: {
    include: ['three', '@react-three/fiber', '@react-three/drei'],
  },
});
