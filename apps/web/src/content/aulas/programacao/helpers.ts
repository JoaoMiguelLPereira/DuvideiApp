/**
 * Código nas aulas: `c("x")` vira código na linha e `code("c", ...)` vira um
 * bloco. O MathText não mexe no que está dentro (nem fórmula, nem negrito).
 * Use String.raw para o código: assim "\n" fica escrito como no programa.
 */
export function c(text: string): string {
  return `\`${text}\``;
}

export function code(language: string, text: string): string {
  return `\`\`\`${language}\n${text.trim()}\n\`\`\``;
}
