"use server";

import { getClientSubscriptionToken, type ClientSubscriptionToken } from "inngest/react";
import { geminiChannel } from "@/inngest/channels/gemini";
import { inngest } from "@/inngest/client";

export async function fetchGeminiRealtimeToken(): Promise<ClientSubscriptionToken> {
  const token = await getClientSubscriptionToken(inngest, {
    channel: geminiChannel,
    topics: ["status"],
  });

  return token;
}