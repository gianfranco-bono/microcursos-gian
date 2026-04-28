import Link from "next/link";
import { CheckCircle, PlayCircle } from "lucide-react";
import { formatDuration } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface Lesson { id: string; title: string; slug: string; durationSecs: number }
interface Module { id: string; title: string; lessons: Lesson[] }

interface Props {
  modules: Module[];
  courseSlug: string;
  currentLessonSlug: string;
  completedIds: Set<string>;
}

export function LessonSidebar({ modules, courseSlug, currentLessonSlug, completedIds }: Props) {
  return (
    <div className="bg-white rounded-xl border border-slate-100 overflow-hidden sticky top-20">
      <div className="px-4 py-3 border-b border-slate-100 bg-slate-50">
        <h3 className="font-semibold text-sm text-slate-700">Contenido del curso</h3>
      </div>
      <div className="overflow-y-auto max-h-[calc(100vh-180px)]">
        {modules.map((module) => (
          <div key={module.id}>
            <div className="px-4 py-2 bg-slate-50/50 border-b border-slate-50">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">{module.title}</p>
            </div>
            {module.lessons.map((lesson) => {
              const isActive = lesson.slug === currentLessonSlug;
              const isDone = completedIds.has(lesson.id);
              return (
                <Link
                  key={lesson.id}
                  href={`/courses/${courseSlug}/lessons/${lesson.slug}`}
                  className={cn(
                    "flex items-center gap-2.5 px-4 py-2.5 text-sm border-b border-slate-50 hover:bg-slate-50 transition-colors",
                    isActive && "bg-brand-50 border-l-2 border-l-brand-500"
                  )}
                >
                  {isDone ? (
                    <CheckCircle className="w-4 h-4 text-green-500 shrink-0" />
                  ) : (
                    <PlayCircle className={cn("w-4 h-4 shrink-0", isActive ? "text-brand-500" : "text-slate-300")} />
                  )}
                  <span className={cn("flex-1 truncate", isActive ? "font-medium text-brand-700" : isDone ? "text-slate-400" : "text-slate-600")}>
                    {lesson.title}
                  </span>
                  <span className="text-xs text-slate-400 shrink-0">{formatDuration(lesson.durationSecs)}</span>
                </Link>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
