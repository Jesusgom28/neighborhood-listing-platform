
-- Migration 012: Privacy-conscious sponsor click tracking

CREATE TABLE public.sponsor_clicks (
    click_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    sponsor_id INTEGER NOT NULL
        REFERENCES public.sponsors(sponsor_id),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.sponsor_clicks
ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON public.sponsor_clicks
FROM PUBLIC, anon, authenticated;

GRANT SELECT, INSERT ON public.sponsor_clicks
TO service_role;

GRANT USAGE ON SEQUENCE public.sponsor_clicks_click_id_seq
TO service_role;

CREATE UNIQUE INDEX idx_sponsor_clicks_minute
ON public.sponsor_clicks (
    sponsor_id,
    date_trunc('minute', created_at AT TIME ZONE 'UTC')
);

GRANT SELECT ON public.sponsor_impressions
TO service_role;
