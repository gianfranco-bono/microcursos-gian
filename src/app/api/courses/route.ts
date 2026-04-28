import { NextResponse } from "next/server";
import { db } from "@/lib/db";

// GET /api/courses?category=&level=&q=&page=1
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category");
  const level = searchParams.get("level");
  const q = searchParams.get("q");
  const page = parseInt(searchParams.get("page") ?? "1");
  const pageSize = 12;

  const courses = await db.course.findMany({
    where: {
      published: true,
      ...(category && { category: { name: { contains: category, mode: "insensitive" } } }),
      ...(level && { level: level.toUpperCase() as "BEGINNER" | "INTERMEDIATE" | "ADVANCED" }),
      ...(q && { OR: [{ title: { contains: q, mode: "insensitive" } }, { description: { contains: q, mode: "insensitive" } }] }),
    },
    include: {
      category: { select: { name: true, icon: true } },
      _count: { select: { enrollments: true } },
      modules: {
        include: { lessons: { select: { id: true, durationSecs: true } } },
      },
    },
    orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
    skip: (page - 1) * pageSize,
    take: pageSize,
  });

  return NextResponse.json(courses);
}
