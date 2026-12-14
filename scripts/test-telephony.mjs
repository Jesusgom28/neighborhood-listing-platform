import {createHmac, randomBytes} from "node:crypto";
import assert from "node:assert/strict";
const url = process.env.TWILIO_VOICE_WEBHOOK_URL;
const token = process.env.TWILIO_AUTH_TOKEN;
if (!url || !token || !/^http:\/\/(localhost|127\.0\.0\.1):\d+\//.test(url)) throw new Error("Configure local test URL and token first");
const fields = new URLSearchParams({CallSid:"CA"+randomBytes(16).toString("hex"),From:"+15550100000"});
async function send(params, invalid=false) {
  const data = url + [...params.keys()].sort().map(k=>k+params.get(k)).join("");
  const signature = invalid ? "invalid" : createHmac("sha1",token).update(data).digest("base64");
  const res = await fetch(url,{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded","X-Twilio-Signature":signature},body:params});
  return {status:res.status,body:await res.text()};
}
const invalid = await send(fields,true); assert.equal(invalid.status,403); console.log("Invalid signature:",invalid);
const missing = await send(new URLSearchParams()); assert.equal(missing.status,400); console.log("Missing fields:",missing);
const first = await send(fields); assert.equal(first.status,200); assert.match(first.body,/Welcome to the Neighborhood/); console.log("Valid:",first);
const retry = await send(fields); assert.deepEqual(retry,first); console.log("Retry response matches:",retry);
console.log("Check server logs for accepted and duplicate events; verify one database row for",fields.get("CallSid"));