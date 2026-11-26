import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/api/apiClient";
import {
  Plus,
  Trash2,
  Edit,
  Save,
  X,
  ArrowUpRight,
  AlertCircle
} from "lucide-react";
import { sanitizeFormData } from "@/components/utils/sanitize";
import { AdminField, AdminArrayField } from "./AdminFields";

const EMPTY_PROJECT = {
  title: "",
  description: "",
  longDescription: "",
  liveUrl: "",
  repoUrl: "",
  techStack: [],
  tags: [],
  featured: false,
  order: 0
};

function ProjectForm({ project, onSave, onCancel }) {
  const [data, setData] = useState(project);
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
    <div className="rounded-xl border border-[var(--hairline-strong)] bg-[var(--surface-card)] p-6 space-y-4">
      <div className="grid md:grid-cols-2 gap-4">
        <AdminField label="Title" value={data.title} onChange={set("title")} />
        <AdminField
          label="Order"
          value={String(data.order ?? 0)}
          onChange={(val) => set("order")(Number(val))}
          type="number"
        />
      </div>

      <AdminField
        label="Short description"
        value={data.description}
        onChange={set("description")}
        multiline
      />
      <AdminField
        label="Case study details"
        value={data.longDescription}
        onChange={set("longDescription")}
        multiline
      />

      <div className="grid md:grid-cols-2 gap-4">
        <AdminField
          label="Live URL"
          value={data.liveUrl}
          onChange={set("liveUrl")}
        />
        <AdminField
          label="Repository URL"
          value={data.repoUrl}
          onChange={set("repoUrl")}
        />
      </div>

      <AdminArrayField
        label="Tech stack"
        value={data.techStack}
        onChange={set("techStack")}
      />
      <AdminArrayField label="Tags" value={data.tags} onChange={set("tags")} />

      <label className="inline-flex items-center gap-2.5 text-sm text-[var(--text-secondary)] cursor-pointer">
        <input
          type="checkbox"
          checked={!!data.featured}
          onChange={(e) => set("featured")(e.target.checked)}
          className="rounded border-[var(--hairline-strong)] accent-[var(--brand-fill)]"
        />
        Featured project
      </label>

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

export default function ProjectsManager() {
  const qc = useQueryClient();
  const [editing, setEditing] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);

  const { data: response = {}, isLoading } = useQuery({
    queryKey: ["projects"],
    queryFn: () => api.get("/api/projects?limit=50&order=asc")
  });

  const projects = response.data ?? [];
  const sorted = [...projects].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

  const handleSave = async (data) => {
    setErrorMsg(null);
    const clean = sanitizeFormData(data, {
      title: "text",
      description: "multiline",
      longDescription: "multiline",
      liveUrl: "url",
      repoUrl: "url",
      techStack: "array",
      tags: "array",
      order: "number",
      featured: "boolean"
    });

    try {
      if (editing === "new") {
        await api.post("/api/projects", clean);
      } else {
        await api.patch(`/api/projects/${editing}`, clean);
      }
      qc.invalidateQueries({ queryKey: ["projects"] });
      setEditing(null);
    } catch (err) {
      setErrorMsg(err.message || "Failed to save project.");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this project?")) return;
    setErrorMsg(null);
    try {
      await api.del(`/api/projects/${id}`);
      qc.invalidateQueries({ queryKey: ["projects"] });
    } catch (err) {
      setErrorMsg(err.message || "Failed to delete project.");
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => setEditing("new")}
          className="inline-flex items-center gap-2 h-9 px-4 rounded-md bg-[var(--brand-fill)] hover:bg-[var(--brand-fill-hover)] text-white text-sm font-medium transition-colors duration-150"
        >
          <Plus className="w-4 h-4" strokeWidth={1.5} />
          Add project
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
        <ProjectForm
          project={EMPTY_PROJECT}
          onSave={handleSave}
          onCancel={() => setEditing(null)}
        />
      )}

      {isLoading && (
        <p className="text-[var(--text-muted)] text-xs font-mono">
          Loading projects...
        </p>
      )}

      <div className="rounded-xl border border-[var(--hairline)] bg-[var(--surface-card)] divide-y divide-[var(--hairline)]">
        {sorted.map((p) => (
          <div key={p.id}>
            {editing === p.id ? (
              <div className="p-4">
                <ProjectForm
                  project={p}
                  onSave={handleSave}
                  onCancel={() => setEditing(null)}
                />
              </div>
            ) : (
              <div className="flex items-center justify-between gap-4 p-4 hover:bg-[var(--surface-raised)]/40 transition-colors duration-150">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-medium text-[var(--text-primary)]">
                      {p.title}
                    </span>
                    {p.featured && (
                      <span className="px-2 py-0.5 rounded text-xs font-mono bg-[var(--brand-soft)] text-[var(--brand-ink)]">
                        Featured
                      </span>
                    )}
                    <span className="text-xs font-mono tabular-nums text-[var(--text-muted)]">
                      #{p.order}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] mt-1 line-clamp-1">
                    {p.description}
                  </p>
                  {(p.liveUrl || p.repoUrl) && (
                    <div className="flex gap-4 mt-1.5">
                      {p.liveUrl && (
                        <a
                          href={p.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-mono text-[var(--brand-ink)] hover:underline"
                        >
                          Live
                          <ArrowUpRight className="w-3 h-3" strokeWidth={1.5} />
                        </a>
                      )}
                      {p.repoUrl && (
                        <a
                          href={p.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                        >
                          Repo
                          <ArrowUpRight className="w-3 h-3" strokeWidth={1.5} />
                        </a>
                      )}
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-1 flex-shrink-0">
                  <button
                    type="button"
                    onClick={() => setEditing(p.id)}
                    aria-label={`Edit ${p.title}`}
                    className="w-8 h-8 rounded-md flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-raised)] transition-colors duration-150"
                  >
                    <Edit className="w-4 h-4" strokeWidth={1.5} />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(p.id)}
                    aria-label={`Delete ${p.title}`}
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
