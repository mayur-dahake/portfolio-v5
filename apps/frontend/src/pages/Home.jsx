import { useQuery } from "@tanstack/react-query";
import { api } from "@/api/apiClient";
import { useTheme } from "@/hooks/useTheme";
import {
  fallbackProfile,
  fallbackExperiences,
  fallbackProjects,
  fallbackSkills
} from "@/lib/fallbackData";

import Navigation from "@/components/portfolio/Navigation";
import HeroSection from "@/components/portfolio/HeroSection";
import AboutSection from "@/components/portfolio/AboutSection";
import ExperienceSection from "@/components/portfolio/ExperienceSection";
import ProjectsSection from "@/components/portfolio/ProjectsSection";
import SkillsSection from "@/components/portfolio/SkillsSection";
import ContactSection from "@/components/portfolio/ContactSection";
import Footer from "@/components/portfolio/Footer";
import SEOHead, { PortfolioSchema } from "@/components/portfolio/SEOHead";
import ScrollProgressBar from "@/components/portfolio/ScrollProgressBar";

export default function Home() {
  const [darkMode, setDarkMode] = useTheme();

  const { data: profile } = useQuery({
    queryKey: ["profile"],
    queryFn: () => api.get("/api/profile"),
    retry: 1
  });

  const { data: expResponse } = useQuery({
    queryKey: ["experiences"],
    queryFn: () => api.get("/api/experiences?limit=50&order=asc"),
    retry: 1
  });

  const { data: projResponse } = useQuery({
    queryKey: ["projects"],
    queryFn: () => api.get("/api/projects?limit=50&order=asc"),
    retry: 1
  });

  const { data: skillsResponse } = useQuery({
    queryKey: ["skills"],
    queryFn: () => api.get("/api/skills?limit=100&order=asc"),
    retry: 1
  });

  const experiences =
    expResponse?.data && expResponse.data.length > 0
      ? expResponse.data
      : fallbackExperiences;

  const rawProjects =
    projResponse?.data && projResponse.data.length > 0
      ? projResponse.data
      : fallbackProjects;

  const projects = rawProjects.filter(
    (p) =>
      !p.title?.toLowerCase().includes("halcyon") &&
      !p.title?.toLowerCase().includes("spotify")
  );

  const skills =
    skillsResponse?.data && skillsResponse.data.length > 0
      ? skillsResponse.data
      : fallbackSkills;

  const activeProfile = profile || fallbackProfile;

  return (
    <div className="min-h-screen bg-[var(--surface-page)] text-[var(--text-primary)] selection:bg-[var(--brand-fill)] selection:text-white">
      <SEOHead profile={activeProfile} />
      <PortfolioSchema profile={activeProfile} projects={projects} />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-md focus:bg-[var(--brand-fill)] focus:text-white focus:font-mono focus:text-xs focus:outline-none focus:ring-2 focus:ring-white"
      >
        Skip to main content
      </a>

      <ScrollProgressBar />

      <header>
        <Navigation
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          profile={activeProfile}
        />
      </header>

      <main id="main-content">
        <HeroSection
          profile={activeProfile}
          experiences={experiences}
          projects={projects}
        />
        <AboutSection profile={activeProfile} />
        <ExperienceSection experiences={experiences} profile={activeProfile} />
        <ProjectsSection
          projects={projects}
          authorName={activeProfile?.fullName}
        />
        <SkillsSection skills={skills} profile={activeProfile} />
        <ContactSection profile={activeProfile} />
      </main>

      <Footer profile={activeProfile} darkMode={darkMode} />
    </div>
  );
}
