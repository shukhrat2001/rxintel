"use client";

import { useMemo, useState } from "react";

export type Pharmacy = {
  name: string;
  price: string;
  distance: string;
  code?: string; // if missing => cash price / no coupon
  best?: boolean;
  logoText?: string; // e.g. "WM"
  logoVariant?: "walmart" | "cvs" | "walgreens";
};

export type DrugUIProps = {
  drugName?: string;        // e.g. "Ozempic"
  drugSubtitle?: string;    // e.g. "Ozempic (semaglutide)"
  defaultZip?: string;      // e.g. "68164"
  pharmacies?: Pharmacy[];
};

type ModalState =
  | {
      open: boolean;
      pharmacy: string;
      price: string;
      code?: string; // present => coupon; absent => cash price
    }
  | null;

const defaultPharmacies: Pharmacy[] = [
  {
    name: "Walmart Pharmacy",
    price: "$105",
    code: "WM8821-OZM",
    distance: "1.2 mi away",
    best: true,
    logoText: "WM",
    logoVariant: "walmart",
  },
  {
    name: "CVS Pharmacy",
    price: "$117",
    code: "CVS4412-OZM",
    distance: "0.8 mi away",
    logoText: "CVS",
    logoVariant: "cvs",
  },
  {
    name: "Walgreens",
    price: "$130",
    distance: "2.1 mi away",
    logoText: "WAG",
    logoVariant: "walgreens",
  },
];

function logoClass(variant?: Pharmacy["logoVariant"]) {
  if (variant === "walmart") return "pharmacy-logo logo-walmart";
  if (variant === "cvs") return "pharmacy-logo logo-cvs";
  if (variant === "walgreens") return "pharmacy-logo logo-walgreens";
  return "pharmacy-logo";
}

