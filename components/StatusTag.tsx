// Colored semantic status tag used across metrics, failure rows, and projects.

export type StatusTagColor = "green" | "amber" | "red" | "blue";

interface StatusTagProps {
  color: StatusTagColor;
  label: string;
  className?: string;
}

export function StatusTag({ color, label, className = "" }: StatusTagProps) {
  return <span className={`tag tag-${color} ${className}`}>{label}</span>;
}
