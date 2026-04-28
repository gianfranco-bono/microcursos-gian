import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { StatsCards } from "@/components/dashboard/stats-cards";
import { DailyLessonCard } from "@/components/dashboard/daily-lesson-card";
import { EnrolledCourses } from "@/components/dashboard/enrolled-courses";
import { StreakBadge } from "@/components/dashboard/streak-badge";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Dashboard" };

async function getUserData(userId: string) {
  const [user, enrollments, progressCount] = await Promise.all([
    db.user.findUnique({
      where: { id: userId },
      select: { name: true, xpPoints: true, level: true, streak: true, lastStudyDate: true },
    }),
    db.enrollment.findMany({
      where: { userId },
      include: {
        course: {
          include: {
            category: true,
            modules: { include: { lessons: { select: { id: true } } } },
          },
        },
      },
      take: 6,
    }),
    db.lessonProgress.count({ where: { userId, completed: true } }),
  ]);

  return { user, enrollments, progressCount };
}

export default async function DashboardPage() {
  const session = await auth();
  const { user, enrollments, progressCount } = await getUserData(session!.user.id);

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-fade-in">
      {/* Saludo */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            ¡Hola, {user?.name?.split(" ")[0] ?? "estudiante"}! 👋
          </h1>
          <p className="text-slate-500 mt-1">¿Qué aprendemos hoy?</p>
        </div>
        <StreakBadge streak={user?.streak ?? 0} />
      </div>

      {/* Stats */}
      <StatsCards
        xp={user?.xpPoints ?? 0}
        level={user?.level ?? 1}
        streak={user?.streak ?? 0}
        completed={progressCount}
        enrolled={enrollments.length}
      />

      {/* Aprendizaje diario */}
      <DailyLessonCard userId={session!.user.id} />

      {/* Cursos en progreso */}
      <section>
        <h2 className="text-lg font-semibold mb-4">Mis cursos</h2>
        <EnrolledCourses enrollments={enrollments} userId={session!.user.id} />
      </section>
    </div>
  );
}
