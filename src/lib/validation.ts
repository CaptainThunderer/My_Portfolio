export interface ContactInput { name: string; email: string; message: string }
export function parseContact(body: unknown): ContactInput | null {
  if (!body || typeof body !== "object") return null;
  const { name, email, message } = body as Record<string, unknown>;
  if (typeof name !== "string" || typeof email !== "string" || typeof message !== "string") return null;
  const v = { name: name.trim(), email: email.trim(), message: message.trim() };
  const ok = v.name.length >= 2 && v.name.length <= 80 && v.email.length <= 120 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email) && v.message.length >= 10 && v.message.length <= 3000;
  return ok ? v : null;
}
