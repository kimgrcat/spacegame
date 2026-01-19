import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { LOCATIONS } from "@/game/data/locations";
import { COMMODITIES, calculatePrice } from "@/game/data/commodities";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const locationId = searchParams.get("location");

    if (!locationId) {
      return NextResponse.json({ error: "Location required" }, { status: 400 });
    }

    const location = LOCATIONS.find((l) => l.id === locationId);
    if (!location) {
      return NextResponse.json({ error: "Invalid location" }, { status: 400 });
    }

    // Get current prices from database or generate new ones
    const dbPrices = await prisma.marketPrice.findMany({
      where: { locationId },
    });

    const prices = COMMODITIES.map((commodity) => {
      const dbPrice = dbPrices.find((p) => p.commodityId === commodity.id);

      if (dbPrice) {
        return {
          commodityId: commodity.id,
          basePrice: dbPrice.basePrice,
          currentPrice: dbPrice.currentPrice,
          supply: dbPrice.supply,
          demand: dbPrice.demand,
        };
      }

      // Generate new price if not in database
      const modifier = location.priceModifiers[commodity.id] || 1;
      const supply = Math.floor(Math.random() * 50) + 25;
      const demand = Math.floor(Math.random() * 50) + 25;
      const ratio = 0.5 + (100 - supply + demand) / 200;
      const currentPrice = calculatePrice(commodity.id, modifier, ratio);

      return {
        commodityId: commodity.id,
        basePrice: commodity.basePrice,
        currentPrice,
        supply,
        demand,
      };
    });

    return NextResponse.json(prices);
  } catch (error) {
    console.error("Prices error:", error);
    return NextResponse.json({ error: "Failed to get prices" }, { status: 500 });
  }
}
