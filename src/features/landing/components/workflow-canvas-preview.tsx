"use client";

import {
  CheckCircle2Icon,
  CreditCardIcon,
  FlaskConicalIcon,
  FolderOpenIcon,
  GlobeIcon,
  HistoryIcon,
  KeyIcon,
  LockIcon,
  LogOutIcon,
  Maximize2Icon,
  MinusIcon,
  PanelLeftIcon,
  PlusIcon,
  RotateCcwIcon,
  SaveIcon,
  SettingsIcon,
  TrashIcon,
} from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type PreviewStatus = "initial" | "loading" | "success";

interface PreviewNodeState {
  trigger: PreviewStatus;
  http: PreviewStatus;
  ai: PreviewStatus;
  notify: PreviewStatus;
}

const initialStatuses: PreviewNodeState = {
  trigger: "initial",
  http: "initial",
  ai: "initial",
  notify: "initial",
};

// Exact percentage coordinates inside a 500x300 viewBox so SVG edges meet every
// handle dot cleanly at both desktop and mobile sizes.
const NODE_POS = {
  trigger: { x: 10, y: 50 },
  http: { x: 35, y: 50 },
  gemini: { x: 63, y: 16 },
  openai: { x: 63, y: 50 },
  anthropic: { x: 63, y: 84 },
  discord: { x: 89, y: 33 },
  slack: { x: 89, y: 67 },
} as const;

function PreviewNode({
  x,
  y,
  label,
  subtitle,
  icon,
  status,
  isTrigger = false,
  highlight = false,
  showToolbar = false,
}: {
  x: number;
  y: number;
  label: string;
  subtitle: string;
  icon: string | React.ReactNode;
  status: PreviewStatus;
  isTrigger?: boolean;
  highlight?: boolean;
  showToolbar?: boolean;
}) {
  return (
    <div
      className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
      style={{ left: `${x}%`, top: `${y}%` }}
    >
      {showToolbar && (
        <div
          aria-hidden="true"
          className="absolute -top-6 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-md border border-border bg-background/95 px-1.5 py-0.5 text-muted-foreground shadow-2xs"
        >
          <SettingsIcon className="size-2.5 sm:size-3" />
          <TrashIcon className="size-2.5 sm:size-3" />
        </div>
      )}

      <div className="relative">
        {status === "loading" && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-[3px] overflow-hidden"
            style={{ borderRadius: isTrigger ? "16px 6px 6px 16px" : "6px" }}
          >
            <div className="landing-node-spinner absolute top-1/2 left-1/2 aspect-square w-[160%] rounded-full bg-[conic-gradient(from_0deg_at_50%_50%,rgba(42,67,233,0.75)_0deg,rgba(42,138,246,0)_280deg)]" />
          </div>
        )}

        {status === "success" && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-[3px] border-2 border-green-600/60"
            style={{ borderRadius: isTrigger ? "16px 6px 6px 16px" : "6px" }}
          />
        )}

        <div
          className={cn(
            "relative flex size-10 items-center justify-center border bg-card shadow-2xs transition-colors sm:size-12",
            isTrigger ? "rounded-l-2xl rounded-r-sm" : "rounded-sm",
            highlight
              ? "border-primary ring-2 ring-primary/15"
              : "border-muted-foreground/45",
          )}
        >
          {typeof icon === "string" ? (
            <Image
              src={icon}
              alt=""
              width={20}
              height={20}
              className="size-4 sm:size-5"
            />
          ) : (
            icon
          )}

          {!isTrigger && (
            <span
              aria-hidden="true"
              className="absolute top-1/2 -left-[3.5px] size-1.5 -translate-y-1/2 rounded-full border border-muted-foreground/70 bg-background"
            />
          )}
          <span
            aria-hidden="true"
            className="absolute top-1/2 -right-[3.5px] size-1.5 -translate-y-1/2 rounded-full border border-muted-foreground/70 bg-background"
          />

          {status === "success" && (
            <CheckCircle2Icon
              aria-hidden="true"
              className="absolute right-0.5 bottom-0.5 size-2.5 text-green-600"
            />
          )}
        </div>
      </div>

      {/* Label floats cleanly below the box so box center === exact (x, y) */}
      <div className="pointer-events-none absolute top-full left-1/2 mt-1 w-20 -translate-x-1/2 text-center sm:w-24">
        <p className="truncate text-[10px] font-medium leading-tight text-foreground sm:text-[11px]">
          {label}
        </p>
        <p className="truncate text-[9px] leading-tight text-muted-foreground sm:text-[10px]">
          {subtitle}
        </p>
      </div>
    </div>
  );
}

