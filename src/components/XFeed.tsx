"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Heart, Repeat2, MessageSquare } from "lucide-react";
import { SectionWrapper } from "./SectionWrapper";
import { tweets, xHandle } from "@/data/tweets";

function EmbeddedTimeline() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://platform.twitter.com/widgets.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  return (
    <div ref={ref} className="w-full">
      <a
        className="twitter-timeline"
        data-theme="dark"
        data-height="500"
        data-chrome="noheader nofooter noborders"
        href={`https://twitter.com/${xHandle.replace("@", "")}`}
        aria-label={`${xHandle} Twitter timeline`}
      >
        Loading tweets...
      </a>
    </div>
  );
}

function StaticTweetCard({ tweet }: { tweet: (typeof tweets)[number] }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="fig-panel p-5 flex flex-col gap-3"
    >
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-full bg-[var(--fig-purple-t)] flex items-center justify-center">
          <MessageSquare size={14} style={{ color: "var(--fig-purple)" }} />
        </div>
        <div>
          <p className="font-semibold text-sm text-[var(--fg)]">Shraddha Rao</p>
          <p className="text-xs text-[var(--fg-2)] font-mono">{xHandle}</p>
        </div>
      </div>

      <p className="text-sm text-[var(--fg)] leading-relaxed">{tweet.text}</p>

      <div className="flex items-center gap-4 text-xs text-[var(--fg-2)] pt-1">
        <span>
          {new Date(tweet.date).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })}
        </span>
        {tweet.likes !== undefined && (
          <span className="flex items-center gap-1">
            <Heart size={11} /> {tweet.likes}
          </span>
        )}
        {tweet.retweets !== undefined && (
          <span className="flex items-center gap-1">
            <Repeat2 size={11} /> {tweet.retweets}
          </span>
        )}
      </div>
    </motion.div>
  );
}

export function XFeed() {
  return (
    <SectionWrapper id="twitter" tinted index={10}>
      <div className="section-divider" />
      <h2 className="section-heading mb-2">X / Twitter</h2>
      <p className="section-sub mb-8">
        Thoughts on AI, engineering, and building in public.{" "}
        <a
          href={`https://twitter.com/${xHandle.replace("@", "")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:underline font-mono" style={{ color: "var(--fig-purple)" }}
        >
          {xHandle}
        </a>
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="fig-panel p-4 overflow-hidden">
          <EmbeddedTimeline />
        </div>

        <div className="flex flex-col gap-4">
          {tweets.map((tweet) => (
            <StaticTweetCard key={tweet.id} tweet={tweet} />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
