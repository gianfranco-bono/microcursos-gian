"use client";

import { useState } from "react";
import { CheckCircle, XCircle, Trophy, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface Option { id: string; text: string; isCorrect: boolean }
interface Question { id: string; text: string; order: number; options: Option[] }
interface Quiz { id: string; questions: Question[] }

interface Props {
  quiz: Quiz;
  lessonId: string;
  onClose: () => void;
}

type State = "answering" | "submitted" | "results";

export function QuizPanel({ quiz, lessonId, onClose }: Props) {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<Record<string, string>>({});
  const [state, setState] = useState<State>("answering");
  const [score, setScore] = useState(0);

  const q = quiz.questions[current];
  const total = quiz.questions.length;

  async function handleSubmit() {
    let correct = 0;
    quiz.questions.forEach((question) => {
      const answerId = selected[question.id];
      const correctOption = question.options.find((o) => o.isCorrect);
      if (answerId === correctOption?.id) correct++;
    });
    const finalScore = Math.round((correct / total) * 100);
    setScore(finalScore);
    setState("results");

    await fetch("/api/quiz", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ quizId: quiz.id, score: finalScore, passed: finalScore >= 70 }),
    });
  }

  const selectAnswer = (questionId: string, optionId: string) => {
    setSelected((prev) => ({ ...prev, [questionId]: optionId }));
  };

  if (state === "results") {
    const passed = score >= 70;
    return (
      <div className="bg-white rounded-xl border border-slate-100 p-6 text-center animate-slide-up">
        <div className={cn("w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4", passed ? "bg-green-100" : "bg-red-100")}>
          {passed ? <Trophy className="w-8 h-8 text-green-600" /> : <XCircle className="w-8 h-8 text-red-600" />}
        </div>
        <h3 className="text-xl font-bold mb-2">{passed ? "¡Aprobaste!" : "Sigue practicando"}</h3>
        <p className="text-4xl font-bold mb-1 tabular-nums">{score}<span className="text-xl text-slate-400">/100</span></p>
        <p className="text-slate-500 text-sm mb-6">
          {passed ? "Excelente trabajo. Has demostrado entender la lección." : "Necesitas al menos 70 puntos para aprobar. Repasa la lección e inténtalo de nuevo."}
        </p>
        <div className="flex gap-3 justify-center">
          {!passed && (
            <button onClick={() => { setSelected({}); setState("answering"); setCurrent(0); }} className="px-4 py-2 border border-slate-200 rounded-lg text-sm hover:bg-slate-50 transition-colors">
              Reintentar
            </button>
          )}
          <button onClick={onClose} className="px-4 py-2 bg-brand-600 text-white rounded-lg text-sm hover:bg-brand-700 transition-colors">
            Continuar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-slate-100 p-6 animate-slide-up">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-semibold">Quiz de la lección</h3>
          <p className="text-xs text-slate-400">Pregunta {current + 1} de {total}</p>
        </div>
        <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors">
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Barra de progreso del quiz */}
      <div className="w-full bg-slate-100 rounded-full h-1.5 mb-6">
        <div className="bg-brand-500 h-1.5 rounded-full transition-all" style={{ width: `${((current + 1) / total) * 100}%` }} />
      </div>

      <p className="font-medium text-slate-800 mb-4">{q.text}</p>

      <div className="space-y-2 mb-6">
        {q.options.map((opt) => (
          <button
            key={opt.id}
            onClick={() => selectAnswer(q.id, opt.id)}
            className={cn(
              "w-full text-left px-4 py-3 rounded-lg border text-sm transition-all",
              selected[q.id] === opt.id
                ? "border-brand-500 bg-brand-50 text-brand-700 font-medium"
                : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"
            )}
          >
            {opt.text}
          </button>
        ))}
      </div>

      <div className="flex justify-between">
        <button
          onClick={() => setCurrent((c) => Math.max(0, c - 1))}
          disabled={current === 0}
          className="px-4 py-2 text-sm text-slate-600 disabled:opacity-30"
        >
          Anterior
        </button>
        {current < total - 1 ? (
          <button
            onClick={() => setCurrent((c) => c + 1)}
            disabled={!selected[q.id]}
            className="px-4 py-2 bg-brand-600 text-white text-sm rounded-lg disabled:opacity-40 hover:bg-brand-700 transition-colors"
          >
            Siguiente
          </button>
        ) : (
          <button
            onClick={handleSubmit}
            disabled={Object.keys(selected).length < total}
            className="px-4 py-2 bg-green-600 text-white text-sm rounded-lg disabled:opacity-40 hover:bg-green-700 transition-colors flex items-center gap-1.5"
          >
            <CheckCircle className="w-4 h-4" /> Enviar respuestas
          </button>
        )}
      </div>
    </div>
  );
}
