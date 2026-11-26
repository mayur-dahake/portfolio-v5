import { useState } from "react";
import PropTypes from "prop-types";
import {
  Copy,
  Check,
  Github,
  Linkedin,
  AtSign,
  ArrowUpRight
} from "lucide-react";
import ContactForm from "./ContactForm";

export default function ContactSection({ profile }) {
  const [copied, setCopied] = useState(false);

  const email = profile?.email || "mayurdahake13@gmail.com";

  const socialLinks = [
    { icon: Github, url: profile?.github, label: "GitHub" },
    { icon: Linkedin, url: profile?.linkedin, label: "LinkedIn" },
    { icon: AtSign, url: profile?.twitterUrl, label: "X" }
  ].filter((link) => link.url);

  const copyEmail = () => {
    navigator.clipboard.writeText(email).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="contact"
      className="py-20 md:py-24 bg-[var(--surface-page)] border-t border-[var(--hairline)]"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Section marker */}
        <div className="flex items-center gap-3 mb-10">
          <span className="text-xs font-mono tabular-nums text-[var(--brand-ink)]">
            005
          </span>
          <div className="w-8 h-px bg-[var(--hairline-strong)]" />
          <h2 className="text-xs font-mono text-[var(--text-secondary)]">
            Contact
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left column: direct channels */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-[-0.02em] text-[var(--text-primary)] mb-3">
                Get in touch
              </h3>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                Open to discussing full-stack engineering roles, .NET Core
                architecture, and enterprise web delivery.
              </p>
            </div>

            <div className="rounded-xl border border-[var(--hairline)] bg-[var(--surface-card)] p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-[var(--text-muted)]">
                  Direct email
                </span>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--brand-ink)] hover:opacity-80 transition-opacity duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] rounded px-1"
                >
                  {copied ? (
                    <>
                      <Check
                        className="w-3.5 h-3.5 text-[var(--positive)]"
                        strokeWidth={1.5}
                      />
                      <span className="text-[var(--positive)]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" strokeWidth={1.5} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <a
                href={`mailto:${email}`}
                className="block text-base font-mono font-medium text-[var(--text-primary)] hover:text-[var(--brand-ink)] transition-colors duration-150 break-all"
              >
                {email}
              </a>
            </div>

            {socialLinks.length > 0 && (
              <div className="rounded-xl border border-[var(--hairline)] bg-[var(--surface-card)] divide-y divide-[var(--hairline)]">
                {socialLinks.map((link) => {
                  const Icon = link.icon;
                  return (
                    <a
                      key={link.label}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between px-5 py-3.5 text-sm text-[var(--text-primary)] hover:bg-[var(--surface-raised)]/60 transition-colors duration-150"
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <Icon
                          className="w-4 h-4 text-[var(--text-secondary)]"
                          strokeWidth={1.5}
                        />
                        {link.label}
                      </span>
                      <ArrowUpRight
                        className="w-4 h-4 text-[var(--text-muted)]"
                        strokeWidth={1.5}
                      />
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right column: form */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-[var(--hairline)] bg-[var(--surface-card)] p-6 sm:p-8">
              <h4 className="text-lg font-medium text-[var(--text-primary)] mb-5">
                Send a message
              </h4>
              <ContactForm email={email} idPrefix="home-contact" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

ContactSection.propTypes = {
  profile: PropTypes.shape({
    github: PropTypes.string,
    linkedin: PropTypes.string,
    twitterUrl: PropTypes.string,
    email: PropTypes.string
  })
};
