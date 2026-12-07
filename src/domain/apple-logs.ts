const MAX_MESSAGES = 20;
const MAX_MESSAGE_LENGTH = 500;

export function sanitizeAppleLogs(body: unknown): string[] {
  const logs = body !== null && typeof body === "object" && "logs" in body ? body.logs : null;

  if (!Array.isArray(logs)) {
    return [];
  }

  return logs
    .filter((message): message is string => typeof message === "string")
    .slice(0, MAX_MESSAGES)
    .map((message) => message.replace(/[\r\n]+/g, " ").slice(0, MAX_MESSAGE_LENGTH));
}
