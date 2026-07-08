export function formatDate(date) {
  if (!date) return "-";

  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date(date));
}

export function formatShortDate(date) {
  if (!date) return "-";

  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(date));
}

export function getToday() {
  return new Date().toISOString().split("T")[0];
}

export function getCurrentMonth() {
  return new Date().toLocaleString("id-ID", {
    month: "long",
    year: "numeric",
  });
}

export function sortNewest(data = []) {
  return [...data].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );
}

export function sortOldest(data = []) {
  return [...data].sort(
    (a, b) => new Date(a.date) - new Date(b.date)
  );
}