export function makeId(prefix = 'id'): string {
  // Simple RN-safe id generator (no extra deps).
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

