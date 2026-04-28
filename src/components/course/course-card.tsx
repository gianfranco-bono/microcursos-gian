import Link from "next/link";
import Image from "next/image";
import { Clock, BookOpen, Users } from "lucide-react";
import { formatDuration } from "@/lib/utils";
import type { CourseCard as CourseCardType } from "@/types";

const levelColors = {
  BEGINNER: "bg-green-100 text-green-700",
  INTERMEDIATE: "bg-amber-100 text-amber-700",
  ADVANCED: "bg-red-100 text-red-700",
};
const levelLabels = { BEGINNER: "Principiante", INTERMEDIATE: "Intermedio", ADVANCED: "Avanzado" };

export function CourseCard({ course }: { course: CourseCardType }) {
  return (
    <Link
      href={`/courses/${course.slug}`}
      className="group bg-white rounded-2xl border border-slate-100 overflow-hidden hover:shadow-md hover:border-brand-100 transition-all flex flex-col"
    >
      {/* Cover */}
      <div className="relative h-36 bg-gradient-to-br from-brand-400 to-accent-500">
        {course.coverImage && (
          <Image src={course.coverImage} alt={course.title} fill className="object-cover" />
        )}
        <span className={`absolute top-2 right-2 text-xs font-medium px-2 py-0.5 rounded-full ${levelColors[course.level]}`}>
          {levelLabels[course.level]}
        </span>
      </div>

      {/* Info */}
      <div className="p-4 flex flex-col flex-1">
        <p className="text-xs text-brand-600 font-medium mb-1">{course.category.icon} {course.category.name}</p>
        <h3 className="font-semibold text-slate-800 text-sm leading-snug mb-2 group-hover:text-brand-700 transition-colors line-clamp-2">
          {course.title}
        </h3>
        <p className="text-xs text-slate-500 line-clamp-2 flex-1">{course.description}</p>

        <div className="flex items-center gap-3 mt-3 text-xs text-slate-400 border-t border-slate-50 pt-3">
          <span className="flex items-center gap-1"><BookOpen className="w-3.5 h-3.5" /> {course.totalLessons} lecciones</span>
          <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {formatDuration(course.totalDurationSecs)}</span>
          <span className="flex items-center gap-1 ml-auto"><Users className="w-3.5 h-3.5" /> {course._count.enrollments}</span>
        </div>
      </div>
    </Link>
  );
}
