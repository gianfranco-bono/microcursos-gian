import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const db = new PrismaClient();

async function main() {
  // Categorías
  const categories = await Promise.all([
    db.category.upsert({ where: { slug: "finanzas" }, create: { name: "Finanzas personales", slug: "finanzas", icon: "💰" }, update: {} }),
    db.category.upsert({ where: { slug: "marketing" }, create: { name: "Marketing digital", slug: "marketing", icon: "📱" }, update: {} }),
    db.category.upsert({ where: { slug: "programacion" }, create: { name: "Programación", slug: "programacion", icon: "💻" }, update: {} }),
    db.category.upsert({ where: { slug: "productividad" }, create: { name: "Productividad", slug: "productividad", icon: "⚡" }, update: {} }),
  ]);

  // Usuario de prueba
  const hash = await bcrypt.hash("password123", 12);
  await db.user.upsert({
    where: { email: "demo@microlearn.com" },
    create: { name: "Demo User", email: "demo@microlearn.com", passwordHash: hash },
    update: {},
  });

  // Curso de ejemplo
  const course = await db.course.upsert({
    where: { slug: "finanzas-personales-101" },
    create: {
      title: "Finanzas personales 101",
      slug: "finanzas-personales-101",
      description: "Aprende a gestionar tu dinero, crear un presupuesto y empezar a invertir. Todo en lecciones de 5–10 minutos.",
      level: "BEGINNER",
      published: true,
      featured: true,
      categoryId: categories[0].id,
      xpReward: 200,
      modules: {
        create: [
          {
            title: "Fundamentos del dinero",
            order: 1,
            lessons: {
              create: [
                {
                  title: "¿Por qué necesitas un presupuesto?",
                  slug: "por-que-necesitas-presupuesto",
                  order: 1,
                  durationSecs: 360,
                  type: "VIDEO",
                  videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
                  xpReward: 20,
                  quizzes: {
                    create: {
                      questions: {
                        create: [
                          {
                            text: "¿Cuál es el primer paso para mejorar tus finanzas personales?",
                            order: 1,
                            options: {
                              create: [
                                { text: "Invertir en bolsa", isCorrect: false },
                                { text: "Conocer tus ingresos y gastos", isCorrect: true },
                                { text: "Pedir un préstamo", isCorrect: false },
                                { text: "Abrir una cuenta de ahorro", isCorrect: false },
                              ],
                            },
                          },
                        ],
                      },
                    },
                  },
                },
                {
                  title: "Regla 50/30/20 explicada",
                  slug: "regla-50-30-20",
                  order: 2,
                  durationSecs: 420,
                  type: "TEXT",
                  content: "<h2>La regla 50/30/20</h2><p>Destina el <strong>50%</strong> de tus ingresos a necesidades, el <strong>30%</strong> a deseos y el <strong>20%</strong> a ahorro e inversión.</p>",
                  xpReward: 20,
                },
              ],
            },
          },
        ],
      },
    },
    update: {},
  });

  console.log("✅ Seed completado:", course.title);
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => db.$disconnect());
