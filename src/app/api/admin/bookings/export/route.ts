import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const rows = await prisma.booking.findMany({
    orderBy: { createdAt: "desc" },
    include: { package: true },
  });
  const header = [
    "id",
    "name",
    "email",
    "phone",
    "package",
    "date",
    "time",
    "licenseType",
    "carType",
    "status",
    "notes",
    "createdAt",
  ];
  const lines = [
    header.join(","),
    ...rows.map((b) =>
      [
        b.id,
        csv(b.name),
        csv(b.email),
        csv(b.phone),
        csv(b.package?.title ?? ""),
        b.date.toISOString(),
        csv(b.time),
        b.licenseType,
        b.carType,
        b.status,
        csv(b.notes ?? ""),
        b.createdAt.toISOString(),
      ].join(",")
    ),
  ];
  const csvBody = lines.join("\n");
  return new NextResponse(csvBody, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="bookings.csv"',
    },
  });
}

function csv(s: string) {
  if (s.includes(",") || s.includes('"') || s.includes("\n")) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}
