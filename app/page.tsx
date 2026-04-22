"use client";

import { useMemo, useState } from "react";

type ModalState = {
  open: boolean;
  pharmacy: string;
  price: string;
  code: string; // empty string means cash price / no coupon
};

export default function Home() {
  const [zip, setZip] = useState("68164");
  const [zipShown, setZipShown] = useState("68164");

  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const [copied, setCopied] = useState(false);
  const [modal, setModal] = useState<ModalState>({
    open: false,
    pharmacy: "",
    price: "",
    code: "",
  });

  const sectionTitle = useMemo(() => `3 prices near ${zipShown}`, [zipShown]);

  function refreshPrices() {
    const next = (zip || "").trim();
    setZipShown(next || "_____");
  }

  function openModal(pharmacy: string, price: string, code: string) {
    setCopied(false);
    setModal({ open: true, pharmacy, price, code });
  }

  function closeModal() {
    setModal((m) => ({ ...m, open: false }));
    setCopied(false);
  }

  async function copyCode() {
    if (!modal.code) return;

    try {
      await navigator.clipboard.writeText(modal.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can fail in some environments; ignore silently for now.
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
          <em>Ozempic</em> near you
        </h1>
        <p>Instant pharmacy prices — no insurance needed. Save up to 60%.</p>

        <div className="search-card">
          <span className="search-label">Your zip code</span>

          <div className="search-row">
            <div className="drug-name">Ozempic (semaglutide)</div>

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
          <button className="sort-pill">Sort: lowest first</button>
        </div>

        <div className="pharmacy-card best">
          <div className="best-badge">Best price</div>
          <div className="pharmacy-logo logo-walmart">WM</div>

          <div className="pharmacy-info">
            <div className="pharmacy-name">Walmart Pharmacy</div>
            <div className="pharmacy-sub">
              <span className="tag">
                <svg width="10" height="10" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
                  <path d="M6 1L7.5 4.5L11 5L8.5 7.5L9 11L6 9.5L3 11L3.5 7.5L1 5L4.5 4.5Z" />
                </svg>
                Coupon available
              </span>
              · 1.2 mi away
            </div>
          </div>

          <div className="price-col">
            <div className="price">$105</div>
            <div className="price-note">with coupon</div>
          </div>

          <button className="coupon-btn" onClick={() => openModal("Walmart", "$105", "WM8821-OZM")}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <rect x="1" y="4" width="14" height="9" rx="2" />
              <path d="M11 4V3a3 3 0 00-6 0v1" />
              <path d="M8 9v1" strokeLinecap="round" />
            </svg>
            Get coupon
          </button>
        </div>

        <div className="pharmacy-card">
          <div className="pharmacy-logo logo-cvs">CVS</div>

          <div className="pharmacy-info">
            <div className="pharmacy-name">CVS Pharmacy</div>
            <div className="pharmacy-sub">
              <span className="tag">Coupon available</span>· 0.8 mi away
            </div>
          </div>

          <div className="price-col">
            <div className="price">$117</div>
            <div className="price-note">with coupon</div>
          </div>

          <button className="coupon-btn" onClick={() => openModal("CVS", "$117", "CVS4412-OZM")}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <rect x="1" y="4" width="14" height="9" rx="2" />
              <path d="M11 4V3a3 3 0 00-6 0v1" />
              <path d="M8 9v1" strokeLinecap="round" />
            </svg>
            Get coupon
          </button>
        </div>

        <div className="pharmacy-card">
          <div className="pharmacy-logo logo-walgreens" style={{ fontSize: 10 }}>
            WAG
          </div>

          <div className="pharmacy-info">
            <div className="pharmacy-name">Walgreens</div>
            <div className="pharmacy-sub">
              <span className="tag cash">Cash price</span>· 2.1 mi away
            </div>
          </div>

          <div className="price-col">
            <div className="price">$130</div>
            <div className="price-note">cash price</div>
          </div>

          <button className="coupon-btn" onClick={() => openModal("Walgreens", "$130", "")}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <rect x="1" y="4" width="14" height="9" rx="2" />
              <path d="M11 4V3a3 3 0 00-6 0v1" />
              <path d="M8 9v1" strokeLinecap="round" />
            </svg>
            View details
          </button>
        </div>

        <div className="info-grid">
          <div className="info-card">
            <div className="info-card-icon">💊</div>
            <h3>What is Ozempic?</h3>
            <p>Semaglutide injection for type 2 diabetes and weight management. Prescribed weekly.</p>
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
                <p>We&apos;ll email you when Ozempic drops below your target price.</p>
                <div className="alert-form">
                  <input
                    className="alert-input"
                    type="email"
                    placeholder="your@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <button className="alert-btn" onClick={subscribeAlert}>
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

      <div
        className={`modal-overlay ${modal.open ? "open" : ""}`}
        onClick={(e) => {
          if (e.target === e.currentTarget) closeModal();
        }}
      >
        <div className="modal">
          <button className="modal-close" onClick={closeModal} aria-label="Close modal">
            ✕
          </button>

          <div className="modal-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="#0a6e4f" strokeWidth={2}>
              <rect x="2" y="7" width="20" height="14" rx="3" />
              <path d="M16 7V5a4 4 0 00-8 0v2" />
              <path d="M12 13v2" strokeLinecap="round" />
            </svg>
          </div>

          <h2>{modal.pharmacy && modal.price ? `${modal.pharmacy} — ${modal.price}` : "Your coupon is ready"}</h2>

          {modal.code ? (
            <>
              <p>Show this coupon code at the {modal.pharmacy} pharmacy counter when picking up Ozempic.</p>
              <div className="coupon-code">{modal.code}</div>
              <button className="modal-btn" onClick={copyCode}>
                {copied ? "Copied!" : "Copy coupon code"}
              </button>
              <button className="modal-btn secondary" onClick={closeModal}>
                Back to prices
              </button>
            </>
          ) : (
            <>
              <p>This is the cash price at {modal.pharmacy}. No coupon needed — just pay at the counter.</p>
              <button className="modal-btn" onClick={closeModal}>
                Back to prices
              </button>
              <button className="modal-btn secondary" onClick={closeModal}>
                Back to prices
              </button>
            </>
          )}
        </div>
      </div>
    </>
  );
}