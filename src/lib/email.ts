import type { ContactInput } from "./validation";

/**
 * Server-side email provider adapter.
 *
 * Supported provider:
 *   EMAIL_PROVIDER=resend
 *   EMAIL_API_KEY=<your-resend-api-key>
 *   CONTACT_TO_EMAIL=<recipient-email>
 *   CONTACT_FROM_EMAIL=<optional-verified-sender, defaults to onboarding@resend.dev>
 *
 * Returns `false` honestly when credentials are missing so the API responds with HTTP 501
 * instead of pretending a message was delivered.
 */
export async function sendEmail(input: ContactInput): Promise<boolean> {
  const provider = (process.env.EMAIL_PROVIDER || "").trim().toLowerCase();
  const apiKey = (process.env.EMAIL_API_KEY || "").trim();
  const toEmail = (process.env.CONTACT_TO_EMAIL || "").trim();
  const fromEmail =
    (process.env.CONTACT_FROM_EMAIL || "").trim() || "EARTH-616 Portfolio <onboarding@resend.dev>";

  if (provider !== "resend" || !apiKey || !toEmail) {
    return false;
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: input.email,
        subject: `[EARTH-616] Portfolio message from ${input.name}`,
        text: `Name: ${input.name}\nEmail: ${input.email}\n\n${input.message}`,
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}
