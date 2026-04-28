export type CourseLevel = "BEGINNER" | "INTERMEDIATE" | "ADVANCED";
export type LessonType = "VIDEO" | "TEXT" | "MIXED";

export interface CourseCard {
  id: string;
  title: string;
  slug: string;
  description: string;
  coverImage?: string | null;
  level: CourseLevel;
  category: { name: string; icon?: string | null };
  _count: { modules: number; enrollments: number };
  totalLessons: number;
  totalDurationSecs: number;
}

export interface LessonWithProgress {
  id: string;
  title: string;
  slug: string;
  order: number;
  durationSecs: number;
  type: LessonType;
  completed: boolean;
  xpReward: number;
}

export interface QuizQuestion {
  id: string;
  text: string;
  order: number;
  options: { id: string; text: string }[];
}

export interface DailyLesson {
  lesson: {
    id: string;
    title: string;
    durationSecs: number;
    module: { course: { title: string; slug: string; coverImage?: string | null } };
  };
  lessonId: string;
}

export interface UserStats {
  xpPoints: number;
  level: number;
  streak: number;
  totalCompleted: number;
  enrolledCourses: number;
}
