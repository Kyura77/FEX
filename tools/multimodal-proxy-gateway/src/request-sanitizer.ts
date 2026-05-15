export function sanitizeRequest(input: any) {
  const clone = JSON.parse(JSON.stringify(input));
  const text = JSON.stringify(clone)
    .replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, "[EMAIL_REMOVED]")
    .replace(/\+?\d[\d\s().-]{7,}\d/g, "[PHONE_REMOVED]")
    .replace(/sk-[A-Za-z0-9_-]+/g, "[API_KEY_REMOVED]");
  return JSON.parse(text);
}
