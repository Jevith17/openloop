<div align="center">
  <a href="https://github.com/your-username/openloop">
    <img src="public/logos/banner.png" alt="OpenLoop banner" width="1280" height="320">
  </a>

  <h3 align="center">OpenLoop</h3>

  <p align="center">
    A self-built workflow automation platform — drag-and-drop canvas, real-time execution, and a full SaaS billing layer.
    <br />
  </p>
</div>

## Overview

OpenLoop is a full-stack workflow automation platform built entirely from scratch. It lets users visually design workflows on a drag-and-drop canvas, trigger them from manual clicks, Google Forms, or Razorpay payment events, and execute a chain of nodes — HTTP requests, AI completions, Discord/Slack notifications — with live status updates streamed to the browser. On top of the automation engine sits a complete SaaS layer: authentication, subscriptions, encrypted per-user credentials, and execution history, all production-ready and deployed on Vercel.

## Features

- **Visual Workflow Canvas** — Drag-and-drop node editor built on React Flow with snap-to-grid, multi-select, pan/zoom controls, and a mini-map
- **Trigger Nodes** — Manual execution, Google Form submissions (via Apps Script webhook), and Razorpay payment event webhooks (HMAC-SHA256 verified)
- **Execution Nodes** — HTTP Request (GET/POST/PUT/PATCH/DELETE with templated URL/body), OpenAI, Anthropic, and Gemini completions, plus Discord and Slack messaging via incoming webhooks
- **Templating Engine** — Handlebars-powered variable interpolation lets any node reference the output of previous nodes (e.g. `{{myApiCall.data.userId}}`), with a registered `JSON` helper for stringifying objects
- **Topological Execution** — Workflows are executed as background jobs via Inngest, with nodes sorted topologically so dependent steps always run in the correct order
- **Real-Time Node Status** — Inngest Realtime channels stream loading/success/error status per node straight to the canvas as a workflow runs
- **Execution History** — Full run log per workflow with duration, output, and error stack traces for debugging failed runs
- **Bring-Your-Own-Credentials** — Users store their own OpenAI/Anthropic/Gemini API keys, encrypted at rest, selectable per AI node
- **Authentication** — Email/password plus GitHub and Google OAuth via Better Auth
- **Subscriptions & Billing** — Polar-powered checkout, customer portal, and a `premium` tRPC procedure gating paid features
- **Data Access Layer Security** — All reads/writes go through protected/premium tRPC procedures, so auth and billing checks can never be bypassed even if UI-level redirects fail
- **Production Error Tracking** — Sentry captures errors, session replays, structured logs, and per-call AI token/cost monitoring across every LLM request

## Tech Stack

| Layer                    | Technology                                      |
| ------------------------ | ----------------------------------------------- |
| Framework                | Next.js 15 + TypeScript                         |
| Data Access Layer        | tRPC + TanStack Query                           |
| Database & ORM           | PostgreSQL (Neon) + Prisma                      |
| Authentication           | Better Auth (email/password, GitHub, Google)    |
| Payments & Subscriptions | Polar                                           |
| Background Jobs          | Inngest + Inngest Realtime                      |
| Workflow Canvas          | React Flow (`@xyflow/react`)                    |
| AI Providers             | OpenAI / Anthropic / Google Gemini (via AI SDK) |
| Templating               | Handlebars                                      |
| HTTP Client              | ky                                              |
| URL State                | Nuqs                                            |
| UI Components            | shadcn/ui + Tailwind CSS                        |
| Global State             | Jotai                                           |
| Error Tracking           | Sentry (errors, replays, logs, AI monitoring)   |
| Credential Encryption    | cryptr                                          |
| Local Webhook Tunneling  | ngrok                                           |
| Deployment               | Vercel                                          |

## Getting Started

### Prerequisites

