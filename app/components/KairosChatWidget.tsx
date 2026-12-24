"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { useKairosVoice } from "./useKairosVoice";

type Msg = {
  id: string;
  role: "user" | "assistant";
  text: string;
  suggestions?: string[];
  aiGenerated?: boolean;
  link?: { label: string; href: string };
  timestamp?: string;
};

const API_BASE = (process.env.NEXT_PUBLIC_KAIROS_API_URL || "http://localhost:8000").replace(/\/$/, "");
const API_URL = API_BASE + "/api/v1/kairos/public/chat";
const CONTEXT_URL = API_BASE + "/api/v1/kairos/chat/context";
const STORAGE_KEY = "kairos_public_session_id";
const MAX_MESSAGE_CHARS = 2000;
const SEMA_LINK = { label: "Visit the Zoiko Sema website", href: "https://zoikosema.com/" };

const DEFAULT_WELCOME_MENU = [
  "1️⃣ Clock-in / Clock-out help",
  "2️⃣ Activity, Screenshots & Reports",
  "3️⃣ Leave & Time Off",
  "4️⃣ Pay, Payslips & Earnings",
  "5️⃣ Privacy & What's Recorded",
  "6️⃣ Zoiko Sema",
  "7️⃣ Settings & Account",
  "8️⃣ App not working",
  "9️⃣ Speak to a human agent",
];

function buildWelcome(suggestions: string[] = DEFAULT_WELCOME_MENU): Msg {
  return {
    id: "welcome",
    role: "assistant",
    text: "Hi there! I'm Kairos, your ZoikoTime assistant.\n\nI can help with product questions, pricing, demos, compliance, and getting started with ZoikoTime.\n\nWhat can I help you with today?",
    suggestions,
    timestamp: new Date().toISOString(),
  };
}

const WELCOME: Msg = buildWelcome();

const KairosMark = ({ size = 56 }: { size?: number }) => (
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

const CloseIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M5 5L15 15M15 5L5 15" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

function getSessionId(): string {
  try {
    const existing = window.localStorage.getItem(STORAGE_KEY);
    if (existing) return existing;
    const id = window.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(16).slice(2)}`;
    window.localStorage.setItem(STORAGE_KEY, id);
    return id;
  } catch {
    return window.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(16).slice(2)}`;
  }
}

function newWelcome(suggestions: string[] = DEFAULT_WELCOME_MENU): Msg {
  return { ...buildWelcome(suggestions), id: `welcome-${Date.now()}` };
}

function timeLabel(ts?: string) {
  if (!ts) return null;
  const d = new Date(ts);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" });
}

// Inline formats used in Kairos replies: [label](url), **bold**, URL, email, phone.
const INLINE_PATTERN =
  /\[([^\]\n]+)\]\((https?:\/\/[^\s)]+)\)|\*\*([^*\n]+)\*\*|(https?:\/\/[^\s<>)\]]+)|([\w.+-]+@[\w-]+(?:\.[\w-]+)+)|(\+?\d[\d\s().-]{8,}\d)/g;
// Built from a string because \p{...} literals need a newer TypeScript target.
const ICON_LINE = new RegExp("^(\\p{Extended_Pictographic}[\\p{Emoji_Modifier}\\u200D\\uFE0F\\p{Extended_Pictographic}]*)\\s+(.+)$", "u");

function isPhone(token: string) {
  const digits = token.replace(/\D/g, "").length;
  return digits >= 10 && digits <= 15 && !/^\d{4}-\d{2}-\d{2}/.test(token);
}

