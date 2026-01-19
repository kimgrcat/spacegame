import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const save = await prisma.gameSave.findUnique({
      where: {
        userId: session.user.id,
      },
    });

    if (!save) {
      return NextResponse.json({ error: "No save found" }, { status: 404 });
    }

    const gameState = {
      credits: save.credits,
      currentLocation: save.currentLocation,
      cargo: save.cargo,
      cargoCapacity: save.cargoCapacity,
      components: {
        hullIntegrity: save.hullIntegrity,
        engineIntegrity: save.engineIntegrity,
        lifeSupportIntegrity: save.lifeSupportIntegrity,
        fuel: save.fuel,
      },
      travel: {
        isTraveling: save.isTraveling,
        destination: save.travelDestination,
        startTime: save.travelStartTime?.getTime() || null,
        endTime: save.travelEndTime?.getTime() || null,
        progress: 0,
      },
      stats: {
        totalDistance: save.totalDistance,
        totalTrades: save.totalTrades,
        totalProfit: save.totalProfit,
      },
    };

    return NextResponse.json(gameState);
  } catch (error) {
    console.error("Load error:", error);
    return NextResponse.json({ error: "Failed to load game" }, { status: 500 });
  }
}
