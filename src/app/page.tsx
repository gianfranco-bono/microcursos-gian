import Link from "next/link";
import { BookOpen, Zap, Trophy, Clock, ArrowRight, CheckCircle } from "lucide-react";

const features = [
  { icon: Clock, title: "Lecciones de 5–10 min", desc: "Aprende en los momentos libres de tu día sin agotarte." },
  { icon: Zap, title: "Aprendizaje activo", desc: "Quiz al final de cada lección para reforzar lo aprendido." },
  { icon: Trophy, title: "Gamificación", desc: "Gana XP, mantén rachas y sube de nivel mientras aprendes." },
  { icon: BookOpen, title: "Modo diario", desc: "El sistema te sugiere qué aprender hoy según tus intereses." },
];

const categories = [
  { name: "Finanzas personales", icon: "💰", count: 12 },
  { name: "Marketing digital", icon: "📱", count: 8 },
  { name: "Programación", icon: "💻", count: 15 },
  { name: "Productividad", icon: "⚡", count: 6 },
  { name: "Liderazgo", icon: "🚀", count: 9 },
  { name: "Diseño", icon: "🎨", count: 7 },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl text-brand-600">
            <BookOpen className="w-6 h-6" />
            MicroLearn
          </Link>
          <div className="flex items-center gap-3">
            <Link href="/login" className="text-sm text-slate-600 hover:text-slate-900 px-3 py-2">
              Iniciar sesión
            </Link>
            <Link
              href="/register"
              className="text-sm bg-brand-600 text-white px-4 py-2 rounded-lg hover:bg-brand-700 transition-colors"
            >
              Empezar gratis
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="bg-gradient-to-br from-brand-600 via-brand-700 to-accent-600 text-white">
        <div className="max-w-4xl mx-auto px-4 py-20 text-center">
          <span className="inline-block bg-white/20 text-white text-xs font-medium px-3 py-1 rounded-full mb-6">
            ✨ Más de 50 cursos disponibles
          </span>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Aprende algo nuevo<br />
            <span className="text-yellow-300">en 10 minutos al día</span>
          </h1>
          <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
            Microcursos prácticos sobre finanzas, marketing, programación y más.
            Sin excusas, sin tiempo perdido.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/register"
              className="inline-flex items-center gap-2 bg-white text-brand-700 font-semibold px-8 py-4 rounded-xl hover:bg-blue-50 transition-colors text-lg"
            >
              Comenzar ahora <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 border border-white/40 text-white px-8 py-4 rounded-xl hover:bg-white/10 transition-colors text-lg"
            >
              Ver cursos
            </Link>
          </div>
          <div className="mt-10 flex flex-wrap justify-center gap-6 text-sm text-blue-100">
            {["100% gratuito para empezar", "Sin tarjeta de crédito", "Certificados incluidos"].map((t) => (
              <span key={t} className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-green-300" /> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-3">¿Por qué MicroLearn?</h2>
          <p className="text-slate-500 text-center mb-12">Diseñado para el mundo real, no para el aula</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="p-6 rounded-2xl border border-slate-100 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-brand-50 rounded-xl flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-brand-600" />
                </div>
                <h3 className="font-semibold mb-2">{title}</h3>
                <p className="text-sm text-slate-500">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categorías */}
      <section className="py-16 px-4 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Explora por categoría</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((cat) => (
              <Link
                key={cat.name}
                href={`/courses?category=${cat.name.toLowerCase()}`}
                className="flex flex-col items-center p-4 bg-white rounded-2xl border border-slate-100 hover:border-brand-200 hover:shadow-sm transition-all gap-2 text-center"
              >
                <span className="text-3xl">{cat.icon}</span>
                <span className="text-xs font-medium text-slate-700">{cat.name}</span>
                <span className="text-xs text-slate-400">{cat.count} cursos</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-brand-600 text-white text-center">
        <h2 className="text-3xl font-bold mb-4">Empieza hoy, aprende mañana</h2>
        <p className="text-blue-100 mb-8 max-w-md mx-auto">
          Únete a miles de personas que mejoran sus habilidades 10 minutos a la vez.
        </p>
        <Link
          href="/register"
          className="inline-flex items-center gap-2 bg-white text-brand-700 font-semibold px-8 py-4 rounded-xl hover:bg-blue-50 transition-colors"
        >
          Crear cuenta gratis <ArrowRight className="w-5 h-5" />
        </Link>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-slate-100 text-center text-sm text-slate-400">
        <p>© {new Date().getFullYear()} MicroLearn. Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}
