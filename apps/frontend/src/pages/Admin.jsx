import { useEffect, useState } from "react";
import {
  User,
  Briefcase,
  Code,
  BookOpen,
  ArrowLeft,
  Github,
  LogOut,
  Sun,
  Moon,
  AlertCircle
} from "lucide-react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { useTheme } from "@/hooks/useTheme";
import ProfileForm from "@/components/admin/ProfileForm";
import ProjectsManager from "@/components/admin/ProjectsManager";
import SkillsManager from "@/components/admin/SkillsManager";
import ExperienceManager from "@/components/admin/ExperienceManager";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

const tabs = [
  {
    id: "profile",
    label: "Profile",
    desc: "Personal details and social links",
    icon: User
  },
  {
    id: "projects",
    label: "Projects",
    desc: "Case studies and portfolio items",
    icon: Code
  },
  {
    id: "experience",
    label: "Experience",
    desc: "Work history and roles",
    icon: Briefcase
  },
  {
    id: "skills",
    label: "Skills",
    desc: "Technical stack and proficiency",
    icon: BookOpen
  }
];

function GitHubLoginGate({ authError }) {
  const handleLogin = () => {
    const currentUrl = window.location.href.split("?")[0];
    window.location.href = `${API_BASE_URL}/api/auth/github?redirect_uri=${encodeURIComponent(currentUrl)}`;
  };

  return (
    <div className="min-h-screen bg-[var(--surface-page)] text-[var(--text-primary)] flex items-center justify-center px-6">
      <div className="w-full max-w-sm p-8 rounded-xl bg-[var(--surface-card)] border border-[var(--hairline)] space-y-6">
        <div className="space-y-1.5">
          <p className="text-xs font-mono text-[var(--brand-ink)]">Backstage</p>
          <h1 className="text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
            Sign in to continue
          </h1>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
            Authenticate with GitHub to manage portfolio content.
          </p>
        </div>

        {authError && (
          <div
            role="alert"
            className="p-3.5 rounded-lg border border-[var(--negative)]/30 bg-[var(--negative)]/10 flex items-start gap-2.5 text-xs text-[var(--negative)]"
          >
            <AlertCircle
              className="w-4 h-4 flex-shrink-0 mt-0.5"
              strokeWidth={1.5}
            />
            <span>{authError}</span>
          </div>
        )}

        <button
          type="button"
          onClick={handleLogin}
          className="w-full h-11 rounded-md flex items-center justify-center gap-2.5 bg-[var(--text-primary)] text-[var(--surface-page)] hover:opacity-90 text-sm font-medium transition-opacity duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)]"
        >
          <Github className="w-4 h-4" strokeWidth={1.5} />
          Continue with GitHub
        </button>

        <div className="pt-2 border-t border-[var(--hairline)] text-center">
          <Link
            to={createPageUrl("Home")}
            className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-150"
          >
            <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.5} />
            Back to portfolio
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function Admin() {
  const [darkMode, setDarkMode] = useTheme();
  const [activeTab, setActiveTab] = useState("profile");
  const [authError] = useState(() => {
    if (typeof window === "undefined") return null;
    const params = new URLSearchParams(window.location.search);
    return params.get("error") === "unauthorized_user"
      ? "Access denied: only the owner GitHub account can sign in."
      : null;
  });
  const [authorized, setAuthorized] = useState(() => {
    if (typeof window === "undefined") return false;
    const storedToken = localStorage.getItem("admin_token");
    if (storedToken) return true;

    const params = new URLSearchParams(window.location.search);
    const token = params.get("token");
    if (token) {
      localStorage.setItem("admin_token", token);
      return true;
    }
    return false;
  });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get("token");
    const error = params.get("error");

    if (error === "unauthorized_user" || token) {
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("admin_token");
    setAuthorized(false);
  };

  if (!authorized) {
    return <GitHubLoginGate authError={authError} />;
  }

  const currentTab = tabs.find((t) => t.id === activeTab);

  return (
    <div className="min-h-screen bg-[var(--surface-page)] text-[var(--text-primary)] flex flex-col">
      {/* Top bar */}
      <header className="sticky top-0 z-50 h-16 border-b border-[var(--hairline)] bg-[var(--surface-page)]/95 backdrop-blur-md px-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link
            to={createPageUrl("Home")}
            className="inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-150"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
            Portfolio
          </Link>
          <div className="w-px h-4 bg-[var(--hairline-strong)]" />
          <span className="text-sm font-medium text-[var(--text-primary)]">
            Backstage
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setDarkMode(!darkMode)}
            aria-label={
              darkMode ? "Switch to light mode" : "Switch to dark mode"
            }
            className="w-9 h-9 rounded-md border border-[var(--hairline)] bg-[var(--surface-card)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-150"
          >
            {darkMode ? (
              <Sun className="w-4 h-4" strokeWidth={1.5} />
            ) : (
              <Moon className="w-4 h-4" strokeWidth={1.5} />
            )}
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 h-9 px-3 rounded-md border border-[var(--hairline)] bg-[var(--surface-card)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--hairline-strong)] transition-colors duration-150"
          >
            <LogOut className="w-3.5 h-3.5" strokeWidth={1.5} />
            Log out
          </button>
        </div>
      </header>

      {/* Mobile tab strip */}
      <div className="md:hidden border-b border-[var(--hairline)] bg-[var(--surface-deep)] px-4 py-2 flex gap-1.5 overflow-x-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`h-9 px-3 rounded-md inline-flex items-center gap-2 text-xs font-medium whitespace-nowrap transition-colors duration-150 ${
                isActive
                  ? "bg-[var(--surface-raised)] text-[var(--text-primary)] border border-[var(--hairline-strong)]"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              <Icon className="w-4 h-4" strokeWidth={1.5} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* App shell */}
      <div className="flex-1 flex">
        <aside className="hidden md:block w-60 flex-shrink-0 border-r border-[var(--hairline)] bg-[var(--surface-deep)] p-4">
          <p className="px-3 mb-2 text-xs font-mono text-[var(--text-muted)]">
            Content
          </p>
          <nav className="space-y-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full h-9 flex items-center gap-2.5 px-3 rounded-md text-left text-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] ${
                    isActive
                      ? "bg-[var(--surface-raised)] text-[var(--text-primary)] font-medium border border-[var(--hairline)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-raised)]/50"
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 flex-shrink-0 ${
                      isActive ? "text-[var(--brand-ink)]" : ""
                    }`}
                    strokeWidth={1.5}
                  />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        <main className="flex-1 p-6 md:p-10 overflow-y-auto">
          <div className="max-w-4xl">
            <div className="mb-8">
              <h1 className="text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
                {currentTab?.label}
              </h1>
              <p className="text-sm text-[var(--text-secondary)] mt-1">
                {currentTab?.desc}
              </p>
            </div>

            {activeTab === "profile" && <ProfileForm />}
            {activeTab === "projects" && <ProjectsManager />}
            {activeTab === "experience" && <ExperienceManager />}
            {activeTab === "skills" && <SkillsManager />}
          </div>
        </main>
      </div>
    </div>
  );
}
