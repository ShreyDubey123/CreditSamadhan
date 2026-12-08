const KEY = 'emi_afford_history_v1';
const MAX = 15;

export function loadAffordHistory() {
  try {
    return JSON.parse(sessionStorage.getItem(KEY)) || [];
  } catch {
    return [];
  }
}

export function saveAffordHistory(items) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(items.slice(0, MAX)));
  } catch {}
}

export function addAffordEntry(entry) {
  const items = loadAffordHistory();
  const next = [{ ...entry, id: crypto.randomUUID(), createdAt: Date.now() }, ...items];
  saveAffordHistory(next);
  return next.slice(0, MAX);
}

export function removeAffordEntry(id) {
  const next = loadAffordHistory().filter((i) => i.id !== id);
  saveAffordHistory(next);
  return next;
}

export function clearAffordHistory() {
  sessionStorage.removeItem(KEY);
  return [];
}