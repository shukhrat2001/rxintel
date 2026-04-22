import { NextResponse } from "next/server"
import { getPrices } from "@/lib/pricing"

export async function POST(req: Request) {
  const { drug, zip } = await req.json()
  const prices = await getPrices(drug, zip)
  return NextResponse.json(prices)
}
