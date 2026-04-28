import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { z } from "zod";

const schema = z.object({
  quizId: z.string(),
  score: z.number().min(0).max(100),
  passed: z.boolean(),
});

// POST /api/quiz  → guardar resultado
export async function POST(req: Request) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "No autorizado" }, { status: 401 });

  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Datos inválidos" }, { status: 400 });

  const result = await db.quizResult.create({
    data: {
      userId: session.user.id,
      quizId: parsed.data.quizId,
      score: parsed.data.score,
      passed: parsed.data.passed,
    },
  });

  return NextResponse.json(result, { status: 201 });
}

// GET /api/quiz?quizId=  → historial de intentos
export async function GET(req: Request) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "No autorizado" }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const quizId = searchParams.get("quizId");

  const results = await db.quizResult.findMany({
    where: { userId: session.user.id, ...(quizId && { quizId }) },
    orderBy: { takenAt: "desc" },
    take: 10,
  });

  return NextResponse.json(results);
}
