"use client";

import Script from "next/script";
import { motion } from "framer-motion";

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace JSX {
    interface IntrinsicElements {
      "elevenlabs-convai": React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement> & { "agent-id"?: string },
        HTMLElement
      >;
    }
  }
}

const AGENT_ID = process.env.NEXT_PUBLIC_ELEVENLABS_AGENT_ID ?? "";

export function VoiceAgent() {
  return (
    <>
      <Script
        src="https://unpkg.com/@elevenlabs/convai-widget-embed"
        strategy="afterInteractive"
      />

      <motion.div
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.55, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col items-center justify-center h-full"
      >
        <div
          className="relative rounded-2xl p-px w-full max-w-[340px]"
          style={{
            background:
              "linear-gradient(135deg, rgba(151,71,255,0.35) 0%, rgba(13,153,255,0.2) 50%, rgba(236,72,153,0.2) 100%)",
          }}
        >
          <div
            className="rounded-[calc(1rem-1px)] p-6 flex flex-col items-center gap-4"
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
              <span
                className="text-[12px] font-medium"
                style={{ color: "var(--fg-2)" }}
              >
                Ask me anything
              </span>
            </div>

            {/* ElevenLabs ConvAI widget */}
            <elevenlabs-convai agent-id={AGENT_ID} />
          </div>
        </div>
      </motion.div>
    </>
  );
}
