"use server";

import { getClientSubscriptionToken, type ClientSubscriptionToken } from "inngest/react";
import { slackChannel } from "@/inngest/channels/slack";
import { inngest } from "@/inngest/client";

export async function fetchSlackRealtimeToken(): Promise<ClientSubscriptionToken> {
  const token = await getClientSubscriptionToken(inngest, {
    channel: slackChannel,
    topics: ["status"],
  });

  return token;
}