function edgePath(
  from: { x: number; y: number },
  to: { x: number; y: number },
): string {
  const x1 = from.x * 5;
  const y1 = from.y * 3.1;
  const x2 = to.x * 5;
  const y2 = to.y * 3.1;
  const dx = (x2 - x1) * 0.5;
  return `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
}

export function WorkflowCanvasPreview() {
  const [statuses, setStatuses] = useState<PreviewNodeState>(initialStatuses);
  const [phase, setPhase] = useState<"idle" | "running" | "done">("idle");
  const [statusLabel, setStatusLabel] = useState("Ready to run preview");
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearTimers = useCallback(() => {
    for (const id of timersRef.current) {
      clearTimeout(id);
    }
    timersRef.current = [];
  }, []);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  const runPreview = () => {
    clearTimers();
    setPhase("running");
    setStatuses({
      trigger: "loading",
      http: "initial",
      ai: "initial",
      notify: "initial",
    });
    setStatusLabel("Step 1/4: Trigger received");

    timersRef.current.push(
      setTimeout(() => {
        setStatuses({
          trigger: "success",
          http: "loading",
          ai: "initial",
          notify: "initial",
        });
        setStatusLabel("Step 2/4: Sending HTTP request");
      }, 650),
    );

    timersRef.current.push(
      setTimeout(() => {
        setStatuses({
          trigger: "success",
          http: "success",
          ai: "loading",
          notify: "initial",
        });
        setStatusLabel("Step 3/4: Running AI nodes");
      }, 1400),
    );

    timersRef.current.push(
      setTimeout(() => {
        setStatuses({
          trigger: "success",
          http: "success",
          ai: "success",
          notify: "loading",
        });
        setStatusLabel("Step 4/4: Sending notifications");
      }, 2200),
    );

    timersRef.current.push(
      setTimeout(() => {
        setStatuses({
          trigger: "success",
          http: "success",
          ai: "success",
          notify: "success",
        });
        setPhase("done");
        setStatusLabel("Done: all 7 nodes succeeded");
      }, 2900),
    );
  };

  const resetPreview = () => {
    clearTimers();
    setStatuses(initialStatuses);
    setPhase("idle");
    setStatusLabel("Ready to run preview");
  };

  const edgeColor = (stage: "trigger" | "http" | "ai") => {
    if (statuses[stage] === "success") return "var(--primary)";
    if (statuses[stage] === "loading") return "#3b82f6";
    return "color-mix(in oklch, var(--muted-foreground) 42%, transparent)";
  };

  return (
    <section
      className="relative overflow-hidden rounded-xl border border-border bg-card shadow-xl"
      aria-label="Interactive Openloop workflow editor preview"
    >
      <div className="flex min-h-[380px] sm:min-h-[430px]">
        {/* Mini sidebar matching AppSidebar */}
        <aside
          aria-hidden="true"
          className="hidden w-36 shrink-0 flex-col justify-between border-r border-sidebar-border bg-sidebar p-3 sm:flex"
        >
          <div className="space-y-4">
            <div className="flex items-center gap-2 px-1.5 py-1">
              <Image
                src="/logos/logo.svg"
                alt=""
                width={26}
                height={10}
                className="h-3.5 w-auto"
              />
              <span className="text-xs font-semibold text-sidebar-foreground">
                Openloop
              </span>
            </div>
            <div className="space-y-1 text-xs">
              <div className="flex items-center gap-2 rounded-md bg-primary/10 px-2 py-1.5 font-medium text-primary">
                <FolderOpenIcon className="size-3.5" />
                Workflows
              </div>
              <div className="flex items-center gap-2 rounded-md px-2 py-1.5 text-muted-foreground">
                <KeyIcon className="size-3.5" />
                Credentials
              </div>
              <div className="flex items-center gap-2 rounded-md px-2 py-1.5 text-muted-foreground">
                <HistoryIcon className="size-3.5" />
                Executions
              </div>
            </div>
          </div>

          <div className="space-y-1 border-t border-sidebar-border pt-3 text-xs text-muted-foreground">
            <div className="flex items-center gap-2 px-2 py-1">
              <CreditCardIcon className="size-3.5" />
              Billing Portal
            </div>
            <div className="flex items-center gap-2 px-2 py-1">
              <LogOutIcon className="size-3.5" />
              Sign out
            </div>
          </div>
        </aside>

        {/* Main editor pane */}
        <div className="flex min-w-0 flex-1 flex-col">
          {/* Header mimicking EditorHeader */}
          <div className="flex h-12 items-center justify-between gap-2 border-b border-border bg-background px-3 sm:px-4">
            <div className="flex min-w-0 items-center gap-1.5 text-xs">
              <PanelLeftIcon
                aria-hidden="true"
                className="size-3.5 shrink-0 text-muted-foreground"
              />
              <span className="hidden text-muted-foreground sm:inline">
                Workflows
              </span>
              <span className="hidden text-muted-foreground/60 sm:inline">
                /
              </span>
              <span className="truncate font-medium text-foreground">
                lead-intake-ai
              </span>
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              <span
                aria-hidden="true"
                className="hidden items-center gap-1 rounded-md border border-border bg-background px-2.5 py-1 text-[11px] font-medium text-foreground md:inline-flex"
              >
                <SaveIcon className="size-3" />
                Save
              </span>
              {phase === "done" ? (
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={resetPreview}
                  className="h-7 gap-1 px-2.5 text-[11px]"
                >
                  <RotateCcwIcon className="size-3" aria-hidden="true" />
                  Reset
                </Button>
              ) : (
                <Button
                  type="button"
                  size="sm"
                  onClick={runPreview}
                  disabled={phase === "running"}
                  className="h-7 gap-1 px-2.5 text-[11px]"
                >
                  <FlaskConicalIcon className="size-3" aria-hidden="true" />
                  {phase === "running" ? "Running..." : "Run preview"}
                </Button>
              )}
            </div>
          </div>

          {/* Dotted React Flow-style canvas */}
          <div className="landing-dots relative flex flex-1 flex-col justify-between overflow-hidden px-3 py-4 sm:px-5 sm:py-5">
            {/* Top-right add button mimicking AddNodeButton */}
            <div
              aria-hidden="true"
              className="absolute top-2.5 right-2.5 z-20 flex size-6 items-center justify-center rounded-md border border-border bg-background text-muted-foreground shadow-2xs sm:top-3 sm:right-3 sm:size-7"
            >
              <PlusIcon className="size-3 sm:size-3.5" />
            </div>

            {/* Canvas graph container - labels sit outside box height so edges meet handle dots exactly */}
            <div className="relative mx-auto my-auto h-[290px] w-full max-w-[500px] pb-4 sm:h-[310px]">
              <svg
                aria-hidden="true"
                viewBox="0 0 500 310"
                className="pointer-events-none absolute inset-0 h-full w-full"
                fill="none"
                preserveAspectRatio="none"
              >
                <path
                  d={edgePath(NODE_POS.trigger, NODE_POS.http)}
                  stroke={edgeColor("trigger")}
                  strokeWidth="1.6"
                  className={cn(
                    "transition-colors duration-300",
                    statuses.trigger === "loading" && "landing-edge-running",
                  )}
                />
                <path
                  d={edgePath(NODE_POS.http, NODE_POS.gemini)}
                  stroke={edgeColor("http")}
                  strokeWidth="1.6"
                  className={cn(
                    "transition-colors duration-300",
                    statuses.http === "loading" && "landing-edge-running",
                  )}
                />
                <path
                  d={edgePath(NODE_POS.http, NODE_POS.openai)}
                  stroke={edgeColor("http")}
                  strokeWidth="1.6"
                  className={cn(
                    "transition-colors duration-300",
                    statuses.http === "loading" && "landing-edge-running",
                  )}
                />
                <path
                  d={edgePath(NODE_POS.http, NODE_POS.anthropic)}
                  stroke={edgeColor("http")}
                  strokeWidth="1.6"
                  className={cn(
                    "transition-colors duration-300",
                    statuses.http === "loading" && "landing-edge-running",
                  )}
                />
                <path
                  d={edgePath(NODE_POS.gemini, NODE_POS.discord)}
                  stroke={edgeColor("ai")}
                  strokeWidth="1.6"
                  className={cn(
                    "transition-colors duration-300",
                    statuses.ai === "loading" && "landing-edge-running",
                  )}
                />
                <path
                  d={edgePath(NODE_POS.openai, NODE_POS.discord)}
                  stroke={edgeColor("ai")}
                  strokeWidth="1.6"
                  className={cn(
                    "transition-colors duration-300",
                    statuses.ai === "loading" && "landing-edge-running",
                  )}
                />
                <path
                  d={edgePath(NODE_POS.openai, NODE_POS.slack)}
                  stroke={edgeColor("ai")}
                  strokeWidth="1.6"
                  className={cn(
                    "transition-colors duration-300",
                    statuses.ai === "loading" && "landing-edge-running",
                  )}
                />
                <path
                  d={edgePath(NODE_POS.anthropic, NODE_POS.slack)}
                  stroke={edgeColor("ai")}
                  strokeWidth="1.6"
                  className={cn(
                    "transition-colors duration-300",
                    statuses.ai === "loading" && "landing-edge-running",
                  )}
                />
              </svg>

              <PreviewNode
                x={NODE_POS.trigger.x}
                y={NODE_POS.trigger.y}
                label="Google Form"
                subtitle="On submit"
                icon="/logos/googleform.svg"
                status={statuses.trigger}
                isTrigger
              />
              <PreviewNode
                x={NODE_POS.http.x}
                y={NODE_POS.http.y}
                label="HTTP Request"
                subtitle="POST /enrich"
                icon={
                  <GlobeIcon
                    aria-hidden="true"
                    className="size-4 text-muted-foreground sm:size-5"
                  />
                }
                status={statuses.http}
                showToolbar
              />
              <PreviewNode
                x={NODE_POS.gemini.x}
                y={NODE_POS.gemini.y}
                label="Gemini"
                subtitle="Summarize"
                icon="/logos/gemini.svg"
                status={statuses.ai}
              />
              <PreviewNode
                x={NODE_POS.openai.x}
                y={NODE_POS.openai.y}
                label="OpenAI"
                subtitle="Draft reply"
                icon="/logos/openai.svg"
                status={statuses.ai}
              />
              <PreviewNode
                x={NODE_POS.anthropic.x}
                y={NODE_POS.anthropic.y}
                label="Anthropic"
                subtitle="Classify"
                icon="/logos/anthropic.svg"
                status={statuses.ai}
              />
              <PreviewNode
                x={NODE_POS.discord.x}
                y={NODE_POS.discord.y}
                label="Discord"
                subtitle="Alert #sales"
                icon="/logos/discord.svg"
                status={statuses.notify}
              />
              <PreviewNode
                x={NODE_POS.slack.x}
                y={NODE_POS.slack.y}
                label="Slack"
                subtitle="Post summary"
                icon="/logos/slack.svg"
                status={statuses.notify}
                highlight
              />
            </div>

            {/* Bottom status & React Flow controls */}
            <div className="mt-4 flex items-end justify-center gap-2 sm:justify-between">
              <div
                aria-hidden="true"
                className="hidden flex-col overflow-hidden rounded-md border border-border bg-background text-muted-foreground shadow-2xs sm:flex"
              >
                <span className="flex size-6 items-center justify-center border-b border-border">
                  <PlusIcon className="size-3" />
                </span>
                <span className="flex size-6 items-center justify-center border-b border-border">
                  <MinusIcon className="size-3" />
                </span>
                <span className="flex size-6 items-center justify-center border-b border-border">
                  <Maximize2Icon className="size-2.5" />
                </span>
                <span className="flex size-6 items-center justify-center">
                  <LockIcon className="size-2.5" />
                </span>
              </div>

              <output
                aria-live="polite"
                className={cn(
                  "whitespace-nowrap rounded-full border px-3 py-1 text-[11px] font-medium shadow-2xs transition-colors",
                  phase === "done"
                    ? "border-green-600/30 bg-green-50 text-green-800"
                    : phase === "running"
                      ? "border-blue-600/30 bg-blue-50 text-blue-800"
                      : "border-border bg-background text-muted-foreground",
                )}
              >
                {statusLabel}
              </output>

              <div
                aria-hidden="true"
                className="hidden h-12 w-20 rounded-md border border-border bg-background/95 p-1.5 shadow-2xs sm:block"
              >
                <div className="grid h-full grid-cols-4 items-center gap-1 opacity-70">
                  <span className="h-2.5 w-2.5 rounded-[2px] bg-muted-foreground/40" />
                  <span className="h-2.5 w-2.5 rounded-[2px] bg-muted-foreground/40" />
                  <div className="flex flex-col gap-1">
                    <span className="h-1.5 w-2 rounded-[1px] bg-muted-foreground/40" />
                    <span className="h-1.5 w-2 rounded-[1px] bg-muted-foreground/40" />
                    <span className="h-1.5 w-2 rounded-[1px] bg-muted-foreground/40" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <span className="h-2 w-2 rounded-[1px] bg-muted-foreground/40" />
                    <span className="h-2 w-2 rounded-[1px] bg-primary/70" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
