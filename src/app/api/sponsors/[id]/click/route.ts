
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { validateSponsorUrl } from "@/lib/validateSponsorUrl";

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;

  if (!/^[1-9]\d*$/.test(id) || !Number.isSafeInteger(Number(id))) {
    return NextResponse.json(
      { error: "Invalid sponsor ID" },
      { status: 400 }
    );
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const secretKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !supabaseKey || !secretKey) {
    return NextResponse.json(
      { error: "Database configuration is missing" },
      { status: 500 }
    );
  }

  const supabase = createClient(supabaseUrl, supabaseKey);
  const today = new Date().toISOString().slice(0, 10);

  const { data: sponsor, error } = await supabase
    .from("sponsors")
    .select("sponsor_id,website_url")
    .eq("sponsor_id", Number(id))
    .eq("status", "APPROVED")
    .eq("is_active", true)
    .lte("start_date", today)
    .gte("end_date", today)
    .maybeSingle();

  if (error) {
    console.error("Sponsor lookup failed:", error.message);

    return NextResponse.json(
      { error: "Unable to verify sponsor" },
      { status: 500 }
    );
  }

  if (!sponsor) {
    return NextResponse.json(
      { error: "Sponsor not found or not eligible" },
      { status: 404 }
    );
  }

  const validation = validateSponsorUrl(sponsor.website_url);

  if (!validation.success) {
    return NextResponse.json(
      { error: "Sponsor destination is not permitted" },
      { status: 400 }
    );
  }

  // Server-only client for private analytics.
  const adminClient = createClient(supabaseUrl, secretKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });

  // Record only the sponsor ID and automatic timestamp.
  // Duplicate clicks within the same UTC minute are ignored.
  try {
    const { error: clickError } = await adminClient
      .from("sponsor_clicks")
      .insert({
        sponsor_id: sponsor.sponsor_id,
      });

    if (clickError && clickError.code !== "23505") {
      console.error("Sponsor click recording failed");
    }
  } catch {
    console.error("Sponsor analytics temporarily unavailable");
  }

  // Analytics failure must not prevent a valid redirect.
  const response = NextResponse.redirect(validation.url, 302);
  response.headers.set("Cache-Control", "no-store");
  response.headers.set("Referrer-Policy", "no-referrer");

  return response;
}