- Node.js ≥ 18.18
- npm
- A [Neon](https://neon.tech) Postgres database
- A [Polar](https://polar.sh) sandbox account (for payments)
- An [Inngest](https://inngest.com) account
- An API key for at least one AI provider: [OpenAI](https://platform.openai.com), [Anthropic](https://console.anthropic.com), or [Google AI Studio](https://aistudio.google.com)
- GitHub and Google OAuth apps (for social login)
- [ngrok](https://ngrok.com) (for testing Google Form / Razorpay webhooks locally)
- A [Sentry](https://sentry.io) project

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/your-username/openloop.git
   cd openloop
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Configure environment variables**

   Create a `.env` file at the project root (see [Environment Variables](#environment-variables) below).

4. **Push the Prisma schema**

   ```bash
   npx prisma migrate dev
   ```

5. **Run the development servers**

   You need at least two processes running simultaneously (a helper script to run them together is included via `npm run dev:all`):

   ```bash
   # Terminal 1 — Next.js
   npm run dev

   # Terminal 2 — Inngest local dev server
   npx inngest-cli@latest dev

   # Terminal 3 (optional) — ngrok tunnel for Google Form / Razorpay webhooks
   ngrok http 3000
   ```

6. **Open the app**

   Visit [http://localhost:3000](http://localhost:3000), create an account, and start building workflows.

## Environment Variables

Create a `.env` file in the project root with the following keys:

```env
# Database
DATABASE_URL="postgresql://..."

# Better Auth
BETTER_AUTH_SECRET="your-secret"
BETTER_AUTH_URL="http://localhost:3000"

# GitHub OAuth
GITHUB_CLIENT_ID="..."
GITHUB_CLIENT_SECRET="..."

# Google OAuth
GOOGLE_CLIENT_ID="..."
GOOGLE_CLIENT_SECRET="..."

# Polar (payments)
POLAR_ACCESS_TOKEN="polar_..."
POLAR_SUCCESS_URL="http://localhost:3000"

# Razorpay (payment event trigger node)
RAZORPAY_KEY_ID="rzp_test_..."
RAZORPAY_KEY_SECRET="..."
RAZORPAY_WEBHOOK_SECRET="..."

# AI providers — add at least one
GOOGLE_GENERATIVE_AI_API_KEY="AIza..."
OPENAI_API_KEY="sk-..."
ANTHROPIC_API_KEY="sk-ant-..."

# Sentry
SENTRY_AUTH_TOKEN="sntrys_..."

# App URL (used to build webhook URLs for Google Form / Razorpay triggers)
NEXT_PUBLIC_APP_URL="http://localhost:3000"

# Credential encryption
ENCRYPTION_KEY="a-strong-random-secret"

# Local tunneling (optional, dev only)
NGROK_URL="https://your-static-domain.ngrok-free.app"
```

> **Webhook triggers** — Google Form and Razorpay triggers require a public URL to receive events. In development, use `ngrok` (a free static domain works well) and set `NEXT_PUBLIC_APP_URL` accordingly. In production, this should be your real deployed domain.

> **OAuth callback URLs** — When creating your GitHub OAuth App and Google OAuth Client, set the authorization/redirect callback to `{NEXT_PUBLIC_APP_URL}/api/auth/callback/github` and `{NEXT_PUBLIC_APP_URL}/api/auth/callback/google` respectively.

> **Credential encryption** — All user-provided AI API keys are encrypted at rest using `ENCRYPTION_KEY`. Use a strong, unique secret in production and never commit it.

## Project Structure

```
openloop/
├── src/
│   ├── app/
│   │   ├── (auth)/                 # Login / register routes + shared auth layout
│   │   ├── (dashboard)/
│   │   │   ├── (rest)/             # Workflows, credentials, executions list + detail pages
│   │   │   └── editor/             # Individual workflow canvas route
│   │   └── api/
│   │       ├── auth/               # Better Auth catch-all route
│   │       ├── trpc/               # tRPC catch-all route
│   │       ├── inngest/            # Inngest function endpoint
│   │       └── webhooks/           # Google Form + Razorpay webhook receivers
│   ├── components/                 # Shared UI, entity components, React Flow base nodes
│   ├── config/                     # Node component registry, pagination constants
│   ├── features/
│   │   ├── auth/                   # Login/register forms
│   │   ├── workflows/              # Workflow CRUD, hooks, list/detail UI
│   │   ├── credentials/            # Encrypted credential CRUD, hooks, UI
│   │   ├── executions/             # Execution history + node executors/dialogs (HTTP, AI, Discord, Slack)
│   │   ├── triggers/               # Manual, Google Form, and Razorpay trigger nodes
│   │   ├── subscriptions/          # Polar subscription hooks
│   │   └── editor/                 # Canvas, node selector, workflow header/store
│   ├── inngest/                    # Client, channels (Realtime), functions, executor registry, utils
│   ├── trpc/                       # Init, routers, server/client callers
│   └── lib/                        # Prisma client, Better Auth config, Polar client, encryption
├── prisma/
│   └── schema.prisma
└── public/
    └── logos/
```

## License

Distributed under the AGPL-3.0 License. See LICENSE for more information.

## Security

Refer to [SECURITY.md](./SECURITY.md)
