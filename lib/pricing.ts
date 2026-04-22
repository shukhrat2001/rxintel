export interface PriceResult {
  pharmacy: string
  price: number
  type: "coupon" | "cash"
  affiliateUrl: string
}

export async function getPrices(
  drug: string,
  zip: string
): Promise<PriceResult[]> {
  const base = Math.floor(Math.random() * 40) + 80

  return [
    {
      pharmacy: "Walmart",
      price: base,
      type: "coupon",
      affiliateUrl: "https://example.com/walmart-affiliate",
    },
    {
      pharmacy: "CVS",
      price: base + 12,
      type: "coupon",
      affiliateUrl: "https://example.com/cvs-affiliate",
    },
    {
      pharmacy: "Walgreens",
      price: base + 25,
      type: "cash",
      affiliateUrl: "https://example.com/walgreens-affiliate",
    },
  ]
}
