import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Clock, BookOpen, Users, Award, ChevronRight, CheckCircle, Lock } from "lucide-react";
import { formatDuration } from "@/lib/utils";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const course = await db.course.findUnique({ where: { slug }, select: { title: true, description: true } });
  if (!course) return {};
  return { title: course.title, description: course.description };
}

export default async function CourseDetailPage({ params }: Props) {
  const { slug } = await params;
  const session = await auth();

  const course = await db.course.findUnique({
    where: { slug, published: true },
    include: {
      category: true,
      modules: {
        orderBy: { order: "asc" },
        include: {
          lessons: {
            orderBy: { order: "asc" },
            select: { id: true, title: true, slug: true, durationSecs: true, type: true, xpReward: true },
          },
        },
      },
      _count: { select: { enrollments: true } },
    },
  });

  if (!course) notFound();

  const enrollment = session
    ? await db.enrollment.findUnique({ where: { userId_courseId: { userId: session.user.id, courseId: course.id } } })
    : null;

  const completedLessonIds = session
    ? new Set(
        (await db.lessonProgress.findMany({ where: { userId: session.user.id, completed: true }, select: { lessonId: true } })).map(
          (p) => p.lessonId
        )
      )
    : new Set<string>();

  const totalLessons = course.modules.reduce((a, m) => a + m.lessons.length, 0);
  const totalDuration = course.modules.reduce((a, m) => a + m.lessons.reduce((b, l) => b + l.durationSecs, 0), 0);
  const totalCompleted = completedLessonIds.size;

  const levelLabels = { BEGINNER: "Principiante", INTERMEDIATE: "Intermedio", ADVANCED: "Avanzado" };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Hero del curso */}
      <div className="bg-gradient-to-br from-brand-600 to-brand-800 text-white rounded-2xl overflow-hidden mb-6">
        <div className="p-6 md:p-8 grid md:grid-cols-2 gap-6 items-center">
          <div>
            <span className="inline-block bg-white/20 text-xs font-medium px-2.5 py-1 rounded-full mb-3">
              {course.category.icon} {course.category.name}
            </span>
            <h1 className="text-2xl md:text-3xl font-bold mb-3">{course.title}</h1>
            <p className="text-blue-100 text-sm leading-relaxed mb-4">{course.description}</p>
            <div className="flex flex-wrap gap-4 text-sm text-blue-100">
              <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {Math.round(totalDuration / 60)} min total</span>
              <span className="flex items-center gap-1"><BookOpen className="w-4 h-4" /> {totalLessons} lecciones</span>
              <span className="flex items-center gap-1"><Users className="w-4 h-4" /> {course._count.enrollments} estudiantes</span>
              <span className="flex items-center gap-1"><Award className="w-4 h-4" /> {levelLabels[course.level]}</span>
            </div>
          </div>
          {course.coverImage && (
            <div className="relative h-40 md:h-48 rounded-xl overflow-hidden">
              <Image src={course.coverImage} alt={course.title} fill className="object-cover" />
            </div>
          )}
        </div>

        {/* Progress bar si está inscrito */}
        {enrollment && (
          <div className="px-6 md:px-8 pb-6">
            <div className="flex justify-between text-xs text-blue-100 mb-1.5">
              <span>{totalCompleted} de {totalLessons} lecciones completadas</span>
              <span>{Math.round((totalCompleted / totalLessons) * 100)}%</span>
            </div>
            <div className="w-full bg-white/20 rounded-full h-2">
              <div
                className="bg-green-400 h-2 rounded-full transition-all"
                style={{ width: `${(totalCompleted / totalLessons) * 100}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Inscribirse */}
      {!enrollment && session && (
        <form action={`/api/courses/${course.id}/enroll`} method="POST" className="mb-6">
          <button
            type="submit"
            className="w-full md:w-auto bg-brand-600 text-white font-semibold px-8 py-3 rounded-xl hover:bg-brand-700 transition-colors flex items-center gap-2"
          >
            <BookOpen className="w-5 h-5" /> Inscribirme al curso
          </button>
        </form>
      )}
      {!session && (
        <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-xl text-sm text-amber-700 flex items-center gap-2">
          <Lock className="w-4 h-4 shrink-0" />
          <span><Link href="/login" className="font-medium underline">Inicia sesión</Link> para inscribirte y guardar tu progreso.</span>
        </div>
      )}

      {/* Módulos y lecciones */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold">Contenido del curso</h2>
        {course.modules.map((module) => (
          <div key={module.id} className="bg-white rounded-xl border border-slate-100 overflow-hidden">
            <div className="px-4 py-3 bg-slate-50 border-b border-slate-100">
              <h3 className="font-medium text-slate-800">{module.title}</h3>
              <p className="text-xs text-slate-400 mt-0.5">{module.lessons.length} lecciones</p>
            </div>
            <ul className="divide-y divide-slate-50">
              {module.lessons.map((lesson, i) => {
                const done = completedLessonIds.has(lesson.id);
                const canAccess = !!enrollment || i === 0;
                return (
                  <li key={lesson.id}>
                    {canAccess ? (
                      <Link
                        href={`/courses/${slug}/lessons/${lesson.slug}`}
                        className="flex items-center gap-3 px-4 py-3 hover:bg-slate-50 transition-colors group"
                      >
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${done ? "bg-green-100" : "bg-slate-100"}`}>
                          {done ? <CheckCircle className="w-4 h-4 text-green-600" /> : <span className="text-xs text-slate-400">{lesson.order}</span>}
                        </div>
                        <span className={`flex-1 text-sm ${done ? "text-slate-500 line-through" : "text-slate-700"}`}>{lesson.title}</span>
                        <span className="text-xs text-slate-400">{formatDuration(lesson.durationSecs)}</span>
                        <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-brand-500 transition-colors" />
                      </Link>
                    ) : (
                      <div className="flex items-center gap-3 px-4 py-3 opacity-50">
                        <Lock className="w-4 h-4 text-slate-400 shrink-0" />
                        <span className="flex-1 text-sm text-slate-500">{lesson.title}</span>
                        <span className="text-xs text-slate-400">{formatDuration(lesson.durationSecs)}</span>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
