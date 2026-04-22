"use client";

import { useMemo, useState } from "react";

interface PriceResult {
  pharmacy: string;
  price: number;
  type: string;
  affiliateUrl: string;
}

export default function ZipInput({ slug }: { slug: string }) {
  const [zip, setZip] = useState("");
  const [results, setResults] = useState<PriceResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const zipIsValid = useMemo(() => /^\d{5}$/.test(zip), [zip]);

  async function handleSearch() {
    if (loading) return;

    if (!zip) {
      setError("Please enter a ZIP code.");
      return;
    }
    if (!zipIsValid) {
      setError("ZIP code must be 5 digits.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/pricing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ drug: slug, zip }),
      });

      if (!res.ok) {
        let message = "Failed to fetch prices. Please try again.";
        try {
          const data = (await res.json()) as { error?: string };
          if (data?.error) message = data.error;
        } catch {
          // ignore
        }
        setError(message);
        setResults([]);
        return;
      }

      const data = (await res.json()) as PriceResult[];

      // Defensive: ensure array
      setResults(Array.isArray(data) ? data : []);
      if (!Array.isArray(data)) setError("Unexpected response from server.");
    } catch {
      setError("Network error. Please try again.");
      setResults([]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <form
        className="flex gap-4 items-start"
        onSubmit={(e) => {
          e.preventDefault();
          handleSearch();
        }}
      >
        <div className="space-y-2">
          <input
            className="border p-3 rounded-xl w-40"
            placeholder="ZIP code"
            inputMode="numeric"
            autoComplete="postal-code"
            maxLength={5}
            value={zip}
            onChange={(e) => {
              // keep only digits, max 5
              const next = e.target.value.replace(/\D/g, "").slice(0, 5);
              setZip(next);
              setError(null);
            }}
            disabled={loading}
          />
          {error && <p className="text-sm text-red-600">{error}</p>}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="bg-black text-white px-6 py-3 rounded-xl hover:opacity-80 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading ? "Loading..." : "Check Prices"}
        </button>
      </form>

      {results.length > 0 && (
        <div className="bg-white shadow-xl rounded-2xl p-6">
          {results.map((r, i) => (
            <div
              key={`${r.pharmacy}-${r.type}-${i}`}
              className="flex justify-between items-center py-4 border-b last:border-none"
            >
              <div>
                <p className="font-semibold">{r.pharmacy}</p>
                <p className="text-sm text-gray-500">{r.type}</p>
              </div>

              <div className="flex items-center gap-6">
                <p className="text-xl font-bold">${r.price}</p>

                <a
                  href={r.affiliateUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-emerald-500 text-white px-4 py-2 rounded-lg hover:opacity-80"
                >
                  Get Coupon
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}