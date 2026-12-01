import type { Exam, ExamQuestion } from "./types";

/**
 * P3 de 2024.1 de Cálculo I (turma de veteranos) da UFRJ. Os enunciados são os
 * da prova; os gráficos foram redesenhados e as resoluções são nossas. Ainda
 * sem o PDF oficial publicado.
 */
const r = String.raw;

const q = (
  statement: string,
  steps: string[],
  answer: string,
  extra: Partial<ExamQuestion> = {},
): ExamQuestion => ({ statement, steps, answer, ...extra });

/** q da questão 2: sobe de (−1, −2) a (1, 2), fica em 2 até x = 2 e desce até (5, −1) */
function q2(x: number): number {
  if (x < -1 || x > 5) return NaN;
  if (x <= 1) return 2 * x;
  if (x <= 2) return 2;
  return 4 - x;
}

/** Q(x) = ∫ de −1 a x de q(t) dt, calculada por partes */
function bigQ(x: number): number {
  if (x < -1 || x > 5) return NaN;
  if (x <= 1) return x * x - 1;
  if (x <= 2) return 2 * (x - 1);
  return 4 * x - (x * x) / 2 - 4;
}

// Questão 5: f desce devagar; g = f + ondulação que cruza f em 4, 15 e 21.
const f5 = (x: number) => 0.5 + 3.5 * Math.exp(-(x + 4) / 8);
function g5(x: number): number {
  if (x <= 4) return f5(x) - (1.6 * (4 - x)) / 8;
  if (x <= 15) return f5(x) + 1.4 * Math.sin((Math.PI * (x - 4)) / 11);
  if (x <= 21) return f5(x) - Math.sin((Math.PI * (x - 15)) / 6);
  return f5(x) + 1.5 * (x - 21);
}
const middle = (x: number) => (f5(x) + g5(x)) / 2;

