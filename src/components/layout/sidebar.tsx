import Link from "next/link";
import { Home, BookOpen, Trophy, Calendar, MessageSquare } from "lucide-react";

const links = [
  { href: "/dashboard", label: "Inicio", icon: Home },
  { href: "/courses", label: "Cursos", icon: BookOpen },
  { href: "/achievements", label: "Logros", icon: Trophy },
  { href: "/schedule", label: "Mi plan", icon: Calendar },
  { href: "/community", label: "Comunidad", icon: MessageSquare },
];

export function Sidebar() {
  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex flex-col w-56 shrink-0 border-r border-slate-100 bg-white min-h-[calc(100vh-56px)] sticky top-14">
        <nav className="p-3 flex flex-col gap-0.5">
          {links.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-slate-600 hover:bg-brand-50 hover:text-brand-700 transition-colors group"
            >
              <Icon className="w-4 h-4 group-hover:text-brand-600 transition-colors" />
              {label}
            </Link>
          ))}
        </nav>
      </aside>

      {/* Mobile bottom nav */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-slate-100 flex">
        {links.slice(0, 4).map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className="flex-1 flex flex-col items-center gap-0.5 py-2 text-slate-500 hover:text-brand-600 transition-colors"
          >
            <Icon className="w-5 h-5" />
            <span className="text-[10px]">{label}</span>
          </Link>
        ))}
      </nav>
    </>
  );
}
