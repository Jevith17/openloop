import { realtime, staticSchema } from "inngest";

export const RAZORPAY_TRIGGER_CHANNEL_NAME = "razorpay-trigger-execution";

export const razorpayTriggerChannel = realtime.channel({
  name: RAZORPAY_TRIGGER_CHANNEL_NAME,
  topics: {
    status: {
      schema: staticSchema<{
        nodeId: string;
        status: "loading" | "success" | "error";
      }>(),
    },
  },
});