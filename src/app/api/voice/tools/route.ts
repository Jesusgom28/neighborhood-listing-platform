import { timingSafeEqual } from "node:crypto";
import { readBody } from "@/lib/telephony";
import { runVoiceTool } from "@/lib/voiceTools";
export const runtime = "nodejs";
export async function POST(request: Request) {
  const key = process.env.VOICE_TOOL_TOKEN;
  if (!key) return Response.json({error:"Unavailable"},{status:503});
  const expected = Buffer.from(`Bearer ${key}`);
  const actual = Buffer.from(request.headers.get("authorization") ?? "");
  if (expected.length !== actual.length || !timingSafeEqual(expected,actual)) return Response.json({error:"Unauthorized"},{status:401});
  if (request.headers.get("content-type")?.split(";")[0].trim() !== "application/json") return Response.json({error:"Unsupported media type"},{status:415});
  let body: unknown;
  try { body = JSON.parse(await readBody(request)); } catch (e) { return Response.json({error:"Invalid body"},{status:e instanceof RangeError ? 413 : 400}); }
  if (!body || typeof body !== "object" || !("name" in body) || typeof body.name !== "string" || !("args" in body)) return Response.json({error:"Invalid tool request"},{status:400});
  const result = await runVoiceTool(body.name,body.args);
  console.log("voice_tool",{status:result.status});
  return Response.json(result,{status:result.status,headers:{"Cache-Control":"no-store"}});
}