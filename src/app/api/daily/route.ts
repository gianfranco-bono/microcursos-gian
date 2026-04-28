import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";

// GET /api/daily  → sugerir la próxima lección del día
export async function GET() {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "No autorizado" }, { status: 401 });

  // Lecciones pendientes de cursos en los que está inscrito
  const enrollments = await db.enrollment.findMany({
    where: { userId: session.user.id, completedAt: null },
    include: {
      course: {
        include: {
          modules: {
            orderBy: { order: "asc" },
            include: {
              lessons: {
                orderBy: { order: "asc" },
                where: {
                  // Excluir lecciones ya completadas
                  progress: { none: { userId: session.user.id, completed: true } },
                },
                take: 1,
              },
            },
          },
        },
      },
    },
  });

  const suggestions = enrollments
    .flatMap((e) => e.course.modules.flatMap((m) => m.lessons.map((l) => ({ lesson: l, course: e.course }))))
    .filter((s) => s.lesson)
    .slice(0, 3);

  return NextResponse.json(suggestions);
}
