"use client";

export async function getRecaptchaToken(action: string) {
  const key = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;
  if (!key) return undefined;
  return new Promise<string | undefined>((resolve) => {
    const g = (
      window as unknown as {
        grecaptcha?: {
          ready: (cb: () => void) => void;
          execute: (k: string, o: { action: string }) => Promise<string>;
        };
      }
    ).grecaptcha;
    if (!g) {
      resolve(undefined);
      return;
    }
    g.ready(() => {
      g.execute(key, { action }).then(resolve).catch(() => resolve(undefined));
    });
  });
}
