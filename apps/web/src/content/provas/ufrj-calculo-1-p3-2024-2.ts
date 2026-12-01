import type { Exam, ExamQuestion } from "./types";

/**
 * P3 de 2024.2 de Cálculo I (turma de veteranos) da UFRJ. Os enunciados são os
 * da prova; as resoluções são nossas. Ainda sem o PDF oficial publicado.
 */
const r = String.raw;

const q = (
  statement: string,
  steps: string[],
  answer: string,
  extra: Partial<ExamQuestion> = {},
): ExamQuestion => ({ statement, steps, answer, ...extra });

export const p3_2024_2: Exam = {
  slug: "p3-2024-2",
  title: "P3",
  semester: "2024.2",
  details: "Cálculo 1 (Veteranos), Terceira Prova",
  questions: [
    q(
      r`Marque, dentre as alternativas abaixo, uma fórmula para a Soma de Riemann, denotada por $S_n$, da função $f(x)=x^2$ ao longo do intervalo $[0,1]$, obtida dividindo-se o intervalo em $n$ subintervalos iguais e os pontos amostrais em cada subintervalo são os extremos à direita.`,
      [
        r`Em $[0,1]$ com $n$ pedaços: $\Delta x=\dfrac1n$, e o extremo direito do $i$-ésimo pedaço é $x_i=\dfrac in$, com $i=1,\dots,n$.`,
        r`$S_n=\displaystyle\sum_{i=1}^n f(x_i)\,\Delta x=\sum_{i=1}^n\left(\frac in\right)^2\cdot\frac1n=\sum_{i=1}^n\frac{i^2}{n^3}$.`,
        r`(B) esquece o $\Delta x$; (C) erra a potência; (D) e (E) começam em $i=0$, que seriam os extremos à **esquerda**.`,
      ],
      r`(A) $S_n=\displaystyle\sum_{i=1}^n\frac{i^2}{n^3}$`,
      {
        options: [
          r`$S_n=\displaystyle\sum_{i=1}^n\frac{i^2}{n^3}$`,
          r`$S_n=\displaystyle\sum_{i=1}^n\left(\frac in\right)^2$`,
          r`$S_n=\displaystyle\sum_{i=1}^n\frac{i^2}{n}$`,
          r`$S_n=\displaystyle\sum_{i=0}^{n-1}\frac{i^2}{n^2}$`,
          r`$S_n=\displaystyle\sum_{i=0}^{n-1}\frac{i^2}{n^3}$`,
        ],
      },
    ),
    q(
      r`A derivada da função $f(x)=\displaystyle\int_0^{x^2-x}\cos t\,dt$ é:`,
      [
        r`Teorema Fundamental com regra da cadeia: $\dfrac{d}{dx}\displaystyle\int_0^{u(x)}h(t)\,dt=h(u(x))\cdot u'(x)$.`,
        r`Com $h=\cos$ e $u=x^2-x$: $f'(x)=\cos\!\left(x^2-x\right)\cdot(2x-1)$.`,
      ],
      r`(A) $(2x-1)\cos\!\left(x^2-x\right)$`,
      {
        options: [
          r`$(2x-1)\cos\!\left(x^2-x\right)$`,
          r`$(2x-1)\sen\!\left(x^2-x\right)$`,
          r`$\cos\!\left(x^2-x\right)$`,
          r`$\sen\!\left(x^2-x\right)$`,
          r`$\cos(2x-1)$`,
        ],
      },
    ),
    q(
      r`Para quais valores de $q$ a seguinte integral imprópria é finita? $$\int_1^\infty xe^{-qx}\,dx$$`,
      [
        r`**Se $q>0$:** a exponencial $e^{-qx}$ vai a zero muito mais rápido que $x$ cresce. Por partes, $\displaystyle\int xe^{-qx}dx=-\frac{x}{q}e^{-qx}-\frac{1}{q^2}e^{-qx}$, e os dois termos vão a $0$ quando $x\to\infty$. A integral converge (vale $\frac{e^{-q}}{q}+\frac{e^{-q}}{q^2}$).`,
        r`**Se $q=0$:** fica $\displaystyle\int_1^\infty x\,dx=\infty$.`,
        r`**Se $q<0$:** $e^{-qx}$ **cresce**, e $xe^{-qx}\to\infty$: diverge.`,
        r`Só converge para $q>0$.`,
      ],
      r`(A) $q>0$`,
      { options: [r`$q>0$`, r`$q\in\mathbb R$`, r`$q<c$`, r`$q=-1$`, r`$q\le0$`] },
    ),
    q(
      r`O valor de $\displaystyle\int_0^\pi\cos^2\theta\,d\theta$ é:`,
      [
        r`Use a identidade do arco duplo: $\cos^2\theta=\dfrac{1+\cos2\theta}{2}$.`,
        r`$\displaystyle\int_0^\pi\frac{1+\cos2\theta}{2}\,d\theta=\left[\frac\theta2+\frac{\sen2\theta}{4}\right]_0^\pi=\frac\pi2+0-0=\frac\pi2$.`,
        r`(Intuição: em um período, $\cos^2$ e $\sen^2$ têm a mesma área e somam $1$, então cada um dá metade do comprimento do intervalo.)`,
      ],
      r`(A) $\frac\pi2$`,
      { options: [r`$\frac\pi2$`, r`$\pi$`, r`$1$`, r`$2$`, r`$2\pi$`] },
    ),
    q(
      r`Usando a técnica de integração por frações parciais, determine a forma que melhor expressa uma solução para a integral abaixo: $$\int\frac{x^2+2}{x^2+2x}\,dx$$`,
      [
        r`O grau de cima é igual ao de baixo: primeiro divida. $\dfrac{x^2+2}{x^2+2x}=1+\dfrac{2-2x}{x^2+2x}$.`,
        r`O resto vira frações parciais: $\dfrac{2-2x}{x(x+2)}=\dfrac Ax+\dfrac{B}{x+2}$. (Com $x=0$: $A=1$; com $x=-2$: $B=-3$.)`,
        r`Integrando: $x+A\ln|x|+B\ln|x+2|+C$, com $A=1$ e $B=-3$. O "$x$" vem da divisão, e os logaritmos, das frações.`,
      ],
      r`(A) $x+A\ln|x|+B\ln|x+2|+C$ (com $A=1$, $B=-3$)`,
      {
        options: [
          r`$x+A\ln|x|+B\ln|x+2|+C$`,
          r`$Ax^2+Bx+C\ln|x^2+2x|+D$`,
          r`$A/x+(Bx+C)/(x+2)+D$`,
          r`$Ax^2+B\ln|x^2+2x|+C$`,
          r`$\left(Ax^2+Bx+C\right)\ln|x^3+2x|+D$`,
        ],
      },
    ),
    q(
      r`Calcule a seguinte integral indefinida: $$\int x^3\sen\!\left(x^2\right)dx$$ Dica: pode ser necessário usar ambas as técnicas de substituição e integração por partes.`,
      [
        r`**Substituição:** $u=x^2$, $du=2x\,dx$. Escreva $x^3\,dx=x^2\cdot x\,dx=u\cdot\frac{du}{2}$. Fica $\dfrac12\displaystyle\int u\sen u\,du$.`,
        r`**Por partes**, com $w=u$ e $dv=\sen u\,du$ (então $v=-\cos u$): $\displaystyle\int u\sen u\,du=-u\cos u+\int\cos u\,du=-u\cos u+\sen u$.`,
        r`Juntando: $\dfrac12\left(-u\cos u+\sen u\right)+C$, e voltando $u=x^2$: $-\dfrac{x^2\cos(x^2)}{2}+\dfrac{\sen(x^2)}{2}+C$.`,
      ],
      r`$-\dfrac{x^2\cos(x^2)}{2}+\dfrac{\sen(x^2)}{2}+C$`,
    ),
    q(
      r`Considere a região $R$ do plano limitada pelo gráfico das funções $y=\dfrac{x^2}{4}$ e $y=5-x^2$.

(I) Desenhe a região $R$.

(II) Calcule a área da região $R$.

(III) Calcule o volume do sólido girando a região $R$ em torno do eixo $x$.`,
      [
        r`**Encontros:** $\dfrac{x^2}{4}=5-x^2\iff\dfrac54x^2=5\iff x^2=4$, ou seja, $x=\pm2$, na altura $y=1$.`,
        r`**(I)** A parábola $5-x^2$ (virada para baixo, vértice em $(0,5)$) fica por cima de $\frac{x^2}{4}$ (virada para cima, vértice na origem) entre $-2$ e $2$. A região é a "lente" entre as duas.`,
        r`**(II)** Pela simetria, dá para fazer de $0$ a $2$ e dobrar: $A=2\displaystyle\int_0^2\left(5-x^2-\frac{x^2}{4}\right)dx=2\int_0^2\left(5-\frac{5x^2}{4}\right)dx=2\left(10-\frac{10}{3}\right)=\frac{40}{3}$.`,
        r`**(III)** As duas curvas são $\ge0$ em $[-2,2]$, então cada fatia vira uma arruela de raio externo $5-x^2$ e interno $\frac{x^2}{4}$: $V=2\pi\displaystyle\int_0^2\left[(5-x^2)^2-\frac{x^4}{16}\right]dx=2\pi\int_0^2\left(25-10x^2+\frac{15}{16}x^4\right)dx$.`,
        r`$=2\pi\left[25x-\frac{10x^3}{3}+\frac{3x^5}{16}\right]_0^2=2\pi\left(50-\frac{80}{3}+6\right)=2\pi\cdot\frac{88}{3}=\frac{176\pi}{3}$.`,
      ],
      r`(II) área $\dfrac{40}{3}$; (III) volume $\dfrac{176\pi}{3}$`,
      {
        solutionPlot: {
          alt: "As parábolas y = 5 − x² e y = x²/4, que se cruzam em (−2, 1) e (2, 1); a região entre elas está pintada.",
          caption: "A região $R$, entre $x=-2$ e $x=2$.",
          x: [-3, 3],
          y: [-0.5, 5.5],
          curves: [
            { f: (x) => 5 - x * x, label: "y = 5 − x²", color: 1 },
            { f: (x) => (x * x) / 4, label: "y = x²/4", color: 2 },
          ],
          area: { top: (x) => 5 - x * x, bottom: (x) => (x * x) / 4, from: -2, to: 2 },
          points: [
            { x: -2, y: 1, label: "(−2, 1)" },
            { x: 2, y: 1, label: "(2, 1)" },
          ],
        },
      },
    ),
  ],
};
