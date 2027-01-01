import type { ExperienceId } from "@/lib/schemas";

export function ExperienceMark({ id, className }: { id: string; className?: string }) {
  switch (id as ExperienceId) {
    case "inter":
      return <InterMark className={className} />;
    case "freelance":
      return <FreelanceMark className={className} />;
    case "ufmg":
      return <UfmgMark className={className} />;
    case "gaming":
      return <GamingMark className={className} />;
    default:
      return <LetterMark letter={id.slice(0, 1).toUpperCase()} className={className} />;
  }
}

function InterMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="currentColor">
      <circle cx="16" cy="8" r="2.6" />
      <rect x="13" y="13" width="6" height="13" rx="2" />
    </svg>
  );
}

function FreelanceMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 8 6 16l6 8" />
      <path d="M20 8l6 8-6 8" />
      <path d="M18 9 14 23" />
    </svg>
  );
}

function UfmgMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="currentColor">
      <path d="M16 4.5 26 9v7.2c0 6.1-4.1 10.4-10 12.3C10.1 26.6 6 22.3 6 16.2V9z" opacity="0.2" />
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        d="M16 5.2 25 9.4v6.8c0 5.5-3.7 9.4-9 11.1-5.3-1.7-9-5.6-9-11.1V9.4z"
      />
      <text
        x="16"
        y="19"
        textAnchor="middle"
        fill="currentColor"
        style={{ fontFamily: "Inter, ui-sans-serif, sans-serif", fontSize: "9px", fontWeight: 700 }}
      >
        U
      </text>
    </svg>
  );
}

function GamingMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7.5 20.5c0-4 2.2-8.5 8.5-8.5s8.5 4.5 8.5 8.5c0 2.4-1.4 4-3.6 4.2-1.3.1-2.3-.5-3.2-1.4L16 21.5l-1.7 1.8c-.9.9-1.9 1.5-3.2 1.4-2.2-.2-3.6-1.8-3.6-4.2Z" />
      <path d="M11.5 20h3M13 18.5v3" />
      <circle cx="20.2" cy="19.2" r="0.9" fill="currentColor" stroke="none" />
      <circle cx="22.4" cy="21.2" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

function LetterMark({ letter, className }: { letter: string; className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <text
        x="16"
        y="21"
        textAnchor="middle"
        fill="currentColor"
        style={{ fontFamily: "Inter, ui-sans-serif, sans-serif", fontSize: "14px", fontWeight: 650 }}
      >
        {letter}
      </text>
    </svg>
  );
}
