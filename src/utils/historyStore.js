const KEY = 'emi_history_v1';
const MAX_ITEMS = 20;

export function loadHistory() {
  try {
    const raw = sessionStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveHistory(items) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(items.slice(0, MAX_ITEMS)));
  } catch {
    /* ignore quota errors */
  }
}

export function addToHistory(entry) {
  const items = loadHistory();
  const next = [{ ...entry, id: crypto.randomUUID(), createdAt: Date.now() }, ...items];
  saveHistory(next);
  return next.slice(0, MAX_ITEMS);
}

export function removeFromHistory(id) {
  const next = loadHistory().filter((i) => i.id !== id);
  saveHistory(next);
  return next;
}

export function clearHistory() {
  sessionStorage.removeItem(KEY);
  return [];
}