export const p3_2024_1: Exam = {
  slug: "p3-2024-1",
  title: "P3",
  semester: "2024.1",
  details: "Cálculo 1 (Veteranos), Terceira Prova",
  questions: [
    q(
      r`Calcule $$\int\ln(\sen x)\cos x\,dx.$$`,
      [
        r`O $\cos x\,dx$ é a derivada de $\sen x$: substituição $u=\sen x$, $du=\cos x\,dx$. Fica $\displaystyle\int\ln u\,du$.`,
        r`$\displaystyle\int\ln u\,du$ sai por partes ($w=\ln u$, $dv=du$): $u\ln u-\displaystyle\int u\cdot\frac1u\,du=u\ln u-u$.`,
        r`Voltando: $\sen x\,\ln(\sen x)-\sen x+C$.`,
      ],
      r`$\sen x\,\ln(\sen x)-\sen x+C$`,
    ),
    q(
      r`A figura abaixo representa o gráfico de uma função $q:[-1,\,5]\to\mathbb R$. Seja a função dada por $$Q(x)=\int_{-1}^{x}q(t)\,dt.$$

(1) Dê o valor de $Q(-1)$.

(2) Quanto vale $Q(1)$?

(3) Esboce o gráfico de $Q(x)$.`,
      [
        r`Lendo o gráfico: $q(x)=2x$ em $[-1,1]$ (reta de $(-1,-2)$ a $(1,2)$), $q=2$ em $[1,2]$, e $q(x)=4-x$ em $[2,5]$ (desce de $(2,2)$, cruza o eixo em $x=4$ e chega a $(5,-1)$).`,
        r`**(1)** $Q(-1)=\displaystyle\int_{-1}^{-1}q=0$: intervalo de tamanho zero.`,
        r`**(2)** $Q(1)=\displaystyle\int_{-1}^{1}2t\,dt=0$: o triângulo abaixo do eixo (de $-1$ a $0$, área $1$) cancela o de cima (de $0$ a $1$, área $1$).`,
        r`**(3)** Pelo Teorema Fundamental, $Q'=q$. Então $Q$ **desce** onde $q<0$ ($-1<x<0$ e $4<x<5$) e **sobe** onde $q>0$ ($0<x<4$). Mínimo em $x=0$, com $Q(0)=\int_{-1}^0 2t\,dt=-1$; máximo em $x=4$.`,
        r`Valores: $Q(2)=0+2\cdot1=2$, $Q(4)=2+\int_2^4(4-t)\,dt=2+2=4$ e $Q(5)=4-\frac12=3{,}5$.`,
        r`Formato: em $[-1,1]$, $Q(x)=x^2-1$ (parábola, côncava para cima); em $[1,2]$, uma reta de inclinação $2$; em $[2,5]$, $Q(x)=4x-\frac{x^2}{2}-4$ (parábola côncava para baixo, com o topo em $(4,4)$).`,
      ],
      r`(1) $Q(-1)=0$; (2) $Q(1)=0$; (3) mínimo $(0,-1)$, máximo $(4,4)$, termina em $(5;\,3{,}5)$`,
      {
        statementPlot: {
          alt: "Gráfico de q em [−1, 5]: reta subindo de (−1, −2) até (1, 2) passando pela origem, segmento horizontal em y = 2 até x = 2, e reta descendo de (2, 2) até (5, −1), cruzando o eixo em x = 4.",
          caption: "O gráfico de $q$.",
          x: [-1.5, 5.5],
          y: [-2.5, 2.8],
          curves: [{ f: q2, label: "q", color: 1 }],
          hideLegend: true,
        },
        solutionPlot: {
          alt: "Gráfico de Q: começa em (−1, 0), desce até o mínimo (0, −1), sobe até o máximo (4, 4) e desce um pouco até (5; 3,5).",
          caption: "Esboço de $Q(x)$, com o mínimo em $(0,-1)$ e o máximo em $(4,4)$.",
          x: [-1.5, 5.5],
          y: [-1.5, 4.8],
          curves: [{ f: bigQ, label: "Q", color: 1 }],
          points: [
            { x: 0, y: -1, label: "(0, −1)" },
            { x: 1, y: 0 },
            { x: 2, y: 2 },
            { x: 4, y: 4, label: "(4, 4)" },
          ],
          hideLegend: true,
        },
      },
    ),
    q(
      r`Se a receita entra em uma companhia a uma taxa de $$f'(t)=12000\sqrt{1+2t},$$ em que $t$ é medido em anos e $f'(t)$ é medido em reais por ano, encontre a receita total obtida nos primeiros quatro anos.`,
      [
        r`Receita total de $0$ a $4$ é a integral da taxa: $\displaystyle\int_0^4 12000\sqrt{1+2t}\,dt$.`,
        r`Substituição $u=1+2t$, $du=2\,dt$; os limites viram $u=1$ e $u=9$.`,
        r`$\displaystyle12000\int_1^9\sqrt u\,\frac{du}{2}=6000\left[\frac23u^{3/2}\right]_1^9=4000\,(27-1)=104\,000$.`,
      ],
      r`$104\,000$ reais`,
    ),
    q(
      r`Considere um valor real $a>1$ e a região $R$ limitada pela função $f(x)=\dfrac4x$ e pelas retas $y=0$, $x=1$ e $x=a$.

(1) Esboce a região $R$.

(2) Encontre o volume do sólido formado pela rotação de $R$ em torno do eixo $x$, e determine o valor de $a$ para que o volume desse sólido seja $10\pi$.`,
      [
        r`**(1)** É a região embaixo da hipérbole $y=\frac4x$ (que desce de $4$ em $x=1$), acima do eixo $x$, entre as retas verticais $x=1$ e $x=a$.`,
        r`**(2)** Método dos discos: $V(a)=\pi\displaystyle\int_1^a\left(\frac4x\right)^2dx=16\pi\int_1^a\frac{dx}{x^2}=16\pi\left[-\frac1x\right]_1^a=16\pi\left(1-\frac1a\right)$.`,
        r`$16\pi\left(1-\frac1a\right)=10\pi\Rightarrow1-\frac1a=\frac58\Rightarrow\frac1a=\frac38\Rightarrow a=\frac83$.`,
        r`(Repare que, mesmo com $a\to\infty$, o volume não passa de $16\pi$: dá para chegar em $10\pi$.)`,
      ],
      r`$V(a)=16\pi\left(1-\frac1a\right)$; $V=10\pi$ quando $a=\frac83$`,
      {
        solutionPlot: {
          alt: "A hipérbole y = 4/x entre x = 1 e x = 8/3, com a região embaixo dela, acima do eixo x, pintada.",
          caption: "A região $R$ (desenhada com $a=\\frac83$, o valor do item 2).",
          x: [-0.3, 4.5],
          y: [-0.3, 4.8],
          curves: [{ f: (x) => (x > 0.3 ? 4 / x : NaN), label: "y = 4/x", color: 1 }],
          area: { top: (x) => 4 / x, bottom: () => 0, from: 1, to: 8 / 3 },
          guides: [{ x: 1 }, { x: 8 / 3 }],
          hideLegend: true,
        },
      },
    ),
    q(
      r`Na figura abaixo são exibidos os gráficos das funções $f$ e $g$. São mostrados também o valor das áreas de três regiões situadas entre os gráficos de $f$ e $g$. Encontre $$\int_{-4}^{21}\big(g(x)-f(x)\big)\,dx.$$`,
      [
        r`A integral de $g-f$ é a área **com sinal**: conta $+$ onde $g$ está acima de $f$ e $-$ onde $g$ está abaixo. Os números da figura são áreas (sempre positivas), então é preciso dar o sinal a cada uma.`,
        r`De $-4$ a $4$: $f$ está por cima, então $g-f<0$ e a parte vale $-28$.`,
        r`De $4$ a $15$: $g$ está por cima, então a parte vale $+52$.`,
        r`De $15$ a $21$: $g$ está por baixo de novo, então a parte vale $-18$.`,
        r`Somando: $-28+52-18=6$.`,
      ],
      r`$6$`,
      {
        statementPlot: {
          alt: "Duas curvas entre x = −4 e x = 21. A curva f desce devagar. A curva g começa abaixo de f, encontra f em x = 4, sobe acima dela até reencontrá-la em x = 15, passa por baixo até x = 21 e depois sobe. As regiões entre elas têm áreas 28 (de −4 a 4), 52 (de 4 a 15) e 18 (de 15 a 21).",
          caption: "Os gráficos de $f$ (azul) e $g$ (laranja), com as áreas das três regiões entre eles.",
          x: [-5, 23],
          y: [-0.8, 5],
          curves: [
            { f: (x) => (x >= -4 ? f5(x) : NaN), label: "y = f(x)", color: 1 },
            { f: (x) => (x >= -4 && x <= 22.5 ? g5(x) : NaN), label: "y = g(x)", color: 2 },
          ],
          area: {
            top: (x) => Math.max(f5(x), g5(x)),
            bottom: (x) => Math.min(f5(x), g5(x)),
            from: -4,
            to: 21,
          },
          points: [
            { x: 0, y: middle(0), label: "28" },
            { x: 9.5, y: middle(9.5), label: "52" },
            { x: 18, y: middle(18), label: "18" },
            { x: 4, y: f5(4), label: "x = 4" },
            { x: 15, y: f5(15), label: "x = 15" },
            { x: 21, y: f5(21), label: "x = 21" },
          ],
        },
      },
    ),
    q(
      r`Determine se a integral abaixo é divergente ou convergente e, nesse caso, dê seu valor. $$\int_2^{+\infty}\frac{1}{x(\ln x)^2}\,dx$$`,
      [
        r`Substituição $u=\ln x$, $du=\dfrac{dx}{x}$. Os limites viram $u=\ln2$ e $u\to+\infty$.`,
        r`$\displaystyle\int_{\ln2}^{\infty}\frac{du}{u^2}=\lim_{b\to\infty}\left[-\frac1u\right]_{\ln2}^{b}=\lim_{b\to\infty}\left(\frac{1}{\ln2}-\frac1b\right)=\frac{1}{\ln2}$.`,
        r`O limite é finito: a integral **converge**. (Compare com $\int\frac{dx}{x\ln x}$, que diverge: o quadrado no log é o que faz convergir.)`,
      ],
      r`Converge, e vale $\dfrac{1}{\ln2}\approx1{,}44$`,
    ),
  ],
};
