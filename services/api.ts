const base = (
  import.meta.env.VITE_API_BASE_URL ||
  "https://python-portfolio-kn9o.onrender.com/api"
).replace(/\/$/, "");
const contactEndpoint = (
  import.meta.env.VITE_FORMSPREE_URL || "https://formspree.io/f/mpprnndz"
).trim();
export class ApiError extends Error {
  status?: number;
  constructor(message: string, status?: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}
async function post(
  url: string,
  data: object,
  timeoutMs = 90000,
): Promise<Record<string, unknown>> {
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(data),
    signal: AbortSignal.timeout(timeoutMs),
  });
  if (!res.ok) throw new ApiError("Request failed", res.status);
  const body: unknown = await res.json();
  if (!body || typeof body !== "object" || Array.isArray(body))
    throw new ApiError("Invalid response");
  return body as Record<string, unknown>;
}
export interface ChatHistoryTurn {
  role: "user" | "model";
  text: string;
}
export async function chat(
  message: string,
  history: ChatHistoryTurn[] = [],
): Promise<{ reply: string; sources: string[] }> {
  const payload = history.length ? { message, history } : { message };
  const result = await post(base + "/ai/chat", payload);
  const { reply, sources } = result;
  if (typeof reply !== "string" || !reply.trim()) throw Error("Missing reply");
  return {
    reply,
    sources: Array.isArray(sources)
      ? sources.filter((s): s is string => typeof s === "string" && !!s.trim())
      : [],
  };
}
export async function contact(data: {
  name: string;
  email: string;
  message: string;
  _gotcha?: string;
}) {
  const result = await post(contactEndpoint, data, 20000);
  if (result.ok !== true) throw Error("Delivery unconfirmed");
}
