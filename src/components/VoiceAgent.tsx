"use client"

import { useCallback, useState } from "react"
import {
  ConversationProvider,
  useConversationControls,
  useConversationStatus,
} from "@elevenlabs/react"
import { AnimatePresence, motion } from "framer-motion"
import { Loader2, Phone, PhoneOff } from "lucide-react"
import { Orb } from "@/components/ui/orb"

const AGENT_ID = process.env.NEXT_PUBLIC_ELEVENLABS_AGENT_ID

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] as const },
  }),
}

export function VoiceAgent() {
  return (
    <ConversationProvider>
      <VoiceAgentInner />
    </ConversationProvider>
  )
}

function VoiceAgentInner() {
  const { status } = useConversationStatus()
  const { startSession, endSession, getInputVolume, getOutputVolume } =
    useConversationControls()
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const startConversation = useCallback(async () => {
    try {
      setErrorMessage(null)
      await navigator.mediaDevices.getUserMedia({ audio: true })
      startSession({ agentId: AGENT_ID, connectionType: "webrtc" })
    } catch (error) {
      if (error instanceof DOMException && error.name === "NotAllowedError") {
        setErrorMessage("Enable microphone access in your browser to continue.")
      }
    }
  }, [startSession])

  const handleCall = useCallback(() => {
    if (status === "disconnected" || status === "error") startConversation()
    else if (status === "connected") endSession()
  }, [status, startConversation, endSession])

  const isConnected = status === "connected"
  const isConnecting = status === "connecting"

  const scaledInput = useCallback(() => {
    try { return Math.min(1, Math.pow(getInputVolume() ?? 0, 0.5) * 2.5) }
    catch { return 0 }
  }, [getInputVolume])

  const scaledOutput = useCallback(() => {
    try { return Math.min(1, Math.pow(getOutputVolume() ?? 0, 0.5) * 2.5) }
    catch { return 0 }
  }, [getOutputVolume])

  return (
    <motion.div
      custom={0.45}
      initial="hidden"
      animate="visible"
      variants={fadeUp}
      className="flex flex-col items-center justify-center h-full"
    >
      {/* Gradient border wrapper — matches original VoiceAgent card style */}
      <div
        className="relative rounded-2xl p-px w-full max-w-[340px]"
        style={{
          background:
            "linear-gradient(135deg, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0.06) 50%, rgba(0,0,0,0.10) 100%)",
        }}
      >
        <div
          className="rounded-[calc(1rem-1px)] p-6 flex flex-col items-center gap-5 fig-panel"
        >


          {/* Name + status */}
          <div className="flex flex-col items-center gap-1.5 text-center">
            <p className="text-[14px] font-semibold text-[var(--fg)]"> <span className="text-[11px] font-mono px-2.5 py-1 rounded border border-[var(--border)] bg-[var(--bg-2)] text-[var(--fg-3)]">
              Shraddha
            </span>  <span className="text-[12px] text-[var(--fg-2)]">
              (Talk to my AI twin)
            </span></p>

            <AnimatePresence mode="wait">
              {errorMessage ? (
                <motion.p
                  key="error"
                  initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }}
                  className="text-[12px] text-red-500 font-mono"
                >
                  {errorMessage}
                </motion.p>
              ) : isConnected ? (
                <motion.div
                  key="connected"
                  initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }}
                  className="flex items-center gap-1.5"
                >
                  <span className="status-dot" />
                  <span className="text-[11px] font-mono text-[var(--fg-2)]">connected</span>
                </motion.div>
              ) : isConnecting ? (
                <motion.p
                  key="connecting"
                  initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }}
                  className="text-[11px] font-mono text-[var(--fg-3)] animate-pulse"
                >
                  connecting…
                </motion.p>
              ) : (
                <motion.p
                  key="idle"
                  initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }}
                  className="text-[12px] font-mono text-[var(--fg-3)]"
                >
                  Tap to start voice chat
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          {/* Call button */}
          <button
            onClick={handleCall}
            disabled={isConnecting}
            aria-label={isConnected ? "End call" : "Start call"}
            className={`
              h-11 w-11 rounded-full flex items-center justify-center transition-all duration-200
              disabled:opacity-50 disabled:cursor-not-allowed
              ${isConnected
                ? "btn-ghost"
                : "btn-primary !p-0"
              }
            `}
          >
            <AnimatePresence mode="wait">
              {isConnecting ? (
                <motion.span key="spin" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <Loader2 size={18} className="animate-spin" />
                </motion.span>
              ) : isConnected ? (
                <motion.span key="end" initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.7 }}>
                  <PhoneOff size={18} />
                </motion.span>
              ) : (
                <motion.span key="start" initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.7 }}>
                  <Phone size={18} />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>
    </motion.div>
  )
}
