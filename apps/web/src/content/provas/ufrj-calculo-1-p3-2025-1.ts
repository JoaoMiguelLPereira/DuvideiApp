import type { Exam, ExamQuestion } from "./types";

/**
 * P3 de 2025.1 de Cálculo I (turma de veteranos) da UFRJ. Os enunciados são os
 * da prova; o gráfico foi redesenhado e as resoluções são nossas. Ainda sem o
 * PDF oficial publicado.
 */
const r = String.raw;

const q = (
  statement: string,
  steps: string[],
  answer: string,
  extra: Partial<ExamQuestion> = {},
): ExamQuestion => ({ statement, steps, answer, ...extra });

/** f da questão 1: reta, semicírculo de raio 2 e duas retas, em [−4, 6] */
function f1(x: number): number {
  if (x < -4 || x > 6) return NaN;
  if (x <= -2) return -(x + 2) / 2;
  if (x <= 2) return Math.sqrt(4 - x * x);
  if (x <= 4) return -(x - 2);
  return -2 + 2 * (x - 4);
}

export const p3_2025_1: Exam = {
  slug: "p3-2025-1",
  title: "P3",
  semester: "2025.1",
  details: "Cálculo 1 (Veteranos), Terceira Prova",
  questions: [
    q(
      r`Seja $f$ uma função contínua definida em $x\in[-4,6]$, cujo gráfico está representado a seguir. A função é composta por segmentos de reta e um arco de uma circunferência.

Considere a função $g(x)=\displaystyle\int_{-2}^{x}f(t)\,dt$. Com base no gráfico de $f$, resolva os itens abaixo, apresentando uma justificativa para suas conclusões.

(a) Calcule $g(6)$.

(b) Calcule $g(-4)$.

(c) Calcule $\displaystyle\int_{-1}^{1}f'(t)\,dt$.

(d) Encontre os pontos críticos de $g(x)$.`,
      [
        r`Lendo o gráfico: de $-4$ a $-2$, uma reta de $(-4,1)$ a $(-2,0)$; de $-2$ a $2$, a metade de cima da circunferência de centro na origem e raio $2$, ou seja, $f(x)=\sqrt{4-x^2}$; de $2$ a $4$, uma reta até $(4,-2)$; de $4$ a $6$, uma reta até $(6,2)$, que cruza o eixo em $x=5$.`,
        r`**(a)** $g(6)=\displaystyle\int_{-2}^{6}f$ é a área com sinal (acima do eixo conta $+$, abaixo conta $-$). Semicírculo de $-2$ a $2$: $+\frac12\pi\cdot2^2=2\pi$. Triângulo de $2$ a $4$, abaixo: $-\frac12\cdot2\cdot2=-2$. De $4$ a $6$: triângulo abaixo de $4$ a $5$ ($-1$) e acima de $5$ a $6$ ($+1$), somando $0$. Logo $g(6)=2\pi-2$.`,
        r`**(b)** Com o limite de cima menor que o de baixo, a integral troca de sinal: $g(-4)=\displaystyle\int_{-2}^{-4}f=-\int_{-4}^{-2}f$. De $-4$ a $-2$ há um triângulo acima do eixo, de base $2$ e altura $1$, com área $1$. Então $g(-4)=-1$.`,
        r`**(c)** Pelo Teorema Fundamental, $\displaystyle\int_{-1}^{1}f'(t)\,dt=f(1)-f(-1)$. No semicírculo, $f(\pm1)=\sqrt{4-1}=\sqrt3$. Então o resultado é $\sqrt3-\sqrt3=0$. (Faz sentido: o semicírculo é simétrico.)`,
        r`**(d)** Como $f$ é contínua, o Teorema Fundamental dá $g'(x)=f(x)$, que existe em todo o intervalo. Pontos críticos são onde $g'=f=0$: $x=-2$, $x=2$ e $x=5$.`,
        r`Classificando pelo sinal de $f$: em $x=2$, $f$ passa de $+$ para $-$, então é **máximo local** de $g$. Em $x=5$, passa de $-$ para $+$, então é **mínimo local**. Em $x=-2$, $f\ge0$ dos dois lados, então **não é extremo**.`,
      ],
      r`(a) $g(6)=2\pi-2$; (b) $g(-4)=-1$; (c) $0$; (d) pontos críticos em $x=-2$, $x=2$ (máximo local) e $x=5$ (mínimo local)`,
      {
        statementPlot: {
          alt: "Gráfico de f em [−4, 6]: reta de (−4, 1) a (−2, 0), semicírculo de raio 2 acima do eixo de −2 a 2, reta de (2, 0) a (4, −2) e reta de (4, −2) a (6, 2).",
          caption: "O gráfico de $f$.",
          x: [-4.5, 6.5],
          y: [-2.5, 2.5],
          curves: [{ f: f1, label: "f", color: 1 }],
          points: [
            { x: -4, y: 1 },
            { x: -2, y: 0 },
            { x: 2, y: 0 },
            { x: 4, y: -2 },
            { x: 6, y: 2 },
          ],
          hideLegend: true,
        },
      },
    ),
    q(
      r`Calcule a integral $$\int(\ln x)^2\,dx.$$`,
      [
        r`Não há uma primitiva direta de $(\ln x)^2$: use partes com $u=(\ln x)^2$ e $dv=dx$. Então $du=\dfrac{2\ln x}{x}\,dx$ e $v=x$.`,
        r`$\displaystyle\int(\ln x)^2\,dx=x(\ln x)^2-\int x\cdot\frac{2\ln x}{x}\,dx=x(\ln x)^2-2\int\ln x\,dx$.`,
        r`De novo por partes (ou de cabeça): $\displaystyle\int\ln x\,dx=x\ln x-x$.`,
        r`Resultado: $x(\ln x)^2-2x\ln x+2x+C$. (Conferindo pela derivada: $(\ln x)^2+2\ln x-2\ln x-2+2=(\ln x)^2$. ✓)`,
      ],
      r`$x(\ln x)^2-2x\ln x+2x+C$`,
    ),
    q(
      r`Um balde cheio d'água rachou e começou a vazar. No instante $t$, vazava água a uma taxa de $\dfrac{4}{\sqrt{3t+1}}$ L/min. Quanta água vazou do balde no período entre $t=5$ e $t=8$?`,
      [
        r`A quantidade que vaza é a integral da taxa: $\displaystyle\int_5^8\frac{4}{\sqrt{3t+1}}\,dt$.`,
        r`Substituição $u=3t+1$, $du=3\,dt$. Os limites viram $u=16$ e $u=25$.`,
        r`$\displaystyle\int_{16}^{25}\frac{4}{\sqrt u}\cdot\frac{du}{3}=\frac43\Big[2\sqrt u\Big]_{16}^{25}=\frac83\,(5-4)=\frac83$.`,
      ],
      r`$\dfrac83\approx2{,}67$ litros`,
    ),
    q(
      r`Considere a região $R$ do plano limitada pelas curvas $y=\frac12\sqrt x$, $y=\sqrt x$ e pela reta $x=4$. Seja $S$ o sólido obtido através da rotação da região $R$ em torno do eixo $x$.

(a) Faça um esboço da região $R$.

(b) Encontre o volume do sólido $S$.`,
      [
        r`**(a)** As duas curvas saem da origem; $\sqrt x$ fica por cima de $\frac12\sqrt x$ (é o dobro). A região é a "fatia" entre elas, de $x=0$ até a reta $x=4$, onde as alturas são $2$ e $1$.`,
        r`**(b)** Girando em torno do eixo $x$, cada fatia vertical vira uma arruela: raio externo $\sqrt x$ e raio interno $\frac12\sqrt x$.`,
        r`$V=\pi\displaystyle\int_0^4\left[\left(\sqrt x\right)^2-\left(\tfrac12\sqrt x\right)^2\right]dx=\pi\int_0^4\left(x-\frac x4\right)dx=\pi\int_0^4\frac{3x}{4}\,dx$.`,
        r`$=\pi\cdot\dfrac34\cdot\dfrac{4^2}{2}=6\pi$.`,
      ],
      r`(b) $V=6\pi$`,
      {
        solutionPlot: {
          alt: "As curvas y = √x e y = ½√x saindo da origem até a reta x = 4; a região entre elas está pintada.",
          caption: "A região $R$, entre $y=\\frac12\\sqrt x$ e $y=\\sqrt x$, de $x=0$ a $x=4$.",
          x: [-0.3, 5],
          y: [-0.3, 2.5],
          curves: [
            { f: (x) => (x >= 0 ? Math.sqrt(x) : NaN), label: "y = √x", color: 1 },
            { f: (x) => (x >= 0 ? Math.sqrt(x) / 2 : NaN), label: "y = ½√x", color: 2 },
          ],
          area: { top: Math.sqrt, bottom: (x) => Math.sqrt(x) / 2, from: 0, to: 4 },
          guides: [{ x: 4 }],
        },
      },
    ),
  ],
};
