import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/api/apiClient";
import { Plus, Trash2, Edit, Save, X, AlertCircle } from "lucide-react";
import { sanitizeFormData } from "@/components/utils/sanitize";
import { AdminField } from "./AdminFields";

const CATEGORIES = [
  "frontend",
  "backend",
  "database",
  "devops",
  "tools",
  "other"
];

const CATEGORY_LABELS = {
  frontend: "Frontend",
  backend: "Backend & APIs",
  database: "Databases",
  devops: "Cloud & DevOps",
  tools: "Tools",
  other: "Other"
};

const EMPTY_SKILL = {
  name: "",
  category: "frontend",
  proficiency: 80,
  order: 0
};

function SkillRow({ skill, onEdit, onDelete }) {
  return (
    <div className="flex items-center gap-4 px-4 py-3 hover:bg-[var(--surface-raised)]/40 transition-colors duration-150">
      <div className="w-28 text-xs font-mono text-[var(--brand-ink)] flex-shrink-0">
        {CATEGORY_LABELS[skill.category?.toLowerCase()] || skill.category}
      </div>
      <div className="flex-1 text-sm text-[var(--text-primary)] min-w-0 truncate">
        {skill.name}
      </div>
      <div className="flex items-center gap-2.5 w-36 flex-shrink-0">
        <div className="flex-1 h-1.5 bg-[var(--surface-raised)] rounded-sm overflow-hidden">
          <div
            className="h-full bg-[var(--brand-fill)] rounded-sm"
            style={{ width: `${skill.proficiency ?? 0}%` }}
          />
        </div>
        <span className="text-[var(--text-muted)] text-xs font-mono tabular-nums w-9 text-right">
          {skill.proficiency}%
        </span>
      </div>
      <div className="flex items-center gap-1 flex-shrink-0">
        <button
          type="button"
          onClick={() => onEdit(skill)}
          aria-label={`Edit ${skill.name}`}
          className="w-8 h-8 rounded-md flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-raised)] transition-colors duration-150"
        >
          <Edit className="w-3.5 h-3.5" strokeWidth={1.5} />
        </button>
        <button
          type="button"
          onClick={() => onDelete(skill.id)}
          aria-label={`Delete ${skill.name}`}
          className="w-8 h-8 rounded-md flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--negative)] hover:bg-[var(--surface-raised)] transition-colors duration-150"
        >
          <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} />
        </button>
      </div>
    </div>
  );
}

function SkillForm({ skill, onSave, onCancel }) {
  const [data, setData] = useState(skill);
  const [saving, setSaving] = useState(false);

  const set = (key) => (val) => setData((prev) => ({ ...prev, [key]: val }));

  const handleSave = async () => {
    setSaving(true);
    try {
      await onSave(data);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="rounded-xl border border-[var(--hairline-strong)] bg-[var(--surface-card)] p-5 space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        <div className="sm:col-span-2">
          <AdminField
            label="Skill name"
            value={data.name}
            onChange={set("name")}
          />
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-medium text-[var(--text-secondary)]">
            Category
          </label>
          <select
            value={data.category?.toLowerCase() || "frontend"}
            onChange={(e) => set("category")(e.target.value)}
            className="w-full h-10 rounded-md bg-[var(--surface-raised)] border border-[var(--hairline-strong)] px-3 text-[var(--text-primary)] text-sm outline-none transition-colors duration-150 focus-visible:border-[var(--brand)] focus-visible:ring-2 focus-visible:ring-[var(--brand)]/20"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {CATEGORY_LABELS[c]}
              </option>
            ))}
          </select>
        </div>

        <AdminField
          label="Proficiency (%)"
          type="number"
          min={1}
          max={100}
          value={data.proficiency}
          onChange={(val) => set("proficiency")(Number(val))}
        />
      </div>

      <div className="flex gap-3">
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

export default function SkillsManager() {
  const qc = useQueryClient();
  const [editing, setEditing] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);

  const { data: response = {}, isLoading } = useQuery({
    queryKey: ["skills"],
    queryFn: () => api.get("/api/skills?limit=100&order=asc")
  });

  const skills = response.data ?? [];

  const handleSave = async (data) => {
    setErrorMsg(null);
    const clean = sanitizeFormData(data, {
      name: "text",
      category: "text",
      proficiency: "number",
      order: "number"
    });

    try {
      if (editing === "new") {
        await api.post("/api/skills", clean);
      } else {
        await api.patch(`/api/skills/${editing}`, clean);
      }
      qc.invalidateQueries({ queryKey: ["skills"] });
      setEditing(null);
    } catch (err) {
      setErrorMsg(err.message || "Failed to save skill.");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this skill?")) return;
    setErrorMsg(null);
    try {
      await api.del(`/api/skills/${id}`);
      qc.invalidateQueries({ queryKey: ["skills"] });
    } catch (err) {
      setErrorMsg(err.message || "Failed to delete skill.");
    }
  };

  const grouped = CATEGORIES.reduce((acc, cat) => {
    const catSkills = skills
      .filter((s) => s.category?.toLowerCase() === cat)
      .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
    if (catSkills.length) acc[cat] = catSkills;
    return acc;
  }, {});

  return (
    <div className="space-y-4">
      <div>
        <button
          type="button"
          onClick={() => setEditing("new")}
          className="inline-flex items-center gap-2 h-9 px-4 rounded-md bg-[var(--brand-fill)] hover:bg-[var(--brand-fill-hover)] text-white text-sm font-medium transition-colors duration-150"
        >
          <Plus className="w-4 h-4" strokeWidth={1.5} />
          Add skill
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
        <SkillForm
          skill={EMPTY_SKILL}
          onSave={handleSave}
          onCancel={() => setEditing(null)}
        />
      )}

      {isLoading && (
        <p className="text-[var(--text-muted)] text-xs font-mono">
          Loading skills...
        </p>
      )}

      <div className="space-y-6">
        {Object.entries(grouped).map(([cat, catSkills]) => (
          <div key={cat} className="space-y-2">
            <div className="text-xs font-mono text-[var(--text-muted)]">
              {CATEGORY_LABELS[cat] || cat}
            </div>
            <div className="rounded-xl border border-[var(--hairline)] bg-[var(--surface-card)] divide-y divide-[var(--hairline)]">
              {catSkills.map((s) => (
                <div key={s.id}>
                  {editing === s.id ? (
                    <div className="p-4">
                      <SkillForm
                        skill={s}
                        onSave={handleSave}
                        onCancel={() => setEditing(null)}
                      />
                    </div>
                  ) : (
                    <SkillRow
                      skill={s}
                      onEdit={(sk) => setEditing(sk.id)}
                      onDelete={handleDelete}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
