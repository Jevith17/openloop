import Handlebars from "handlebars";
import { decode } from "html-entities";
import { NonRetriableError } from "inngest";
import type { NodeExecutor } from "@/features/executions/types";
import { slackChannel } from "@/inngest/channels/slack";
import ky from "ky";

Handlebars.registerHelper("json", (context) => {
  const jsonString = JSON.stringify(context, null, 2);
  const safeString = new Handlebars.SafeString(jsonString);
  return safeString;
});

type SlackData = {
  variableName?: string;
  webhookUrl?: string;
  content?: string;
};

export const slackExecutor: NodeExecutor<SlackData> = async ({
  data,
  nodeId,
  context,
  step,
}) => {
  await step.realtime.publish(`${nodeId}-status-loading`, slackChannel.status, {
    nodeId,
    status: "loading",
  });

  if (!data.content) {
    await step.realtime.publish(`${nodeId}-status-error-content`, slackChannel.status, {
      nodeId,
      status: "error",
    });
    throw new NonRetriableError("Slack node: Message content is required");
  }

  if (!data.webhookUrl) {
    await step.realtime.publish(`${nodeId}-status-error-webhook`, slackChannel.status, {
      nodeId,
      status: "error",
    });
    throw new NonRetriableError("Slack node: Webhook URL is required");
  }

  if (!data.variableName) {
    await step.realtime.publish(`${nodeId}-status-error-variable`, slackChannel.status, {
      nodeId,
      status: "error",
    });
    throw new NonRetriableError("Slack node: Variable name is missing");
  }

  const webhookUrl = data.webhookUrl;
  const variableName = data.variableName;

  const rawContent = Handlebars.compile(data.content)(context);
  const content = decode(rawContent);

  try {
    const result = await step.run("slack-webhook", async () => {
      await ky.post(webhookUrl, {
        json: {
          content: content, // The key depends on workflow config
        },
      });

      return {
        ...context,
        [variableName]: {
          messageContent: content.slice(0, 2000),
        },
      };
    });

    await step.realtime.publish(`${nodeId}-status-success`, slackChannel.status, {
      nodeId,
      status: "success",
    });

    return result;
  } catch (error) {
    await step.realtime.publish(`${nodeId}-status-error-send`, slackChannel.status, {
      nodeId,
      status: "error",
    });
    throw error;
  }
};