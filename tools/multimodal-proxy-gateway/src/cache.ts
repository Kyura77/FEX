import crypto from "crypto";
const cache = new Map<string, any>();
export function hashPayload(payload: any) {
  return crypto.createHash("sha256").update(JSON.stringify(payload)).digest("hex");
}
export function getCached(key: string) { return cache.get(key); }
export function setCached(key: string, value: any) { cache.set(key, value); }
