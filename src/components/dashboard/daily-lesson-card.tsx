import Link from "next/link";
import { db } from "@/lib/db";
import { PlayCircle, Zap } from "lucide-react";
import { formatDuration } from "@/lib/utils";

export async function DailyLessonCard({ userId }: { userId: string }) {
  // Obtener una lección pendiente del curso con más actividad reciente del usuario
  const nextLesson = await db.lessonProgress.findFirst({
    where: { userId, completed: false },
    include: {
      lesson: {
        include: {
          module: {
            include: { course: { include: { category: true } } },
          },
        },
      },
    },
    orderBy: { lesson: { order: "asc" } },
  }).catch(() => null);

  // Si no hay lección en progreso, sugerir una del primer curso disponible
  const suggestion = nextLesson ?? await (async () => {
    const enrollment = await db.enrollment.findFirst({
      where: { userId },
      include: {
        course: {
          include: {
            modules: {
              orderBy: { order: "asc" },
              take: 1,
              include: { lessons: { orderBy: { order: "asc" }, take: 1 } },
            },
          },
        },
      },
    });
    if (!enrollment) return null;
    const lesson = enrollment.course.modules[0]?.lessons[0];
    if (!lesson) return null;
    return {
      lesson: {
        ...lesson,
        module: { course: { ...enrollment.course, category: { name: "Curso", icon: "📚" } } },
      },
    };
  })();

  if (!suggestion) {
    return (
      <div className="bg-gradient-to-r from-brand-50 to-blue-50 rounded-2xl p-5 border border-brand-100">
        <p className="font-semibold mb-1">¡Empieza hoy!</p>
        <p className="text-sm text-slate-500">Inscríbete en un curso para comenzar tu aprendizaje diario.</p>
        <Link href="/courses" className="inline-block mt-3 text-sm text-brand-600 font-medium hover:underline">
          Explorar cursos →
        </Link>
      </div>
    );
  }

  const { lesson } = suggestion as any;
  const courseSlug = lesson.module.course.slug;

  return (
    <div className="bg-gradient-to-r from-brand-500 to-accent-600 text-white rounded-2xl p-5">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center shrink-0">
          <Zap className="w-5 h-5 text-yellow-300" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs text-blue-100 mb-0.5">Aprendizaje del día</p>
          <h3 className="font-semibold leading-snug truncate">{lesson.title}</h3>
          <p className="text-xs text-blue-100 mt-0.5">{lesson.module.course.title} • {formatDuration(lesson.durationSecs)}</p>
        </div>
        <Link
          href={`/courses/${courseSlug}/lessons/${lesson.slug}`}
          className="shrink-0 flex items-center gap-1.5 bg-white text-brand-700 font-medium text-sm px-4 py-2 rounded-lg hover:bg-blue-50 transition-colors"
        >
          <PlayCircle className="w-4 h-4" /> Empezar
        </Link>
      </div>
    </div>
  );
}
