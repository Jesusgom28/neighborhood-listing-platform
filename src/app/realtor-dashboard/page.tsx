
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createSupabaseBrowser } from "@/lib/supabaseBrowser";

type Analytics = {
  totalProperties: number;
  approvedProperties: number;
  pendingProperties: number;
  sponsorImpressions: number;
  sponsorClicks: number;
  sponsorCTR: number | null;
  voiceEvents: number;
  totalInquiries: number;
  updatedAt: string;
};

export default function RealtorDashboard() {
  const [analytics, setAnalytics] = useState<Analytics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [status, setStatus] = useState(0);
  const [refresh, setRefresh] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadAnalytics() {
      setLoading(true);
      setError("");
      setAnalytics(null);
      setStatus(0);

      try {
        const supabase = createSupabaseBrowser();

        const { data } = await supabase.auth.getSession();

        if (!data.session) {
          setStatus(401);
          setError("Please sign in to access the dashboard.");
          return;
        }

        const response = await fetch("/api/realtor-dashboard", {
          headers: {
            Authorization: `Bearer ${data.session.access_token}`,
          },
          cache: "no-store",
          signal: controller.signal,
        });

        const result = await response.json();

        if (!response.ok) {
          setStatus(response.status);
          setError(result.error || "Unable to load analytics.");
          return;
        }

        setAnalytics(result);
      } catch {
        if (!controller.signal.aborted) {
          setError("Analytics are temporarily unavailable.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    void loadAnalytics();

    return () => controller.abort();
  }, [refresh]);

  const metrics = analytics
    ? [
        {
          label: "Total properties",
          value: analytics.totalProperties,
        },
        {
          label: "Approved listings",
          value: analytics.approvedProperties,
        },
        {
          label: "Pending listings",
          value: analytics.pendingProperties,
        },
        {
          label: "Property inquiries",
          value: analytics.totalInquiries,
        },
        {
          label: "Sponsor impressions",
          value: analytics.sponsorImpressions,
        },
        {
          label: "Sponsor clicks",
          value: analytics.sponsorClicks,
        },
        {
          label: "Approximate sponsor CTR",
          value:
            analytics.sponsorCTR === null
              ? "N/A"
              : `${analytics.sponsorCTR}%`,
        },
        {
          label: "Unique voice webhook events",
          value: analytics.voiceEvents,
        },
      ]
    : [];

  return (
    <main className="mx-auto max-w-6xl p-6">
      <Link
        href="/"
        className="text-blue-700 underline"
      >
        Back to property listings
      </Link>

      <header className="mt-6 border-b pb-6">
        <p className="text-sm font-semibold text-blue-700">
          Neighborhood Listing Platform
        </p>

        <h1 className="mt-2 text-3xl font-bold">
          Realtor Dashboard
        </h1>

        <p className="mt-2 text-gray-700">
          Private administrative analytics for property
          listings, sponsors, inquiries, and voice activity.
        </p>
      </header>

      {loading && (
        <p role="status" className="mt-6">
          Loading analytics...
        </p>
      )}

      {error && (
        <section className="mt-6 rounded-lg border p-5">
          <p role="alert" className="text-red-700">
            {error}
          </p>

          {status === 401 ? (
            <Link
              href="/login"
              className="mt-4 inline-block text-blue-700 underline"
            >
              Sign in
            </Link>
          ) : status !== 403 ? (
            <button
              type="button"
              onClick={() => setRefresh((value) => value + 1)}
              className="mt-4 rounded bg-blue-700 px-4 py-2 text-white"
            >
              Try again
            </button>
          ) : null}
        </section>
      )}

      {analytics && !loading && (
        <>
          <section
            aria-labelledby="overview-heading"
            className="mt-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2
                id="overview-heading"
                className="text-xl font-semibold"
              >
                All-time overview
              </h2>

              <button
                type="button"
                onClick={() => setRefresh((value) => value + 1)}
                className="rounded bg-blue-700 px-4 py-2 text-white"
              >
                Refresh analytics
              </button>
            </div>

            <p className="mt-2 text-sm text-gray-600">
              Last updated:{" "}
              {new Date(analytics.updatedAt).toLocaleString()}
            </p>

            <dl className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl border bg-white p-5 shadow-sm"
                >
                  <dt className="text-sm font-medium text-gray-700">
                    {metric.label}
                  </dt>

                  <dd className="mt-3 text-3xl font-bold text-gray-900">
                    {typeof metric.value === "number"
                      ? metric.value.toLocaleString()
                      : metric.value}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="mt-8 rounded-xl border bg-gray-50 p-6 text-gray-900">
            <h2 className="text-xl font-semibold">
              Metric definitions and privacy
            </h2>

            <ul className="mt-4 list-disc space-y-3 pl-5 text-sm">
              <li>
                Impressions are deduplicated by sponsor,
                property, placement, and UTC minute.
              </li>

              <li>
                Clicks are eligible redirect requests
                deduplicated by sponsor and UTC minute.
              </li>

              <li>
                Approximate CTR equals recorded clicks
                divided by recorded impressions, multiplied
                by 100. Different tracking start dates and
                deduplication rules limit its accuracy.
              </li>

              <li>
                CTR is unavailable when no impressions
                have been recorded.
              </li>

              <li>
                Voice events represent unique recorded
                call identifiers, not completed calls.
              </li>

              <li>
                Inquiry counts do not expose customer
                identities or message contents.
              </li>

              <li>
                Dashboard analytics are restricted to
                authorized administrators.
              </li>
            </ul>
          </section>
        </>
      )}
    </main>
  );
}
