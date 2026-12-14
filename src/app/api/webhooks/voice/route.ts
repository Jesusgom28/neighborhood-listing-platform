import { createSupabaseAdmin } from "@/lib/supabaseAdmin";
import { FALLBACK, WELCOME, maskPhone, readBody, validFields, verifySignature } from "@/lib/telephony";
export const runtime = "nodejs";
function xml(body: string) {
  return new Response(body, {headers:{"Content-Type":"text/xml; charset=utf-8","Cache-Control":"no-store"}});
}
export async function POST(request: Request) {
  const token = process.env.TWILIO_AUTH_TOKEN;
  const url = process.env.TWILIO_VOICE_WEBHOOK_URL;
  if (!token || !url) return new Response("Webhook unavailable", {status:503});
  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/x-www-form-urlencoded") return new Response("Unsupported media type", {status:415});
  let fields: URLSearchParams;
  try { fields = new URLSearchParams(await readBody(request)); }
  catch (error) { return new Response("Invalid request body", {status:error instanceof RangeError ? 413 : 400}); }
  if (!verifySignature(url, fields, token, request.headers.get("x-twilio-signature") ?? "")) return new Response("Invalid signature", {status:403});
  if (!validFields(fields)) return new Response("Invalid call fields", {status:400});
  const callSid = fields.get("CallSid")!;
  try {
    const db = createSupabaseAdmin();
    const {error} = await db.from("telephony_events").insert({call_sid:callSid,response_xml:WELCOME}).abortSignal(AbortSignal.timeout(2500));
    if (error?.code === "23505") {
      const cached = await db.from("telephony_events").select("response_xml").eq("call_sid",callSid).abortSignal(AbortSignal.timeout(2500)).single();
      if (cached.error || !cached.data) throw new Error("Cache unavailable");
      console.log("voice_webhook", {callSid,status:"duplicate"});
      return xml(cached.data.response_xml);
    }
    if (error) throw new Error("Event storage failed");
    console.log("voice_webhook", {callSid,status:"accepted",from:maskPhone(fields.get("From")!)});
    return xml(WELCOME);
  } catch {
    console.log("voice_webhook", {callSid,status:"fallback"});
    return xml(FALLBACK);
  }
}