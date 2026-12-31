import {
  ActivityIcon,
  ArrowRightIcon,
  KeyRoundIcon,
  LockIcon,
  WorkflowIcon,
} from "lucide-react";
import type { Metadata } from "next";
import { cookies, headers } from "next/headers";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { LandingHeader } from "@/features/landing/components/landing-header";
import { LandingSections } from "@/features/landing/components/landing-sections";
import { WorkflowCanvasPreview } from "@/features/landing/components/workflow-canvas-preview";
import "@/features/landing/landing.css";
import { auth } from "@/lib/auth";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  ),
  title: "Openloop - Visual Workflow Automation",
  description:
    "Design, connect, and automate workflows visually with triggers, HTTP requests, AI models, and live execution logs.",
  openGraph: {
    title: "Openloop - Visual Workflow Automation",
    description:
      "Design, connect, and automate workflows visually with triggers, HTTP requests, AI models, and live execution logs.",
    images: ["/logos/banner.png"],
  },
};

const heroHighlights = [
  { label: "Visual Builder", icon: WorkflowIcon },
  { label: "Live Run Status", icon: ActivityIcon },
  { label: "Encrypted Keys", icon: KeyRoundIcon },
  { label: "Verified Webhooks", icon: LockIcon },
];

async function getIsAuthenticated(): Promise<boolean> {
  try {
    const cookieStore = await cookies();
    const hasSessionCookie = cookieStore
      .getAll()
      .some((cookie) => cookie.name.includes("better-auth"));

    if (!hasSessionCookie) {
      return false;
    }

    const session = await auth.api.getSession({
      headers: await headers(),
    });
    return Boolean(session);
  } catch {
    return false;
  }
}

export default async function HomePage() {
  const isAuthenticated = await getIsAuthenticated();

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <a href="#main-content" className="landing-skip-link">
        Skip to main content
      </a>

      <LandingHeader isAuthenticated={isAuthenticated} />

      <main id="main-content" tabIndex={-1}>
        {/* Hero */}
        <section className="relative overflow-hidden py-14 sm:py-20 lg:py-24">
          {/* Subtle decorative orange wash echoing the brand banner */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-full overflow-hidden"
          >
            <div className="absolute -top-28 -left-24 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
            <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-primary/8 blur-3xl" />
          </div>

          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-10 lg:px-8">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/6 px-3 py-1 text-xs font-medium text-primary">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-primary"
                />
                Visual workflow automation
              </div>

              <h1 className="landing-hero-title mt-5 font-semibold text-foreground">
                Automate workflows.{" "}
                <span className="block text-primary">
                  Visually. Simply. Powerfully.
                </span>
              </h1>

              <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
                Connect Google Forms, Razorpay webhooks, HTTP requests, OpenAI,
                Anthropic, Gemini, Discord, and Slack on a drag-and-drop canvas
                with real-time execution tracking.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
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
                        Start building
                        <ArrowRightIcon className="size-4" aria-hidden="true" />
                      </Link>
                    </Button>
                    <Button asChild variant="outline" size="lg">
                      <Link href="/login">Log in</Link>
                    </Button>
                  </>
                )}
              </div>

              <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
                {heroHighlights.map((item) => (
                  <li
                    key={item.label}
                    className="flex flex-col items-start gap-2 text-xs font-medium text-foreground"
                  >
                    <span className="flex size-8 items-center justify-center rounded-md border border-primary/20 bg-primary/6 text-primary">
                      <item.icon className="size-4" aria-hidden="true" />
                    </span>
                    <span className="leading-snug">{item.label}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="w-full min-w-0">
              <WorkflowCanvasPreview />
            </div>
          </div>
        </section>

        <LandingSections isAuthenticated={isAuthenticated} />
      </main>
    </div>
  );
}
