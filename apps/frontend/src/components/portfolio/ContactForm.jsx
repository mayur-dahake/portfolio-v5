import { useState } from "react";
import { Send, CheckCircle, AlertCircle } from "lucide-react";
import {
  sanitizeText,
  sanitizeMultiline,
  validateContactForm
} from "@/components/utils/sanitize";
import { api } from "@/api/apiClient";

// Client-side rate limit: max 3 submissions per 10 minutes
const RATE_LIMIT_MAX = 3;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const submissionLog = [];

function isRateLimited() {
  const now = Date.now();
  while (
    submissionLog.length &&
    now - submissionLog[0] > RATE_LIMIT_WINDOW_MS
  ) {
    submissionLog.shift();
  }
  return submissionLog.length >= RATE_LIMIT_MAX;
}

function recordSubmission() {
  submissionLog.push(Date.now());
}

/**
 * Shared contact form with honeypot, validation, and rate limiting.
 */
export default function ContactForm({ email, idPrefix = "contact" }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [honeypot, setHoneypot] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const fallbackEmail = email || "mayurdahake13@gmail.com";

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const handleBlur = (field) => {
    const errors = validateContactForm(formData);
    setFieldErrors((prev) => ({
      ...prev,
      [field]: errors[field] || null
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitStatus(null);

    if (honeypot) return;

    if (isRateLimited()) {
      setSubmitStatus("rate_limited");
      return;
    }

    const clean = {
      name: sanitizeText(formData.name),
      email: sanitizeText(formData.email).toLowerCase(),
      message: sanitizeMultiline(formData.message)
    };

    const errors = validateContactForm(clean);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);
    recordSubmission();

    try {
      await api.post("/api/contact", clean);
      setSubmitStatus("success");
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("Failed to send message:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const baseInputClass =
    "w-full rounded-md border bg-[var(--surface-raised)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none transition-colors duration-150 focus-visible:border-[var(--brand)] focus-visible:ring-2 focus-visible:ring-[var(--brand)]/20";

  return (
    <div className="space-y-5">
      {submitStatus === "success" && (
        <div
          role="status"
          className="p-4 rounded-lg border border-[var(--positive)]/30 bg-[var(--positive)]/10 flex items-start gap-3"
        >
          <CheckCircle
            className="w-4 h-4 text-[var(--positive)] flex-shrink-0 mt-0.5"
            strokeWidth={1.5}
          />
          <div>
            <p className="text-sm font-medium text-[var(--positive)]">
              Message sent
            </p>
            <p className="text-xs text-[var(--text-secondary)] mt-0.5 leading-relaxed">
              Thank you for reaching out. I will reply to your email shortly.
            </p>
          </div>
        </div>
      )}

      {submitStatus === "rate_limited" && (
        <div
          role="alert"
          className="p-4 rounded-lg border border-[var(--warning)]/30 bg-[var(--warning)]/10 flex items-start gap-3"
        >
          <AlertCircle
            className="w-4 h-4 text-[var(--warning)] flex-shrink-0 mt-0.5"
            strokeWidth={1.5}
          />
          <div>
            <p className="text-sm font-medium text-[var(--warning)]">
              Submission limit reached
            </p>
            <p className="text-xs text-[var(--text-secondary)] mt-0.5 leading-relaxed">
              Too many attempts in a short window. You can email me directly at{" "}
              <a
                href={`mailto:${fallbackEmail}`}
                className="underline text-[var(--text-primary)]"
              >
                {fallbackEmail}
              </a>
              .
            </p>
          </div>
        </div>
      )}

      {submitStatus === "error" && (
        <div
          role="alert"
          className="p-4 rounded-lg border border-[var(--negative)]/30 bg-[var(--negative)]/10 flex items-start gap-3"
        >
          <AlertCircle
            className="w-4 h-4 text-[var(--negative)] flex-shrink-0 mt-0.5"
            strokeWidth={1.5}
          />
          <div>
            <p className="text-sm font-medium text-[var(--negative)]">
              Failed to send message
            </p>
            <p className="text-xs text-[var(--text-secondary)] mt-0.5 leading-relaxed">
              Something went wrong during submission. Please try again or email{" "}
              <a
                href={`mailto:${fallbackEmail}`}
                className="underline text-[var(--text-primary)]"
              >
                {fallbackEmail}
              </a>
              .
            </p>
          </div>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        noValidate
        className="grid sm:grid-cols-2 gap-4"
      >
        <input
          type="text"
          name="website"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="sr-only"
        />

        <div className="space-y-1.5">
          <label
            htmlFor={`${idPrefix}-name`}
            className="block text-xs font-medium text-[var(--text-secondary)]"
          >
            Name
          </label>
          <input
            id={`${idPrefix}-name`}
            name="name"
            type="text"
            placeholder="Your name"
            value={formData.name}
            maxLength={100}
            required
            autoComplete="name"
            onChange={handleChange}
            onBlur={() => handleBlur("name")}
            className={`${baseInputClass} h-10 ${
              fieldErrors.name
                ? "border-[var(--negative)]"
                : "border-[var(--hairline-strong)]"
            }`}
          />
          {fieldErrors.name && (
            <p className="text-xs text-[var(--negative)]">{fieldErrors.name}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor={`${idPrefix}-email`}
            className="block text-xs font-medium text-[var(--text-secondary)]"
          >
            Email
          </label>
          <input
            id={`${idPrefix}-email`}
            name="email"
            type="email"
            placeholder="name@example.com"
            value={formData.email}
            maxLength={254}
            required
            autoComplete="email"
            onChange={handleChange}
            onBlur={() => handleBlur("email")}
            className={`${baseInputClass} h-10 ${
              fieldErrors.email
                ? "border-[var(--negative)]"
                : "border-[var(--hairline-strong)]"
            }`}
          />
          {fieldErrors.email && (
            <p className="text-xs text-[var(--negative)]">
              {fieldErrors.email}
            </p>
          )}
        </div>

        <div className="sm:col-span-2 space-y-1.5">
          <div className="flex items-center justify-between">
            <label
              htmlFor={`${idPrefix}-message`}
              className="block text-xs font-medium text-[var(--text-secondary)]"
            >
              Message
            </label>
            <span className="text-xs font-mono tabular-nums text-[var(--text-muted)]">
              {formData.message.length}/2000
            </span>
          </div>
          <textarea
            id={`${idPrefix}-message`}
            name="message"
            placeholder="Tell me about your project, timeline, or role"
            rows={5}
            maxLength={2000}
            required
            value={formData.message}
            onChange={handleChange}
            onBlur={() => handleBlur("message")}
            className={`${baseInputClass} resize-none ${
              fieldErrors.message
                ? "border-[var(--negative)]"
                : "border-[var(--hairline-strong)]"
            }`}
          />
          {fieldErrors.message && (
            <p className="text-xs text-[var(--negative)]">
              {fieldErrors.message}
            </p>
          )}
        </div>

        <div className="sm:col-span-2 pt-1">
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-md bg-[var(--brand-fill)] hover:bg-[var(--brand-fill-hover)] text-white text-sm font-medium transition-colors duration-150 disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-page)]"
          >
            <Send className="w-4 h-4" strokeWidth={1.5} />
            {isSubmitting ? "Sending..." : "Send message"}
          </button>
        </div>
      </form>
    </div>
  );
}
