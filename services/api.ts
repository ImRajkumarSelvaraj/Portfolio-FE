const base = (
  import.meta.env.VITE_API_BASE_URL ||
  "https://python-portfolio-kn9o.onrender.com/api"
).replace(/\/$/, "");
async function post(
  path: string,
  data: object,
): Promise<Record<string, unknown>> {
  const res = await fetch(base + path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
    signal: AbortSignal.timeout(90000),
  });
  if (!res.ok) throw Error("Request failed");
  const body: unknown = await res.json();
  if (!body || typeof body !== "object" || Array.isArray(body))
    throw Error("Invalid response");
  return body as Record<string, unknown>;
}
export async function chat(message: string) {
  const { reply } = await post("/ai/chat", { message });
  if (typeof reply !== "string" || !reply.trim()) throw Error("Missing reply");
  return reply;
}
export async function contact(data: {
  name: string;
  email: string;
  message: string;
}) {
  if ((await post("/contact", data)).status !== "SUCCESS")
    throw Error("Delivery unconfirmed");
}
