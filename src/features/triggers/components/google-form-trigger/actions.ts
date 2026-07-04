"use server";

import { getClientSubscriptionToken, type ClientSubscriptionToken } from "inngest/react";
import { googleFormTriggerChannel } from "@/inngest/channels/google-form-trigger";
import { inngest } from "@/inngest/client";

export async function fetchGoogleFormTriggerRealtimeToken(): Promise<ClientSubscriptionToken> {
  const token = await getClientSubscriptionToken(inngest, {
    channel: googleFormTriggerChannel,
    topics: ["status"],
  });

  return token;
}