import type { ReactNode } from "react";

// Parses backtick code chips and [[g:...]], [[r:...]], [[a:...]], [[b:...]] highlights.
const TOKEN_REGEX = /(`[^`]+`|\[\[[grab]:[^\]]+\]\])/g;

const COLOR_MAP: Record<string, string> = {
  g: "var(--green)",
  r: "var(--red)",
  a: "var(--amber)",
  b: "var(--blue)",
};

export function RichText({ text }: { text: string }) {
  const parts = text.split(TOKEN_REGEX);

  return (
    <>
      {parts.map((part, idx): ReactNode => {
        if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
          return (
            <code
              key={idx}
              className="rounded-[4px] bg-[rgba(255,255,255,0.08)] px-[6px] py-[2px] font-mono text-[0.9em] text-[var(--text)]"
            >
              {part.slice(1, -1)}
            </code>
          );
        }

        const colorMatch = part.match(/^\[\[([grab]):([^\]]+)\]\]$/);
        if (colorMatch) {
          const [, code, inner] = colorMatch;
          return (
            <span key={idx} style={{ color: COLOR_MAP[code] }}>
              {inner}
            </span>
          );
        }

        return part;
      })}
    </>
  );
}
