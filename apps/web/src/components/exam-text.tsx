import { MathText } from "@/components/math-text";

/**
 * Enunciado de prova: parágrafos separados por linha em branco, e linhas que
 * começam com "- " viram uma lista.
 */
export function ExamText({ text }: { text: string }) {
  return (
    <div className="space-y-3">
      {text.split(/\n\s*\n/).map((paragraph, index) => {
        const lines = paragraph.split("\n");
        if (lines.every((line) => line.startsWith("- "))) {
          return (
            <ul key={index} className="list-disc space-y-1.5 pl-5">
              {lines.map((line, item) => (
                <li key={item}>
                  <MathText>{line.slice(2)}</MathText>
                </li>
              ))}
            </ul>
          );
        }
        return (
          <p key={index} className="overflow-x-auto overflow-y-hidden">
            <MathText>{paragraph}</MathText>
          </p>
        );
      })}
    </div>
  );
}
