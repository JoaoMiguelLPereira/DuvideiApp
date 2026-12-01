import type { Plot } from "@/content/aulas/types";

import type { Exam, ExamQuestion } from "./types";

/**
 * P1 de 2024.2 de Cálculo I (turma de veteranos) da UFRJ. Os enunciados são os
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

/** Gráfico pequeno de alternativa: sem legenda, com a descrição em `alt`. */
function mini(alt: string, plot: Omit<Plot, "alt" | "caption" | "hideLegend">): Plot {
  return { alt, caption: "", hideLegend: true, ...plot };
}

const between = (from: number, to: number, f: (x: number) => number) => (x: number) =>
  x >= from && x <= to ? f(x) : NaN;

const third = Math.PI / 3;
const root3 = Math.sqrt(3);

/** contorno do retângulo da questão 10, de (−√3, 0) a (√3, 6) */
function rectangle(t: number): [number, number] {
  const corners: [number, number][] = [
    [-root3, 0],
    [root3, 0],
    [root3, 6],
    [-root3, 6],
    [-root3, 0],
  ];
  const side = Math.min(3, Math.floor(t));
  const s = t - side;
  const [x0, y0] = corners[side];
  const [x1, y1] = corners[side + 1];
  return [x0 + (x1 - x0) * s, y0 + (y1 - y0) * s];
}

/**
 * Quatro ondas (I a IV) entre 0 e 6, usadas como alternativas nas questões
 * que ligam o gráfico de uma função ao da sua derivada.
 */
export const WAVE_FIGURES: { label: string; plot: Plot }[] = [
  {
    label: "I",
    plot: mini("Começa em 1, desce até −1 em x = 3 e sobe de novo até 1 em x = 6.", {
      x: [-0.5, 6.5], y: [-1.3, 1.3],
      curves: [{ f: between(0, 6, (x) => Math.cos(third * x)), label: "I", color: 1 }],
    }),
  },
  {
    label: "II",
    plot: mini("Começa em −1, sobe até 1 em x = 3 e desce de novo até −1 em x = 6.", {
      x: [-0.5, 6.5], y: [-1.3, 1.3],
      curves: [{ f: between(0, 6, (x) => -Math.cos(third * x)), label: "II", color: 1 }],
    }),
  },
  {
    label: "III",
    plot: mini("Começa em 1 e desce o tempo todo até −1 em x = 6.", {
      x: [-0.5, 6.5], y: [-1.3, 1.3],
      curves: [{ f: between(0, 6, (x) => Math.cos((Math.PI / 6) * x)), label: "III", color: 1 }],
    }),
  },
  {
    label: "IV",
    plot: mini("Começa em 1, desce até −1 perto de x = 2,5 e sobe até 1 perto de x = 5.", {
      x: [-0.5, 6.5], y: [-1.3, 1.3],
      curves: [{ f: between(0, 5.6, (x) => Math.cos(((2 * Math.PI) / 5) * x)), label: "IV", color: 1 }],
    }),
  },
];

