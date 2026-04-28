import Link from "next/link";
import { BookOpen, ChevronRight } from "lucide-react";

interface Lesson { id: string }
interface Module { lessons: Lesson[] }
interface Course { slug: string; title: string; modules: Module[]; category: { name: string; icon?: string | null } }
interface Enrollment { id: string; course: Course }

interface Props {
  enrollments: Enrollment[];
  userId: string;
}

export function EnrolledCourses({ enrollments, userId }: Props) {
  if (enrollments.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-slate-100 p-8 text-center">
        <BookOpen className="w-10 h-10 text-slate-200 mx-auto mb-3" />
        <p className="text-slate-500 text-sm">Aún no estás inscrito en ningún curso</p>
        <Link href="/courses" className="inline-block mt-3 text-sm text-brand-600 font-medium hover:underline">
          Explorar cursos →
        </Link>
      </div>
    );
  }

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
      {enrollments.map((e) => {
        const totalLessons = e.course.modules.reduce((a, m) => a + m.lessons.length, 0);
        return (
          <Link
            key={e.id}
            href={`/courses/${e.course.slug}`}
            className="bg-white rounded-xl border border-slate-100 p-4 hover:shadow-sm hover:border-brand-100 transition-all flex items-center gap-3 group"
          >
            <div className="text-2xl">{e.course.category.icon ?? "📚"}</div>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-slate-400">{e.course.category.name}</p>
              <p className="font-medium text-sm text-slate-800 truncate group-hover:text-brand-700 transition-colors">
                {e.course.title}
              </p>
              <p className="text-xs text-slate-400">{totalLessons} lecciones</p>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-brand-500 transition-colors shrink-0" />
          </Link>
        );
      })}
    </div>
  );
}
