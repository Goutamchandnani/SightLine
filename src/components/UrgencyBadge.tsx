import { getDaysSince, getUrgency } from "../lib/urgency";

interface UrgencyBadgeProps {
  lastContactDate: string;
}

export function UrgencyBadge({ lastContactDate }: UrgencyBadgeProps) {
  const days = getDaysSince(lastContactDate);
  const urgency = getUrgency(days);

  const config = {
    red: {
      bg: "rgba(239,68,68,0.15)",
      border: "rgba(239,68,68,0.4)",
      text: "#f87171",
      dot: "#ef4444",
    },
    amber: {
      bg: "rgba(245,158,11,0.15)",
      border: "rgba(245,158,11,0.4)",
      text: "#fbbf24",
      dot: "#f59e0b",
    },
    green: {
      bg: "rgba(34,197,94,0.15)",
      border: "rgba(34,197,94,0.4)",
      text: "#4ade80",
      dot: "#22c55e",
    },
  }[urgency];

  const label = days === 0 ? "Today" : days === 1 ? "1 day" : `${days} days`;

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "5px",
        padding: "2px 8px",
        borderRadius: "999px",
        background: config.bg,
        border: `1px solid ${config.border}`,
        fontSize: "11px",
        fontWeight: 600,
        color: config.text,
        letterSpacing: "0.02em",
        whiteSpace: "nowrap",
      }}
    >
      <span
        style={{
          width: "6px",
          height: "6px",
          borderRadius: "50%",
          background: config.dot,
          flexShrink: 0,
        }}
      />
      {label}
    </span>
  );
}
