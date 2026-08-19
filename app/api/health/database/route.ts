import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const applicationCount =
      await prisma.membershipApplication.count();

    const memberCount = await prisma.member.count();

    return NextResponse.json({
      ok: true,
      database: "connected",
      membershipApplications: applicationCount,
      members: memberCount,
    });
  } catch (error) {
    console.error("Database health check failed:", error);

    return NextResponse.json(
      {
        ok: false,
        database: "connection failed",
      },
      {
        status: 500,
      },
    );
  }
}