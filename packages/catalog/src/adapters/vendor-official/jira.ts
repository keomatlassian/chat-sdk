import { env, secretEnv, urlEnv } from "../../env";
import type { CatalogAdapter } from "../../types";

export const jira = {
  author: "Atlassian",
  description:
    "Answer @mentions in Jira Cloud issue comments, with ADF formatting, restricted-comment audiences, and comment history.",
  env: {
    config: ["processEdits", "logger"],
    notes:
      "JIRA_SITE is required unless JIRA_CLOUD_ID or JIRA_API_BASE_URL is set. email, apiToken, and webhookSecret also accept resolver functions.",
    optional: [
      env("JIRA_CLOUD_ID", "Site cloud ID. Skips the lookup at startup."),
      urlEnv(
        "JIRA_API_BASE_URL",
        "Override the Jira API address. /rest/api/3 is appended."
      ),
      env("JIRA_BOT_NAME", "Bot name matched as @name in comment text.", {
        aliases: ["BOT_USERNAME"],
      }),
      env(
        "JIRA_BOT_ACCOUNT_ID",
        "Bot account ID. Must match the API token's account."
      ),
      env(
        "JIRA_STREAMING",
        "Set to true or 1 to post streamed replies incrementally."
      ),
    ],
    required: [
      env(
        "JIRA_SITE",
        "Jira Cloud site: a subdomain, hostname, URL, or API gateway URL."
      ),
      env("JIRA_EMAIL", "Email of the bot account."),
      secretEnv("JIRA_API_TOKEN", "Bot account API token."),
      secretEnv("JIRA_WEBHOOK_SECRET", "Jira webhook HMAC secret."),
    ],
  },
  factoryExport: "createJiraAdapter",
  features: {
    postMessage: "yes",
    editMessage: { status: "yes", label: "Bot's own comments" },
    deleteMessage: { status: "yes", label: "Bot's own comments" },
    fileUploads: "no",
    streaming: { status: "partial", label: "Buffered or Post+Edit" },
    scheduledMessages: "no",
    cardFormat: { status: "yes", label: "ADF" },
    buttons: "no",
    linkButtons: { status: "partial", label: "Links" },
    selectMenus: "no",
    tables: "yes",
    fields: "yes",
    imagesInCards: { status: "partial", label: "Links" },
    modals: "no",
    slashCommands: "no",
    mentions: "yes",
    addReactions: "no",
    removeReactions: "no",
    typingIndicator: "no",
    messageUpdatedEvents: {
      status: "partial",
      label: "Edits adding a mention",
    },
    messageDeletedEvents: "no",
    directMessages: "no",
    ephemeralMessages: "no",
    userLookup: "no",
    customApiEndpoint: "yes",
    fetchMessages: "yes",
    fetchSingleMessage: "no",
    fetchThreadInfo: "yes",
    fetchChannelMessages: "no",
    listThreads: "yes",
    fetchChannelInfo: "yes",
    postChannelMessage: "no",
  },
  group: "vendor-official",
  name: "Jira",
  packageName: "@atlassian/jira-chat-sdk-adapter",
  peerDeps: ["@chat-adapter/shared"],
  readme: "https://github.com/atlassian/jira-chat-sdk-adapter/tree/v1.0.0",
  slug: "jira",
  type: "platform",
} as const satisfies CatalogAdapter;