function renderInline(text: string, linkColor: string): ReactNode[] {
  const out: ReactNode[] = [];
  const linkStyle = { color: linkColor, fontWeight: 600, textDecoration: "underline", overflowWrap: "anywhere" } as const;
  let last = 0;
  for (const m of text.matchAll(INLINE_PATTERN)) {
    const start = m.index ?? 0;
    let token = m[0];
    let node: ReactNode = null;
    if (m[1]) {
      node = <a key={start} href={m[2]} target="_blank" rel="noopener noreferrer" style={linkStyle}>{m[1]}</a>;
    } else if (m[3]) {
      node = <strong key={start} style={{ fontWeight: 700 }}>{renderInline(m[3], linkColor)}</strong>;
    } else if (m[4]) {
      token = token.replace(/[.,;:!?*'"]+$/, "");
      node = <a key={start} href={token} target="_blank" rel="noopener noreferrer" style={linkStyle}>{token}</a>;
    } else if (m[5]) {
      node = <a key={start} href={`mailto:${token}`} style={linkStyle}>{token}</a>;
    } else if (isPhone(token)) {
      node = <a key={start} href={`tel:${token.replace(/[^\d+]/g, "")}`} style={{ ...linkStyle, whiteSpace: "nowrap" }}>{token}</a>;
    }
    if (!node) continue;
    if (start > last) out.push(text.slice(last, start));
    out.push(node);
    last = start + token.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

// Bold a short leading label such as "Email:" or "Call us:".
function renderLabelled(text: string, linkColor: string): ReactNode {
  const m = /^([^:*\n]{2,32}:)(\s.*)?$/.exec(text);
  if (!m) return renderInline(text, linkColor);
  return <><strong style={{ fontWeight: 700 }}>{m[1]}</strong>{m[2] && renderInline(m[2], linkColor)}</>;
}

function renderText(text: string, linkColor: string) {
  const lines = text.trim().split("\n").map((l) => l.trim());
  return lines.map((line, i) => {
    if (!line) return <div key={i} style={{ height: 10 }} />;
    const heading = /^#{1,4}\s+(.+)$/.exec(line);
    // A short first line on its own is the title of the reply.
    const isTitle = !!heading || (i === 0 && lines.length > 1 && !lines[1] && line.length <= 60 && !/[.?!:,]$/.test(line));
    const content = heading ? heading[1] : line;
    const bullet = /^[-•*]\s+(.+)$/.exec(content);
    const numbered = /^(\d{1,2}[.)])\s+(.+)$/.exec(content);
    const icon = ICON_LINE.exec(content);
    const [marker, body] = bullet ? ["•", bullet[1]] : numbered ? [numbered[1], numbered[2]] : icon ? [icon[1], icon[2]] : [null, content];
    const titleStyle = isTitle ? { fontWeight: 700, fontSize: 15 } : undefined;
    if (!marker) {
      return <div key={i} style={titleStyle}>{/:$/.test(body) ? renderLabelled(body, linkColor) : renderInline(body, linkColor)}</div>;
    }
    // The marker has its own column, so wrapped text lines up under the text.
    return (
      <div key={i} style={{ display: "flex", gap: 8, paddingLeft: bullet ? 6 : 0, ...titleStyle }}>
        <span style={{ flex: "0 0 auto" }}>{marker}</span>
        <span style={{ minWidth: 0 }}>{renderLabelled(body, linkColor)}</span>
      </div>
    );
  });
}

export default function KairosChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Msg[]>([WELCOME]);
  const [loading, setLoading] = useState(false);
  const sessionIdRef = useRef("");
  const [welcomeMenu, setWelcomeMenu] = useState<string[]>(DEFAULT_WELCOME_MENU);
  const bottomRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const msgSeq = useRef(0);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const voice = useKairosVoice();
  const { stopAll } = voice;
  const [voiceError, setVoiceError] = useState("");

  // True while waiting for the answer to a spoken question, which is read aloud.
  const readReplyRef = useRef(false);

  const stopVoice = useCallback(() => {
    readReplyRef.current = false;
    stopAll();
  }, [stopAll]);
  // Closing the chat stops the microphone and any reading aloud.
  useEffect(() => (isOpen ? stopVoice : undefined), [isOpen, stopVoice]);
  // Fit the box to its text: it grows with typing or speech and shrinks once sent.
  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 130)}px`;
  }, [input, isOpen]);

  function handleMic() {
    const typed = input.trim();
    const withTyped = (words: string) => [typed, words].filter(Boolean).join(" ").slice(0, MAX_MESSAGE_CHARS);
    setVoiceError("");
    readReplyRef.current = false;
    voice.toggleListening(
      (words) => setInput(withTyped(words)),
      setVoiceError,
      (words) => void send(withTyped(words), true),
    );
  }

  useEffect(() => { sessionIdRef.current = getSessionId(); }, []);

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      try {
        const res = await fetch(CONTEXT_URL);
        const data = await res.json().catch(() => null);
        const menu = data?.context?.welcomeSuggestions;
        if (!cancelled && Array.isArray(menu) && menu.length > 0) {
          setWelcomeMenu(menu);
          setMessages((prev) => (prev.length === 1 && prev[0].id.startsWith("welcome") ? [newWelcome(menu)] : prev));
        }
      } catch {}
    })();
    return () => { cancelled = true; };
  }, []);
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setMenuOpen(false); setIsOpen(false); } };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);
  useEffect(() => {
    const onDoc = (e: MouseEvent) => { if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false); };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);
  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, loading, isOpen]);

  function resetChat() {
    stopVoice();
    abortRef.current?.abort();
    setLoading(false);
    setInput("");
    const id = window.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(16).slice(2)}`;
    try { window.localStorage.setItem(STORAGE_KEY, id); } catch {}
    sessionIdRef.current = id;
    setMessages([newWelcome(welcomeMenu)]);
    setMenuOpen(false);
  }

  async function send(override?: string, spoken = false) {
    const text = (override ?? input).trim();
    if (!text || loading) return;
    stopAll();
    readReplyRef.current = spoken;
    setVoiceError("");
    msgSeq.current += 1;
    const userMsg: Msg = { id: `user-${msgSeq.current}`, role: "user", text, timestamp: new Date().toISOString() };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setLoading(true);
    const controller = new AbortController();
    abortRef.current = controller;
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId: sessionIdRef.current || undefined, message: text }),
        signal: controller.signal,
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) {
        const msg = (data && (data.detail?.message || data.detail || data.message)) || "Kairos is temporarily unavailable. Please try again.";
        throw new Error(typeof msg === "string" ? msg : "Kairos is temporarily unavailable. Please try again.");
      }
      if (data?.sessionId) {
        sessionIdRef.current = data.sessionId;
        try { window.localStorage.setItem(STORAGE_KEY, data.sessionId); } catch {}
      }
      const answer = data?.message?.answer || "Sorry, I couldn't answer that right now.";
      const suggestions = Array.isArray(data?.message?.suggestions) ? data.message.suggestions : [];
      // Replies about Zoiko Sema also offer its website.
      const aboutSema = /\bsema\b/i.test(text) || String(data?.message?.intent || "").startsWith("zoiko_sema");
      msgSeq.current += 1;
      const replyId = data?.message?.id || `a-${msgSeq.current}`;
      setMessages((m) => [...m, { id: replyId, role: "assistant", text: answer, suggestions, aiGenerated: !!data?.message?.aiGenerated, link: aboutSema ? SEMA_LINK : undefined, timestamp: new Date().toISOString() }]);
      if (voice.canSpeak && readReplyRef.current) voice.speak(replyId, answer);
    } catch (err: unknown) {
      if (err instanceof DOMException && err.name === "AbortError") return;
      const message = err instanceof Error ? err.message : "Kairos is temporarily unavailable. Please try again.";
      msgSeq.current += 1;
      setMessages((m) => [...m, { id: `err-${msgSeq.current}`, role: "assistant", text: message, timestamp: new Date().toISOString() }]);
    } finally {
      if (abortRef.current === controller) abortRef.current = null;
      setLoading(false);
    }
  }

  const shell = isDark
    ? { bg: "#0F1117", panel: "#1A1F2E", border: "#2D3748", text: "#F0F4F8", muted: "#A0ADB9", soft: "#0F172A", header: "#0F1117", dots: "radial-gradient(circle, rgba(95,204,147,0.06) 1px, transparent 1px)" }
    : { bg: "#F5F7FA", panel: "#FFFFFF", border: "#E4E7EC", text: "#101828", muted: "#667085", soft: "#F8FAFC", header: "#F8FAFC", dots: "radial-gradient(circle, rgba(17,73,106,0.07) 1px, transparent 1px)" };

  return (
    <>
      <style>{`
        @keyframes ztFabPulse { 0% { box-shadow: 0 6px 18px rgba(17,73,106,0.30), 0 0 0 0 rgba(68,185,123,0.45); } 70% { box-shadow: 0 10px 24px rgba(17,73,106,0.34), 0 0 0 8px rgba(68,185,123,0); } 100% { box-shadow: 0 6px 18px rgba(17,73,106,0.30), 0 0 0 0 rgba(68,185,123,0); } }
        @keyframes ztFadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes ztPopUp { from { opacity: 0; transform: scale(0.96) translateY(10px); } to { opacity: 1; transform: scale(1) translateY(0); } }
        @keyframes ztMsgIn { from { opacity: 0; transform: translateY(8px) scale(0.985); } to { opacity: 1; transform: none; } }
        @keyframes ztTypingWave { 0%, 80%, 100% { transform: translateY(0); opacity: .45; } 40% { transform: translateY(-4px); opacity: 1; } }
        @keyframes ztKairosShimmer { 0% { background-position: 0% 50%; } 100% { background-position: 200% 50%; } }
        .zt-fab { position: fixed; animation: ztFabPulse 2.4s ease-out infinite; transition: transform .18s ease, box-shadow .18s ease; }
        .zt-fab:hover { transform: translateY(-2px); }
        .zt-fab:active { transform: translateY(0) scale(.97); }
        .zt-fab-open { animation: none !important; box-shadow: 0 8px 22px rgba(17,73,106,0.35) !important; }
        .zt-backdrop { animation: ztFadeIn .18s ease-out; }
        .zt-chat-panel { animation: ztPopUp .22s cubic-bezier(.22,1,.36,1); }
        .zt-kairos-title { font-weight:800; background: linear-gradient(90deg, #11496A 0%, #2F8F5C 50%, #44B97B 100%, #11496A 150%); background-size:200% 100%; -webkit-background-clip:text; background-clip:text; color:transparent; animation: ztKairosShimmer 6s linear infinite; letter-spacing:-0.025em; }
        .zt-send-btn { background: linear-gradient(135deg, #11496A 0%, #2F8F5C 55%, #44B97B 100%); color:#FFFFFF; transition: transform .15s ease, box-shadow .2s ease, opacity .2s ease, filter .2s ease; }
        .zt-send-btn:not(:disabled) { box-shadow: 0 4px 14px rgba(17,73,106,0.4), inset 0 1px 0 rgba(255,255,255,0.25); }
        .zt-send-btn:not(:disabled):hover { transform: translateY(-1px); filter: brightness(1.06); }
        .zt-send-btn:disabled { filter: grayscale(0.4) brightness(0.85); opacity: .55; cursor:not-allowed; }
        .zt-composer-shell:focus-within { box-shadow: 0 0 0 3px rgba(17,73,106,0.18); }
        .zt-scroll::-webkit-scrollbar { width:6px; } .zt-scroll::-webkit-scrollbar-track { background:transparent; }
        .zt-scroll::-webkit-scrollbar-thumb { border-radius:999px; background: rgba(17,73,106,0.22); }
        .zt-icon-btn { transition: all .2s ease; }
        .zt-icon-btn:hover { transform: translateY(-1px); }
        /* Mic: a soft circle on hover, brand blue with a gentle pulse while listening */
        @keyframes ztMicPulse { 0% { box-shadow: 0 0 0 0 rgba(47,143,196,0.55); } 70%, 100% { box-shadow: 0 0 0 9px rgba(47,143,196,0); } }
        .zt-mic-btn { border-radius: 999px; background: transparent; color: #11496A; cursor: pointer; transition: background-color .15s ease, color .15s ease; }
        .zt-mic-btn.zt-mic-dark { color: #A6C7DC; }
        .zt-mic-btn:not(:disabled):hover, .zt-mic-btn:focus-visible { background: #DCE8F0; }
        .zt-mic-btn.zt-mic-dark:not(:disabled):hover, .zt-mic-btn.zt-mic-dark:focus-visible { background: rgba(255,255,255,0.14); color: #FFFFFF; }
        .zt-mic-btn:disabled { opacity: .5; cursor: not-allowed; }
        .zt-mic-btn[aria-pressed="true"], .zt-mic-btn.zt-mic-dark[aria-pressed="true"] { background: #1F7AAD; color: #FFFFFF; animation: ztMicPulse 1.6s ease-out infinite; }
        .zt-mic-btn[aria-pressed="true"]:not(:disabled):hover, .zt-mic-btn.zt-mic-dark[aria-pressed="true"]:not(:disabled):hover { background: #1A6A97; }
        @media (prefers-reduced-motion: reduce) { .zt-mic-btn[aria-pressed="true"] { animation: none; box-shadow: 0 0 0 3px rgba(47,143,196,0.4); } }
        @media (prefers-reduced-motion: reduce) { .zt-fab, .zt-kairos-title, .zt-chat-panel { animation: none !important; } }
      `}</style>
      {isOpen && <div className="zt-backdrop" onClick={() => { setMenuOpen(false); setIsOpen(false); }} style={{ position:"fixed", inset:0, background:"rgba(15,23,42,0.42)", backdropFilter:"blur(2px)", WebkitBackdropFilter:"blur(2px)", zIndex:8999 }} />}

      {isOpen && (
        <div className="zt-chat-panel" style={{ position:"fixed", bottom:96, right:24, width:"min(420px, calc(100vw - 32px))", maxHeight:"calc(100vh - 120px)", height:"calc(100vh - 120px)", borderRadius:20, boxShadow:"0 18px 48px rgba(15,23,42,0.28)", border:`1px solid ${shell.border}`, background:shell.panel, zIndex:9001, overflow:"hidden", display:"flex", flexDirection:"column", fontFamily:"'DM Sans','Manrope','Inter',system-ui,sans-serif" }}>
          <div style={{ display:"flex", alignItems:"center", gap:12, padding:"10px 12px", borderBottom:`1px solid ${shell.border}`, background:shell.header }}>
            <div style={{ position:"relative", width:44, height:44, borderRadius:10, flex:"0 0 auto", overflow:"hidden" }}>
              <KairosMark size={44} />
              <span style={{ position:"absolute", bottom:2, right:2, width:8, height:8, borderRadius:999, background:"#44B97B", boxShadow:`0 0 0 2px ${shell.header}` }} />
            </div>
            <div style={{ minWidth:0, display:"flex", flexDirection:"column", gap:4, flex:1 }}>
              <span className="zt-kairos-title" style={{ fontSize:24, lineHeight:1 }}>Kairos</span>
              <span style={{ display:"inline-flex", width:"fit-content", alignItems:"center", gap:4, borderRadius:999, padding:"3px 10px", fontSize:10, fontWeight:700, letterSpacing:"0.14em", textTransform:"uppercase", color:isDark?"#A6C7DC":"#11496A", background:isDark?"linear-gradient(90deg,rgba(17,73,106,.45),rgba(47,143,92,.35),rgba(68,185,123,.35))":"linear-gradient(90deg,#E7F0F6,#E8F7EE,#E7F0F6)", border:`1px solid ${isDark?"#1F3D55":"#A6C7DC"}` }}>
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style={{ width:10, height:10 }}><path d="M13 2 4 14h6l-1 8 9-12h-6l1-8z" /></svg>
                ZoikoTime Assistant
              </span>
            </div>
            <div ref={menuRef} style={{ display:"flex", alignItems:"center", gap:6, position:"relative" }}>
              <button type="button" className="zt-icon-btn" onClick={() => setIsDark((v) => !v)} aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"} title={isDark ? "Light theme" : "Dark theme"} style={{ width:36, height:36, borderRadius:10, border:`1px solid ${isDark?"#1F3D55":"#A6C7DC"}`, background:isDark?"#0E2B3D":"#E7F0F6", color:isDark?"#A6C7DC":"#11496A", display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer" }}>
                {isDark ? (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>
                ) : (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12.79A9 9 0 1 1 11.21 3c.2 0 .4 0 .6.02A7 7 0 0 0 21 12.17c0 .21.01.41 0 .62Z"/></svg>
                )}
              </button>
              <button type="button" className="zt-icon-btn" onClick={() => setMenuOpen((v) => !v)} aria-label="Menu" aria-expanded={menuOpen} style={{ height:36, borderRadius:10, border:`1px solid ${isDark?"#1F3D55":"#A6C7DC"}`, background:isDark?"#0E2B3D":"#E7F0F6", color:isDark?"#A6C7DC":"#11496A", display:"flex", alignItems:"center", gap:6, padding:"0 10px", cursor:"pointer", fontSize:10, fontWeight:700 }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5" cy="5" r="1.7"/><circle cx="12" cy="5" r="1.7"/><circle cx="19" cy="5" r="1.7"/><circle cx="5" cy="12" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="19" cy="12" r="1.7"/><circle cx="5" cy="19" r="1.7"/><circle cx="12" cy="19" r="1.7"/><circle cx="19" cy="19" r="1.7"/></svg>
                <span>MENU</span>
              </button>
              {menuOpen && (
                <div style={{ position:"absolute", right:0, top:42, width:180, borderRadius:12, border:`1px solid ${shell.border}`, background:isDark?"#1A1F2E":"#fff", boxShadow:"0 12px 28px rgba(15,23,42,0.18)", overflow:"hidden", zIndex:20 }}>
                  <button type="button" onClick={resetChat} style={{ width:"100%", textAlign:"left", padding:"10px 14px", background:"transparent", border:"none", color:shell.text, fontSize:13, cursor:"pointer" }}>New conversation</button>
                  <button type="button" onClick={() => { stopVoice(); setMessages([newWelcome(welcomeMenu)]); setMenuOpen(false); }} style={{ width:"100%", textAlign:"left", padding:"10px 14px", background:"transparent", border:"none", color:shell.text, fontSize:13, cursor:"pointer", borderTop:`1px solid ${shell.border}` }}>Clear chat</button>
                </div>
              )}
            </div>
          </div>

          <div role="log" aria-live="polite" aria-label="Kairos conversation" className="zt-scroll" style={{ flex:1, overflowY:"auto", padding:"14px 12px", background:shell.panel, backgroundImage:shell.dots, backgroundSize:"22px 22px", display:"flex", flexDirection:"column", gap:2 }}>
            {messages.map((m) => {
              const isUser = m.role === "user";
              const t = timeLabel(m.timestamp);
              const isLastAssistant = !isUser && m.id === messages.filter((x) => x.role === "assistant").slice(-1)[0]?.id;
              return (
                <div key={m.id} style={{ display:"flex", width:"100%", gap:8, justifyContent:isUser?"flex-end":"flex-start", marginBottom:18, animation:"ztMsgIn .28s cubic-bezier(.22,1,.36,1) both" }}>
                  {!isUser && (
                    <div style={{ width:32, height:32, flex:"0 0 auto", borderRadius:999, padding:1.5, background:"conic-gradient(from 180deg at 50% 50%, #11496A, #44B97B, #3D8AB5, #11496A)" }}>
                      <div style={{ width:"100%", height:"100%", borderRadius:999, overflow:"hidden", background:isDark?"#0E2B3D":"#E7F0F6" }}><KairosMark size={29} /></div>
                    </div>
                  )}
                  <div style={{ display:"flex", flexDirection:"column", gap:6, alignItems:isUser?"flex-end":"flex-start", maxWidth:"82%" }}>
                    {!isUser && (
                      <div style={{ display:"flex", alignItems:"center", gap:6, padding:"0 4px", fontSize:10, fontWeight:700, letterSpacing:"0.16em", textTransform:"uppercase", color:"#5FCC93" }}>
                        <span>Kairos</span>
                        {m.aiGenerated && <span style={{ borderRadius:4, padding:"1px 4px", fontSize:9, letterSpacing:"0.12em", background:isDark?"#0E2B3D":"#E7F0F6", color:isDark?"#A6C7DC":"#11496A" }}>AI</span>}
                        {t && <span style={{ fontWeight:500, letterSpacing:"normal", textTransform:"none", color:isDark?"#6B7A8A":"#98A2B3" }}>• {t}</span>}
                      </div>
                    )}
                    <div style={isUser
                      ? { borderRadius:"16px 16px 4px 16px", padding:"10px 16px", color:"#fff", fontWeight:600, fontSize:14, lineHeight:1.6, boxShadow:"0 4px 14px rgba(17,73,106,0.28)", background:"linear-gradient(135deg,#11496A 0%,#2F8F5C 60%,#44B97B 100%)", whiteSpace:"pre-wrap" }
                      : { borderRadius:"16px 16px 16px 4px", padding:"12px 16px", color:shell.text, fontSize:14, lineHeight:1.6, overflowWrap:"anywhere", background:isDark?"#0F172A":shell.soft, border:`1px solid ${shell.border}`, boxShadow:isDark?"0 2px 10px rgba(0,0,0,0.25)":"0 2px 10px rgba(17,73,106,0.06)" }}>
                      {isUser ? m.text : renderText(m.text, isDark ? "#5FCC93" : "#1F7A4B")}
                      {m.link && (
                        <a href={m.link.href} target="_blank" rel="noopener noreferrer" style={{ display:"inline-flex", alignItems:"center", gap:6, marginTop:12, borderRadius:10, padding:"8px 14px", background:"#11496A", color:"#fff", fontSize:13, fontWeight:700, textDecoration:"none" }}>
                          {m.link.label} <span aria-hidden="true">↗</span>
                        </a>
                      )}
                    </div>
                    {!isUser && voice.canSpeak && (
                      <button type="button" onClick={() => voice.toggleSpeaking(m.id, m.text)} aria-label={voice.speakingId === m.id ? "Stop reading aloud" : "Read this answer aloud"} style={{ display:"inline-flex", alignItems:"center", gap:5, padding:voice.speakingId === m.id ? "4px 10px" : 4, border:"none", borderRadius:999, background:voice.speakingId === m.id ? "#1F7AAD" : "transparent", color:voice.speakingId === m.id ? "#fff" : isDark?"#A6C7DC":"#11496A", fontSize:11, fontWeight:600, cursor:"pointer" }}>
                        {voice.speakingId === m.id
                          ? <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="1.5"/></svg>
                          : <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>}
                        {voice.speakingId === m.id ? "Stop" : "Listen"}
                      </button>
                    )}
                    {isUser && t && <span style={{ padding:"0 4px", fontSize:10, color:isDark?"#6B7A8A":"#98A2B3" }}>{t}</span>}
                    {!isUser && !loading && isLastAssistant && m.suggestions && m.suggestions.length > 0 && (
                      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:6, width:"100%", marginTop:4 }}>
                        {m.suggestions.slice(0, 9).map((s, i) => (
                          <button key={i} type="button" onClick={() => void send(s)} style={{ borderRadius:12, border:`1px solid ${isDark?"#1F3D55":"#A6C7DC"}`, background:isDark?"#0E2B3D":"#E7F0F6", color:isDark?"#A6C7DC":"#11496A", padding:"7px 10px", fontSize:11, fontWeight:600, cursor:"pointer", textAlign:"left", lineHeight:1.35 }}>{s}</button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
            {loading && (
              <div style={{ display:"flex", gap:8, marginBottom:16 }}>
                <div style={{ width:32, height:32, borderRadius:999, padding:1.5, background:"conic-gradient(from 180deg at 50% 50%, #11496A, #44B97B, #3D8AB5, #11496A)" }}>
                  <div style={{ width:"100%", height:"100%", borderRadius:999, overflow:"hidden", background:isDark?"#0E2B3D":"#E7F0F6" }}><KairosMark size={29} /></div>
                </div>
                <div style={{ borderRadius:"16px 16px 16px 4px", padding:"12px 16px", background:isDark?"#0F172A":shell.soft, border:`1px solid ${shell.border}`, display:"flex", gap:6, alignItems:"center" }} aria-label="Kairos is typing">
                  {[0,1,2].map((i) => <span key={i} style={{ width:8, height:8, borderRadius:999, background:"linear-gradient(135deg,#11496A,#44B97B)", display:"inline-block", animation:`ztTypingWave 1.1s ease-in-out ${i*0.16}s infinite` }} />)}
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <div style={{ borderTop:`1px solid ${shell.border}`, padding:"10px 12px 8px", background:isDark?"#1A1F2E":"#fff" }}>
            <div className="zt-composer-shell" style={{ display:"flex", alignItems:"flex-end", gap:8, borderRadius:16, border:`1px solid ${shell.border}`, background:isDark?"#0F172A":"#F8FAFC", padding:"8px 12px" }}>
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => { voice.cancelListening(); setInput(e.target.value); }}
                onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); void send(); } }}
                placeholder={voice.listening ? (voice.micReady ? "Speak now..." : "One moment...") : "Ask Kairos anything..."}
                aria-label="Message Kairos"
                maxLength={MAX_MESSAGE_CHARS}
                rows={1}
                disabled={loading}
                style={{ flex:1, resize:"none", border:"none", outline:"none", background:"transparent", fontSize:14, lineHeight:1.6, color:shell.text, minHeight:20, maxHeight:130, padding:"6px 0", scrollbarWidth:"none" }}
              />
              {voice.canListen && (
                <button type="button" onClick={handleMic} disabled={loading} aria-pressed={voice.listening} aria-label={voice.listening ? "Stop listening" : "Speak your question"} title={voice.listening ? "Stop listening" : "Speak your question"} className={`zt-mic-btn${isDark ? " zt-mic-dark" : ""}`} style={{ width:36, height:36, border:"none", display:"flex", alignItems:"center", justifyContent:"center", flex:"0 0 auto" }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4M8 22h8"/></svg>
                </button>
              )}
              {loading ? (
                <button type="button" onClick={() => { abortRef.current?.abort(); setLoading(false); }} aria-label="Stop" className="zt-send-btn" style={{ width:36, height:36, borderRadius:12, border:"none", display:"flex", alignItems:"center", justifyContent:"center", flex:"0 0 auto", cursor:"pointer" }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="1.5"/></svg>
                </button>
              ) : (
                <button type="button" onClick={() => void send()} disabled={!input.trim()} aria-label="Send message" className="zt-send-btn" style={{ width:36, height:36, borderRadius:12, border:"none", display:"flex", alignItems:"center", justifyContent:"center", flex:"0 0 auto" }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 2 11 13"/><path d="m22 2-7 20-4-9-9-4 20-7Z"/></svg>
                </button>
              )}
            </div>
            {(voice.listening || voiceError) && (
              <p role="status" style={{ margin:"6px 4px 0", fontSize:11, lineHeight:1.4, color:shell.muted }}>
                {voice.listening ? `${voice.askingMic ? "Choose Allow in the browser's pop-up so Kairos can hear you." : voice.micReady ? "Listening… I'll send your question when you stop speaking." : "Starting the microphone…"} Your browser may use its own speech service to turn your voice into text and read answers aloud.` : voiceError}
              </p>
            )}
            <div style={{ marginTop:8, display:"flex", flexWrap:"wrap", alignItems:"center", justifyContent:"center", gap:"2px 6px", fontSize:10, lineHeight:1.4, color:shell.muted, textAlign:"center" }}>
              <span style={{ width:6, height:6, borderRadius:999, background:"#44B97B", display:"inline-block" }} />
              <span>Kairos is an AI assistant. Answers may be incomplete. Don&apos;t share passwords or personal details.</span>
            </div>
          </div>
        </div>
      )}

      <button type="button" onClick={() => { setMenuOpen(false); setIsOpen((p) => !p); }} aria-label={isOpen ? "Close ZoikoTime Assistant" : "Open ZoikoTime Assistant"} title="ZoikoTime Assistant" className={`zt-fab${isOpen ? " zt-fab-open" : ""}`} style={{ bottom:24, right:24, width:56, height:56, borderRadius:14, border:"none", cursor:"pointer", background: isOpen ? "#11496A" : "transparent", display:"flex", alignItems:"center", justifyContent:"center", padding:0, zIndex:8000 }}>
        {isOpen ? <CloseIcon /> : <KairosMark size={56} />}
      </button>
    </>
  );
}
