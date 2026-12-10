import assert from "node:assert/strict";
import { LANDING_QUESTION_KEY, LANDING_QUESTION_LIMIT, readLandingQuestion, saveLandingQuestion, takeLandingQuestion } from "../src/lib/landing-question";

const values = new Map<string, string>();
const storage: Storage = {
  get length() { return values.size; },
  clear: () => values.clear(),
  key: (index) => [...values.keys()][index] ?? null,
  getItem: (key) => values.get(key) ?? null,
  setItem: (key, value) => { values.set(key, value); },
  removeItem: (key) => { values.delete(key); },
};

const question = "땀이 마르면 왜 시원해져?\n그림으로도 보고 싶어.";
saveLandingQuestion(`  ${question}  `, storage);
assert.equal(readLandingQuestion(storage), question);
assert.equal(takeLandingQuestion(storage), question);
assert.equal(takeLandingQuestion(storage), null, "A consumed question must not reappear in another unit");

saveLandingQuestion(question, storage);
saveLandingQuestion("   ", storage);
assert.equal(readLandingQuestion(storage), null, "Starting without a question clears a previous pending draft");

const now = Date.now();
storage.setItem(LANDING_QUESTION_KEY, JSON.stringify({ question, createdAt: now - 20 * 60 * 1000 }));
assert.equal(readLandingQuestion(storage, now), null, "Expired drafts must not cross later sessions");
assert.equal(storage.getItem(LANDING_QUESTION_KEY), null);
for (const value of ["{broken", "null", JSON.stringify({ question: 12, createdAt: now }), JSON.stringify({ question, createdAt: now + 1000 })]) {
  storage.setItem(LANDING_QUESTION_KEY, value);
  assert.equal(readLandingQuestion(storage, now), null);
}
assert.throws(() => saveLandingQuestion("가".repeat(LANDING_QUESTION_LIMIT + 1), storage));
const blockedStorage = { ...storage, getItem: () => { throw new Error("Storage disabled"); } };
assert.equal(readLandingQuestion(blockedStorage), null);
assert.equal(takeLandingQuestion(blockedStorage), null);
assert.equal(readLandingQuestion(), null, "A missing browser must not break server-side imports");
console.log("Landing question: handoff, one-time consumption, empty start, expiry, malformed data, and unavailable storage passed.");
