
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const headers = { "Cache-Control": "private, no-store" };

  function respond(data: object, status = 200) {
    return NextResponse.json(data, { status, headers });
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const publicKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const secretKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !publicKey || !secretKey) {
    return respond({ error: "Database configuration is missing" }, 500);
  }

  const authorization = request.headers.get("authorization");
  const match = authorization?.match(/^Bearer\s+(\S+)$/i);

  if (!match) {
    return respond({ error: "Authentication required" }, 401);
  }

  const options = {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  };

  try {
    const authClient = createClient(url, publicKey, options);

    const { data: authData, error: authError } =
      await authClient.auth.getUser(match[1]);

    if (authError || !authData.user) {
      return respond({ error: "Invalid or expired session" }, 401);
    }

    const adminClient = createClient(url, secretKey, options);

    // Verify administrator permissions before accessing analytics.
    const { data: profile, error: profileError } = await adminClient
      .from("profiles")
      .select("is_admin")
      .eq("user_id", authData.user.id)
      .maybeSingle();

    if (profileError) {
      return respond({ error: "Unable to verify permissions" }, 500);
    }

    if (profile?.is_admin !== true) {
      return respond({ error: "Administrator access required" }, 403);
    }

    // Retrieve aggregate counts without returning personal information.
    const [
      properties,
      approved,
      pending,
      impressions,
      clicks,
      voiceEvents,
      inquiries,
    ] = await Promise.all([
      adminClient
        .from("properties")
        .select("property_id", { count: "exact", head: true }),

      adminClient
        .from("properties")
        .select("property_id", { count: "exact", head: true })
        .eq("is_approved", true),

      adminClient
        .from("properties")
        .select("property_id", { count: "exact", head: true })
        .eq("is_approved", false),

      adminClient
        .from("sponsor_impressions")
        .select("impression_id", { count: "exact", head: true }),

      adminClient
        .from("sponsor_clicks")
        .select("click_id", { count: "exact", head: true }),

      adminClient
        .from("telephony_events")
        .select("call_sid", { count: "exact", head: true }),

      adminClient
        .from("inquiries")
        .select("inquiry_id", { count: "exact", head: true }),
    ]);

    const results = [
      properties,
      approved,
      pending,
      impressions,
      clicks,
      voiceEvents,
      inquiries,
    ];

    // Never substitute fabricated zero values for database failures.
    if (results.some((result) =>
      result.error || result.count === null
    )) {
      console.error("Dashboard analytics query failed");

      return respond(
        { error: "Analytics are temporarily unavailable" },
        503
      );
    }

    const impressionCount = impressions.count ?? 0;
    const clickCount = clicks.count ?? 0;

    const ctr = impressionCount > 0
      ? Number(((clickCount / impressionCount) * 100).toFixed(2))
      : null;

    return respond({
      totalProperties: properties.count,
      approvedProperties: approved.count,
      pendingProperties: pending.count,
      sponsorImpressions: impressionCount,
      sponsorClicks: clickCount,
      sponsorCTR: ctr,
      voiceEvents: voiceEvents.count,
      totalInquiries: inquiries.count,
      updatedAt: new Date().toISOString(),
    });
  } catch {
    console.error("Dashboard service unavailable");

    return respond(
      { error: "Analytics are temporarily unavailable" },
      503
    );
  }
}
