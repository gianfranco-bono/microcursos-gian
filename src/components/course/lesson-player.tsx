"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { CheckCircle, ChevronLeft, ChevronRight, Zap } from "lucide-react";
import { QuizPanel } from "./quiz-panel";

const ReactPlayer = dynamic(() => import("react-player/lazy"), { ssr: false });

interface Lesson {
  id: string;
  title: string;
  type: string;
  videoUrl: string | null;
  content: string | null;
  durationSecs: number;
  xpReward: number;
  quizzes?: Quiz[];
}

interface Quiz {
  id: string;
  questions: {
    id: string;
    text: string;
    order: number;
    options: { id: string; text: string; isCorrect: boolean }[];
  }[];
}

interface Props {
  lesson: Lesson;
  courseSlug: string;
  isCompleted: boolean;
  nextLesson: { slug: string; title: string } | null;
  prevLesson: { slug: string } | null;
  quiz: Quiz | null;
}

export function LessonPlayer({ lesson, courseSlug, isCompleted, nextLesson, prevLesson, quiz }: Props) {
  const [completed, setCompleted] = useState(isCompleted);
  const [showQuiz, setShowQuiz] = useState(false);
  const [xpEarned, setXpEarned] = useState(0);

  async function markComplete() {
    if (completed) return;
    const res = await fetch("/api/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lessonId: lesson.id }),
    });
    if (res.ok) {
      const data = await res.json();
      setCompleted(true);
      setXpEarned(data.xpEarned ?? lesson.xpReward);
      if (quiz) setShowQuiz(true);
    }
  }

  return (
    <div className="space-y-4">
      {/* Título */}
      <div>
        <h1 className="text-xl font-bold text-slate-900">{lesson.title}</h1>
        <div className="flex items-center gap-3 mt-1 text-sm text-slate-400">
          <span>{Math.ceil(lesson.durationSecs / 60)} min</span>
          {completed && (
            <span className="flex items-center gap-1 text-green-600">
              <CheckCircle className="w-4 h-4" /> Completada
            </span>
          )}
          {xpEarned > 0 && (
            <span className="flex items-center gap-1 text-amber-500 font-medium">
              <Zap className="w-4 h-4" /> +{xpEarned} XP
            </span>
          )}
        </div>
      </div>

      {/* Video */}
      {lesson.videoUrl && (
        <div className="aspect-video bg-black rounded-xl overflow-hidden">
          <ReactPlayer
            url={lesson.videoUrl}
            width="100%"
            height="100%"
            controls
            onEnded={markComplete}
          />
        </div>
      )}

      {/* Contenido texto */}
      {lesson.content && (
        <div
          className="prose prose-slate max-w-none bg-white rounded-xl border border-slate-100 p-6 text-sm leading-relaxed"
          dangerouslySetInnerHTML={{ __html: lesson.content }}
        />
      )}

      {/* Quiz */}
      {showQuiz && quiz && (
        <QuizPanel quiz={quiz} lessonId={lesson.id} onClose={() => setShowQuiz(false)} />
      )}

      {/* Controles de navegación */}
      <div className="flex items-center gap-3 pt-2">
        {prevLesson && (
          <Link
            href={`/courses/${courseSlug}/lessons/${prevLesson.slug}`}
            className="flex items-center gap-1 text-sm text-slate-600 hover:text-brand-600 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" /> Anterior
          </Link>
        )}
        <div className="flex-1" />
        {!completed && (
          <button
            onClick={markComplete}
            className="bg-green-600 text-white text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2"
          >
            <CheckCircle className="w-4 h-4" /> Marcar como completada
          </button>
        )}
        {nextLesson && (
          <Link
            href={`/courses/${courseSlug}/lessons/${nextLesson.slug}`}
            className="flex items-center gap-1 text-sm bg-brand-600 text-white px-4 py-2.5 rounded-lg hover:bg-brand-700 transition-colors"
          >
            {nextLesson.title.length > 20 ? "Siguiente" : nextLesson.title}
            <ChevronRight className="w-4 h-4" />
          </Link>
        )}
      </div>
    </div>
  );
}
