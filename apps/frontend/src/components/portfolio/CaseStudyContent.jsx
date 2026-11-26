import React from "react";

/**
 * Splits markdown-style `### Heading` blocks and separates prose paragraphs from
 * unordered bullet lists so neither is dropped when both appear in one section.
 */
function parseCaseStudy(text) {
  if (!text) return [];
  const rawSections = text.split(/(?=###\s+)/);
  const sections = [];

  for (const chunk of rawSections) {
    const match = chunk.match(/^###\s+([^\n]+)\n+([\s\S]*)$/);
    if (!match) continue;

    const lines = match[2].trim().split("\n");
    const blocks = [];
    let paragraphLines = [];
    let listItems = [];

    const flushParagraph = () => {
      if (paragraphLines.length) {
        blocks.push({ type: "paragraph", text: paragraphLines.join("\n") });
        paragraphLines = [];
      }
    };

    const flushList = () => {
      if (listItems.length) {
        blocks.push({ type: "list", items: listItems });
        listItems = [];
      }
    };

    for (const line of lines) {
      const trimmed = line.trim();
      if (trimmed.startsWith("- ")) {
        flushParagraph();
        listItems.push(trimmed.slice(2).trim());
      } else if (trimmed === "") {
        flushParagraph();
        flushList();
      } else {
        flushList();
        paragraphLines.push(line);
      }
    }

    flushParagraph();
    flushList();

    sections.push({
      heading: match[1].trim(),
      blocks
    });
  }

  return sections;
}

export default function CaseStudyContent({ longDescription }) {
  const sections = parseCaseStudy(longDescription);

  if (sections.length === 0) {
    if (!longDescription) return null;
    return (
      <div className="pt-6 border-t border-[var(--hairline)]">
        <h3 className="text-xs font-mono text-[var(--brand-ink)] mb-3 font-medium">
          Overview
        </h3>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed whitespace-pre-line">
          {longDescription}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {sections.map((section) => (
        <div
          key={section.heading}
          className="pt-6 border-t border-[var(--hairline)]"
        >
          <h3 className="text-xs font-mono text-[var(--brand-ink)] mb-3 font-medium flex items-center gap-2">
            <span
              className="w-1.5 h-1.5 rounded-full bg-[var(--brand)] flex-shrink-0"
              aria-hidden="true"
            />
            {section.heading}
          </h3>
          <div className="space-y-3">
            {section.blocks.map((block, idx) =>
              block.type === "list" ? (
                <ul key={idx} className="space-y-2">
                  {block.items.map((item, itemIdx) => (
                    <li
                      key={itemIdx}
                      className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed flex items-start gap-2.5"
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-[var(--text-muted)] mt-2 flex-shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p
                  key={idx}
                  className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed whitespace-pre-line"
                >
                  {block.text}
                </p>
              )
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
