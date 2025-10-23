import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  tracesSampleRate: 1.0,
  // Optional session replay on errors:
  replaysOnErrorSampleRate: 0.1,
  integrations: [Sentry.replayIntegration()],
});
