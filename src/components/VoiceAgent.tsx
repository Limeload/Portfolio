"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mic, MicOff, Volume2, Loader2 } from "lucide-react";

type AgentState = "idle" | "listening" | "thinking" | "speaking";

const FAQ: Record<string, string> = {
  experience:
    "I have 5+ years of experience building full-stack AI and ML systems, including LLM applications, AI agents, and production pipelines at companies like Uptake and Tempus.",
  skills:
    "My core stack is Python, TypeScript, Next.js, FastAPI, and React. I work extensively with GPT-4o, Gemini, Llama, LangChain, and deploy on AWS and GCP with Docker.",
  projects:
    "Some highlights: an AI-powered clinical trial matcher, a multi-modal document intelligence system, and a real-time anomaly detection platform for industrial IoT data.",
  location:
    "I'm based in Chicago, Illinois and open to work. I don't need sponsorship.",
  contact:
    "You can reach me at raoshraddham at gmail dot com, or connect on LinkedIn at linkedin.com/in/shraddharaom.",
  education:
    "I have a Master's degree in Computer Science and a background in both software engineering and data science.",
  availability:
    "I'm actively looking for full-stack or AI/ML engineering roles. I'm open to remote, hybrid, or on-site positions.",
};

function matchAnswer(transcript: string): string {
  const t = transcript.toLowerCase();
  if (t.match(/skill|tech|stack|language|framework|tool/))
    return FAQ.skills;
  if (t.match(/project|build|work on|built/))
    return FAQ.projects;
  if (t.match(/experience|year|background|history/))
    return FAQ.experience;
  if (t.match(/location|where|city|based|live/))
    return FAQ.location;
  if (t.match(/contact|email|reach|connect/))
    return FAQ.contact;
  if (t.match(/education|degree|school|university|study/))
    return FAQ.education;
  if (t.match(/available|hiring|open|looking|job|role/))
    return FAQ.availability;
  return "Great question! I'd suggest checking Shraddha's resume or reaching out via email at raoshraddham at gmail dot com for more details.";
}

const SUGGESTIONS = [
  "What's your tech stack?",
  "Tell me about your projects",
  "Are you available?",
];

