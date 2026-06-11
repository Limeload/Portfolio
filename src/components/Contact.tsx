"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Send, CheckCircle, AlertCircle, ExternalLink, Code2, Layers, BookOpen } from "lucide-react";
import { SectionWrapper } from "./SectionWrapper";

const SOCIAL_LINKS = [
  { href: "https://github.com/Limeload", icon: Code2, label: "GitHub", handle: "Limeload" },
  { href: "https://linkedin.com/in/shraddharaom", icon: Layers, label: "LinkedIn", handle: "shraddharaom" },
  { href: "https://medium.com/@shraddharao_", icon: BookOpen, label: "Medium", handle: "@shraddharao_" },
  { href: "https://twitter.com/LameSource", icon: ExternalLink, label: "X / Twitter", handle: "@LameSource" },
  { href: "https://youtube.com/@livedthroughbooks", icon: ExternalLink, label: "YouTube", handle: "@livedthroughbooks" },
];

type FormState = "idle" | "submitting" | "success" | "error";

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Partial<typeof form>>({});
  const [state, setState] = useState<FormState>("idle");

  function validate() {
    const e: Partial<typeof form> = {};
    if (!form.name.trim()) e.name = "Name is required.";
    if (!form.email.trim()) e.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter a valid email.";
    if (!form.message.trim()) e.message = "Message is required.";
    return e;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setState("submitting");

    try {
      // Replace FORMSPREE_ID with your actual Formspree form ID
      const res = await fetch("https://formspree.io/f/FORMSPREE_ID", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setState("success");
        setForm({ name: "", email: "", message: "" });
      } else {
        setState("error");
      }
    } catch {
      setState("error");
    }
  }

  return (
    <>
      <SectionWrapper id="contact" index={11}>
        <div className="section-divider" />
        <h2 className="section-heading mb-2">Let&apos;s Talk</h2>
        <p className="section-sub mb-16">
          Open to new roles, collaborations, and interesting problems. I respond within 24 hours.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h3 className="text-lg font-bold text-[var(--fg)] mb-6">Find me online</h3>
            <ul className="space-y-3">
              {SOCIAL_LINKS.map(({ href, icon: Icon, label, handle }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-3.5 rounded-xl border border-[var(--border)] hover:border-[var(--fig-purple)]/50 bg-[var(--bg-2)] hover:bg-[var(--fig-purple-t)] transition-all group"
                  >
                    <div className="w-9 h-9 rounded-lg bg-[var(--fig-purple-t)] flex items-center justify-center group-hover:bg-[var(--fig-purple-t)] transition-colors">
                      <Icon size={16} className="text-[var(--fig-purple)]" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-[var(--fg)]">{label}</p>
                      <p className="text-xs text-[var(--fg-2)] font-mono">{handle}</p>
                    </div>
                    <ExternalLink size={13} className="text-[var(--fg-2)] group-hover:text-[var(--fig-purple)] transition-colors" />
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-8 p-5 card">
              <p className="text-sm text-[var(--fg-2)] mb-2">Direct contact</p>
              <a
                href="mailto:raoshraddham@gmail.com"
                className="text-[var(--fig-purple)] font-mono text-sm hover:underline flex items-center gap-2"
              >
                <Mail size={14} />
                raoshraddham@gmail.com
              </a>
              <p className="mt-2 text-[var(--fg-2)] font-mono text-sm">+1 (815) 333-6718</p>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold text-[var(--fg)] mb-6">Send a message</h3>

            {state === "success" ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="fig-panel p-8 text-center"
              >
                <CheckCircle size={40} className="text-emerald-400 mx-auto mb-4" />
                <h4 className="font-bold text-[var(--fg)] mb-2">Message sent!</h4>
                <p className="text-sm text-[var(--fg-2)]">
                  Thanks for reaching out. I&apos;ll get back to you within 24 hours.
                </p>
                <button onClick={() => setState("idle")} className="mt-6 btn-outline text-sm">
                  Send another
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-[var(--fg)] mb-1.5">
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder="Your name"
                    className={`w-full px-4 py-2.5 rounded-lg text-sm bg-[var(--bg-2)] border transition-colors outline-none
                      focus:border-[var(--fig-purple)] focus:ring-1 focus:ring-[var(--fig-purple)]/30 placeholder:text-[var(--fg-2)]
                      ${errors.name ? "border-red-500" : "border-[var(--border)]"}`}
                    aria-describedby={errors.name ? "name-error" : undefined}
                  />
                  {errors.name && (
                    <p id="name-error" className="mt-1 text-xs text-red-400">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-[var(--fg)] mb-1.5">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    placeholder="you@example.com"
                    className={`w-full px-4 py-2.5 rounded-lg text-sm bg-[var(--bg-2)] border transition-colors outline-none
                      focus:border-[var(--fig-purple)] focus:ring-1 focus:ring-[var(--fig-purple)]/30 placeholder:text-[var(--fg-2)]
                      ${errors.email ? "border-red-500" : "border-[var(--border)]"}`}
                    aria-describedby={errors.email ? "email-error" : undefined}
                  />
                  {errors.email && (
                    <p id="email-error" className="mt-1 text-xs text-red-400">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-[var(--fg)] mb-1.5">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                    placeholder="Tell me about the project, role, or idea..."
                    className={`w-full px-4 py-2.5 rounded-lg text-sm bg-[var(--bg-2)] border transition-colors outline-none resize-none
                      focus:border-[var(--fig-purple)] focus:ring-1 focus:ring-[var(--fig-purple)]/30 placeholder:text-[var(--fg-2)]
                      ${errors.message ? "border-red-500" : "border-[var(--border)]"}`}
                    aria-describedby={errors.message ? "message-error" : undefined}
                  />
                  {errors.message && (
                    <p id="message-error" className="mt-1 text-xs text-red-400">{errors.message}</p>
                  )}
                </div>

                {state === "error" && (
                  <div className="flex items-center gap-2 text-sm text-red-400 p-3 rounded-lg bg-red-500/10 border border-red-500/20">
                    <AlertCircle size={14} />
                    Something went wrong. Try emailing directly at raoshraddham@gmail.com
                  </div>
                )}

                <button
                  type="submit"
                  disabled={state === "submitting"}
                  className="btn-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  <Send size={14} />
                  {state === "submitting" ? "Sending..." : "Send Message"}
                </button>
              </form>
            )}
          </div>
        </div>
      </SectionWrapper>

      <footer className="border-t border-[var(--border)] py-8 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--fg-2)] font-mono">
          <p>&copy; {new Date().getFullYear()} Manikonda Shraddha Rao. Built with Next.js + Tailwind.</p>
          <p className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Open to new opportunities
          </p>
        </div>
      </footer>
    </>
  );
}
