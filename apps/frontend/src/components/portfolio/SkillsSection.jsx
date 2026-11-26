import React, { useMemo } from "react";

const categoryOrder = [
  "Languages",
  "Backend & APIs",
  "Frontend",
  "Databases",
  "Cloud & Tools"
];

const categoryDescriptions = {
  Languages: "Core programming and querying languages",
  "Backend & APIs": "Frameworks and protocols for enterprise services",
  Frontend: "Component architectures and styling systems",
  Databases: "Relational and document persistence stores",
  "Cloud & Tools": "Hosting, version control, and containers"
};

const rawCategoryMap = {
  languages: "Languages",
  backend: "Backend & APIs",
  "backend & apis": "Backend & APIs",
  frontend: "Frontend",
  database: "Databases",
  databases: "Databases",
  devops: "Cloud & Tools",
  tools: "Cloud & Tools",
  "cloud & tools": "Cloud & Tools",
  other: "Cloud & Tools"
};

const skillCategoryMap = {
  "C#": "Languages",
  TypeScript: "Languages",
  JavaScript: "Languages",
  SQL: "Languages",
  ".NET Core": "Backend & APIs",
  ".NET": "Backend & APIs",
  "ASP.NET Web API": "Backend & APIs",
  "REST APIs": "Backend & APIs",
  Swagger: "Backend & APIs",
  "Node.js": "Backend & APIs",
  Angular: "Frontend",
  HTML: "Frontend",
  CSS: "Frontend",
  SCSS: "Frontend",
  React: "Frontend",
  "SQL Server": "Databases",
  "Stored Procedures": "Databases",
  "Query Optimization": "Databases",
  MySQL: "Databases",
  PostgreSQL: "Databases",
  MongoDB: "Databases",
  Azure: "Cloud & Tools",
  Git: "Cloud & Tools",
  Docker: "Cloud & Tools"
};

export default function SkillsSection({ skills, profile }) {
  const groupedSkills = useMemo(() => {
    const map = {
      Languages: [],
      "Backend & APIs": [],
      Frontend: [],
      Databases: [],
      "Cloud & Tools": []
    };

    if (skills && skills.length > 0) {
      skills.forEach((skill) => {
        const mappedRaw =
          rawCategoryMap[skill.category?.toLowerCase()?.trim() || ""];
        const cat =
          skillCategoryMap[skill.name] || mappedRaw || "Cloud & Tools";
        if (map[cat]) {
          map[cat].push(skill);
        } else {
          map["Cloud & Tools"].push(skill);
        }
      });
    }

    return map;
  }, [skills]);

  const years = profile?.yearsExperience || 5;

  return (
    <section
      id="skills"
      className="py-20 md:py-24 bg-[var(--surface-page)] border-t border-[var(--hairline)]"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Section marker */}
        <div className="flex items-center gap-3 mb-10">
          <span className="text-xs font-mono tabular-nums text-[var(--brand-ink)]">
            004
          </span>
          <div className="w-8 h-px bg-[var(--hairline-strong)]" />
          <h2 className="text-xs font-mono text-[var(--text-secondary)]">
            Technical stack
          </h2>
        </div>

        <div className="mb-12 max-w-2xl">
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
            Skills & technologies
          </h3>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] mt-2">
            Technologies applied in production across {years}+ years of software
            delivery.
          </p>
        </div>

        <div className="rounded-xl border border-[var(--hairline)] bg-[var(--surface-card)] divide-y divide-[var(--hairline)]">
          {categoryOrder.map((category) => {
            const items = groupedSkills[category] || [];
            if (items.length === 0) return null;

            return (
              <div
                key={category}
                className="p-5 md:p-6 grid md:grid-cols-12 gap-4 md:gap-8 items-start"
              >
                <div className="md:col-span-4">
                  <h4 className="text-sm font-medium text-[var(--text-primary)]">
                    {category}
                  </h4>
                  <p className="text-xs text-[var(--text-muted)] mt-1">
                    {categoryDescriptions[category]}
                  </p>
                </div>

                <div className="md:col-span-8 flex flex-wrap gap-2">
                  {items.map((skill) => (
                    <span
                      key={skill.id || skill.name}
                      className="px-3 py-1.5 rounded-md border border-[var(--hairline)] bg-[var(--surface-page)] font-mono text-xs text-[var(--text-primary)]"
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
