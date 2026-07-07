"use server";

import { getClientSubscriptionToken, type ClientSubscriptionToken } from "inngest/react";
import { discordChannel } from "@/inngest/channels/discord";
import { inngest } from "@/inngest/client";

export async function fetchDiscordRealtimeToken(): Promise<ClientSubscriptionToken> {
  const token = await getClientSubscriptionToken(inngest, {
    channel: discordChannel,
    topics: ["status"],
  });

  return token;
}