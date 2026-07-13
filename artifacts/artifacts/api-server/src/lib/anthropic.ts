const WATSONX_ORCHESTRATE_URL = process.env.WATSONX_ORCHESTRATE_URL;
const WATSONX_ORCHESTRATE_API_KEY = process.env.WATSONX_ORCHESTRATE_API_KEY;
const WATSONX_ORCHESTRATE_AGENT_ID = process.env.WATSONX_ORCHESTRATE_AGENT_ID ?? "adobe_marketing_agent";

if (!WATSONX_ORCHESTRATE_URL) {
  throw new Error("WATSONX_ORCHESTRATE_URL must be set to use the AI assistant features.");
}
if (!WATSONX_ORCHESTRATE_API_KEY) {
  throw new Error("WATSONX_ORCHESTRATE_API_KEY must be set to use the AI assistant features.");
}

let cachedToken: { value: string; expiresAt: number } | null = null;

async function getIamToken(): Promise<string> {
  if (cachedToken && cachedToken.expiresAt > Date.now() + 30_000) {
    return cachedToken.value;
  }
  const response = await fetch("https://iam.cloud.ibm.com/identity/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded", Accept: "application/json" },
    body: new URLSearchParams({
      grant_type: "urn:ibm:params:oauth:grant-type:apikey",
      apikey: WATSONX_ORCHESTRATE_API_KEY!,
    }),
  });
  if (!response.ok) {
    const text = await response.text();
    throw new Error(`IBM IAM token request failed: ${response.status} ${text}`);
  }
  const data = (await response.json()) as { access_token: string; expires_in: number };
  cachedToken = { value: data.access_token, expiresAt: Date.now() + data.expires_in * 1000 };
  return data.access_token;
}

export async function askClaude(system: string, userMessage: string): Promise<string> {
  const token = await getIamToken();
  const response = await fetch(
    `${WATSONX_ORCHESTRATE_URL}/v1/orchestrate/${WATSONX_ORCHESTRATE_AGENT_ID}/chat/completions`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        messages: [
          { role: "system", content: system },
          { role: "user", content: userMessage },
        ],
      }),
    },
  );

  const rawText = await response.text();

  if (!response.ok) {
    throw new Error(`watsonx Orchestrate request failed: ${response.status} ${rawText}`);
  }

  return parseChatCompletionText(rawText);
}

type ChatCompletionChunk = {
  choices?: {
    message?: { content?: string };
    delta?: { content?: string };
  }[];
};

function parseChatCompletionText(rawText: string): string {
  const trimmed = rawText.trim();

  if (!trimmed.startsWith("data:")) {
    const data = JSON.parse(trimmed) as ChatCompletionChunk;
    return data.choices?.[0]?.message?.content ?? "";
  }

  let content = "";
  for (const line of trimmed.split("\n")) {
    const dataLine = line.trim();
    if (!dataLine.startsWith("data:")) continue;
    const payload = dataLine.slice("data:".length).trim();
    if (!payload || payload === "[DONE]") continue;
    try {
      const chunk = JSON.parse(payload) as ChatCompletionChunk;
      const choice = chunk.choices?.[0];
      if (choice?.message?.content) {
        content = choice.message.content;
      } else if (choice?.delta?.content) {
        content += choice.delta.content;
      }
    } catch {
      // Skip malformed SSE chunk lines.
    }
  }
  return content;
}
