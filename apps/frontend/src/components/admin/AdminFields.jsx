import { useState } from "react";
import { CheckCircle, AlertCircle, X } from "lucide-react";

/**
 * Shared text, date, number, and multiline input primitive for Admin forms.
 */
export function AdminField({
  label,
  value,
  onChange,
  onBlur,
  multiline = false,
  type = "text",
  hint,
  error,
  valid = false,
  placeholder,
  min,
  max
}) {
  const borderClass = error
    ? "border-[var(--negative)] focus-visible:border-[var(--negative)]"
    : valid
      ? "border-[var(--positive)]/60 focus-visible:border-[var(--positive)]"
      : "border-[var(--hairline-strong)] focus-visible:border-[var(--brand)]";

  const baseClass = `w-full rounded-md bg-[var(--surface-raised)] border px-3.5 text-[var(--text-primary)] text-sm placeholder:text-[var(--text-muted)] outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-[var(--brand)]/20 ${borderClass}`;

  return (
    <div className="space-y-1.5">
      <label className="flex items-center gap-2 text-xs font-medium text-[var(--text-secondary)]">
        <span>{label}</span>
        {valid && (
          <CheckCircle
            className="w-3.5 h-3.5 text-[var(--positive)]"
            strokeWidth={1.5}
          />
        )}
        {hint && !error && (
          <span className="text-xs font-normal text-[var(--text-muted)]">
            ({hint})
          </span>
        )}
      </label>

      {multiline ? (
        <textarea
          value={value ?? ""}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onBlur}
          rows={4}
          placeholder={placeholder}
          className={`${baseClass} py-2.5 resize-y`}
        />
      ) : (
        <input
          type={type}
          min={min}
          max={max}
          value={value ?? ""}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onBlur}
          placeholder={placeholder}
          className={`${baseClass} h-10`}
        />
      )}

      {error && (
        <p className="flex items-center gap-1.5 text-xs text-[var(--negative)]">
          <AlertCircle
            className="w-3.5 h-3.5 flex-shrink-0"
            strokeWidth={1.5}
          />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}

/**
 * Shared string-array tag editor for Admin forms.
 */
export function AdminArrayField({ label, value = [], onChange }) {
  const [input, setInput] = useState("");

  const addItem = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    onChange([...value, trimmed]);
    setInput("");
  };

  return (
    <div className="space-y-2">
      <label className="block text-xs font-medium text-[var(--text-secondary)]">
        {label}
      </label>

      {value.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {value.map((item, i) => (
            <span
              key={`${item}-${i}`}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[var(--surface-raised)] border border-[var(--hairline)] text-[var(--text-primary)] text-xs font-mono"
            >
              {item}
              <button
                type="button"
                onClick={() => onChange(value.filter((_, j) => j !== i))}
                aria-label={`Remove ${item}`}
                className="text-[var(--text-muted)] hover:text-[var(--negative)] transition-colors duration-150"
              >
                <X className="w-3 h-3" strokeWidth={1.5} />
              </button>
            </span>
          ))}
        </div>
      )}

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            addItem();
          }
        }}
        placeholder="Type value and press Enter"
        className="w-full h-10 rounded-md bg-[var(--surface-raised)] border border-[var(--hairline-strong)] px-3.5 text-[var(--text-primary)] text-sm placeholder:text-[var(--text-muted)] outline-none transition-colors duration-150 focus-visible:border-[var(--brand)] focus-visible:ring-2 focus-visible:ring-[var(--brand)]/20"
      />
    </div>
  );
}
