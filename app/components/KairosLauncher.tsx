"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";

// The Kairos brand mark, as on the platform's chat button
// (ZoikoTime platform: frontend/src/components/FloatingAssistantBot.jsx).
function KairosMark({ size = 56 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="3" y="3" width="58" height="58" rx="12" fill="#11496A" />
      <rect x="7" y="7" width="50" height="50" rx="9" fill="none" stroke="#FFFFFF" strokeWidth="1.6" />
      <g stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round">
        <line x1="32" y1="11" x2="32" y2="15" />
        <line x1="53" y1="32" x2="49" y2="32" />
        <line x1="32" y1="53" x2="32" y2="49" />
        <line x1="11" y1="32" x2="15" y2="32" />
      </g>
      <path d="M20 20 L44 20 L44 26 L30 38 L44 38 L44 44 L20 44 L20 38 L34 26 L20 26 Z" fill="#44B97B" />
      <g stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" opacity="0.95">
        <line x1="22.5" y1="22" x2="26" y2="25.5" />
        <line x1="38" y1="38.5" x2="41.5" y2="42" />
      </g>
    </svg>
  );
}

/*
  "Ask Kairos" launcher + public, chat-only embed.

  The iframe loads the platform's /kairos-embed route. That route uses the
  existing Kairos answer pipeline through its public-knowledge-only endpoint;
  it does not display platform authentication or access account data.

  NEXT_PUBLIC_KAIROS_APP_URL is the platform origin, read at build time.
  The platform must be deployed with /kairos-embed and allow this website
  origin in KAIROS_EMBED_ALLOWED_ORIGINS.
*/
const DEFAULT_PLATFORM_URL = "https://getzoikotime.com";

function platformBase(): string {
  const configured = (process.env.NEXT_PUBLIC_KAIROS_APP_URL || "").trim();
  // Only accept an http(s) address; anything else falls back to the default.
  const base = /^https?:\/\//i.test(configured) ? configured : DEFAULT_PLATFORM_URL;
  return base.replace(/\/+$/, "");
}

const PANEL_ID = "kairos-panel";

export default function KairosLauncher() {
  const [open, setOpen] = useState(false);
  // The frame loads on first open and then stays, so closing and reopening
  // keeps the conversation on screen.
  const [loaded, setLoaded] = useState(false);
  const base = platformBase();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const toggle = () => {
    setLoaded(true);
    setOpen((v) => !v);
  };

  return (
    <>
      {loaded && (
        <div
          id={PANEL_ID}
          role="dialog"
          aria-label="Kairos assistant"
          hidden={!open}
          // 500 × 740 px, placed like the platform's chat panel (right 24,
          // bottom 96, radius 16). On smaller screens it shrinks to fit.
          style={{
            right: 24,
            bottom: 96,
            width: "min(500px, calc(100vw - 32px))",
            height: "min(740px, calc(100vh - 120px))",
          }}
          className="fixed z-[60] flex flex-col overflow-hidden rounded-[16px] border border-white/10 bg-[#050b06] shadow-[0_18px_48px_rgba(15,23,42,0.28)] print:hidden"
        >
          <iframe
            src={`${base}/kairos-embed`}
            title="Kairos assistant"
            allow="clipboard-write"
            className="w-full flex-1 border-0"
          />
        </div>
      )}

      <button
        type="button"
        onClick={toggle}
        aria-expanded={open}
        aria-controls={PANEL_ID}
        aria-label={open ? "Close Kairos" : "Ask Kairos"}
        title="Ask Kairos, your ZoikoTime assistant"
        className={`
          kairos-fab
          ${open ? "kairos-fab-open bg-[#11496A]" : "bg-transparent"}
          fixed
          right-6
          bottom-6
          z-40
          flex
          h-14
          w-14
          items-center
          justify-center
          rounded-[14px]
          p-0
          text-white
          transition
          hover:-translate-y-0.5
          focus-visible:outline-none
          focus-visible:ring-2
          focus-visible:ring-teal-500
          focus-visible:ring-offset-2
          print:hidden
        `}
      >
        {open ? <X aria-hidden="true" className="h-5 w-5" /> : <KairosMark size={56} />}
      </button>
      {/* The platform button's soft "live" pulse: one emerald ring every 2.4s. */}
      <style>{`
        @keyframes kairosFabPulse {
          0%   { box-shadow: 0 6px 18px rgba(17,73,106,0.30), 0 0 0 0 rgba(68,185,123,0.45); }
          70%  { box-shadow: 0 10px 24px rgba(17,73,106,0.34), 0 0 0 8px rgba(68,185,123,0); }
          100% { box-shadow: 0 6px 18px rgba(17,73,106,0.30), 0 0 0 0 rgba(68,185,123,0); }
        }
        .kairos-fab { animation: kairosFabPulse 2.4s ease-out infinite; }
        .kairos-fab-open { animation: none; box-shadow: 0 8px 22px rgba(17,73,106,0.35); }
        @media (prefers-reduced-motion: reduce) { .kairos-fab { animation: none; } }
      `}</style>
    </>
  );
}