export function VoiceAgent() {
  const [state, setState] = useState<AgentState>("idle");
  const [transcript, setTranscript] = useState("");
  const [response, setResponse] = useState("");
  const [supported, setSupported] = useState(true);

  const recognitionRef = useRef<{ start(): void; stop(): void } | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    type SR = {
      new(): {
        continuous: boolean;
        interimResults: boolean;
        lang: string;
        onresult: ((e: { results: { [n: number]: { [n: number]: { transcript: string } } } }) => void) | null;
        onerror: (() => void) | null;
        onend: (() => void) | null;
        start(): void;
        stop(): void;
      };
    };
    const SRClass =
      (window as unknown as { SpeechRecognition?: SR }).SpeechRecognition ??
      (window as unknown as { webkitSpeechRecognition?: SR }).webkitSpeechRecognition;
    if (!SRClass) {
      setSupported(false);
      return;
    }
    const rec = new SRClass();
    rec.continuous = false;
    rec.interimResults = false;
    rec.lang = "en-US";

    rec.onresult = (e) => {
      const text = e.results[0][0].transcript;
      setTranscript(text);
      setState("thinking");
      setTimeout(() => speak(matchAnswer(text)), 600);
    };
    rec.onerror = () => setState("idle");
    rec.onend = () => {
      if (state === "listening") setState("idle");
    };
    recognitionRef.current = rec;
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const speak = useCallback(async (text: string) => {
    audioRef.current?.pause();
    setResponse(text);
    setState("speaking");

    try {
      const res = await fetch("/api/speak", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });

      if (!res.ok) throw new Error("ElevenLabs request failed");

      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const audio = new Audio(url);
      audioRef.current = audio;
      audio.onended = () => {
        URL.revokeObjectURL(url);
        setState("idle");
      };
      audio.onerror = () => setState("idle");
      audio.play();
    } catch {
      setState("idle");
    }
  }, []);

  const handleMic = () => {
    if (state === "speaking") {
      audioRef.current?.pause();
      audioRef.current = null;
      setState("idle");
      return;
    }
    if (state === "listening") {
      recognitionRef.current?.stop();
      setState("idle");
      return;
    }
    if (!supported) return;
    setTranscript("");
    setResponse("");
    setState("listening");
    try {
      recognitionRef.current?.start();
    } catch {
      setState("idle");
    }
  };

  const handleSuggestion = (q: string) => {
    setTranscript(q);
    setState("thinking");
    setTimeout(() => speak(matchAnswer(q)), 400);
  };

  const isActive = state !== "idle";

  return (
    <motion.div
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.55, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col items-center justify-center h-full"
    >
      {/* Card */}
      <div
        className="relative rounded-2xl p-px w-full max-w-[340px]"
        style={{
          background: "linear-gradient(135deg, rgba(151,71,255,0.35) 0%, rgba(13,153,255,0.2) 50%, rgba(236,72,153,0.2) 100%)",
        }}
      >
        <div
          className="rounded-[calc(1rem-1px)] p-6 flex flex-col items-center gap-5"
          style={{ background: "var(--bg-2)" }}
        >
          {/* Label */}
          <div className="flex items-center gap-2">
            <span
              className="text-[11px] font-mono px-2 py-0.5 rounded border"
              style={{
                color: "var(--fig-purple)",
                borderColor: "rgba(151,71,255,0.3)",
                background: "rgba(151,71,255,0.08)",
              }}
            >
              AI Agent
            </span>
            <span className="text-[12px] font-medium" style={{ color: "var(--fg-2)" }}>
              Ask me anything
            </span>
          </div>

          {/* Mic button */}
          <div className="relative flex items-center justify-center">
            {/* Pulse rings when active */}
            {isActive && (
              <>
                <motion.div
                  className="absolute rounded-full"
                  style={{
                    width: 96,
                    height: 96,
                    background: state === "listening"
                      ? "rgba(151,71,255,0.12)"
                      : state === "speaking"
                      ? "rgba(13,153,255,0.12)"
                      : "rgba(236,72,153,0.1)",
                  }}
                  animate={{ scale: [1, 1.4, 1], opacity: [0.8, 0, 0.8] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div
                  className="absolute rounded-full"
                  style={{
                    width: 80,
                    height: 80,
                    background: state === "listening"
                      ? "rgba(151,71,255,0.15)"
                      : state === "speaking"
                      ? "rgba(13,153,255,0.15)"
                      : "rgba(236,72,153,0.12)",
                  }}
                  animate={{ scale: [1, 1.25, 1], opacity: [0.9, 0.2, 0.9] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
                />
              </>
            )}
            <motion.button
              onClick={handleMic}
              disabled={state === "thinking" || !supported}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
              className="relative z-10 w-16 h-16 rounded-full flex items-center justify-center cursor-pointer disabled:cursor-not-allowed transition-all"
              style={{
                background:
                  state === "listening"
                    ? "linear-gradient(135deg, #9747ff, #7c3aed)"
                    : state === "speaking"
                    ? "linear-gradient(135deg, #0d99ff, #2563eb)"
                    : state === "thinking"
                    ? "linear-gradient(135deg, #ec4899, #be185d)"
                    : "linear-gradient(135deg, rgba(151,71,255,0.2), rgba(13,153,255,0.15))",
                border: isActive
                  ? "none"
                  : "1px solid rgba(151,71,255,0.35)",
                boxShadow: isActive
                  ? state === "listening"
                    ? "0 0 32px rgba(151,71,255,0.4)"
                    : state === "speaking"
                    ? "0 0 32px rgba(13,153,255,0.4)"
                    : "0 0 24px rgba(236,72,153,0.35)"
                  : "none",
              }}
              aria-label={state === "listening" ? "Stop listening" : "Start voice agent"}
            >
              {state === "thinking" ? (
                <Loader2 size={22} className="text-white animate-spin" />
              ) : state === "speaking" ? (
                <Volume2 size={22} className="text-white" />
              ) : state === "listening" ? (
                <Mic size={22} className="text-white" />
              ) : (
                <MicOff
                  size={20}
                  style={{ color: supported ? "var(--fg-2)" : "var(--fg-3)" }}
                />
              )}
            </motion.button>
          </div>

          {/* Status */}
          <p
            className="text-[11px] font-mono text-center"
            style={{ color: "var(--fg-3)" }}
          >
            {!supported
              ? "Voice not supported in this browser"
              : state === "idle"
              ? "Click the mic to ask a question"
              : state === "listening"
              ? "Listening… speak now"
              : state === "thinking"
              ? "Thinking…"
              : "Speaking…"}
          </p>

          {/* Transcript / Response */}
          <AnimatePresence mode="wait">
            {(transcript || response) && (
              <motion.div
                key={transcript + response}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="w-full rounded-xl p-3 text-[12px] leading-relaxed space-y-2"
                style={{
                  background: "var(--bg)",
                  border: "1px solid var(--border)",
                }}
              >
                {transcript && (
                  <p style={{ color: "var(--fg-2)" }}>
                    <span className="font-mono text-[10px] mr-1" style={{ color: "var(--fig-purple)" }}>
                      YOU
                    </span>
                    {transcript}
                  </p>
                )}
                {response && (
                  <p style={{ color: "var(--fg)" }}>
                    <span className="font-mono text-[10px] mr-1" style={{ color: "#0d99ff" }}>
                      AI
                    </span>
                    {response}
                  </p>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Suggestion chips */}
          {state === "idle" && !response && (
            <div className="flex flex-wrap gap-1.5 justify-center">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => handleSuggestion(s)}
                  className="text-[10px] font-mono px-2 py-1 rounded-md transition-all"
                  style={{
                    color: "var(--fg-3)",
                    border: "1px solid var(--border)",
                    background: "transparent",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.color = "var(--fg)";
                    (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(151,71,255,0.4)";
                    (e.currentTarget as HTMLButtonElement).style.background = "rgba(151,71,255,0.07)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.color = "var(--fg-3)";
                    (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--border)";
                    (e.currentTarget as HTMLButtonElement).style.background = "transparent";
                  }}
                >
                  {s}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
