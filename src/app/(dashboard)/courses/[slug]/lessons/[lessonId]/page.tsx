import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { notFound, redirect } from "next/navigation";
import { LessonPlayer } from "@/components/course/lesson-player";
import { LessonSidebar } from "@/components/course/lesson-sidebar";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string; lessonId: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lessonId } = await params;
  const lesson = await db.lesson.findFirst({ where: { slug: lessonId }, select: { title: true } });
  return { title: lesson?.title ?? "Lección" };
}

export default async function LessonPage({ params }: Props) {
  const { slug, lessonId } = await params;
  const session = await auth();
  if (!session) redirect("/login");

  const course = await db.course.findUnique({
    where: { slug, published: true },
    include: {
      modules: {
        orderBy: { order: "asc" },
        include: {
          lessons: {
            orderBy: { order: "asc" },
            select: { id: true, title: true, slug: true, durationSecs: true, xpReward: true },
          },
        },
      },
    },
  });
  if (!course) notFound();

  const enrollment = await db.enrollment.findUnique({
    where: { userId_courseId: { userId: session.user.id, courseId: course.id } },
  });
  if (!enrollment) redirect(`/courses/${slug}`);

  const lesson = await db.lesson.findFirst({
    where: { slug: lessonId, module: { courseId: course.id } },
    include: {
      quizzes: {
        include: {
          questions: { orderBy: { order: "asc" }, include: { options: true } },
        },
      },
    },
  });
  if (!lesson) notFound();

  const completedIds = new Set(
    (await db.lessonProgress.findMany({ where: { userId: session.user.id, completed: true }, select: { lessonId: true } })).map((p) => p.lessonId)
  );

  const allLessons = course.modules.flatMap((m) => m.lessons);
  const currentIdx = allLessons.findIndex((l) => l.slug === lessonId);
  const nextLesson = allLessons[currentIdx + 1] ?? null;
  const prevLesson = allLessons[currentIdx - 1] ?? null;

  const isCompleted = completedIds.has(lesson.id);

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Player principal */}
        <div className="flex-1 min-w-0">
          <LessonPlayer
            lesson={lesson}
            courseSlug={slug}
            isCompleted={isCompleted}
            nextLesson={nextLesson ? { slug: nextLesson.slug, title: nextLesson.title } : null}
            prevLesson={prevLesson ? { slug: prevLesson.slug } : null}
            quiz={lesson.quizzes[0] ?? null}
          />
        </div>
        {/* Sidebar con módulos */}
        <div className="lg:w-80 shrink-0">
          <LessonSidebar
            modules={course.modules}
            courseSlug={slug}
            currentLessonSlug={lessonId}
            completedIds={completedIds}
          />
        </div>
      </div>
    </div>
  );
}
