import { db } from "@/lib/db";
import { CourseCard } from "@/components/course/course-card";
import { Search } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Explorar cursos" };

interface Props {
  searchParams: Promise<{ category?: string; level?: string; q?: string }>;
}

export default async function CoursesPage({ searchParams }: Props) {
  const { category, level, q } = await searchParams;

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
      modules: { include: { lessons: { select: { id: true, durationSecs: true } } } },
    },
    orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
  });

  const categories = await db.category.findMany({ orderBy: { name: "asc" } });

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Explorar cursos</h1>
        <p className="text-slate-500 mt-1">Más de {courses.length} cursos disponibles</p>
      </div>

      {/* Búsqueda */}
      <form className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input
          name="q"
          defaultValue={q}
          placeholder="Buscar cursos..."
          className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
        />
      </form>

      {/* Filtro por categoría */}
      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
        <a
          href="/courses"
          className={`shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${!category ? "bg-brand-600 text-white" : "bg-white border border-slate-200 text-slate-600 hover:border-brand-300"}`}
        >
          Todos
        </a>
        {categories.map((cat) => (
          <a
            key={cat.id}
            href={`/courses?category=${cat.name}`}
            className={`shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${category === cat.name ? "bg-brand-600 text-white" : "bg-white border border-slate-200 text-slate-600 hover:border-brand-300"}`}
          >
            {cat.icon} {cat.name}
          </a>
        ))}
      </div>

      {/* Grid de cursos */}
      {courses.length === 0 ? (
        <div className="text-center py-16 text-slate-400">
          <p className="text-lg">No encontramos cursos con ese filtro</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {courses.map((course) => (
            <CourseCard
              key={course.id}
              course={{
                ...course,
                totalLessons: course.modules.reduce((acc, m) => acc + m.lessons.length, 0),
                totalDurationSecs: course.modules.reduce(
                  (acc, m) => acc + m.lessons.reduce((a, l) => a + l.durationSecs, 0),
                  0
                ),
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
