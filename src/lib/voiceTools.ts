import "server-only";
import { createClient } from "@supabase/supabase-js";
import { executeTool } from "./voiceAgent";
import { selectSponsor, type SponsorCandidate } from "./selectSponsor";

export function runVoiceTool(name: string, args: unknown) {
  return executeTool(name, args, async (tool, input, signal) => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!url || !key) throw new Error("Database unavailable");
    const db = createClient(url, key, {auth:{persistSession:false,autoRefreshToken:false}});
    if (tool === "getPropertyDetails") {
      const {propertyId} = input as {propertyId:number};
      const {data,error} = await db.from("properties").select("property_id,address,price,bedrooms,bathrooms,square_feet,amenities,zip_code").eq("property_id",propertyId).eq("is_approved",true).abortSignal(signal).maybeSingle();
      if (error) throw new Error("Lookup failed");
      return data;
    }
    const {zipCode} = input as {zipCode:string};
    const today = new Date().toISOString().slice(0,10);
    const placement = "PROPERTY_DETAIL";
    const {data,error} = await db.from("sponsors").select("sponsor_id,business_name,website_url,status,is_active,tier,priority,placement,target_zip,start_date,end_date").eq("status","APPROVED").eq("is_active",true).eq("placement",placement).eq("target_zip",zipCode).lte("start_date",today).gte("end_date",today).abortSignal(signal);
    if (error) throw new Error("Lookup failed");
    const selected = selectSponsor({zipCode,placement,today},(data ?? []) as SponsorCandidate[]);
    return selected ? {businessName:selected.business_name, disclosure:"Sponsored business",zipCode} : null;
  });
}