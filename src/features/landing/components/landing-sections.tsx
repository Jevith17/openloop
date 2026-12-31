import {
  ArrowRightIcon,
  CheckCircle2Icon,
  Code2Icon,
  GlobeIcon,
  HistoryIcon,
  KeyRoundIcon,
  LayersIcon,
  Loader2Icon,
  MousePointerClickIcon,
  ShieldCheckIcon,
  WorkflowIcon,
  XCircleIcon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const steps = [
  {
    number: "01",
    title: "Start with a trigger",
    description:
      "Kick off workflows manually from the editor, from Google Form submissions via Apps Script, or from HMAC-verified Razorpay payment webhooks.",
    icon: MousePointerClickIcon,
  },
  {
    number: "02",
    title: "Compose and template nodes",
    description:
      "Snap nodes onto the canvas, connect outputs to inputs, and pass structured data downstream using Handlebars expressions like {{myApiCall.httpResponse.data}}.",
    icon: LayersIcon,
  },
  {
    number: "03",
    title: "Execute and inspect live",
    description:
      "Every run executes topologically as a background job via Inngest, streaming node statuses directly to your canvas and saving full logs and stack traces.",
    icon: HistoryIcon,
  },
];

interface IntegrationItem {
  name: string;
  category: "Trigger" | "Action" | "AI Model";
  description: string;
  icon: string | "globe" | "pointer";
}

const integrations: IntegrationItem[] = [
  {
    name: "Manual Trigger",
    category: "Trigger",
    description: "Run any workflow on demand directly from the editor canvas.",
    icon: "pointer",
  },
  {
    name: "Google Forms",
    category: "Trigger",
    description:
      "Trigger flows on form submission with ready-to-paste Apps Script.",
    icon: "/logos/googleform.svg",
  },
  {
    name: "Razorpay",
    category: "Trigger",
    description:
      "React to payment events with HMAC-SHA256 webhook signature checks.",
    icon: "/logos/razorpay.svg",
  },
  {
    name: "HTTP Request",
    category: "Action",
    description:
      "Send GET, POST, PUT, PATCH, or DELETE calls with templated URLs and JSON.",
    icon: "globe",
  },
  {
    name: "OpenAI",
    category: "AI Model",
    description:
      "Generate text completions with your own encrypted OpenAI API key.",
    icon: "/logos/openai.svg",
  },
  {
    name: "Anthropic",
    category: "AI Model",
    description:
      "Run Claude prompts using your stored Anthropic credentials per node.",
    icon: "/logos/anthropic.svg",
  },
  {
    name: "Gemini",
    category: "AI Model",
    description:
      "Call Google Gemini models with system prompts and workflow context.",
    icon: "/logos/gemini.svg",
  },
  {
    name: "Discord",
    category: "Action",
    description:
      "Deliver formatted messages and AI summaries to Discord channel webhooks.",
    icon: "/logos/discord.svg",
  },
  {
    name: "Slack",
    category: "Action",
    description:
      "Push workflow notifications straight into Slack incoming webhooks.",
    icon: "/logos/slack.svg",
  },
];

const faqs = [
  {
    question: "How does Openloop execute workflows in the background?",
    answer:
      "Workflows run asynchronously via Inngest. When a trigger fires, Openloop creates an execution record, sorts your connected nodes topologically so dependencies always run first, executes each step sequentially, and streams live status updates back to the editor canvas.",
  },
  {
    question: "How are my OpenAI, Anthropic, and Gemini API keys stored?",
    answer:
      "Openloop uses bring-your-own credentials. Every API key is encrypted at rest before being stored in PostgreSQL and scoped strictly to your account via protected tRPC procedures.",
  },
  {
    question: "How can I pass output from one node into the next?",
    answer:
      "Each node saves its output under the variable name you choose. Use Handlebars syntax such as {{myApiCall.httpResponse.data}}, {{myGemini.text}}, or {{json googleForm.responses}} inside downstream prompts, URLs, request bodies, and notification messages.",
  },
  {
    question: "How do Google Form and Razorpay webhooks work?",
    answer:
      "Adding a trigger node generates a workflow-specific webhook URL. Google Form triggers include a pre-filled Apps Script snippet to paste into your form, and Razorpay triggers verify the x-razorpay-signature header using HMAC-SHA256 when RAZORPAY_WEBHOOK_SECRET is configured.",
  },
  {
    question: "What happens if a workflow run fails?",
    answer:
      "Failed runs are recorded with their status, error message, completion time, and expandable stack trace inside the Executions view, and Sentry captures backend errors and AI telemetry for debugging.",
  },
];

const categoryBadgeClass: Record<IntegrationItem["category"], string> = {
  Trigger: "border-primary/25 bg-primary/8 text-primary",
  "AI Model": "border-border bg-secondary text-secondary-foreground",
  Action: "border-border bg-muted text-muted-foreground",
};

export function LandingSections({
  isAuthenticated,
}: {
  isAuthenticated: boolean;
}) {
  return (
    <>
      {/* How it works */}
      <section
        id="how-it-works"
        aria-labelledby="how-it-works-heading"
        className="border-t border-border bg-background py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-primary">
              How it works
            </p>
            <h2
              id="how-it-works-heading"
              className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
            >
              From trigger event to finished run in three steps
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Design the graph visually, wire variables between nodes, and watch
              every execution unfold in real time.
            </p>
          </div>

          <ol className="mt-12 grid gap-6 md:grid-cols-3">
            {steps.map((step) => (
              <li key={step.number}>
                <Card className="h-full gap-0 py-0 shadow-none">
                  <CardContent className="flex h-full flex-col p-6">
                    <div className="flex items-center justify-between">
                      <span className="flex size-10 items-center justify-center rounded-lg border border-primary/20 bg-primary/8 text-primary">
                        <step.icon className="size-5" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-xs text-muted-foreground">
                        {step.number}
                      </span>
                    </div>
                    <h3 className="mt-5 text-base font-semibold text-foreground">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {step.description}
                    </p>
                  </CardContent>
                </Card>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Integrations */}
      <section
        id="integrations"
        aria-labelledby="integrations-heading"
        className="landing-dots-subtle border-t border-border py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium uppercase tracking-wider text-primary">
                Built-in nodes
              </p>
              <h2
                id="integrations-heading"
                className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
              >
                Every node you need, ready on the canvas
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                Combine three trigger types, HTTP requests, three AI providers,
                and two messaging webhooks without writing glue code.
              </p>
            </div>
            <span className="shrink-0 font-mono text-xs text-muted-foreground">
              9 native node types
            </span>
          </div>

          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {integrations.map((item) => (
              <li key={item.name}>
                <Card className="h-full gap-0 py-0 shadow-none transition-shadow hover:shadow-sm">
                  <CardContent className="flex h-full flex-col gap-3 p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex size-10 items-center justify-center rounded-md border border-border bg-background">
                        {item.icon === "globe" ? (
                          <GlobeIcon
                            className="size-5 text-muted-foreground"
                            aria-hidden="true"
                          />
                        ) : item.icon === "pointer" ? (
                          <MousePointerClickIcon
                            className="size-5 text-muted-foreground"
                            aria-hidden="true"
                          />
                        ) : (
                          <Image
                            src={item.icon}
                            alt=""
                            width={20}
                            height={20}
                            className="size-5 object-contain"
                          />
                        )}
                      </div>
                      <span
                        className={`rounded-full border px-2 py-0.5 text-[11px] font-medium ${categoryBadgeClass[item.category]}`}
                      >
                        {item.category}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-foreground">
                        {item.name}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Core capabilities / Architecture showcase */}
      <section
        id="features"
        aria-labelledby="features-heading"
        className="border-t border-border bg-background py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-primary">
              Platform features
            </p>
            <h2
              id="features-heading"
              className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
            >
              Built like a developer tool, shaped for visual flow
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Clean abstractions under the hood mean predictable runs, secure
              secrets, and fast debugging when an external API misbehaves.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {/* Templating */}
            <Card className="gap-0 overflow-hidden py-0 shadow-none">
              <CardContent className="flex h-full flex-col justify-between gap-6 p-6">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="flex size-8 items-center justify-center rounded-md border border-primary/20 bg-primary/8 text-primary">
                      <Code2Icon className="size-4" aria-hidden="true" />
                    </span>
                    <h3 className="text-base font-semibold text-foreground">
                      Handlebars variable templating
                    </h3>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    Reference any upstream trigger or step output inside URLs,
                    JSON bodies, AI prompts, and chat notifications, including a
                    built-in <code className="font-mono text-xs text-foreground">json</code> helper.
                  </p>
                </div>

                <div className="overflow-x-auto rounded-lg border border-border bg-muted/70 p-4 font-mono text-xs leading-relaxed text-foreground">
                  <div className="text-muted-foreground">
                    {"// Slack notification payload"}
                  </div>
                  <div>
                    <span className="text-primary">New response from</span>{" "}
                    {"{{googleForm.respondentEmail}}"}
                  </div>
                  <div className="mt-2">
                    <span className="text-primary">Summary:</span>{" "}
                    {"{{myOpenAi.text}}"}
                  </div>
                  <div className="mt-2 text-muted-foreground">
                    {"{{json httpResponse.data}}"}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Execution History */}
            <Card className="gap-0 overflow-hidden py-0 shadow-none">
              <CardContent className="flex h-full flex-col justify-between gap-6 p-6">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="flex size-8 items-center justify-center rounded-md border border-primary/20 bg-primary/8 text-primary">
                      <WorkflowIcon className="size-4" aria-hidden="true" />
                    </span>
                    <h3 className="text-base font-semibold text-foreground">
                      Execution logs &amp; live status
                    </h3>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    Inspect every workflow run with status icons, elapsed
                    duration, JSON output, and expandable error stack traces.
                  </p>
                </div>

                <div className="space-y-2.5">
                  <div className="flex items-center justify-between rounded-md border border-border bg-background px-3.5 py-2.5">
                    <div className="flex items-center gap-2.5">
                      <CheckCircle2Icon
                        className="size-4 text-green-600"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-xs font-medium text-foreground">
                          Success
                        </p>
                        <p className="text-[11px] text-muted-foreground">
                          lead-intake-ai &bull; Took 2s
                        </p>
                      </div>
                    </div>
                    <span className="font-mono text-[11px] text-muted-foreground">
                      2m ago
                    </span>
                  </div>

                  <div className="flex items-center justify-between rounded-md border border-border bg-background px-3.5 py-2.5">
                    <div className="flex items-center gap-2.5">
                      <Loader2Icon
                        className="size-4 text-blue-600"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-xs font-medium text-foreground">
                          Running
                        </p>
                        <p className="text-[11px] text-muted-foreground">
                          razorpay-receipt &bull; Inngest step 2/3
                        </p>
                      </div>
                    </div>
                    <span className="font-mono text-[11px] text-muted-foreground">
                      now
                    </span>
                  </div>

                  <div className="flex items-center justify-between rounded-md border border-border bg-background px-3.5 py-2.5">
                    <div className="flex items-center gap-2.5">
                      <XCircleIcon
                        className="size-4 text-red-600"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-xs font-medium text-foreground">
                          Failed
                        </p>
                        <p className="text-[11px] text-muted-foreground">
                          sync-crm &bull; HTTP 401 stack trace saved
                        </p>
                      </div>
                    </div>
                    <span className="font-mono text-[11px] text-muted-foreground">
                      1h ago
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Encrypted Credentials */}
            <Card className="gap-0 overflow-hidden py-0 shadow-none">
              <CardContent className="p-6">
                <div className="flex items-center gap-2.5">
                  <span className="flex size-8 items-center justify-center rounded-md border border-primary/20 bg-primary/8 text-primary">
                    <KeyRoundIcon className="size-4" aria-hidden="true" />
                  </span>
                  <h3 className="text-base font-semibold text-foreground">
                    Encrypted bring-your-own credentials
                  </h3>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  Connect your own OpenAI, Anthropic, and Gemini API keys. Each
                  secret is encrypted at rest with cryptr before hitting
                  PostgreSQL and isolated to your account through protected tRPC
                  procedures.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-2.5">
                  {[
                    { label: "OpenAI", logo: "/logos/openai.svg" },
                    { label: "Anthropic", logo: "/logos/anthropic.svg" },
                    { label: "Gemini", logo: "/logos/gemini.svg" },
                  ].map((provider) => (
                    <span
                      key={provider.label}
                      className="inline-flex items-center gap-2 rounded-md border border-border bg-muted/60 px-3 py-1.5 text-xs font-medium text-foreground"
                    >
                      <Image
                        src={provider.logo}
                        alt=""
                        width={14}
                        height={14}
                        className="size-3.5"
                      />
                      {provider.label}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Security & Reliability */}
            <Card className="gap-0 overflow-hidden py-0 shadow-none">
              <CardContent className="p-6">
                <div className="flex items-center gap-2.5">
                  <span className="flex size-8 items-center justify-center rounded-md border border-primary/20 bg-primary/8 text-primary">
                    <ShieldCheckIcon className="size-4" aria-hidden="true" />
                  </span>
                  <h3 className="text-base font-semibold text-foreground">
                    Verified webhooks &amp; auth layer
                  </h3>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  Authenticate with email/password, GitHub, or Google via Better
                  Auth. Razorpay webhooks validate HMAC-SHA256 signatures in
                  constant time, and Sentry tracks errors and AI calls in
                  production.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-2 rounded-md border border-border bg-muted/60 px-3 py-1.5 text-xs font-medium text-foreground">
                    <Image
                      src="/logos/github.svg"
                      alt=""
                      width={14}
                      height={14}
                      className="size-3.5"
                    />
                    GitHub OAuth
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-md border border-border bg-muted/60 px-3 py-1.5 text-xs font-medium text-foreground">
                    <Image
                      src="/logos/google.svg"
                      alt=""
                      width={14}
                      height={14}
                      className="size-3.5"
                    />
                    Google OAuth
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-md border border-border bg-muted/60 px-3 py-1.5 text-xs font-medium text-foreground">
                    <Image
                      src="/logos/razorpay.svg"
                      alt=""
                      width={14}
                      height={14}
                      className="size-3.5"
                    />
                    HMAC-SHA256
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section
        id="faq"
        aria-labelledby="faq-heading"
        className="border-t border-border bg-muted/40 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-primary">
              FAQ
            </p>
            <h2
              id="faq-heading"
              className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
            >
              Frequently asked questions
            </h2>
          </div>

          <div className="landing-accordion mt-10">
            {faqs.map((item) => (
              <details key={item.question}>
                <summary>{item.question}</summary>
                <div className="pb-5 pl-7 text-sm leading-relaxed text-muted-foreground">
                  {item.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="border-t border-border bg-background py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="landing-dots rounded-2xl border border-border px-6 py-14 text-center shadow-xs sm:px-12">
            <h2 className="mx-auto max-w-xl text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Ready to automate your next workflow?
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
              Open the visual editor, connect your triggers and AI credentials,
              and ship reliable automations with live execution visibility.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              {isAuthenticated ? (
                <Button asChild size="lg">
                  <Link href="/workflows">
                    Open Workflows
                    <ArrowRightIcon className="size-4" aria-hidden="true" />
                  </Link>
                </Button>
              ) : (
                <>
                  <Button asChild size="lg">
                    <Link href="/signup">
                      Get started
                      <ArrowRightIcon className="size-4" aria-hidden="true" />
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="lg">
                    <Link href="/login">Log in</Link>
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-background py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="flex flex-col gap-1.5">
            <Link
              href="/"
              className="flex w-fit items-center gap-2 font-semibold text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <Image
                src="/logos/logo.svg"
                alt=""
                width={28}
                height={11}
                className="h-3.5 w-auto"
              />
              <span className="text-sm">Openloop</span>
            </Link>
            <p className="text-xs text-muted-foreground">
              Visual workflow automation built with Next.js, React Flow, and
              Inngest. Licensed under AGPL-3.0.
            </p>
          </div>

          <nav
            aria-label="Footer"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground"
          >
            <Link
              href="/workflows"
              className="transition-colors hover:text-foreground"
            >
              Workflows
            </Link>
            <Link
              href="/credentials"
              className="transition-colors hover:text-foreground"
            >
              Credentials
            </Link>
            <Link
              href="/executions"
              className="transition-colors hover:text-foreground"
            >
              Executions
            </Link>
            {!isAuthenticated && (
              <>
                <Link
                  href="/login"
                  className="transition-colors hover:text-foreground"
                >
                  Log in
                </Link>
                <Link
                  href="/signup"
                  className="transition-colors hover:text-foreground"
                >
                  Sign up
                </Link>
              </>
            )}
          </nav>
        </div>
      </footer>
    </>
  );
}
