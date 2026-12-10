# Data dictionary
Logical schema summary; SQL migrations are authoritative for exact types, constraints and defaults.

| Table | Key and important fields | Purpose |
|---|---|---|
| profiles | user_id UUID; display_name, is_admin, created_at | Auth-linked profile and trusted admin flag |
| properties | property_id; owner_id, address JSONB, price, bedrooms, bathrooms, square_feet, amenities, zip_code, is_approved | Property records and approval |
| sponsors | sponsor_id; business_name, website_url, status, is_active, tier, priority, placement, target_zip, start_date, end_date | Campaign eligibility |
| property_sponsors | property_id + sponsor_id | Property/sponsor relationship |
| inquiries | inquiry_id; property_id, sender_id, message, created_at | Signed-in user inquiries |
| sponsor_impressions | impression_id; sponsor_id, property_id, placement, created_at | Deduplicated exposure events |
| sponsor_marketing_copy | sponsor association, copy, review status, approval metadata | Human-reviewed marketing text; see migrations 010–011 for exact columns |
| telephony_events | call_sid, response_xml, created_at | Idempotent webhook response cache |
| sponsor_clicks | click_id; sponsor_id, created_at | Deduplicated redirect requests |

Profiles reference auth.users. Properties reference owner profiles; inquiries reference property and sender. Sponsorship links and analytics reference sponsor/property records as applicable. RLS is enabled on all nine tables. Migration 013 removes client grants from sponsor impressions.

Dashboard CTR = 100 × recorded clicks / recorded impressions, rounded to two decimals; undefined when impressions are zero. Tracking windows may differ. Voice events count distinct stored CallSid values, not completed calls.