export default function DrugUI({
  drugName = "Ozempic",
  drugSubtitle = "Ozempic (semaglutide)",
  defaultZip = "68164",
  pharmacies = defaultPharmacies,
}: DrugUIProps) {
  const [zip, setZip] = useState(defaultZip);
  const [zipShown, setZipShown] = useState(defaultZip);

  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const [copied, setCopied] = useState(false);
  const [modal, setModal] = useState<ModalState>(null);

  const sectionTitle = useMemo(() => `${pharmacies.length} prices near ${zipShown}`, [zipShown, pharmacies.length]);

  function refreshPrices() {
    const next = (zip || "").trim();
    setZipShown(next || "_____");
  }

  function openModal(p: Pharmacy) {
    setCopied(false);
    // IMPORTANT: map Pharmacy -> modal shape (fixes your TS error)
    setModal({
      open: true,
      pharmacy: p.name,
      price: p.price,
      code: p.code,
    });
  }

  function closeModal() {
    setModal(null);
    setCopied(false);
  }

  async function copyCode() {
    if (!modal?.code) return;

    try {
      await navigator.clipboard.writeText(modal.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore (clipboard may be blocked in some environments)
    }
  }

  function subscribeAlert() {
    if (!email.trim()) return;
    setSubscribed(true);
  }

  return (
    <>
      <div className="hero">
        <div className="hero-tag">Free drug pricing tool</div>
        <h1>
          Compare prices for
          <br />
          <em>{drugName}</em> near you
        </h1>
        <p>Instant pharmacy prices — no insurance needed. Save up to 60%.</p>

        <div className="search-card">
          <span className="search-label">Your zip code</span>

          <div className="search-row">
            <div className="drug-name">{drugSubtitle}</div>

            <input
              className="zip-input"
              type="text"
              value={zip}
              maxLength={5}
              placeholder="ZIP"
              onChange={(e) => setZip(e.target.value.replace(/\D/g, ""))}
            />

            <button className="check-btn" onClick={refreshPrices}>
              Check prices
            </button>
          </div>

          <div className="stats-row">
            <div className="stat">
              <div className="stat-num">60K+</div>
              <div className="stat-label">pharmacies</div>
            </div>
            <div className="stat">
              <div className="stat-num">$0</div>
              <div className="stat-label">cost to use</div>
            </div>
            <div className="stat">
              <div className="stat-num">2 min</div>
              <div className="stat-label">to save</div>
            </div>
          </div>
        </div>
      </div>

      <div className="main">
        <div className="section-head">
          <span className="section-title">{sectionTitle}</span>
          <button className="sort-pill" type="button">
            Sort: lowest first
          </button>
        </div>

        {pharmacies.map((p) => (
          <div key={p.name} className={`pharmacy-card ${p.best ? "best" : ""}`}>
            {p.best && <div className="best-badge">Best price</div>}

            <div
              className={logoClass(p.logoVariant)}
              style={p.logoText === "WAG" ? { fontSize: 10 } : undefined}
            >
              {p.logoText ?? p.name.slice(0, 2).toUpperCase()}
            </div>

            <div className="pharmacy-info">
              <div className="pharmacy-name">{p.name}</div>
              <div className="pharmacy-sub">
                {p.code ? (
                  <span className="tag">
                    <svg width="10" height="10" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
                      <path d="M6 1L7.5 4.5L11 5L8.5 7.5L9 11L6 9.5L3 11L3.5 7.5L1 5L4.5 4.5Z" />
                    </svg>
                    Coupon available
                  </span>
                ) : (
                  <span className="tag cash">Cash price</span>
                )}
                · {p.distance}
              </div>
            </div>

            <div className="price-col">
              <div className="price">{p.price}</div>
              <div className="price-note">{p.code ? "with coupon" : "cash price"}</div>
            </div>

            <button className="coupon-btn" type="button" onClick={() => openModal(p)}>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <rect x="1" y="4" width="14" height="9" rx="2" />
                <path d="M11 4V3a3 3 0 00-6 0v1" />
                <path d="M8 9v1" strokeLinecap="round" />
              </svg>
              {p.code ? "Get coupon" : "View details"}
            </button>
          </div>
        ))}

        <div className="info-grid">
          <div className="info-card">
            <div className="info-card-icon">💊</div>
            <h3>What is {drugName}?</h3>
            <p>Drug information placeholder. Replace with your real copy per medication.</p>
          </div>
          <div className="info-card">
            <div className="info-card-icon">🏷️</div>
            <h3>How coupons work</h3>
            <p>Show the code at the pharmacy counter — no insurance required. Prices may vary by dose.</p>
          </div>
        </div>

        <div className="alert-box">
          <div className="alert-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
            </svg>
          </div>

          <div className="alert-content">
            <h3>Get price drop alerts</h3>

            {!subscribed ? (
              <>
                <p>We&apos;ll email you when {drugName} drops below your target price.</p>
                <div className="alert-form">
                  <input
                    className="alert-input"
                    type="email"
                    placeholder="your@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <button className="alert-btn" type="button" onClick={subscribeAlert}>
                    Notify me
                  </button>
                </div>
              </>
            ) : (
              <p style={{ color: "var(--brand)", fontWeight: 600, fontSize: 14 }}>
                ✓ You&apos;re subscribed! You&apos;ll be notified at {email} when prices drop.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Modal */}
      <div
        className={`modal-overlay ${modal?.open ? "open" : ""}`}
        onClick={(e) => {
          if (e.target === e.currentTarget) closeModal();
        }}
      >
        <div className="modal">
          <button className="modal-close" type="button" onClick={closeModal} aria-label="Close modal">
            ✕
          </button>

          <div className="modal-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="#0a6e4f" strokeWidth={2}>
              <rect x="2" y="7" width="20" height="14" rx="3" />
              <path d="M16 7V5a4 4 0 00-8 0v2" />
              <path d="M12 13v2" strokeLinecap="round" />
            </svg>
          </div>

          <h2>{modal ? `${modal.pharmacy} — ${modal.price}` : "Your coupon is ready"}</h2>

          {modal?.code ? (
            <>
              <p>
                Show this coupon code at the {modal.pharmacy} pharmacy counter when picking up {drugName}.
              </p>
              <div className="coupon-code">{modal.code}</div>
              <button className="modal-btn" type="button" onClick={copyCode}>
                {copied ? "Copied!" : "Copy coupon code"}
              </button>
              <button className="modal-btn secondary" type="button" onClick={closeModal}>
                Back to prices
              </button>
            </>
          ) : modal ? (
            <>
              <p>
                This is the cash price at {modal.pharmacy}. No coupon needed — just pay at the counter.
              </p>
              <button className="modal-btn" type="button" onClick={closeModal}>
                Back to prices
              </button>
              <button className="modal-btn secondary" type="button" onClick={closeModal}>
                Back to prices
              </button>
            </>
          ) : null}
        </div>
      </div>
    </>
  );
}