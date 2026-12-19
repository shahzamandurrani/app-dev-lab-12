// Given: do not edit.
// The one place that touches localStorage. The saga calls these through call(),
// so a test can swap them out and a reducer never sees the browser.
export const STORAGE_KEY = 'portfolio.data';

export function loadPortfolio() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null; // corrupt JSON: start from the seed data
  }
}

export function savePortfolio(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return true;
  } catch {
    return false; // storage full (too many pictures): keep running, just unsaved
  }
}
