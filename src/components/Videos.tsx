"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Play, Calendar } from "lucide-react";
import { SectionWrapper } from "./SectionWrapper";
import { videos } from "@/data/videos";

function VideoCard({ video }: { video: (typeof videos)[number] }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="fig-card overflow-hidden flex flex-col"
    >
      {/* Lazy-load YouTube iframe — only renders when in viewport */}
      <div className="relative bg-[var(--bg-3)]" style={{ paddingBottom: "56.25%" }}>
        {!loaded ? (
          <button
            className="absolute inset-0 flex flex-col items-center justify-center gap-3 group"
            onClick={() => setLoaded(true)}
            aria-label={`Play: ${video.title}`}
          >
            <div className="relative">
              <div className="w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-colors" style={{ background: "var(--fig-purple)" }}>
                <Play size={22} className="text-white ml-0.5" fill="white" />
              </div>
            </div>
            <span className="text-xs font-mono text-[var(--fg-2)] px-4 text-center">
              Click to load video
            </span>
          </button>
        ) : (
          <iframe
            src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 w-full h-full"
          />
        )}
      </div>

      <div className="p-5 flex flex-col flex-1">
        <div className="flex flex-wrap gap-1.5 mb-2.5">
          {video.tags?.map((tag) => (
            <span key={tag} className="chip-default text-[10px]">{tag}</span>
          ))}
        </div>
        <h3 className="font-semibold text-sm text-[var(--fg)] leading-snug mb-2 flex-1">
          {video.title}
        </h3>
        <p className="text-xs text-[var(--fg-2)] leading-relaxed mb-4 line-clamp-2">
          {video.description}
        </p>
        <div className="flex items-center gap-1.5 text-xs text-[var(--fg-2)] font-mono mt-auto">
          <Calendar size={10} />
          {new Date(video.date).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })}
        </div>
      </div>
    </motion.article>
  );
}

export function Videos() {
  return (
    <SectionWrapper id="videos" tinted index={5}>
      <div className="section-divider" />
      <h2 className="section-heading mb-2">Talks & Videos</h2>
      <p className="section-sub mb-12">Design walkthroughs, research process breakdowns, and critique sessions.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {videos.map((v) => (
          <VideoCard key={v.id} video={v} />
        ))}
      </div>
    </SectionWrapper>
  );
}
