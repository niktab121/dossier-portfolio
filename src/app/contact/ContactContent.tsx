"use client";

import React, { useState } from "react";
import { Mail, FileText, Send, CheckCircle2, ShieldCheck } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import Icon from "@/components/Icon";
import { GithubIcon, LinkedinIcon, DiscordIcon } from "@/components/BrandIcons";
import { siteConfig, socialLinks } from "@/config";

type ContactLink = {
  name: string;
  value: string;
  href: string;
  icon: React.ReactNode;
  download?: boolean;
};

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  // Honeypot: left empty by humans, filled by bots.
  const [website, setWebsite] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitLogs, setSubmitLogs] = useState<string[]>([]);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const { author, contact, cvFile } = siteConfig;

  const handleSecureSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setIsSubmitting(true);
    setSubmitError(null);
    setSubmitLogs([]);

    const logSequence = [
      "$ ./secure_submit.sh --recipient=you",
      "[*] Validating payload fields...",
      "[*] Opening TLS 1.3 channel to /api/contact...",
      "[+] Certificate chain verified.",
      "[+] Transmitting message...",
    ];

    for (let i = 0; i < logSequence.length; i++) {
      await new Promise((resolve) => setTimeout(resolve, 220));
      setSubmitLogs((prev) => [...prev, logSequence[i]]);
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message, website }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data.error ?? "Failed to send the message.");
      }

      setSubmitLogs((prev) => [...prev, "[+] Message delivered."]);
      await new Promise((resolve) => setTimeout(resolve, 300));

      setIsSubmitting(false);
      setIsSubmitted(true);
      setName("");
      setEmail("");
      setMessage("");
      setWebsite("");
    } catch (err) {
      setSubmitLogs((prev) => [...prev, "[-] Transmission failed."]);
      setIsSubmitting(false);
      setSubmitError(
        err instanceof Error
          ? err.message
          : `An unexpected error occurred. Try again or write directly to ${author.email ?? "the site owner"}.`
      );
    }
  };

  const contactLinks: ContactLink[] = [
    ...(author.email
      ? [
          {
            name: "E-mail",
            value: author.email,
            href: `mailto:${author.email}`,
            icon: <Mail className="h-5 w-5 text-rose-500" />,
          },
        ]
      : []),
    ...socialLinks.map((link) => ({
      name: link.name,
      value: link.value ?? link.href,
      href: link.href,
      icon:
        link.icon === "github" ? (
          <GithubIcon className="h-5 w-5 text-accent" />
        ) : link.icon === "linkedin" ? (
          <LinkedinIcon className="h-5 w-5 text-primary" />
        ) : link.icon === "discord" ? (
          <DiscordIcon className="h-5 w-5 text-indigo-400 fill-indigo-400" />
        ) : (
          <Icon name={link.icon} className="h-5 w-5 text-accent" />
        ),
    })),
    ...(cvFile
      ? [
          {
            name: "Resume",
            value: "Download my resume (PDF)",
            href: cvFile,
            icon: <FileText className="h-5 w-5 text-emerald-500" />,
            download: true,
          },
        ]
      : []),
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="space-y-8 text-left">
        <PageHeader
          refCode="REF-11"
          title="Contact"
          kicker="How to reach me"
          description={`Want to work with ${author.name} on a project, or ask a question? Leave a message below. Links are configured in src/config/social.ts.`}
        />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Details column */}
          <div className="md:col-span-5 space-y-4">
            {contactLinks.length > 0 ? (
              contactLinks.map((link) => (
                <a
                  key={`${link.name}-${link.href}`}
                  href={link.href}
                  target={link.download ? undefined : "_blank"}
                  rel={link.download ? undefined : "noopener noreferrer"}
                  download={link.download}
                  className="flex items-center gap-4 p-4 dossier-card hover:border-primary/45 transition-all duration-200"
                >
                  <div className="p-2 border border-card-border bg-background rounded-md">
                    {link.icon}
                  </div>
                  <div>
                    <p className="text-xs text-muted/60 font-mono">{link.name}</p>
                    <p className="font-serif text-base font-semibold text-foreground hover:text-primary transition-colors duration-150">
                      {link.value}
                    </p>
                  </div>
                </a>
              ))
            ) : (
              <div className="dossier-card p-4">
                <p className="text-xs text-muted/70 font-mono">
                  No contact link configured yet. Add yours in src/config/site.ts and
                  src/config/social.ts.
                </p>
              </div>
            )}
          </div>

          {/* Form column */}
          <div className="md:col-span-7 dossier-card p-6 space-y-4">
            <h2 className="text-lg font-bold flex items-center gap-2 border-b border-card-border pb-3 mb-4">
              <ShieldCheck className="h-5 w-5 text-primary" />
              <span>Secure inbox</span>
            </h2>

            {!contact.showForm ? (
              <p className="text-xs text-muted/70 font-mono">
                The contact form is disabled. Set contact.showForm to true in
                src/config/site.ts to enable it.
              </p>
            ) : !isSubmitted ? (
              <form onSubmit={handleSecureSubmit} className="relative space-y-4">
                <div>
                  <label htmlFor="name" className="block text-xs font-mono text-muted/80 mb-1">
                    NAME / ALIAS
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    disabled={isSubmitting}
                    className="w-full px-3 py-2 border border-card-border bg-background rounded-lg text-sm text-foreground focus:outline-none focus:border-primary disabled:opacity-50"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-mono text-muted/80 mb-1">
                    EMAIL ADDRESS
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={isSubmitting}
                    className="w-full px-3 py-2 border border-card-border bg-background rounded-lg text-sm text-foreground focus:outline-none focus:border-primary disabled:opacity-50"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-mono text-muted/80 mb-1">
                    MESSAGE PAYLOAD
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    disabled={isSubmitting}
                    className="w-full px-3 py-2 border border-card-border bg-background rounded-lg text-sm text-foreground focus:outline-none focus:border-primary disabled:opacity-50 resize-none"
                  ></textarea>
                </div>

                {/* Bot trap: invisible and ignored by screen readers. */}
                <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                  <label htmlFor="website">Do not fill</label>
                  <input
                    type="text"
                    id="website"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </div>

                {!isSubmitting ? (
                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 py-2.5 bg-primary hover:bg-primary/90 text-white rounded-lg text-sm font-semibold transition-all duration-200"
                  >
                    <Send className="h-4 w-4" />
                    <span>Send secure message</span>
                  </button>
                ) : (
                  <div className="bg-background border border-card-border p-4 rounded-lg font-mono text-[10px] text-muted space-y-1 h-36 overflow-y-auto">
                    {submitLogs.map((log, idx) => (
                      <div
                        key={idx}
                        className={
                          log.startsWith("$")
                            ? "text-primary font-bold"
                            : log.startsWith("[+]")
                            ? "text-emerald-500"
                            : "text-muted"
                        }
                      >
                        {log}
                      </div>
                    ))}
                    <div className="w-1.5 h-3 bg-foreground animate-pulse inline-block" />
                  </div>
                )}

                {submitError && (
                  <p className="text-xs text-rose-500 font-mono bg-rose-500/5 border border-rose-500/25 rounded-lg px-3 py-2">
                    {submitError}
                  </p>
                )}
              </form>
            ) : (
              <div className="text-center py-12 space-y-4">
                <CheckCircle2 className="h-12 w-12 text-emerald-500 mx-auto" />
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-foreground">Message sent!</h3>
                  <p className="text-xs text-muted max-w-sm mx-auto">
                    Your message was transmitted successfully. You will get an answer soon.
                  </p>
                </div>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="px-4 py-2 border border-card-border bg-background hover:bg-card rounded-lg text-xs font-mono text-muted hover:text-foreground transition-colors duration-200"
                >
                  Send another message
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
