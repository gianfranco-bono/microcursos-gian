import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { calcLevel } from "@/lib/utils";

// POST /api/progress  { lessonId }
export async function POST(req: Request) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "No autorizado" }, { status: 401 });

  const { lessonId } = await req.json();
  if (!lessonId) return NextResponse.json({ error: "lessonId requerido" }, { status: 400 });

  const lesson = await db.lesson.findUnique({ where: { id: lessonId }, select: { xpReward: true, moduleId: true } });
  if (!lesson) return NextResponse.json({ error: "Lección no encontrada" }, { status: 404 });

  // Marcar lección como completada (idempotente)
  const existing = await db.lessonProgress.findUnique({
    where: { userId_lessonId: { userId: session.user.id, lessonId } },
  });

  let xpEarned = 0;
  if (!existing?.completed) {
    await db.lessonProgress.upsert({
      where: { userId_lessonId: { userId: session.user.id, lessonId } },
      create: { userId: session.user.id, lessonId, completed: true, completedAt: new Date() },
      update: { completed: true, completedAt: new Date() },
    });

    // Sumar XP y actualizar racha
    xpEarned = lesson.xpReward;
    const user = await db.user.findUnique({
      where: { id: session.user.id },
      select: { xpPoints: true, streak: true, lastStudyDate: true },
    });

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const lastDate = user?.lastStudyDate ? new Date(user.lastStudyDate) : null;
    if (lastDate) lastDate.setHours(0, 0, 0, 0);

    const isNewDay = !lastDate || lastDate.getTime() < today.getTime();
    const isConsecutive = lastDate ? today.getTime() - lastDate.getTime() === 86400000 : false;

    const newXp = (user?.xpPoints ?? 0) + xpEarned;
    const newStreak = isNewDay ? (isConsecutive ? (user?.streak ?? 0) + 1 : 1) : (user?.streak ?? 0);

    await db.user.update({
      where: { id: session.user.id },
      data: {
        xpPoints: newXp,
        level: calcLevel(newXp),
        streak: newStreak,
        lastStudyDate: isNewDay ? new Date() : undefined,
      },
    });
  }

  return NextResponse.json({ ok: true, xpEarned });
}

// GET /api/progress?courseId=  → lista lecciones completadas en un curso
export async function GET(req: Request) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "No autorizado" }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const courseId = searchParams.get("courseId");

  const progress = await db.lessonProgress.findMany({
    where: {
      userId: session.user.id,
      completed: true,
      ...(courseId && { lesson: { module: { courseId } } }),
    },
    select: { lessonId: true, completedAt: true },
  });

  return NextResponse.json(progress);
}
