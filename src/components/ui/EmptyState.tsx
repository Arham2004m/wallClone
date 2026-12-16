import React from "react";

export type EmptyIllustration =
  | "box"
  | "dinosaur"
  | "envelope"
  | "mailbox"
  | "magnifier"
  | "padlock"
  | "360";

interface EmptyStateProps {
  illustration?: EmptyIllustration;
  title: string;
  description?: React.ReactNode;
  cta?: React.ReactNode;
  secondaryLink?: React.ReactNode;
  circleBg?: "blue" | "yellow";
  className?: string;
}

function IllustrationSvg({ type }: { type: EmptyIllustration }) {
  switch (type) {
    case "360":
      return (
        <svg viewBox="0 0 120 120" className="w-28 h-28" fill="none">
          <rect x="26" y="34" width="68" height="48" rx="6" fill="#0071DC" opacity="0.16" />
          <path d="M26 52C26 42 41 36 60 36C79 36 94 42 94 52" stroke="#0053E2" strokeWidth="3" strokeDasharray="4 4" />
          <circle cx="60" cy="58" r="18" fill="#FFFFFF" stroke="#0053E2" strokeWidth="2.5" />
          <text x="60" y="63" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0053E2">
            360°
          </text>
          <path d="M38 82L60 92L82 82" stroke="#FFC220" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case "dinosaur":
      return (
        <svg viewBox="0 0 120 120" className="w-28 h-28" fill="none">
          <path d="M40 88V68C40 52 50 40 65 40H78C84 40 88 44 88 50C88 56 83 60 76 60H68V88H58V74H48V88H40Z" fill="#2A8703" />
          <circle cx="77" cy="47" r="2.2" fill="#FFFFFF" />
          <path d="M40 72L26 78L35 64" fill="#2A8703" />
          <rect x="52" y="34" width="4" height="6" rx="1" fill="#FFC220" />
          <rect x="60" y="32" width="4" height="8" rx="1" fill="#FFC220" />
        </svg>
      );
    case "envelope":
      return (
        <svg viewBox="0 0 120 120" className="w-28 h-28" fill="none">
          <rect x="24" y="36" width="72" height="50" rx="6" fill="#FFFFFF" stroke="#0053E2" strokeWidth="2.5" />
          <path d="M26 40L60 66L94 40" stroke="#0053E2" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="88" cy="36" r="10" fill="#FFC220" />
          <path d="M84 36H92M88 32V40" stroke="#041E42" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "mailbox":
      return (
        <svg viewBox="0 0 120 120" className="w-28 h-28" fill="none">
          <rect x="56" y="72" width="8" height="24" fill="#74767C" />
          <path d="M32 54C32 42 42 34 54 34H74C84 34 90 42 90 54V72H32V54Z" fill="#0071DC" />
          <path d="M32 54C32 42 40 34 48 34C56 34 62 42 62 54V72H32V54Z" fill="#0053E2" />
          <rect x="74" y="36" width="4" height="22" fill="#FFC220" />
          <rect x="74" y="36" width="12" height="7" rx="1.5" fill="#FFC220" />
        </svg>
      );
    case "magnifier":
      return (
        <svg viewBox="0 0 120 120" className="w-28 h-28" fill="none">
          <circle cx="54" cy="54" r="24" fill="#FFFFFF" stroke="#0053E2" strokeWidth="3" />
          <path d="M72 72L90 90" stroke="#0053E2" strokeWidth="5" strokeLinecap="round" />
          <text x="54" y="61" textAnchor="middle" fontSize="22" fontWeight="700" fill="#FFC220">
            ?
          </text>
        </svg>
      );
    case "padlock":
      return (
        <svg viewBox="0 0 120 120" className="w-28 h-28" fill="none">
          <path d="M44 52V40C44 31 51 24 60 24C69 24 76 31 76 40V52" stroke="#0053E2" strokeWidth="4" strokeLinecap="round" />
          <rect x="34" y="52" width="52" height="40" rx="8" fill="#0071DC" />
          <circle cx="60" cy="69" r="5" fill="#FFC220" />
          <rect x="58" y="72" width="4" height="9" rx="2" fill="#FFC220" />
        </svg>
      );
    case "box":
    default:
      return (
        <svg viewBox="0 0 120 120" className="w-28 h-28" fill="none">
          <path d="M28 46L60 30L92 46V78L60 94L28 78V46Z" fill="#FFFFFF" stroke="#0053E2" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M28 46L60 62L92 46" stroke="#0053E2" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M60 62V94" stroke="#0053E2" strokeWidth="2.5" />
          <path d="M44 38L76 54" stroke="#FFC220" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
  }
}

export function EmptyState({
  illustration = "box",
  title,
  description,
  cta,
  secondaryLink,
  circleBg = "blue",
  className = "",
}: EmptyStateProps) {
  return (
    <div className={`flex flex-col items-center justify-center text-center py-12 px-6 ${className}`}>
      <div
        className={`w-[168px] h-[168px] rounded-full flex items-center justify-center mb-5 ${
          circleBg === "yellow" ? "bg-yellow-400" : "bg-blue-50"
        }`}
      >
        <IllustrationSvg type={illustration} />
      </div>
      <h3 className="text-[19px] leading-7 font-bold text-text-900 max-w-md">
        {title}
      </h3>
      {description && (
        <p className="mt-2 text-[14px] leading-5 text-text-500 max-w-md">
          {description}
        </p>
      )}
      {cta && <div className="mt-5">{cta}</div>}
      {secondaryLink && <div className="mt-3">{secondaryLink}</div>}
    </div>
  );
}
