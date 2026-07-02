"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Calendar, ChevronDown, ChevronUp, BookOpen } from "lucide-react";
import { SectionWrapper } from "./SectionWrapper";
import { publications } from "@/data/publications";

interface BlogPost {
  title: string;
  link: string;
  pubDate: string;
  thumbnail?: string;
  description: string;
  categories: string[];
}

interface BlogProps {
  posts: BlogPost[];
  substackPosts: BlogPost[];
}

function PublicationCard({ pub }: { pub: (typeof publications)[number] }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      layout
      className="fig-panel p-5"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="chip-blue text-[10px]">
              {pub.type}
            </span>
            <span className="font-mono text-xs text-[var(--fg-muted)]">{pub.year}</span>
          </div>
          <h4 className="font-semibold text-sm text-[var(--fg)] leading-snug">{pub.title}</h4>
          <p className="text-xs font-mono mt-1" style={{ color: "var(--fig-purple)" }}>{pub.venue}</p>
        </div>
        {pub.link && (
          <a
            href={pub.link}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 text-[var(--fg-muted)] hover:text-violet-400 transition-colors"
            aria-label="View publication"
          >
            <ExternalLink size={14} />
          </a>
        )}
      </div>

      {pub.abstract && (
        <>
          <button
            onClick={() => setExpanded((v) => !v)}
            className="mt-3 flex items-center gap-1 text-xs text-[var(--fg-2)] transition-colors font-mono hover:text-[var(--fig-purple)]"
            aria-expanded={expanded}
          >
            {expanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
            {expanded ? "Hide abstract" : "Show abstract"}
          </button>
          <AnimatePresence>
            {expanded && (
              <motion.p
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="text-xs text-[var(--fg-muted)] leading-relaxed mt-3 overflow-hidden"
              >
                {pub.abstract}
              </motion.p>
            )}
          </AnimatePresence>
        </>
      )}
    </motion.div>
  );
}

function PostGrid({ posts, emptyHref, emptyLabel }: { posts: BlogPost[]; emptyHref: string; emptyLabel: string }) {
  if (posts.length === 0) {
    return (
      <div className="fig-panel p-8 text-center">
        <p className="text-[var(--fg-2)] text-sm">No articles loaded.</p>
        <a
          href={emptyHref}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-1.5 text-sm hover:underline"
          style={{ color: "var(--fig-purple)" }}
        >
          {emptyLabel} <ExternalLink size={12} />
        </a>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {posts.map((post, i) => (
        <motion.a
          key={post.link}
          href={post.link}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.07 }}
          className="fig-card p-5 flex flex-col"
        >
          {post.thumbnail && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={post.thumbnail}
              alt={post.title}
              className="w-full h-36 object-cover rounded-lg mb-4"
              loading="lazy"
            />
          )}
          <div className="flex flex-wrap gap-1.5 mb-2">
            {post.categories.slice(0, 3).map((cat) => (
              <span key={cat} className="chip-default text-[10px]">{cat}</span>
            ))}
          </div>
          <h4 className="font-semibold text-sm text-[var(--fg)] transition-colors leading-snug mb-2 flex-1">
            {post.title}
          </h4>
          <p className="text-xs text-[var(--fg-muted)] leading-relaxed line-clamp-2 mb-4">
            {post.description.replace(/<[^>]*>/g, "")}
          </p>
          <div className="flex items-center gap-3 text-xs text-[var(--fg-muted)] font-mono mt-auto">
            <span className="flex items-center gap-1">
              <Calendar size={10} />
              {new Date(post.pubDate).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </span>
          </div>
        </motion.a>
      ))}
    </div>
  );
}

export function Blog({ posts, substackPosts }: BlogProps) {
  return (
    <SectionWrapper id="blog" tinted index={4}>
      <div className="section-divider" />
      <h2 className="section-heading mb-2">Blog & Publications</h2>
      <p className="section-sub mb-16">Writing on ML systems, LLMs, and engineering craft.</p>

      {/* Medium posts */}
      <div className="mb-16">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-xl font-bold text-[var(--fg)] flex items-center gap-2">
            <BookOpen size={18} style={{ color: "var(--fig-purple)" }} />
            Medium Articles
          </h3>
          <a
            href="https://medium.com/@shraddharao_"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm hover:underline font-mono flex items-center gap-1"
            style={{ color: "var(--fig-purple)" }}
          >
            View all <ExternalLink size={12} />
          </a>
        </div>
        <PostGrid posts={posts} emptyHref="https://medium.com/@shraddharao_" emptyLabel="Read on Medium" />
      </div>

      {/* Substack posts */}
      <div className="mb-16">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-xl font-bold text-[var(--fg)] flex items-center gap-2">
            <BookOpen size={18} style={{ color: "var(--fig-purple)" }} />
            Substack
          </h3>
          <a
            href="https://livedthebook.substack.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm hover:underline font-mono flex items-center gap-1"
            style={{ color: "var(--fig-purple)" }}
          >
            View all <ExternalLink size={12} />
          </a>
        </div>
        <PostGrid posts={substackPosts} emptyHref="https://livedthebook.substack.com" emptyLabel="Read on Substack" />
      </div>

      {/* Publications */}
      <div>
        <h3 className="text-xl font-bold text-[var(--fg)] mb-8">Publications</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {publications.map((pub) => (
            <PublicationCard key={pub.id} pub={pub} />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
