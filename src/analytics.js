// The slim build: core capture only, no autocapture, replay, heatmaps or
// surveys. Half the size of the default bundle.
import posthog from "posthog-js/dist/module.slim";

// Public project token: it can write events, never read them. The project is
// shared with Raspy; every event here carries site: "portfolio" to filter on.
const POSTHOG_TOKEN = "phc_mQ9BnAswsrtCSW9NrTgYwAdNnyyMTDSuEwS3teT3Dg5J";

posthog.init(POSTHOG_TOKEN, {
  api_host: "https://us.i.posthog.com",
  defaults: "2026-08-30",
  // Nothing is written to cookies or storage, so no consent banner is needed.
  // The cost is that a returning visitor is counted as new.
  persistence: "memory",
  // One page, no client-side routing, so a single view on load is the lot.
  capture_pageview: false,
  capture_pageleave: true,
  autocapture: false,
  disable_session_recording: true,
  advanced_disable_flags: true,
  disable_external_dependency_loading: true,
});
// A super property, sent with every event from here on. Safe to register once:
// with memory persistence and no opt-out there is nothing that could clear it.
posthog.register({ site: "portfolio" });
posthog.capture("$pageview");

// Stands in for autocapture, which the slim build leaves out: which project,
// profile, or email link a visitor actually follows.
document.addEventListener(
  "click",
  (event) => {
    const link = event.target instanceof Element && event.target.closest("a[href]");
    if (!link) return;
    posthog.capture("link_clicked", {
      href: link.href,
      text: link.textContent.trim().slice(0, 100),
    });
  },
  { capture: true },
);
