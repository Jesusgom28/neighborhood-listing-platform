import { createHmac, timingSafeEqual } from "node:crypto";

export const MAX_BODY = 16384;
export const WELCOME = '<?xml version="1.0" encoding="UTF-8"?><Response><Say>Welcome to the Neighborhood Listing Platform. This is an automated assistant demonstration. Recording is not enabled.</Say></Response>';
export const FALLBACK = '<?xml version="1.0" encoding="UTF-8"?><Response><Say>Our service is temporarily unavailable. Please try again later.</Say><Hangup/></Response>';
export function sign(url: string, fields: URLSearchParams, token: string) {
  const keys = [...new Set(fields.keys())].sort();
  const data = url + keys.map(k => k + [...new Set(fields.getAll(k))].sort().join(k)).join("");
  return createHmac("sha1", token).update(data).digest("base64");
}
export function verifySignature(url: string, fields: URLSearchParams, token: string, signature: string) {
  if (!token || !signature) return false;
  const expected = Buffer.from(sign(url, fields, token));
  const actual = Buffer.from(signature);
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}
export function maskPhone(phone: string) {
  return /^\+\d{7,15}$/.test(phone) ? `***${phone.slice(-4)}` : "redacted";
}
export function validFields(fields: URLSearchParams) {
  return fields.getAll("CallSid").length === 1 && fields.getAll("From").length === 1 && /^CA[0-9a-fA-F]{32}$/.test(fields.get("CallSid") ?? "") && /^\+\d{7,15}$/.test(fields.get("From") ?? "");
}
export async function readBody(request: Request) {
  const reader = request.body?.getReader();
  if (!reader) return "";
  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    while (true) {
      const {done, value} = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > MAX_BODY) { await reader.cancel(); throw new RangeError("Body too large"); }
      chunks.push(value);
    }
    return Buffer.concat(chunks).toString("utf8");
  } finally { reader.releaseLock(); }
}