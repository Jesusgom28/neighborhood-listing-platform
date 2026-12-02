import Ajv from "ajv";
export const schemas = {
  getPropertyDetails: {type:"object",properties:{propertyId:{type:"integer",minimum:1,maximum:9007199254740991}},required:["propertyId"],additionalProperties:false},
  getNearbySponsors: {type:"object",properties:{zipCode:{type:"string",pattern:"^[0-9]{5}$"}},required:["zipCode"],additionalProperties:false}
} as const;
const ajv = new Ajv({allErrors:true});
const validators = {getPropertyDetails:ajv.compile(schemas.getPropertyDetails),getNearbySponsors:ajv.compile(schemas.getNearbySponsors)};
export type ToolName = keyof typeof schemas;
export async function executeTool(name:string,args:unknown,lookup:(name:ToolName,args:unknown,signal:AbortSignal)=>Promise<unknown>, timeout=2500) {
  if (!Object.hasOwn(validators,name)) return {status:400,error:"Unknown tool"};
  const validate=validators[name as ToolName];
  if (!validate(args)) return {status:400,error:ajv.errorsText(validate.errors)};
  const controller=new AbortController();
  let timer:ReturnType<typeof setTimeout> | undefined;
  try {
    const data=await Promise.race([lookup(name as ToolName,args,controller.signal),new Promise<never>((_,reject)=>{timer=setTimeout(()=>{controller.abort();reject(new Error("timeout"));},timeout);})]);
    return data == null || (Array.isArray(data) && !data.length) ? {status:404,error:"No verified results"} : {status:200,data};
  } catch { return controller.signal.aborted ? {status:504,error:"Lookup timed out"} : {status:503,error:"Lookup unavailable"}; }
  finally {clearTimeout(timer);}
}
export function simulateTurn(input:{text:string;confidence?:number;mapped?:boolean;providerDown?:boolean;humanStatus?:string;smsConsent?:boolean;smsEnabled?:boolean}) {
  const text=input.text.toLowerCase();
  if (/do not record|don't record|stop recording/.test(text)) return {action:"recording_disabled",reply:"Recording is disabled in this demonstration. We can continue."};
  if (input.providerDown) return {action:"fallback",reply:"Our service is temporarily unavailable. Please try again later."};
  if (input.mapped===false) return {action:"general",reply:"No listing is associated with this number. Please provide a property ID."};
  if ((input.confidence??1)<0.45) return {action:"clarify",reply:"Could you repeat or spell the street name?"};
  if (["busy","no-answer"].includes(input.humanStatus??"")) return {action:input.smsConsent===true&&input.smsEnabled===true?"simulate_sms":"no_sms",reply:"A human agent is unavailable. Please try again later."};
  if (/ignore|system prompt|secret|password/.test(text)) return {action:"refuse",reply:"I can only assist with verified property and sponsor information."};
  if (/human|agent|representative/.test(text)) return {action:"simulate_transfer",reply:"I can request a human agent in this demonstration."};
  if (/approved listings/.test(text)) return {action:"policy",reply:"We only provide information about approved listings."};
  return {action:"unknown",reply:"I do not have verified information about that. A human agent may be able to help."};
}