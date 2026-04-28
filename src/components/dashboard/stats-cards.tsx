import { Zap, Flame, Trophy, BookOpen, GraduationCap } from "lucide-react";
import { xpToNextLevel } from "@/lib/utils";

interface Props {
  xp: number;
  level: number;
  streak: number;
  completed: number;
  enrolled: number;
}

export function StatsCards({ xp, level, streak, completed, enrolled }: Props) {
  const { current, needed } = xpToNextLevel(xp);
  const pct = Math.round((current / needed) * 100);

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {/* XP + Nivel */}
      <div className="col-span-2 bg-gradient-to-br from-brand-500 to-brand-700 text-white rounded-2xl p-4">
        <div className="flex items-center gap-2 mb-2">
          <Trophy className="w-5 h-5 text-yellow-300" />
          <span className="text-sm font-medium">Nivel {level}</span>
        </div>
        <p className="text-3xl font-bold">{xp.toLocaleString()} XP</p>
        <div className="mt-3">
          <div className="flex justify-between text-xs text-blue-100 mb-1">
            <span>{current} / {needed} XP para nivel {level + 1}</span>
            <span>{pct}%</span>
          </div>
          <div className="w-full bg-white/20 rounded-full h-2">
            <div className="bg-yellow-300 h-2 rounded-full transition-all" style={{ width: `${pct}%` }} />
          </div>
        </div>
      </div>

      {/* Racha */}
      <div className="bg-white rounded-2xl border border-slate-100 p-4">
        <div className="flex items-center gap-2 text-orange-500 mb-1">
          <Flame className="w-5 h-5" />
          <span className="text-xs font-medium">Racha</span>
        </div>
        <p className="text-3xl font-bold text-slate-800">{streak}</p>
        <p className="text-xs text-slate-400 mt-1">{streak === 1 ? "día seguido" : "días seguidos"}</p>
      </div>

      {/* Lecciones completadas */}
      <div className="bg-white rounded-2xl border border-slate-100 p-4">
        <div className="flex items-center gap-2 text-green-500 mb-1">
          <BookOpen className="w-5 h-5" />
          <span className="text-xs font-medium">Completadas</span>
        </div>
        <p className="text-3xl font-bold text-slate-800">{completed}</p>
        <p className="text-xs text-slate-400 mt-1">{enrolled} {enrolled === 1 ? "curso" : "cursos"} activos</p>
      </div>
    </div>
  );
}
