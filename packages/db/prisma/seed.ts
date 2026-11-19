import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

type SubjectSeed = { name: string; code?: string; period?: number };
type CourseSeed = { name: string; slug: string; subjects: SubjectSeed[] };
type InstitutionSeed = {
  name: string;
  slug: string;
  state: string;
  courses: CourseSeed[];
};

/**
 * Catálogo inicial (dados de exemplo, fáceis de trocar).
 * O seed é idempotente: pode rodar quantas vezes quiser.
 */
const catalog: InstitutionSeed[] = [
  {
    name: "Universidade de São Paulo",
    slug: "usp",
    state: "SP",
    courses: [
      {
        name: "Engenharia de Computação",
        slug: "engenharia-de-computacao",
        subjects: [
          { name: "Cálculo I", code: "MAC0110", period: 1 },
          { name: "Álgebra Linear", code: "MAT0122", period: 2 },
          { name: "Introdução à Programação", code: "MAC0115", period: 1 },
          { name: "Estruturas de Dados", code: "MAC0323", period: 3 },
          { name: "Física I", code: "FMA0151", period: 1 },
          { name: "Sistemas Operacionais", code: "MAC0422", period: 5 },
        ],
      },
    ],
  },
  {
    name: "Universidade Estadual de Campinas",
    slug: "unicamp",
    state: "SP",
    courses: [
      {
        name: "Engenharia Civil",
        slug: "engenharia-civil",
        subjects: [
          { name: "Cálculo I", code: "MA111", period: 1 },
          { name: "Mecânica dos Sólidos", code: "EC210", period: 3 },
          { name: "Resistência dos Materiais", code: "EC310", period: 4 },
          { name: "Materiais de Construção", code: "EC410", period: 5 },
        ],
      },
    ],
  },
];

export function slugify(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

async function main() {
  for (const institutionSeed of catalog) {
    const institution = await prisma.institution.upsert({
      where: { slug: institutionSeed.slug },
      update: { name: institutionSeed.name, state: institutionSeed.state },
      create: {
        name: institutionSeed.name,
        slug: institutionSeed.slug,
        state: institutionSeed.state,
      },
    });

    for (const courseSeed of institutionSeed.courses) {
      const course = await prisma.course.upsert({
        where: {
          institutionId_slug: {
            institutionId: institution.id,
            slug: courseSeed.slug,
          },
        },
        update: { name: courseSeed.name },
        create: {
          institutionId: institution.id,
          name: courseSeed.name,
          slug: courseSeed.slug,
        },
      });

      for (const subjectSeed of courseSeed.subjects) {
        const slug = slugify(subjectSeed.name);
        await prisma.subject.upsert({
          where: { courseId_slug: { courseId: course.id, slug } },
          update: {
            name: subjectSeed.name,
            code: subjectSeed.code ?? null,
            period: subjectSeed.period ?? null,
          },
          create: {
            courseId: course.id,
            name: subjectSeed.name,
            slug,
            code: subjectSeed.code ?? null,
            period: subjectSeed.period ?? null,
          },
        });
      }
    }
  }

  const [institutions, courses, subjects] = await Promise.all([
    prisma.institution.count(),
    prisma.course.count(),
    prisma.subject.count(),
  ]);

  console.log(
    `[seed] catálogo pronto: ${institutions} instituições, ${courses} cursos, ${subjects} matérias`,
  );
}

main()
  .catch((error) => {
    console.error("[seed] falhou", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
