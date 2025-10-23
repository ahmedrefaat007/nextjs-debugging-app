# 🧭 Next.js Debugging & Monitoring Guide

This guide explains **how to debug, monitor, and analyze** your Next.js App Router web app effectively — far beyond `console.log()` and `debugger;`.

---

## 📘 Table of Contents
- [🧭 Next.js Debugging \& Monitoring Guide](#-nextjs-debugging--monitoring-guide)
  - [📘 Table of Contents](#-table-of-contents)
  - [🧩 Overview](#-overview)
  - [🧠 Development Debugging](#-development-debugging)
    - [🔧 VS Code Debugger Setup](#-vs-code-debugger-setup)
    - [⚛️ React DevTools](#️-react-devtools)
    - [🧩 Next.js Fast Refresh \& Error Overlay](#-nextjs-fast-refresh--error-overlay)
  - [📦 Bundle Analysis](#-bundle-analysis)
    - [1️⃣ Install:](#1️⃣-install)
    - [2️⃣ Configure in `next.config.js`:](#2️⃣-configure-in-nextconfigjs)
    - [3️⃣ Add script in `package.json`:](#3️⃣-add-script-in-packagejson)
    - [4️⃣ Run:](#4️⃣-run)
  - [🧱 Production Monitoring with Sentry](#-production-monitoring-with-sentry)
    - [🕵️‍♂️ What is Sentry](#️️-what-is-sentry)
    - [🛠️ Setup Steps](#️-setup-steps)
    - [⚙️ How Sentry Works](#️-how-sentry-works)
  - [🧪 Common Scenarios](#-common-scenarios)
  - [⏱️ When to Use Which Tool](#️-when-to-use-which-tool)
  - [📂 Recommended Folder Structure](#-recommended-folder-structure)
  - [✅ Summary](#-summary)

---

## 🧩 Overview

Debugging and monitoring are critical parts of maintaining a stable Next.js app.  
We’ll use the following tools:

| Tool | Purpose | When to Use |
|------|----------|-------------|
| **VS Code Debugger** | Step through server and client code with breakpoints | During local dev or SSR debugging |
| **React DevTools** | Inspect React components, props, and state | During UI logic debugging |
| **@next/bundle-analyzer** | Visualize and reduce bundle sizes | When builds are slow or large |
| **Sentry** | Monitor runtime errors and performance in production | Always-on in staging/production |
| **Vercel Logs** | Inspect serverless and build logs | Deployment and runtime debugging |

---

## 🧠 Development Debugging

### 🔧 VS Code Debugger Setup

1. Create `.vscode/launch.json` in your project root:

   ```json
   {
     "version": "0.2.0",
     "configurations": [
       {
         "name": "Next.js: debug server-side",
         "type": "node-terminal",
         "request": "launch",
         "command": "npm run dev"
       },
       {
         "name": "Next.js: debug client-side (Chrome)",
         "type": "chrome",
         "request": "launch",
         "url": "http://localhost:3000"
       },
       {
         "name": "Next.js: debug full stack",
         "type": "node",
         "request": "launch",
         "program": "${workspaceFolder}/node_modules/next/dist/bin/next",
         "runtimeArgs": ["--inspect"],
         "skipFiles": ["<node_internals>/**"],
         "serverReadyAction": {
           "action": "debugWithChrome",
           "pattern": "- Local:.+(https?://.+)",
           "uriFormat": "%s",
           "webRoot": "${workspaceFolder}"
         }
       }
     ]
   }
   ```

2. Start debugging:
   - Press **F5** in VS Code.
   - Choose “Next.js: debug full stack”.
   - Set breakpoints in your `.tsx` files.
   - Execution will pause where breakpoints hit (client or server).

3. For Windows users, ensure `cross-env` is installed:
   ```bash
   npm install -D cross-env
   ```

---

### ⚛️ React DevTools

- Install the **React Developer Tools** browser extension.
- Open your app → Inspect → “Components” tab.
- View component tree, props, hooks, and state.
- Use the **Profiler** tab to detect unnecessary re-renders.

---

### 🧩 Next.js Fast Refresh & Error Overlay

Next.js dev mode automatically shows:
- **Red overlay** when runtime errors occur.
- **Fast Refresh** for immediate feedback without losing state.

This replaces the need for `console.log` in most cases.

---

## 📦 Bundle Analysis

### 1️⃣ Install:
```bash
npm install -D @next/bundle-analyzer cross-env
```

### 2️⃣ Configure in `next.config.js`:
```js
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
});

module.exports = withBundleAnalyzer({
  reactStrictMode: true,
});
```

### 3️⃣ Add script in `package.json`:
```json
{
  "scripts": {
    "analyze": "cross-env ANALYZE=true next build"
  }
}
```

### 4️⃣ Run:
```bash
npm run analyze
```

This opens a visual **treemap** showing your JS bundles, so you can spot:
- Heavy dependencies
- Client code that should be lazy-loaded or server-only
- Duplicate imports

---

## 🧱 Production Monitoring with Sentry

### 🕵️‍♂️ What is Sentry

Sentry (meaning *a guard/watchman*) is an **error tracking and performance monitoring service**.

It watches your app and reports:
- Exceptions & crashes
- Stack traces
- Performance bottlenecks
- Release versions and user sessions

---

### 🛠️ Setup Steps

1. **Install SDK:**
   ```bash
   npm install @sentry/nextjs
   ```

2. **Create configuration files:**
   - `sentry.client.config.ts`
   - `sentry.server.config.ts`

   ```ts
   import * as Sentry from "@sentry/nextjs";

   Sentry.init({
     dsn: process.env.NEXT_PUBLIC_SENTRY_DSN || process.env.SENTRY_DSN,
     tracesSampleRate: 1.0,
   });
   ```

3. **Add to `.env.local`:**
   ```
   SENTRY_DSN=https://your-dsn-url.ingest.sentry.io/1234567
   NEXT_PUBLIC_SENTRY_DSN=https://your-dsn-url.ingest.sentry.io/1234567
   ```

4. **Wrap Next config for build-time integration (optional):**
   ```js
   const { withSentryConfig } = require("@sentry/nextjs");
   module.exports = withSentryConfig({
     reactStrictMode: true,
   });
   ```

5. **Test:**
   ```ts
   // In any component
   throw new Error("Sentry test error!");
   ```
   Visit your [Sentry dashboard](https://sentry.io) → the error should appear instantly.

---

### ⚙️ How Sentry Works

| Stage | What Happens |
|-------|----------------|
| **At runtime** | App throws an error or fails performance trace |
| **Sentry SDK** | Captures stack trace + context |
| **Sentry DSN** | Sends data to your Sentry project |
| **Dashboard** | Displays grouped issues, environment, and release info |
| **Alerts** | You get notified via email, Slack, etc. |

---

## 🧪 Common Scenarios

| Situation | Recommended Tool |
|------------|------------------|
| SSR error or API route crash | VS Code debugger |
| UI misbehavior / state issue | React DevTools |
| Build failing or huge bundles | Bundle Analyzer |
| Unknown bug in production | Sentry |
| App working locally but failing in deploy | Vercel Logs or Sentry traces |

---

## ⏱️ When to Use Which Tool

| Stage | Tool | Goal |
|-------|------|------|
| **Development** | VS Code debugger, React DevTools | Step through logic & verify state |
| **Pre-deployment** | @next/bundle-analyzer | Detect unnecessary client code |
| **Production** | Sentry | Detect real-world crashes |
| **Performance review** | React Profiler, Sentry performance tab | Find slow renders & API bottlenecks |

---

## 📂 Recommended Folder Structure

```
nextjs-debugging-app/
├─ .vscode/
│  └─ launch.json              # VS Code debugger config
├─ sentry.client.config.ts     # Sentry client setup
├─ sentry.server.config.ts     # Sentry server setup
├─ next.config.js              # Next.js config with analyzer/Sentry
├─ .env.local                  # Environment variables (DSN, etc.)
├─ package.json
└─ README.md
```

---

## ✅ Summary

- Use **breakpoints**, not just `console.log`.  
- Analyze bundle sizes regularly to keep load times small.  
- Use **Sentry** in staging/production to catch real errors early.  
- Keep `.env.local` secret (never commit it).  
- You now have a **complete debugging workflow** for both development and production.

---

> **Author:** Ahmed Refaat  
> **Project:** `nextjs-debugging-app`  
> **Purpose:** Professional, reproducible debugging and monitoring setup for Next.js App Router apps.
