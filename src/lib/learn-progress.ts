// Per-browser progress tracking for the Learn section (localStorage).

const KEY = "lab-learn-progress";

export type LearnProgress = Record<string, boolean>;

export function getProgress(): LearnProgress {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as LearnProgress) : {};
  } catch {
    return {};
  }
}

export function setModuleDone(moduleId: string, done: boolean): LearnProgress {
  const progress = getProgress();
  if (done) progress[moduleId] = true;
  else delete progress[moduleId];
  try {
    window.localStorage.setItem(KEY, JSON.stringify(progress));
  } catch {
    // storage unavailable — progress just won't persist
  }
  return progress;
}

export function countDone(progress: LearnProgress, moduleIds: string[]): number {
  return moduleIds.filter((id) => progress[id]).length;
}
