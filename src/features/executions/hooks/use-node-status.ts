import type { Realtime } from "inngest";
import type { ClientSubscriptionToken } from "inngest/react";
import { useRealtime } from "inngest/react";
import { useEffect, useState } from "react";
import type { NodeStatus } from "@/components/react-flow/node-status-indicator";

interface UseNodeStatusOptions<
  TChannel extends Realtime.ChannelInstance,
  TTopic extends Extract<keyof TChannel["topics"], string>,
> {
  nodeId: string;
  channel: TChannel;
  topic: TTopic;
  token: () => Promise<ClientSubscriptionToken>;
}

export function useNodeStatus<
  TChannel extends Realtime.ChannelInstance,
  TTopic extends Extract<keyof TChannel["topics"], string>,
>({ nodeId, channel, topic, token }: UseNodeStatusOptions<TChannel, TTopic>) {
  const [status, setStatus] = useState<NodeStatus>("initial");

  const { messages } = useRealtime({
    channel,
    topics: [topic] as [TTopic],
    token,
  });

  useEffect(() => {
    if (!messages.all.length) {
      return;
    }

    const dataMessages = messages.all.filter(
      (msg): msg is Extract<typeof msg, { kind: "data" }> =>
        msg.kind === "data" && msg.topic === topic,
    );

    // This hook assumes every topic it's used with carries a payload
    // shaped like { nodeId: string; status: ... }. TS can't verify that
    // structurally for a generic TTopic, so we assert it explicitly here.
    const nodeMessages = dataMessages.filter(
      (msg) => (msg.data as { nodeId: string }).nodeId === nodeId,
    );

    const latestMessage = nodeMessages[nodeMessages.length - 1];

    if (latestMessage) {
      setStatus((latestMessage.data as { status: NodeStatus }).status);
    }
  }, [messages, nodeId, topic]);

  return status;
}