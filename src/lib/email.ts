import type { ContactInput } from "./validation";
// Add a provider adapter here (read EMAIL_* variables). Until then nothing is sent.
export async function sendEmail(input: ContactInput): Promise<boolean> {
  void input;
  return false;
}