export const p1_2024_2: Exam = {
  slug: "p1-2024-2",
  title: "P1",
  semester: "2024.2",
  details: "Cálculo 1 (Veteranos), Primeira Prova",
  questions: [
    q(
      r`Se $f(x)=\dfrac{2x^2-4x+2}{x-4x^2}$, o valor de $\displaystyle\lim_{x\to+\infty}f(x)$ é:`,
      [
        r`Quociente de polinômios no infinito: divida em cima e embaixo pela maior potência, $x^2$.`,
        r`$f(x)=\dfrac{2-\frac4x+\frac2{x^2}}{\frac1x-4}$. Quando $x\to+\infty$, todos os termos com $x$ no denominador vão a $0$.`,
        r`Sobra $\dfrac{2}{-4}=-\dfrac12$: a razão entre os coeficientes de $x^2$.`,
      ],
      r`(A) $-\frac12$`,
      { options: [r`$-\frac12$`, r`$2$`, r`$-1$`, r`$\frac12$`] },
    ),
    q(
      r`Marque a opção que indica todas as assíntotas do gráfico de $f(x)=\dfrac{2}{x-5}+\dfrac{1}{x-2}$:`,
      [
        r`**Verticais:** cada fração explode onde o seu denominador zera, $x=5$ e $x=2$. Perto de cada um desses pontos, a outra fração continua finita, então não há cancelamento.`,
        r`**Horizontal:** quando $x\to\pm\infty$, as duas frações vão a $0$. Então $f(x)\to0$ e a assíntota é $y=0$.`,
      ],
      r`(A) Verticais $x=5$ e $x=2$; horizontal $y=0$`,
      {
        options: [
          r`Assíntotas verticais: $x=5$ e $x=2$; assíntota horizontal: $y=0$.`,
          r`Assíntotas verticais: $x=-5$ e $x=2$; assíntotas horizontais: $y=2$ e $y=1$.`,
          r`Assíntotas verticais: $x=1$ e $x=2$; assíntota horizontal: $y=5$.`,
          r`Assíntota vertical: $x=0$; assíntotas horizontais: $y=5$ e $y=2$.`,
        ],
      },
    ),
    q(
      r`O valor de $\displaystyle\lim_{x\to0}\frac{\sqrt{9-x}-\sqrt{9+x}}{x^2+x}$ é:`,
      [
        r`Substituindo direto dá $\frac00$. Com diferença de raízes, multiplique em cima e embaixo pelo conjugado $\sqrt{9-x}+\sqrt{9+x}$.`,
        r`Numerador: $(\sqrt{9-x})^2-(\sqrt{9+x})^2=(9-x)-(9+x)=-2x$.`,
        r`Fica $\dfrac{-2x}{x(x+1)\left(\sqrt{9-x}+\sqrt{9+x}\right)}=\dfrac{-2}{(x+1)\left(\sqrt{9-x}+\sqrt{9+x}\right)}$, cancelando o $x$.`,
        r`Agora dá para substituir $x=0$: $\dfrac{-2}{1\cdot(3+3)}=-\dfrac13$.`,
      ],
      r`(A) $-\frac13$`,
      { options: [r`$-\frac13$`, r`$-3$`, r`$-\frac12$`, r`$-1$`] },
    ),
    q(
      r`Seja $f(x)=3-\dfrac{2x}{x^2-1}$. O valor de $f'(0)$ é:`,
      [
        r`A derivada da constante $3$ é $0$. Para a fração, regra do quociente: $\left(\dfrac{2x}{x^2-1}\right)'=\dfrac{2(x^2-1)-2x\cdot2x}{(x^2-1)^2}=\dfrac{-2x^2-2}{(x^2-1)^2}$.`,
        r`Com o sinal de menos na frente: $f'(x)=\dfrac{2x^2+2}{(x^2-1)^2}$.`,
        r`Em $x=0$: $f'(0)=\dfrac{2}{(-1)^2}=2$.`,
      ],
      r`(A) $f'(0)=2$`,
      { options: [r`$f'(0)=2$`, r`$f'(0)=1/2$`, r`$f'(0)=1$`, r`$f'(0)=1$`] },
    ),
    q(
      r`Seja $f(x)=2x^2g(x)+3x$, onde $g$ é uma função derivável. A derivada de $f$ é:`,
      [
        r`O primeiro termo é um produto de $2x^2$ por $g(x)$: regra do produto, $(2x^2)'\,g(x)+2x^2\,g'(x)=4x\,g(x)+2x^2g'(x)$.`,
        r`A derivada de $3x$ é $3$.`,
        r`Somando: $f'(x)=4x\,g(x)+2x^2g'(x)+3$. As outras alternativas esquecem uma das duas parcelas da regra do produto.`,
      ],
      r`(A) $f'(x)=4xg(x)+2x^2g'(x)+3$`,
      {
        options: [
          r`$f'(x)=4xg(x)+2x^2g'(x)+3$`,
          r`$f'(x)=4xg'(x)+3$`,
          r`$f'(x)=2xg'(x)+x$`,
          r`$f'(0)=4x^2+g'(x)+3$`,
        ],
      },
    ),
    q(
      r`Determine a equação da reta tangente à curva $y=-2\sqrt x-2x+7$ que é paralela à reta $3x+y=1$.`,
      [
        r`A reta $3x+y=1$ é $y=-3x+1$: inclinação $-3$. Paralela quer dizer mesma inclinação, então procuramos $y'=-3$.`,
        r`$y'=-2\cdot\dfrac{1}{2\sqrt x}-2=-\dfrac{1}{\sqrt x}-2$.`,
        r`$-\dfrac1{\sqrt x}-2=-3\Rightarrow\dfrac1{\sqrt x}=1\Rightarrow x=1$. Nesse ponto, $y=-2-2+7=3$.`,
        r`Reta pelo ponto $(1,3)$ com inclinação $-3$: $y=3-3(x-1)=-3x+6$.`,
      ],
      r`(A) $y=-3x+6$`,
      {
        options: [r`$y=-3x+6$`, r`$y=3x-12$`, r`$y=-\frac13x$`, r`$y=-\frac x3+9$`],
      },
    ),
    q(
      r`Considere a função $f'(x)$ representada pelo gráfico abaixo. Assinale a única alternativa que corresponde ao gráfico da função $f(x)$.`,
      [
        r`Leia o sinal de $f'$: ela é **positiva** em $(0,3)$ e **negativa** em $(3,6)$, e vale $0$ em $x=0$, $x=3$ e $x=6$.`,
        r`Então $f$ **cresce** de $0$ a $3$ e **decresce** de $3$ a $6$: tem um máximo em $x=3$ e começa em $x=0$ com tangente horizontal (um mínimo).`,
        r`I e IV começam descendo, e III desce o tempo todo: os três têm $f'<0$ logo no começo.`,
        r`II começa em um mínimo em $x=0$, sobe até o máximo em $x=3$ e desce depois: é ela.`,
      ],
      r`(A) II`,
      {
        statementPlot: {
          alt: "Gráfico de f'(x) entre 0 e 6: começa em 0, sobe até 1 perto de x = 1,5, cruza o eixo em x = 3, desce até −1 perto de x = 4,5 e volta a 0 em x = 6.",
          caption: "Gráfico de $f'(x)$.",
          x: [-0.5, 6.5],
          y: [-1.3, 1.3],
          curves: [{ f: between(0, 6, (x) => Math.sin(third * x)), label: "f'", color: 1 }],
          hideLegend: true,
        },
        options: ["II", "I", "IV", "III"],
        figures: WAVE_FIGURES,
      },
    ),
    q(
      r`Para quais valores de $a$ e $b$ a reta $3x+y=b$ é tangente à parábola $y=ax^2$ quando $x=3/2$?`,
      [
        r`A reta é $y=b-3x$: inclinação $-3$.`,
        r`**Mesma inclinação:** a derivada da parábola é $y'=2ax$. Em $x=\frac32$: $2a\cdot\frac32=3a=-3$, então $a=-1$.`,
        r`**Mesmo ponto:** em $x=\frac32$, a parábola vale $-\left(\frac32\right)^2=-\frac94$. A reta tem que passar por esse ponto: $-\frac94=b-3\cdot\frac32=b-\frac92$, então $b=\frac92-\frac94=\frac94$.`,
      ],
      r`(A) $a=-1$, $b=9/4$`,
      {
        options: [r`$a=-1,\ b=9/4$`, r`$a=1,\ b=9/2$`, r`$a=-1,\ b=-9/4$`, r`$a=1,\ b=-9/2$`],
      },
    ),
    q(
      r`Considere a função $g(x)=x^5+5x^3-\sqrt2$. Analise as afirmações abaixo sobre o comportamento de $g(x)$ e sua derivada $g'(x)$:

(I) $g(x)$ possui dois valores mínimos distintos;

(II) $g'(x)$ é sempre maior ou igual a zero, portanto, $g(x)$ não é decrescente;

(III) $g'(x)$ assume tanto valores positivos quanto negativos, indicando que $g(x)$ possui intervalos de crescimento e decrescimento.

É correto afirmar que:`,
      [
        r`$g'(x)=5x^4+15x^2=5x^2\,(x^2+3)$.`,
        r`$x^2\ge0$ e $x^2+3>0$, então $g'(x)\ge0$ sempre, e só zera em $x=0$. Logo $g$ é crescente em toda a reta.`,
        r`**I é falsa:** uma função sempre crescente não tem mínimo nenhum. (Em $x=0$ a derivada zera, mas $g$ continua subindo dos dois lados.)`,
        r`**II é verdadeira**, pelo que vimos acima.`,
        r`**III é falsa:** $g'$ nunca fica negativa.`,
      ],
      r`(A) Apenas II é verdadeira`,
      {
        options: [
          r`Apenas $II$ é verdadeira.`,
          r`Apenas $I$ é verdadeira.`,
          r`Apenas $III$ é verdadeira.`,
          "Todas são falsas.",
        ],
      },
    ),
    q(
      r`Considere a função de uma parábola $y=9-x^2$. A área máxima de um retângulo cujos vértices superiores estão sobre a curva da parábola e a base está sobre o eixo $x$ (veja a figura) é:`,
      [
        r`Pela simetria da parábola, o retângulo é centrado no eixo $y$. Chame de $x$ a metade da base ($0<x<3$): a base mede $2x$ e a altura é $9-x^2$.`,
        r`Área: $A(x)=2x\,(9-x^2)=18x-2x^3$.`,
        r`$A'(x)=18-6x^2=0\Rightarrow x^2=3\Rightarrow x=\sqrt3$ (só o positivo serve).`,
        r`É máximo: $A''(x)=-12x<0$ em $x=\sqrt3$ (e a área vale $0$ nas pontas $x=0$ e $x=3$).`,
        r`$A(\sqrt3)=2\sqrt3\,(9-3)=12\sqrt3$.`,
      ],
      r`(A) $12\sqrt3$`,
      {
        statementPlot: {
          alt: "A parábola y = 9 − x², com um retângulo de base no eixo x, de x = −√3 a x = √3, e os vértices de cima na parábola, na altura 6.",
          caption: "Retângulo com a base no eixo $x$ e os vértices de cima na parábola $y=9-x^2$.",
          x: [-4, 4],
          y: [-1, 10],
          curves: [{ f: (x) => 9 - x * x, label: "y = 9 − x²", color: 1 }],
          paths: [{ at: rectangle, t: [0, 4], color: 2 }],
          points: [
            { x: -root3, y: 6 },
            { x: root3, y: 6 },
          ],
          hideLegend: true,
        },
        options: [r`$12\sqrt3$`, r`$12$`, r`$10\sqrt2$`, r`$\sqrt3$`],
      },
    ),
  ],
};
