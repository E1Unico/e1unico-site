"use client";

import { useEffect } from "react";

// Tells our team, on UnicoOS's Live customers page, that someone is on E1Unico.com, and shows a visitor the team's invite to
// chat or video, which opens only if they accept (2026-12-22). What it collects is in the Privacy Policy, "Live help on this site".
//
// Only on E1Unico.com itself: other domains share this deployment and root layout, and their policies don't cover it.
// data-button="off": Ask Unico is this site's own chat button, so no second one shows. Remove <LiveVisitors /> from app/layout.tsx to stop it.
const HOSTS = ["e1unico.com", "www.e1unico.com"];

export default function LiveVisitors() {
  useEffect(() => {
    if (!HOSTS.includes(window.location.hostname) || document.querySelector("script[data-unico-live]")) return;
    const s = document.createElement("script");
    s.src = "https://www.unicoos.app/widget-video.js";
    s.async = true;
    s.setAttribute("data-widget", "cmqvfs2sl0000if04kx35ub86");
    s.setAttribute("data-button", "off");
    s.setAttribute("data-unico-live", "1");
    document.body.appendChild(s);
  }, []);
  return null;
}
