import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(request: NextRequest) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const data = await request.json();

    const save = await prisma.gameSave.upsert({
      where: {
        userId: session.user.id,
      },
      update: {
        credits: data.credits,
        currentLocation: data.currentLocation,
        cargo: data.cargo,
        hullIntegrity: data.components.hullIntegrity,
        engineIntegrity: data.components.engineIntegrity,
        lifeSupportIntegrity: data.components.lifeSupportIntegrity,
        fuel: data.components.fuel,
        cargoCapacity: data.cargoCapacity,
        isTraveling: data.travel.isTraveling,
        travelDestination: data.travel.destination,
        travelStartTime: data.travel.startTime ? new Date(data.travel.startTime) : null,
        travelEndTime: data.travel.endTime ? new Date(data.travel.endTime) : null,
        totalDistance: data.stats.totalDistance,
        totalTrades: data.stats.totalTrades,
        totalProfit: data.stats.totalProfit,
      },
      create: {
        userId: session.user.id,
        credits: data.credits,
        currentLocation: data.currentLocation,
        cargo: data.cargo,
        hullIntegrity: data.components.hullIntegrity,
        engineIntegrity: data.components.engineIntegrity,
        lifeSupportIntegrity: data.components.lifeSupportIntegrity,
        fuel: data.components.fuel,
        cargoCapacity: data.cargoCapacity,
        isTraveling: data.travel.isTraveling,
        travelDestination: data.travel.destination,
        travelStartTime: data.travel.startTime ? new Date(data.travel.startTime) : null,
        travelEndTime: data.travel.endTime ? new Date(data.travel.endTime) : null,
        totalDistance: data.stats.totalDistance,
        totalTrades: data.stats.totalTrades,
        totalProfit: data.stats.totalProfit,
      },
    });

    return NextResponse.json({ success: true, saveId: save.id });
  } catch (error) {
    console.error("Save error:", error);
    return NextResponse.json({ error: "Failed to save game" }, { status: 500 });
  }
}
