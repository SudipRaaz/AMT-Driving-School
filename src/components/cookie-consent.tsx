"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

const KEY = "amk_cookie_consent";

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(KEY)) setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  function accept() {
    try {
      localStorage.setItem(KEY, "accepted");
    } catch {
      /* ignore */
    }
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[60] border-t border-border bg-[#111]/98 p-4 shadow-2xl md:left-auto md:right-4 md:bottom-4 md:max-w-md md:rounded-lg">
      <p className="text-sm text-muted-foreground mb-3">
        We use essential cookies to run this site and optional analytics to improve
        your experience. By continuing, you agree to our use of cookies in line with
        the Australian Privacy Act and applicable policies.
      </p>
      <Button
        onClick={accept}
        className="w-full bg-primary text-primary-foreground"
      >
        Accept
      </Button>
    </div>
  );
}
