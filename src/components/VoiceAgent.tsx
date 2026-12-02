"use client"

import { useCallback, useState } from "react"
import {
  ConversationProvider,
  useConversationControls,
  useConversationStatus,
} from "@elevenlabs/react"
import { Loader2, Phone, PhoneOff } from "lucide-react"

const AGENT_ID = process.env.NEXT_PUBLIC_ELEVENLABS_AGENT_ID

export function VoiceAgent() {
  return (
    <ConversationProvider>
      <VoiceAgentInner />
    </ConversationProvider>
  )
}

function VoiceAgentInner() {
  const { status } = useConversationStatus()
  const { startSession, endSession } = useConversationControls()
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const startConversation = useCallback(async () => {
    try {
      setErrorMessage(null)
      await navigator.mediaDevices.getUserMedia({ audio: true })
      startSession({ agentId: AGENT_ID, connectionType: "webrtc" })
    } catch (error) {
      if (error instanceof DOMException && error.name === "NotAllowedError") {
        setErrorMessage("Allow microphone access to start.")
      }
    }
  }, [startSession])

  const handleCall = useCallback(() => {
    if (status === "disconnected" || status === "error") startConversation()
    else if (status === "connected") endSession()
  }, [status, startConversation, endSession])

  const isConnected  = status === "connected"
  const isConnecting = status === "connecting"

  return (
    <div
      className="relative rounded-2xl p-px w-full max-w-[340px]"
      style={{
        background: "linear-gradient(135deg, #FFE033 0%, #E8004D 35%, #00C8FF 65%, #9B00FF 100%)",
      }}
    >
      <div className="rounded-[calc(1rem-1px)] p-6 flex flex-col items-center gap-5 fig-panel">
        {/* Name + status */}
        <div className="flex flex-col items-center gap-1.5 text-center">
          <p className="text-[14px] font-semibold text-[var(--fg)]">
            <span
              className="text-[11px] font-black uppercase tracking-widest px-2.5 py-1 mr-1.5"
              style={{
                fontFamily: "var(--font-anton), Anton, sans-serif",
                background: "#FFE033",
                border: "1.5px solid #0A0A0A",
                borderRadius: "2px",
                boxShadow: "2px 2px 0 #0A0A0A",
              }}
            >
              Shraddha
            </span>
            <span className="text-[12px] text-[var(--fg-2)]">(Talk to my AI twin)</span>
          </p>

          <div className="text-[11px] font-mono text-[var(--fg-4)]">
            {errorMessage ? (
              <span style={{ color: "#E8004D" }}>{errorMessage}</span>
            ) : isConnected ? (
              <span className="flex items-center justify-center gap-1.5">
                <span className="status-dot" />
                <span className="text-[var(--fg-3)]">connected</span>
              </span>
            ) : isConnecting ? (
              <span className="animate-pulse">connecting…</span>
            ) : (
              <span>Tap to start voice chat</span>
            )}
          </div>
        </div>

        {/* Call button */}
        <button
          onClick={handleCall}
          disabled={isConnecting}
          aria-label={isConnected ? "End call" : "Start voice chat"}
          className={`h-11 w-11 rounded-full flex items-center justify-center transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed ${
            isConnected ? "btn-ghost" : "btn-primary !p-0"
          }`}
        >
          {isConnecting ? (
            <Loader2 size={18} className="animate-spin" />
          ) : isConnected ? (
            <PhoneOff size={18} />
          ) : (
            <Phone size={18} />
          )}
        </button>
      </div>
    </div>
  )
}
