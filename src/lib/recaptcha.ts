export async function verifyRecaptcha(token: string | undefined) {
  const secret = process.env.RECAPTCHA_SECRET_KEY;
  if (!secret) {
    if (process.env.NODE_ENV === "production") {
      return false;
    }
    return true;
  }
  if (!token) return false;
  const res = await fetch(
    "https://www.google.com/recaptcha/api/siteverify",
    {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        secret,
        response: token,
      }),
    }
  );
  const data = (await res.json()) as { success: boolean; score?: number };
  if (!data.success) return false;
  if (typeof data.score === "number" && data.score < 0.5) return false;
  return true;
}
