const key = "libra.reading-list.v1";

export function readingList() {
  try {
    const ids = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(ids) ? ids.filter(id => typeof id === "string") : [];
  } catch { return []; }
}

export function toggleBook(id) {
  const ids = new Set(readingList());
  if (ids.has(id)) ids.delete(id);
  else ids.add(id);
  localStorage.setItem(key, JSON.stringify([...ids]));
  return ids.has(id);
}
