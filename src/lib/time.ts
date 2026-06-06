export function formatGmt1DateTime(iso: string) {
  const date = new Date(iso);
  const gmt1 = new Date(date.getTime() + 60 * 60 * 1000);
  return new Intl.DateTimeFormat("ru-RU", {
    timeZone: "UTC",
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit"
  }).format(gmt1);
}

export function formatGmt1DateTimeFull(iso: string) {
  const date = new Date(iso);
  const gmt1 = new Date(date.getTime() + 60 * 60 * 1000);
  return new Intl.DateTimeFormat("ru-RU", {
    timeZone: "UTC",
    weekday: "short",
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit"
  }).format(gmt1);
}
