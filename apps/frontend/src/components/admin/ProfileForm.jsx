import { useState, useEffect, useCallback } from "react";
import { api } from "@/api/apiClient";
import { Save, Check, ArrowUpRight } from "lucide-react";
import { AdminField } from "./AdminFields";

const validators = {
  email: (v) => {
    if (!v) return null;
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
      ? null
      : "Invalid email address";
  },
  phone: (v) => {
    if (!v) return null;
    return /^\+?[\d\s\-().]{7,20}$/.test(v)
      ? null
      : "Use digits, spaces, +, - or () (7–20 characters)";
  },
  url: (v) => {
    if (!v) return null;
    try {
      const normalized = /^https?:\/\//i.test(v) ? v : `https://${v}`;
      new URL(normalized);
      return null;
    } catch {
      return "Enter a valid URL (e.g. https://example.com)";
    }
  },
  number: (v) => {
    if (!v) return null;
    const n = Number(v);
    if (isNaN(n) || n < 0 || n > 60) return "Enter a number between 0 and 60";
    return null;
  }
};

function normalizeUrl(v) {
  if (!v || !v.trim()) return "";
  const t = v.trim();
  if (/^https?:\/\//i.test(t)) return t;
  try {
    new URL(`https://${t}`);
    return `https://${t}`;
  } catch {
    return t;
  }
}

const EMPTY = {
  fullName: "",
  headline: "",
  bio: "",
  email: "",
  phone: "",
  location: "",
  website: "",
  github: "",
  linkedin: "",
  twitterUrl: "",
  resumeUrl: "",
  yearsExperience: "",
  order: 1
};

export default function ProfileForm() {
  const [profile, setProfile] = useState(null);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [saveError, setSaveError] = useState(null);
  const [serverErrors, setServerErrors] = useState({});

  useEffect(() => {
    api
      .get("/api/profile")
      .then((d) => setProfile(d ?? EMPTY))
      .catch(() => setProfile(EMPTY));
  }, []);

  const set = (key) => (val) => setProfile((p) => ({ ...p, [key]: val }));

  const validateField = useCallback((key, value) => {
    let err = null;
    if (key === "email") err = validators.email(value);
    if (key === "phone") err = validators.phone(value);
    if (
      ["website", "github", "linkedin", "twitterUrl", "resumeUrl"].includes(key)
    )
      err = validators.url(value);
    if (key === "yearsExperience") err = validators.number(value);

    setErrors((prev) => ({ ...prev, [key]: err }));
    setTouched((prev) => ({ ...prev, [key]: true }));
  }, []);

  const handleBlur = (key) => () => validateField(key, profile?.[key] ?? "");

  const isValid = (key) => touched[key] && !errors[key] && !!profile?.[key];

  const handleSave = async () => {
    setSaving(true);
    setSaveError(null);
    setServerErrors({});

    const urlFields = [
      "website",
      "github",
      "linkedin",
      "twitterUrl",
      "resumeUrl"
    ];
    const payload = { ...profile };
    urlFields.forEach((k) => {
      payload[k] = normalizeUrl(payload[k]);
    });

    const yrs = parseInt(payload.yearsExperience, 10);
    payload.yearsExperience = isNaN(yrs) ? undefined : yrs;

    Object.keys(payload).forEach((k) => {
      if (payload[k] === "" || payload[k] === null) payload[k] = undefined;
    });

    try {
      if (profile.id) {
        await api.put("/api/profile", payload);
      } else {
        const created = await api.post("/api/profile", payload);
        setProfile(created);
      }
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } catch (err) {
      setSaveError(err.message ?? "Save failed");
      if (err.errors?.fieldErrors) setServerErrors(err.errors.fieldErrors);
    } finally {
      setSaving(false);
    }
  };

  if (!profile) {
    return (
      <div className="text-[var(--text-muted)] font-mono text-sm py-8">
        Loading profile...
      </div>
    );
  }

  const allErrors = { ...errors };
  Object.entries(serverErrors).forEach(([k, msgs]) => {
    allErrors[k] = Array.isArray(msgs) ? msgs[0] : msgs;
  });

  return (
    <div className="space-y-8 max-w-2xl">
      {/* Identity */}
      <section className="rounded-xl border border-[var(--hairline)] bg-[var(--surface-card)] p-6 space-y-4">
        <h2 className="text-sm font-medium text-[var(--text-primary)]">
          Identity
        </h2>

        <AdminField
          label="Full name"
          placeholder="Your full name"
          value={profile.fullName}
          onChange={set("fullName")}
          onBlur={handleBlur("fullName")}
          error={allErrors.fullName}
          valid={isValid("fullName")}
        />

        <AdminField
          label="Headline"
          placeholder="e.g. Full-Stack Software Engineer — .NET Core & Angular"
          value={profile.headline}
          onChange={set("headline")}
          onBlur={handleBlur("headline")}
          error={allErrors.headline}
          valid={isValid("headline")}
        />

        <AdminField
          label="Bio"
          placeholder="Short summary of your work"
          multiline
          value={profile.bio}
          onChange={set("bio")}
          onBlur={handleBlur("bio")}
          error={allErrors.bio}
          valid={isValid("bio")}
        />
      </section>

      {/* Contact */}
      <section className="rounded-xl border border-[var(--hairline)] bg-[var(--surface-card)] p-6 space-y-4">
        <h2 className="text-sm font-medium text-[var(--text-primary)]">
          Contact
        </h2>

        <div className="grid sm:grid-cols-2 gap-4">
          <AdminField
            label="Email"
            placeholder="you@example.com"
            hint="optional"
            value={profile.email}
            onChange={set("email")}
            onBlur={handleBlur("email")}
            error={allErrors.email}
            valid={isValid("email")}
          />

          <AdminField
            label="Phone"
            placeholder="+91 98765 43210"
            hint="optional"
            value={profile.phone}
            onChange={set("phone")}
            onBlur={handleBlur("phone")}
            error={allErrors.phone}
            valid={isValid("phone")}
          />
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <AdminField
            label="Location"
            placeholder="e.g. Pune, India"
            hint="optional"
            value={profile.location}
            onChange={set("location")}
            onBlur={handleBlur("location")}
            error={allErrors.location}
            valid={isValid("location")}
          />

          <AdminField
            label="Years of experience"
            placeholder="5"
            hint="0–60"
            value={String(profile.yearsExperience ?? "")}
            onChange={set("yearsExperience")}
            onBlur={handleBlur("yearsExperience")}
            error={allErrors.yearsExperience}
            valid={isValid("yearsExperience")}
          />
        </div>
      </section>

      {/* Links & Resume */}
      <section className="rounded-xl border border-[var(--hairline)] bg-[var(--surface-card)] p-6 space-y-4">
        <div>
          <h2 className="text-sm font-medium text-[var(--text-primary)]">
            Links &amp; resume
          </h2>
          <p className="text-xs text-[var(--text-muted)] mt-0.5">
            https:// is added automatically if omitted.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <AdminField
            label="GitHub URL"
            placeholder="github.com/username"
            hint="optional"
            value={profile.github}
            onChange={set("github")}
            onBlur={handleBlur("github")}
            error={allErrors.github}
            valid={isValid("github")}
          />

          <AdminField
            label="LinkedIn URL"
            placeholder="linkedin.com/in/name"
            hint="optional"
            value={profile.linkedin}
            onChange={set("linkedin")}
            onBlur={handleBlur("linkedin")}
            error={allErrors.linkedin}
            valid={isValid("linkedin")}
          />

          <AdminField
            label="X / Twitter URL"
            placeholder="x.com/handle"
            hint="optional"
            value={profile.twitterUrl}
            onChange={set("twitterUrl")}
            onBlur={handleBlur("twitterUrl")}
            error={allErrors.twitterUrl}
            valid={isValid("twitterUrl")}
          />

          <AdminField
            label="Website"
            placeholder="yourwebsite.com"
            hint="optional"
            value={profile.website}
            onChange={set("website")}
            onBlur={handleBlur("website")}
            error={allErrors.website}
            valid={isValid("website")}
          />
        </div>

        <div>
          <AdminField
            label="Resume URL"
            placeholder="drive.google.com/file/..."
            hint="optional"
            value={profile.resumeUrl}
            onChange={set("resumeUrl")}
            onBlur={handleBlur("resumeUrl")}
            error={allErrors.resumeUrl}
            valid={isValid("resumeUrl")}
          />
          {profile.resumeUrl && (
            <a
              href={normalizeUrl(profile.resumeUrl)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 mt-2 text-xs font-mono text-[var(--brand-ink)] hover:underline"
            >
              Preview resume
              <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
            </a>
          )}
        </div>
      </section>

      {saveError && (
        <div
          role="alert"
          className="p-4 rounded-lg border border-[var(--negative)]/30 bg-[var(--negative)]/10"
        >
          <p className="text-[var(--negative)] text-xs font-medium">
            {saveError}
          </p>
          {Object.keys(serverErrors).length > 0 && (
            <ul className="mt-2 space-y-1">
              {Object.entries(serverErrors).map(([field, msgs]) => (
                <li
                  key={field}
                  className="text-[var(--text-secondary)] text-xs font-mono"
                >
                  <span className="text-[var(--negative)]">{field}</span>:{" "}
                  {Array.isArray(msgs) ? msgs.join(", ") : msgs}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      <div>
        <button
          type="button"
          onClick={handleSave}
          disabled={saving}
          className="inline-flex items-center gap-2 h-10 px-5 rounded-md bg-[var(--brand-fill)] hover:bg-[var(--brand-fill-hover)] text-white text-sm font-medium transition-colors duration-150 disabled:opacity-50"
        >
          {saved ? (
            <>
              <Check className="w-4 h-4" strokeWidth={1.5} />
              Saved
            </>
          ) : (
            <>
              <Save className="w-4 h-4" strokeWidth={1.5} />
              {saving ? "Saving..." : "Save changes"}
            </>
          )}
        </button>
      </div>
    </div>
  );
}
