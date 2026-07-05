import type { NodeExecutor } from "@/features/executions/types";
import { razorpayTriggerChannel } from "@/inngest/channels/razorpay-trigger";

type RazorpayTriggerData = Record<string, unknown>;

export const razorpayTriggerExecutor: NodeExecutor<RazorpayTriggerData> = async ({
  nodeId,
  context,
  step,
}) => {
  await step.realtime.publish(`${nodeId}-status-loading`, razorpayTriggerChannel.status, {
    nodeId,
    status: "loading",
  });

  const result = await step.run("razorpay-trigger", async () => context);

  await step.realtime.publish(`${nodeId}-status-success`, razorpayTriggerChannel.status, {
    nodeId,
    status: "success",
  });

  return result;
};