"use client";

import { useEffect } from "react";

const SCRIPT_ID = "heyform-embed-script";
const SCRIPT_SRC =
  "https://www.unpkg.com/@heyform-inc/embed@0.0.8/dist/index.umd.js";

const TRIGGER_ATTRIBUTES: Record<string, string> = {
  "data-heyform-id": "yjoy4T15",
  "data-heyform-type": "popup",
  "data-heyform-custom-url": "https://heyform.net/f/yjoy4T15",
  "data-heyform-position": "bottom-right",
  "data-heyform-width": "30%",
  "data-heyform-height": "540",
  "data-heyform-open-trigger": "click",
  "data-heyform-open-delay": "5",
  "data-heyform-open-scroll-percent": "30",
  "data-heyform-trigger-background": "#1d4ed8",
  "data-heyform-hide-after-submit": "true",
  "data-heyform-auto-close": "3",
};

/**
 * Mounts the HeyForm contact popup outside of React's tree.
 *
 * The embed script serialises and rewrites its trigger element. When that
 * element is rendered by React, it trips over React's internal fiber
 * properties and changes server-rendered markup, which breaks hydration.
 * Creating the trigger and script after hydration keeps both apart.
 */
export default function HeyFormEmbed() {
  useEffect(() => {
    if (document.getElementById(SCRIPT_ID)) return;

    const trigger = document.createElement("div");
    for (const [name, value] of Object.entries(TRIGGER_ATTRIBUTES)) {
      trigger.setAttribute(name, value);
    }
    document.body.appendChild(trigger);

    const script = document.createElement("script");
    script.id = SCRIPT_ID;
    script.src = SCRIPT_SRC;
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return null;
}
