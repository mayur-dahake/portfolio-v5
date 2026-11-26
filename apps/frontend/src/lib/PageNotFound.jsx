import { Link, useLocation } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";

export default function PageNotFound() {
  useTheme();
  const location = useLocation();
  const pageName = location.pathname;

  return (
    <div className="min-h-screen bg-[var(--surface-page)] text-[var(--text-primary)] flex items-center justify-center px-6">
      <div className="max-w-md w-full rounded-xl border border-[var(--hairline)] bg-[var(--surface-card)] p-8 text-center space-y-5">
        <div className="space-y-2">
          <p className="text-xs font-mono tabular-nums text-[var(--brand-ink)]">
            404
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
            Page not found
          </h1>
          <p className="text-sm text-[var(--text-secondary)]">
            No route matches{" "}
            <span className="font-mono text-[var(--text-primary)]">
              {pageName}
            </span>
            .
          </p>
        </div>

        <Link
          to="/"
          className="inline-flex items-center justify-center gap-2 h-10 px-5 rounded-md border border-[var(--hairline-strong)] bg-[var(--surface-page)] hover:bg-[var(--surface-raised)] text-sm font-medium text-[var(--text-primary)] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)]"
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
          Back to portfolio
        </Link>
      </div>
    </div>
  );
}
