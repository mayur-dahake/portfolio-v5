import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/api/apiClient";
import { Plus, Trash2, Edit, Save, X, AlertCircle } from "lucide-react";
import { sanitizeFormData } from "@/components/utils/sanitize";
import { AdminField, AdminArrayField } from "./AdminFields";

const EMPTY = {
  company: "",
  title: "",
  startDate: "",
  endDate: "",
  isCurrent: false,
  description: "",
  techStack: [],
  order: 0
};

function toDateInput(iso) {
  if (!iso) return "";
  return iso.slice(0, 10);
}

function toISOString(dateStr) {
  if (!dateStr) return undefined;
  return new Date(dateStr).toISOString();
}

function ExpForm({ exp, onSave, onCancel }) {
  const [data, setData] = useState({
    ...exp,
    startDate: toDateInput(exp.startDate),
    endDate: toDateInput(exp.endDate)
  });
  const [saving, setSaving] = useState(false);

  const set = (key) => (val) => setData((prev) => ({ ...prev, [key]: val }));

  const handleSave = async () => {
    setSaving(true);
    try {
      const clean = sanitizeFormData(data, {
        company: "text",
        title: "text",
        description: "multiline",
        techStack: "array",
        order: "number",
        isCurrent: "boolean"
      });
      clean.startDate = toISOString(data.startDate);
      clean.endDate = data.isCurrent ? undefined : toISOString(data.endDate);
      await onSave(clean);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="rounded-xl border border-[var(--hairline-strong)] bg-[var(--surface-card)] p-6 space-y-4">
      <div className="grid md:grid-cols-2 gap-4">
        <AdminField
          label="Company"
          value={data.company}
          onChange={set("company")}
        />
        <AdminField
          label="Role / Title"
          value={data.title}
          onChange={set("title")}
        />
        <AdminField
          label="Start date"
          value={data.startDate}
          onChange={set("startDate")}
          type="date"
        />
        {!data.isCurrent && (
          <AdminField
            label="End date"
            value={data.endDate}
            onChange={set("endDate")}
            type="date"
          />
        )}
      </div>

      <label className="inline-flex items-center gap-2.5 text-sm text-[var(--text-secondary)] cursor-pointer">
        <input
          type="checkbox"
          checked={!!data.isCurrent}
          onChange={(e) => set("isCurrent")(e.target.checked)}
          className="rounded border-[var(--hairline-strong)] accent-[var(--brand-fill)]"
        />
        Currently working here
      </label>

      <AdminField
        label="Description"
        hint="one bullet per line supported"
        value={data.description}
        onChange={set("description")}
        multiline
      />

      <AdminArrayField
        label="Tech stack"
        value={data.techStack}
        onChange={set("techStack")}
      />

      <div className="flex gap-3 pt-2">
        <button
          type="button"
          onClick={handleSave}
          disabled={saving}
          className="inline-flex items-center gap-2 h-9 px-4 rounded-md bg-[var(--brand-fill)] hover:bg-[var(--brand-fill-hover)] text-white text-sm font-medium transition-colors duration-150 disabled:opacity-50"
        >
          <Save className="w-4 h-4" strokeWidth={1.5} />
          {saving ? "Saving..." : "Save"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="inline-flex items-center gap-2 h-9 px-4 rounded-md border border-[var(--hairline-strong)] bg-[var(--surface-page)] hover:bg-[var(--surface-raised)] text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-150"
        >
          <X className="w-4 h-4" strokeWidth={1.5} />
          Cancel
        </button>
      </div>
    </div>
  );
}

export default function ExperienceManager() {
  const qc = useQueryClient();
  const [editing, setEditing] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);

  const { data: response = {}, isLoading } = useQuery({
    queryKey: ["experiences"],
    queryFn: () => api.get("/api/experiences?limit=50&order=asc")
  });

  const experiences = response.data ?? [];

  const sorted = [...experiences].sort((a, b) => {
    if (a.isCurrent) return -1;
    if (b.isCurrent) return 1;
    return new Date(b.startDate) - new Date(a.startDate);
  });

  const handleSave = async (clean) => {
    setErrorMsg(null);
    try {
      if (editing === "new") {
        await api.post("/api/experiences", clean);
      } else {
        await api.patch(`/api/experiences/${editing}`, clean);
      }
      qc.invalidateQueries({ queryKey: ["experiences"] });
      setEditing(null);
    } catch (err) {
      setErrorMsg(err.message || "Failed to save experience.");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this experience?")) return;
    setErrorMsg(null);
    try {
      await api.del(`/api/experiences/${id}`);
      qc.invalidateQueries({ queryKey: ["experiences"] });
    } catch (err) {
      setErrorMsg(err.message || "Failed to delete experience.");
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <button
          type="button"
          onClick={() => setEditing("new")}
          className="inline-flex items-center gap-2 h-9 px-4 rounded-md bg-[var(--brand-fill)] hover:bg-[var(--brand-fill-hover)] text-white text-sm font-medium transition-colors duration-150"
        >
          <Plus className="w-4 h-4" strokeWidth={1.5} />
          Add experience
        </button>
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="p-3.5 rounded-lg border border-[var(--negative)]/30 bg-[var(--negative)]/10 flex items-center gap-2.5 text-xs text-[var(--negative)]"
        >
          <AlertCircle className="w-4 h-4 flex-shrink-0" strokeWidth={1.5} />
          <span>{errorMsg}</span>
        </div>
      )}

      {editing === "new" && (
        <ExpForm
          exp={EMPTY}
          onSave={handleSave}
          onCancel={() => setEditing(null)}
        />
      )}

      {isLoading && (
        <p className="text-[var(--text-muted)] text-xs font-mono">
          Loading experience...
        </p>
      )}

      <div className="rounded-xl border border-[var(--hairline)] bg-[var(--surface-card)] divide-y divide-[var(--hairline)]">
        {sorted.map((exp) => (
          <div key={exp.id}>
            {editing === exp.id ? (
              <div className="p-4">
                <ExpForm
                  exp={exp}
                  onSave={handleSave}
                  onCancel={() => setEditing(null)}
                />
              </div>
            ) : (
              <div className="flex items-center justify-between gap-4 p-4 hover:bg-[var(--surface-raised)]/40 transition-colors duration-150">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="text-sm font-medium text-[var(--text-primary)]">
                      {exp.company}
                    </span>
                    {exp.isCurrent && (
                      <span className="px-2 py-0.5 rounded text-xs font-mono bg-[var(--positive)]/15 text-[var(--positive)]">
                        Current
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] mt-0.5 font-mono tabular-nums">
                    {exp.title} · {exp.startDate?.slice(0, 7)}
                    {exp.isCurrent
                      ? " — Present"
                      : exp.endDate
                        ? ` — ${exp.endDate.slice(0, 7)}`
                        : ""}
                  </p>
                </div>

                <div className="flex items-center gap-1 flex-shrink-0">
                  <button
                    type="button"
                    onClick={() => setEditing(exp.id)}
                    aria-label={`Edit ${exp.company}`}
                    className="w-8 h-8 rounded-md flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-raised)] transition-colors duration-150"
                  >
                    <Edit className="w-4 h-4" strokeWidth={1.5} />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(exp.id)}
                    aria-label={`Delete ${exp.company}`}
                    className="w-8 h-8 rounded-md flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--negative)] hover:bg-[var(--surface-raised)] transition-colors duration-150"
                  >
                    <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
