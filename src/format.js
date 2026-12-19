// CGPA = sum(gpa x credit hours) / sum(credit hours)
export function cgpa(results) {
  const credits = results.reduce((sum, r) => sum + r.creditHours, 0);
  if (!credits) return null;
  const points = results.reduce((sum, r) => sum + r.gpa * r.creditHours, 0);
  return (points / credits).toFixed(2);
}

export const yearRange = (e) => `${e.startYear} – ${e.endYear ?? 'Present'}`;

export function initials(name) {
  return (name || '?').split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('');
}
