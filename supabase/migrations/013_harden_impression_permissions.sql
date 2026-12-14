
-- CIS 3610 Neighborhood Listing Platform
-- Migration 013: Harden sponsor impression permissions

-- Preserve row-level security.
ALTER TABLE public.sponsor_impressions
ENABLE ROW LEVEL SECURITY;

-- Remove unnecessary client privileges.
REVOKE ALL PRIVILEGES
ON TABLE public.sponsor_impressions
FROM PUBLIC, anon, authenticated;

-- Restrict access to the identity sequence.
REVOKE ALL PRIVILEGES
ON SEQUENCE public.sponsor_impressions_impression_id_seq
FROM PUBLIC, anon, authenticated;

-- Allow trusted server-side analytics and recording.
GRANT SELECT, INSERT
ON TABLE public.sponsor_impressions
TO service_role;

GRANT USAGE
ON SEQUENCE public.sponsor_impressions_impression_id_seq
TO service_role;
