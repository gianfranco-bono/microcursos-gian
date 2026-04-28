import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";

export async function POST(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "No autorizado" }, { status: 401 });

  const { slug } = await params;
  const course = await db.course.findUnique({ where: { slug } });
  if (!course) return NextResponse.json({ error: "Curso no encontrado" }, { status: 404 });

  await db.enrollment.upsert({
    where: { userId_courseId: { userId: session.user.id, courseId: course.id } },
    create: { userId: session.user.id, courseId: course.id },
    update: {},
  });

  return NextResponse.redirect(new URL(`/courses/${slug}`, _req.url));
}
