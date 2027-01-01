"use client";
import { useState, type FormEvent } from "react";
import { Mail, MapPin, Send } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/shared/SocialIcons";
import { ExternalLink } from "@/components/shared/ExternalLink";
import { Section } from "@/components/shared/Section";
import { profile } from "@/data/profile";

const fieldClass =
  "mt-1.5 w-full border-2 border-(--border) bg-(--bg-elevated) px-3.5 py-2.5 text-sm text-(--fg) placeholder:text-(--fg-muted)/60 transition-colors focus:border-(--accent-2) focus:outline-none";

type FormState = "idle" | "sending" | "sent" | "error";

export function Contact() {
  const [status, setStatus] = useState("");
  const [state, setState] = useState<FormState>("idle");
  const { links } = profile;

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setState("sending");
    setStatus("Sending message…");

    try {
      const payload = Object.fromEntries(new FormData(form));
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as { message?: string };
      if (res.ok) {
        setState("sent");
        setStatus(data.message || "Message sent.");
        form.reset();
      } else {
        setState("error");
        setStatus(data.message || "Your message could not be sent.");
      }
    } catch {
      setState("error");
      setStatus("Could not reach the server. Please reach out directly via email.");
    }
  }

  return (
    <Section
      id="contact"
      eyebrow="Chapter 08 // Open Channel"
      title="Contact"
      subtitle="Interested in collaborating, discussing AI/software engineering roles, or connecting about open-source tooling? Drop a message."
    >
      <span
        aria-hidden
        className="pointer-events-none absolute right-6 top-14 hidden rotate-[-6deg] border-2 border-(--border-strong) bg-(--accent) px-3 py-0.5 font-display text-lg tracking-wider text-white shadow-[3px_3px_0_var(--accent-2)] md:inline-block"
      >
        THWACK!
      </span>
      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        {/* Form */}
        <form onSubmit={submit} className="comic-panel space-y-5 p-6 md:p-8" noValidate>
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block font-heading text-xs font-bold uppercase tracking-wider text-(--fg)">
              Name
              <input
                name="name"
                required
                minLength={2}
                maxLength={80}
                autoComplete="name"
                placeholder="Your name"
                className={fieldClass}
              />
            </label>
            <label className="block font-heading text-xs font-bold uppercase tracking-wider text-(--fg)">
              Email
              <input
                name="email"
                type="email"
                required
                maxLength={120}
                autoComplete="email"
                placeholder="you@example.com"
                className={fieldClass}
              />
            </label>
          </div>

          <label className="block font-heading text-xs font-bold uppercase tracking-wider text-(--fg)">
            Message
            <textarea
              name="message"
              required
              minLength={10}
              maxLength={3000}
              rows={5}
              placeholder="Tell me about the role, project, or idea…"
              className={fieldClass}
            />
          </label>

          {/* Honeypot */}
          <input
            name="website"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
          />

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="submit"
              disabled={state === "sending"}
              className="btn btn-primary"
            >
              <Send size={15} aria-hidden />
              <span>{state === "sending" ? "Sending…" : "Send Message"}</span>
            </button>
          </div>

          {status && (
            <p
              role="status"
              aria-live="polite"
              className={`border-l-4 px-3 py-2 text-sm ${
                state === "sent"
                  ? "border-[var(--status-released-border)] bg-[var(--status-released-bg)] text-[var(--status-released-fg)]"
                  : state === "error"
                    ? "border-(--accent) bg-(--accent-soft) text-(--fg)"
                    : "border-(--accent-2) bg-(--accent-2-soft) text-(--fg)"
              }`}
            >
              {status}
            </p>
          )}
        </form>

        {/* Direct Links */}
        <aside className="comic-panel flex flex-col justify-between gap-6 p-6 md:p-8">
          <div className="space-y-4">
            <h3 className="font-display text-2xl text-(--fg)">
              Direct Channels
            </h3>
            <p className="text-sm leading-relaxed text-(--fg-muted)">
              For the fastest response, email me directly or connect on LinkedIn and GitHub.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3 text-sm text-(--fg-muted)">
                <MapPin size={16} className="shrink-0 text-(--accent)" aria-hidden />
                <span>{profile.location}</span>
              </div>
              {links.email && (
                <a
                  href={`mailto:${links.email}`}
                  className="flex items-center gap-3 break-all text-sm font-medium text-(--fg) transition-colors hover:text-(--accent-2)"
                >
                  <Mail size={16} className="shrink-0 text-(--accent)" aria-hidden />
                  <span>{links.email}</span>
                </a>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-2.5 pt-2">
            <ExternalLink
              href={links.email ? `mailto:${links.email}` : null}
              label="Email Me"
              icon={<Mail size={15} aria-hidden />}
              showArrow={false}
              className="w-full justify-start"
            />
            <ExternalLink
              href={links.github}
              label="GitHub"
              icon={<GitHubIcon size={15} />}
              className="w-full justify-start"
            />
            <ExternalLink
              href={links.linkedin}
              label="LinkedIn"
              icon={<LinkedInIcon size={15} />}
              className="w-full justify-start"
            />
          </div>
        </aside>
      </div>
    </Section>
  );
}
