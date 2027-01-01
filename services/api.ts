const base = (
  import.meta.env.VITE_API_BASE_URL ||
  "https://python-portfolio-kn9o.onrender.com/api"
).replace(/\/$/, "");
const contactEndpoint = (
  import.meta.env.VITE_FORMSPREE_URL || "https://formspree.io/f/mpprnndz"
).trim();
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
  if (!res.ok) throw Error("Request failed");
  const body: unknown = await res.json();
  if (!body || typeof body !== "object" || Array.isArray(body))
    throw Error("Invalid response");
  return body as Record<string, unknown>;
}
export async function chat(
  message: string,
): Promise<{ reply: string; sources: string[] }> {
  const result = await post(base + "/ai/chat", { message });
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
