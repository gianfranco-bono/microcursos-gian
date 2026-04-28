import Link from "next/link";
import { RegisterForm } from "@/components/auth/register-form";
import { BookOpen } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Crear cuenta" };

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-50 to-blue-100 flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 text-brand-600 font-bold text-xl mb-2">
            <BookOpen className="w-6 h-6" /> MicroLearn
          </Link>
          <h1 className="text-2xl font-bold text-slate-900">Crea tu cuenta</h1>
          <p className="text-slate-500 text-sm mt-1">Empieza a aprender hoy, es gratis</p>
        </div>
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
          <RegisterForm />
          <p className="text-center text-sm text-slate-500 mt-4">
            ¿Ya tienes cuenta?{" "}
            <Link href="/login" className="text-brand-600 font-medium hover:underline">
              Inicia sesión
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
