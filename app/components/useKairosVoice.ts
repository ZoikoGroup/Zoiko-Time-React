import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";

// Voice for the Kairos chat, using the browser's own speech features (no API
// key). The caller gets the words as they are heard, then the full
// question once the user stops speaking. Some browsers, Chrome included, send the audio to their own speech service.

type Recognition = {
  lang: string;
  interimResults: boolean;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }> }) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onaudiostart: (() => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
  abort(): void;
};

declare global {
  interface Window {
    SpeechRecognition?: new () => Recognition;
    webkitSpeechRecognition?: new () => Recognition;
  }
}

const getRecognition = () => window.SpeechRecognition || window.webkitSpeechRecognition;
const noSubscribe = () => () => {};
const speechLang = () => (navigator.language?.toLowerCase().startsWith("en") ? navigator.language : "en-US");

const MIC_ERRORS: Record<string, string> = {
  "not-allowed": "The microphone is blocked for this site. Click the icon to the left of the web address, turn Microphone on, then click the mic again. If you don't see that option, open this page in Chrome or Edge.",
  dismissed: "Kairos needs your microphone to hear you. Click the mic again, then choose Allow.",
  insecure: "The microphone only works on a secure (https) page. Please type your question.",
  busy: "The microphone couldn't be opened. Close other apps that are using it, then try again.",
  "service-not-allowed": "Voice typing isn't available in this browser. Please type your question.",
  "audio-capture": "No microphone was found. Check that one is connected.",
  "no-speech": "I didn't hear anything. Please try again.",
  network: "Voice typing couldn't connect. Please type your question.",
};

// Built from a string because \p{...} literals need a newer TypeScript target.
const EMOJI = new RegExp("\\p{Extended_Pictographic}|\\p{Emoji_Modifier}|\\u200D|\\uFE0F|\\u20E3", "gu");

