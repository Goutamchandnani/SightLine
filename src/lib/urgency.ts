export function getDaysSince(dateStr: string): number {
  const diff = Date.now() - new Date(dateStr).getTime();
  return Math.max(0, Math.floor(diff / (1000 * 60 * 60 * 24)));
}

export function getUrgency(days: number): "red" | "amber" | "green" {
  if (days > 7) return "red";
  if (days >= 3) return "amber";
  return "green";
}
