"use server";

import { getClientSubscriptionToken, type ClientSubscriptionToken } from "inngest/react";
import { razorpayTriggerChannel } from "@/inngest/channels/razorpay-trigger";
import { inngest } from "@/inngest/client";

export async function fetchRazorpayTriggerRealtimeToken(): Promise<ClientSubscriptionToken> {
  const token = await getClientSubscriptionToken(inngest, {
    channel: razorpayTriggerChannel,
    topics: ["status"],
  });

  return token;
}