/** The reply as it should be read aloud: no markdown, emoji or raw web addresses. */
export function toSpeech(text: string): string {
  return text
    .replace(/\[([^\]\n]+)\]\([^)\s]+\)/g, "$1")
    .replace(/https?:\/\/(?:www\.)?([^\s)]+)/g, (_, url: string) => url.replace(/\/$/, ""))
    .replace(EMOJI, "")
    .replace(/\*+/g, "")
    .replace(/\s*→\s*/g, ", then ")
    .replace(/\s+[—–]\s+/g, ", ")
    .split("\n")
    .map((line) => line.replace(/^\s*(?:[-•]|#{1,4})\s+/, "").replace(/^\s*(\d{1,2})[.)]\s+/, "$1, ").trim())
    .filter(Boolean)
    .map((line) => (/[.!?:,;]$/.test(line) ? line : `${line}.`))
    .join(" ");
}

/**
 * Short pieces, because Chrome can cut off one long utterance part-way. The
 * first sentence stays on its own: the shorter it is, the sooner it is heard.
 */
export function speechChunks(text: string): string[] {
  const chunks: string[] = [];
  for (const sentence of toSpeech(text).replace(/([.!?:])\s+/g, "$1\n").split("\n")) {
    const last = chunks.length - 1;
    if (last >= 1 && chunks[last].length + sentence.length < 180) chunks[last] += ` ${sentence}`;
    else if (sentence) chunks.push(sentence);
  }
  return chunks;
}

// Browsers don't say whether a voice is female, so go by the known names.
const FEMALE_VOICE =
  /\b(female|zira|jenny|aria|ava|emma|michelle|samantha|victoria|allison|susan|hazel|libby|sonia|karen|moira|tessa|fiona|kate|serena|heera|neerja|veena|google us english)\b/i;

// Natural-sounding voices, much clearer than the older ones built into Windows.
const CLEAR_VOICE = /natural|google|enhanced|premium/i;

/** An English female voice: the clearest first, then installed ones, then US English. */
export function pickFemaleVoice(voices: SpeechSynthesisVoice[]) {
  const rank = (v: SpeechSynthesisVoice) => (CLEAR_VOICE.test(v.name) ? 0 : 4) + (v.localService ? 0 : 2) + (/^en[-_]us/i.test(v.lang) ? 0 : 1);
  return voices
    .filter((v) => /^en/i.test(v.lang) && FEMALE_VOICE.test(v.name))
    .sort((a, b) => rank(a) - rank(b))[0];
}

// Use an installed voice if an online one hasn't started by now.
const VOICE_START_MS = 3000;

// "granted", "denied" or "prompt"; undefined where the browser can't say.
async function micPermission() {
  try {
    return (await navigator.permissions.query({ name: "microphone" as PermissionName })).state;
  } catch {
    return undefined;
  }
}

/** Show the browser's own permission pop-up. Returns a MIC_ERRORS key if there's no access. */
async function requestMic() {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    stream.getTracks().forEach((track) => track.stop());
    return "";
  } catch (error) {
    const name = error instanceof DOMException ? error.name : "";
    if (name === "NotFoundError") return "audio-capture";
    if (name !== "NotAllowedError") return "busy";
    return (await micPermission()) === "denied" ? "not-allowed" : "dismissed";
  }
}

// Send this long after the last word, without waiting for the browser's own
// slower end-of-speech detection. Much shorter would cut people off mid-sentence.
const SILENCE_MS = 700;

export function useKairosVoice() {
  const canListen = useSyncExternalStore(noSubscribe, () => Boolean(getRecognition()), () => false);
  const canSpeak = useSyncExternalStore(noSubscribe, () => "speechSynthesis" in window, () => false);
  const [listening, setListening] = useState(false);
  // True once the microphone is really recording.
  const [micReady, setMicReady] = useState(false);
  // True while the browser's permission pop-up is waiting for an answer.
  const [askingMic, setAskingMic] = useState(false);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const recRef = useRef<Recognition | null>(null);
  const startedRef = useRef(false);
  // Held here so the browser doesn't drop queued speech.
  const queueRef = useRef<SpeechSynthesisUtterance[]>([]);

  /** Stop the microphone and ignore anything it still returns. */
  const cancelListening = useCallback(() => {
    const rec = recRef.current;
    recRef.current = null;
    setListening(false);
    rec?.abort();
  }, []);

  const stopSpeaking = useCallback(() => {
    if (!queueRef.current.length) return;
    queueRef.current = [];
    setSpeakingId(null);
    window.speechSynthesis.cancel();
  }, []);

  const stopAll = useCallback(() => {
    cancelListening();
    stopSpeaking();
  }, [cancelListening, stopSpeaking]);

  useEffect(() => stopAll, [stopAll]);
  // Browsers load their voices on the first request, so ask before it's needed.
  useEffect(() => {
    window.speechSynthesis?.getVoices();
  }, []);

  const toggleListening = useCallback((onText: (text: string) => void, onError: (text: string) => void, onDone: (text: string) => void) => {
    if (recRef.current) {
      if (startedRef.current) recRef.current.stop(); // keeps the words heard so far
      else cancelListening();
      return;
    }
    const Recognition = getRecognition();
    if (!Recognition) return;
    if (window.isSecureContext === false) {
      onError(MIC_ERRORS.insecure);
      return;
    }
    stopSpeaking();
    const rec = new Recognition();
    rec.lang = speechLang();
    rec.interimResults = true;
    let heard = "";
    let failed = false;
    let silence: ReturnType<typeof setTimeout> | undefined;
    const finish = () => {
      clearTimeout(silence);
      if (recRef.current !== rec) return;
      recRef.current = null;
      setListening(false);
      if (failed) return;
      if (heard) onDone(heard);
      else onError(MIC_ERRORS["no-speech"]);
    };
    rec.onaudiostart = () => {
      if (recRef.current === rec) setMicReady(true);
    };
    rec.onresult = (event) => {
      if (recRef.current !== rec) return;
      heard = Array.from(event.results, (r) => r[0].transcript).join("").trim();
      onText(heard);
      clearTimeout(silence);
      if (!heard) return;
      const send = () => {
        if (recRef.current !== rec) return;
        finish();
        rec.abort();
      };
      if (Array.from(event.results).every((r) => r.isFinal)) send();
      else silence = setTimeout(send, SILENCE_MS);
    };
    rec.onerror = (event) => {
      if (recRef.current !== rec || event.error === "aborted") return;
      failed = true;
      onError(MIC_ERRORS[event.error] || "Voice typing stopped. Please try again.");
    };
    rec.onend = finish;
    recRef.current = rec;
    startedRef.current = false;
    setMicReady(false);
    setAskingMic(false);
    setListening(true);
    const refuse = (message: string) => {
      if (recRef.current !== rec) return;
      cancelListening();
      onError(message);
    };
    const begin = () => {
      if (recRef.current !== rec) return;
      startedRef.current = true;
      try {
        rec.start();
      } catch {
        refuse("Voice typing couldn't start. Please try again.");
      }
    };
    const askThenBegin = async () => {
      const permission = await micPermission();
      if (recRef.current !== rec) return;
      if (permission === "denied") {
        refuse(MIC_ERRORS["not-allowed"]);
        return;
      }
      if (permission !== "granted") {
        setAskingMic(true);
        const problem = await requestMic();
        if (recRef.current !== rec) return;
        setAskingMic(false);
        if (problem) {
          refuse(MIC_ERRORS[problem]);
          return;
        }
      }
      begin();
    };
    if ("mediaDevices" in navigator) void askThenBegin();
    else begin();
  }, [cancelListening, stopSpeaking]);

  const speak = useCallback((id: string, text: string) => {
    stopAll();
    const chunks = speechChunks(text);
    if (!chunks.length) return;
    const voices = window.speechSynthesis.getVoices();
    const play = (from: number, voice?: SpeechSynthesisVoice) => {
      let startTimer: ReturnType<typeof setTimeout> | undefined;
      const queue = chunks.slice(from).map((chunk) => {
        const utterance = new SpeechSynthesisUtterance(chunk);
        utterance.lang = voice?.lang ?? speechLang();
        if (voice) utterance.voice = voice;
        return utterance;
      });
      const finish = () => {
        clearTimeout(startTimer);
        if (queueRef.current !== queue) return;
        queueRef.current = [];
        setSpeakingId(null);
      };
      // An online voice needs the internet; carry on with an installed one.
      const fail = (index: number) => {
        clearTimeout(startTimer);
        if (queueRef.current !== queue) return;
        if (!voice || voice.localService) {
          finish();
          return;
        }
        queueRef.current = [];
        window.speechSynthesis.cancel();
        play(from + index, pickFemaleVoice(voices.filter((v) => v.localService)));
      };
      queue.forEach((utterance, index) => { utterance.onerror = () => fail(index); });
      queue[0].onstart = () => clearTimeout(startTimer);
      queue[queue.length - 1].onend = finish;
      queueRef.current = queue;
      if (voice && !voice.localService) startTimer = setTimeout(() => fail(0), VOICE_START_MS);
      queue.forEach((utterance) => window.speechSynthesis.speak(utterance));
    };
    setSpeakingId(id);
    play(0, pickFemaleVoice(voices));
  }, [stopAll]);

  const toggleSpeaking = (id: string, text: string) => (speakingId === id ? stopSpeaking() : speak(id, text));

  return { canListen, canSpeak, listening, micReady, askingMic, speakingId, toggleListening, cancelListening, speak, toggleSpeaking, stopSpeaking, stopAll };
}
