import type { Exam } from "./types";
import { applyExamNotes } from "./utils";

const cache = new Map<string, Promise<Exam[]>>();

async function importCourseExams(courseSlug: string): Promise<Exam[]> {
  switch (courseSlug) {
    case "ufrj-calculo-1": {
      const { ufrjCalculo1Exams } = await import("./ufrj-calculo-1");
      return ufrjCalculo1Exams;
    }
    case "ufrj-calculo-2": {
      const [p1, p1Old, p1Mid, p2, p2Old, pf] = await Promise.all([
        import("./ufrj-calculo-2-p1"),
        import("./ufrj-calculo-2-p1-2020-2022"),
        import("./ufrj-calculo-2-p1-2023-2024"),
        import("./ufrj-calculo-2-p2"),
        import("./ufrj-calculo-2-p2-2023-2024"),
        import("./ufrj-calculo-2-pf"),
      ]);
      return [
        p1.c2_p1_2026_1,
        p1.c2_p1_2025_2,
        p1.c2_p1_2025_1,
        p1Mid.c2_p1_2024_2,
        p1Mid.c2_p1_2024_1,
        p1Mid.c2_p1_2023_2,
        p1Mid.c2_p1_2023_1,
        p1Old.c2_p1_2022_2,
        p1Old.c2_p1_2022_1,
        p1Old.c2_p1_2020_2,
        p2.c2_p2_2026_1,
        p2.c2_p2_2025_2,
        p2.c2_p2_2025_1,
        p2.c2_p2_2024_2,
        p2Old.c2_p2_2024_1,
        p2Old.c2_p2_2023_2,
        p2Old.c2_p2_2023_1,
        pf.c2_pf_2026_1,
        pf.c2_pf_2025_2,
        pf.c2_pf_2025_1,
        pf.c2_pf_2024_2,
        pf.c2_pf_2024_1,
      ];
    }
    case "ufrj-pre-calculo": {
      const { preCalculo_p1_2026_1 } = await import("./ufrj-pre-calculo-p1-2026-1");
      return [preCalculo_p1_2026_1];
    }
    case "ufrj-probabilidade": {
      const { pe_p1_2026_2 } = await import("./ufrj-probabilidade-p1");
      return [pe_p1_2026_2];
    }
    case "ufrj-algebra-linear": {
      const [p1, p2, p3] = await Promise.all([
        import("./ufrj-algebra-linear-p1"),
        import("./ufrj-algebra-linear-p2"),
        import("./ufrj-algebra-linear-p3"),
      ]);
      return [
        p1.al_p1_2026_2,
        p1.al_p1_2026_1,
        p2.al_p2_2026_2,
        p2.al_p2_2026_1,
        p3.al_p3_2026_1,
      ];
    }
    case "ufrj-calculo-3": {
      const [p1, p1Mid, p1Old, p2, p2Old, p3, pf, n1, n2, n3] = await Promise.all([
        import("./ufrj-calculo-3-p1"),
        import("./ufrj-calculo-3-p1-2023-2024"),
        import("./ufrj-calculo-3-p1-2022"),
        import("./ufrj-calculo-3-p2"),
        import("./ufrj-calculo-3-p2-2022"),
        import("./ufrj-calculo-3-p3"),
        import("./ufrj-calculo-3-pf"),
        import("./notas-calculo-3-p1"),
        import("./notas-calculo-3-p2-p3"),
        import("./notas-calculo-3-pf"),
      ]);
      return applyExamNotes(
        courseSlug,
        [
          p1.c3_p1_2026_2,
          p1.c3_p1_2026_1,
          p1.c3_p1_2025_2,
          p1.c3_p1_2025_1,
          p1Mid.c3_p1_2024_2,
          p1Mid.c3_p1_2024_1,
          p1Mid.c3_p1_2023_2,
          p1Mid.c3_p1_2023_1,
          p1Old.c3_p1_2022_2,
          p1Old.c3_p1_2022_1,
          p2.c3_p2_2026_1,
          p2.c3_p2_2025_2,
          p2.c3_p2_2025_1,
          p2.c3_p2_2024_1,
          p2.c3_p2_2023_1,
          p2Old.c3_p2_2022_2,
          p2Old.c3_p2_2022_1,
          p3.c3_p3_2024_2,
          pf.c3_pf_2026_1,
          pf.c3_pf_2025_2,
          pf.c3_pf_2025_1,
          pf.c3_pf_2024_2,
          pf.c3_pf_2024_1,
          pf.c3_pf_2023_2,
          pf.c3_pf_2023_1,
        ],
        [n1.calculo3P1Notes, n2.calculo3P2P3Notes, n3.calculo3PFNotes],
      );
    }
    case "ufrj-calculo-4": {
      const [p1, p2, pf] = await Promise.all([
        import("./ufrj-calculo-4-p1"),
        import("./ufrj-calculo-4-p2"),
        import("./ufrj-calculo-4-pf"),
      ]);
      return [
        p1.c4_p1_2026_1,
        p1.c4_p1_2025_2,
        p1.c4_p1_2025_1,
        p1.c4_p1_2024_2,
        p1.c4_p1_2024_1,
        p1.c4_p1_2023_2,
        p1.c4_p1_2023_1,
        p2.c4_p2_2026_1,
        p2.c4_p2_2025_2,
        p2.c4_p2_2025_1,
        p2.c4_p2_2024_2,
        p2.c4_p2_2024_1,
        pf.c4_pf_2026_1,
        pf.c4_pf_2025_2,
        pf.c4_pf_2025_1,
        pf.c4_pf_2024_2,
        pf.c4_pf_2024_1,
      ];
    }
    case "ufrj-fisica-3": {
      const [e261, e252, e251, e242, e241, e232, e231] = await Promise.all([
        import("./ufrj-fisica-3-p1-2026-1"),
        import("./ufrj-fisica-3-p1-2025-2"),
        import("./ufrj-fisica-3-p1-2025-1"),
        import("./ufrj-fisica-3-p1-2024-2"),
        import("./ufrj-fisica-3-p1-2024-1"),
        import("./ufrj-fisica-3-p1-2023-2"),
        import("./ufrj-fisica-3-p1-2023-1"),
      ]);
      return [
        e261.f3_p1_2026_1,
        e252.f3_p1_2025_2,
        e251.f3_p1_2025_1,
        e242.f3_p1_2024_2_a,
        e241.f3_p1_2024_1,
        e232.f3_p1_2023_2_c,
        e231.f3_p1_2023_1,
      ];
    }
    case "ufrj-fisica-4": {
      const [e261, e252, e251, e242, e241, e232, e231, p2, pf] = await Promise.all([
        import("./ufrj-fisica-4-p1-2026-1"),
        import("./ufrj-fisica-4-p1-2025-2"),
        import("./ufrj-fisica-4-p1-2025-1"),
        import("./ufrj-fisica-4-p1-2024-2"),
        import("./ufrj-fisica-4-p1-2024-1"),
        import("./ufrj-fisica-4-p1-2023-2"),
        import("./ufrj-fisica-4-p1-2023-1"),
        import("./ufrj-fisica-4-p2"),
        import("./ufrj-fisica-4-pf"),
      ]);
      return [
        e261.f4_p1_2026_1_a,
        e261.f4_p1_2026_1_b,
        e261.f4_p1_2026_1_c,
        e252.f4_p1_2025_2,
        e251.f4_p1_2025_1,
        e242.f4_p1_2024_2_a,
        e241.f4_p1_2024_1,
        e232.f4_p1_2023_2_a,
        e231.f4_p1_2023_1,
        p2.f4_p2_2025_2,
        p2.f4_p2_2025_1,
        p2.f4_p2_2024_2_a,
        p2.f4_p2_2024_1_a,
        pf.f4_pf_2025_1,
        pf.f4_pf_2024_2_a,
      ];
    }
    default:
      return [];
  }
}

/** Carrega as provas apenas da matéria pedida (com cache em memória por instância). */
export function loadExamsOf(courseSlug: string): Promise<Exam[]> {
  let pending = cache.get(courseSlug);
  if (!pending) {
    pending = importCourseExams(courseSlug);
    cache.set(courseSlug, pending);
  }
  return pending;
}
