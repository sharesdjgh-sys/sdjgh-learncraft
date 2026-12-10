/** A short-lived, same-tab draft carried through sign-in; never sent automatically. */
export const LANDING_QUESTION_KEY = "learncraft:landing-question:v1";
export const LANDING_QUESTION_LIMIT = 2400;
const MAX_AGE_MS = 20 * 60 * 1000;

export function readLandingQuestion(storage?: Storage, now = Date.now()): string | null {
  try {
    storage ??= window.sessionStorage;
    const raw = storage.getItem(LANDING_QUESTION_KEY);
    if (!raw) return null;
    const value: unknown = JSON.parse(raw);
    if (typeof value === "object" && value !== null && "question" in value && "createdAt" in value
      && typeof value.question === "string" && value.question.trim().length > 0
      && value.question.length <= LANDING_QUESTION_LIMIT && typeof value.createdAt === "number"
      && value.createdAt <= now && now - value.createdAt < MAX_AGE_MS) return value.question.trim();
    storage.removeItem(LANDING_QUESTION_KEY);
  } catch { /* Unavailable or malformed drafts must not block learning. */ }
  return null;
}

export function saveLandingQuestion(question: string, storage: Storage = window.sessionStorage) {
  const text = question.trim();
  if (!text) { storage.removeItem(LANDING_QUESTION_KEY); return; }
  if (text.length > LANDING_QUESTION_LIMIT) throw new Error("Question exceeds draft limit");
  storage.setItem(LANDING_QUESTION_KEY, JSON.stringify({ question: text, createdAt: Date.now() }));
}

export function takeLandingQuestion(storage?: Storage): string | null {
  try {
    storage ??= window.sessionStorage;
    const question = readLandingQuestion(storage);
    storage.removeItem(LANDING_QUESTION_KEY);
    return question;
  } catch { return null; }
}
