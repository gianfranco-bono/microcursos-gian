import Link from "next/link";
import { signOut } from "@/lib/auth";
import { BookOpen, Bell, LogOut, User } from "lucide-react";

interface NavUser {
  name?: string | null;
  email?: string | null;
  image?: string | null;
}

export function Navbar({ user }: { user: NavUser }) {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-100 h-14">
      <div className="max-w-7xl mx-auto px-4 h-full flex items-center gap-4">
        {/* Logo */}
        <Link href="/dashboard" className="flex items-center gap-1.5 font-bold text-brand-600 text-lg mr-2">
          <BookOpen className="w-5 h-5" />
          MicroLearn
        </Link>

        {/* Nav links - desktop */}
        <nav className="hidden md:flex items-center gap-1">
          <Link href="/dashboard" className="px-3 py-1.5 text-sm text-slate-600 hover:text-brand-600 hover:bg-slate-50 rounded-lg transition-colors">
            Inicio
          </Link>
          <Link href="/courses" className="px-3 py-1.5 text-sm text-slate-600 hover:text-brand-600 hover:bg-slate-50 rounded-lg transition-colors">
            Cursos
          </Link>
        </nav>

        <div className="flex-1" />

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-lg transition-colors">
            <Bell className="w-4 h-4" />
          </button>

          {/* User menu */}
          <div className="flex items-center gap-2">
            <Link href="/profile" className="flex items-center gap-2 hover:bg-slate-50 rounded-lg px-2 py-1 transition-colors">
              {user.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={user.image} alt="avatar" className="w-7 h-7 rounded-full object-cover" />
              ) : (
                <div className="w-7 h-7 rounded-full bg-brand-100 flex items-center justify-center">
                  <User className="w-4 h-4 text-brand-600" />
                </div>
              )}
              <span className="hidden md:block text-sm font-medium text-slate-700 max-w-[120px] truncate">
                {user.name ?? user.email}
              </span>
            </Link>

            <form
              action={async () => {
                "use server";
                await signOut({ redirectTo: "/" });
              }}
            >
              <button type="submit" className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors" title="Cerrar sesión">
                <LogOut className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </header>
  );
}
