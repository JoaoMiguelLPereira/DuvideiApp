import type { Plot } from "@/content/aulas/types";

import type { Exam, ExamQuestion } from "./types";

/**
 * P1 de 2023.2 de Cálculo I, publicada pelo Instituto de Matemática da UFRJ.
 * Os gráficos das alternativas foram redesenhados a partir da prova; as
 * resoluções são nossas.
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

const step = (value: number) => (x: number) => (Number.isFinite(x) ? value : NaN);
const between = (from: number, to: number, f: (x: number) => number) => (x: number) =>
  x >= from && x <= to ? f(x) : NaN;

export const p1_2023_2: Exam = {
  slug: "p1-2023-2",
  title: "P1",
  semester: "2023.2",
  details: "Cálculo Diferencial e Integral I, P1, 14/09/2023",
  source: "https://arquimedes.nce.ufrj.br/calculo1/papers/P1_calc1_2023_2.pdf",
  questions: [
    q(
      r`Seja $f(x)$ uma função tal que: $f'(x)>0$ para $0<x<2$; $f'(x)=0$ para $x\in(2,6)$; e para $x>6$, a inclinação da reta tangente ao gráfico de $f(x)$ é negativa. Qual dos gráficos representa $f$?`,
      [
        r`Traduzindo: $f$ **sobe** em $(0,2)$, fica **constante** em $(2,6)$ (derivada zero) e **desce** depois de $6$.`,
        r`I e II são curvas que mudam o tempo todo: não têm trecho reto entre $2$ e $6$.`,
        r`IV é feito de degraus: tem pulos (nem é contínuo nem crescente em $(0,2)$).`,
        r`III sobe até $2$, fica reto até $6$ e desce: é ele.`,
      ],
      r`(A) III`,
      {
        options: ["III", "I", "II", "IV", "Nenhum"],
        figures: [
          {
            label: "I",
            plot: mini("Uma curva em forma de arco, com máximo em x = 4.", {
              x: [-0.5, 8.5], y: [-0.5, 4.5],
              curves: [{ f: between(0, 8, (x) => 4 - ((x - 4) ** 2) / 4), label: "I", color: 1 }],
            }),
          },
          {
            label: "II",
            plot: mini("Uma curva em forma de U, com mínimo em x = 4.", {
              x: [-0.5, 8.5], y: [-0.5, 4.5],
              curves: [{ f: between(0, 8, (x) => 1 + ((x - 4) ** 2) / 5), label: "II", color: 1 }],
            }),
          },
          {
            label: "III",
            plot: mini("Sobe de x = 0 a 2, fica reta de 2 a 6 e desce depois de 6.", {
              x: [-0.5, 8.5], y: [-0.5, 4.5],
              curves: [
                {
                  f: between(0, 8, (x) => (x < 2 ? 1 + 1.25 * x : x <= 6 ? 3.5 : 3.5 - 1.25 * (x - 6))),
                  label: "III",
                  color: 1,
                },
              ],
            }),
          },
          {
            label: "IV",
            plot: mini("Degraus: um ponto aberto no alto perto de x = 0, um segmento horizontal de 2 a 6 com pontos fechados e outro degrau mais baixo depois de 6.", {
              x: [-0.5, 8.5], y: [-0.5, 4.5],
              curves: [
                { f: between(0, 1.2, step(3.5)), label: "IV-a", color: 1 },
                { f: between(2, 6, step(2.5)), label: "IV-b", color: 1 },
                { f: between(6, 8, step(1)), label: "IV-c", color: 1 },
              ],
              points: [
                { x: 1.2, y: 3.5, open: true },
                { x: 2, y: 2.5 },
                { x: 6, y: 2.5 },
                { x: 6, y: 1, open: true },
              ],
            }),
          },
        ],
      },
    ),
    q(
      r`Qual dos gráficos abaixo **não** é um gráfico de função $y=f(x)$?`,
      [
        r`Teste da reta vertical: um gráfico é de função quando nenhuma reta vertical o corta em mais de um ponto (cada $x$ tem um só $y$).`,
        r`I tem dois pedaços, mas cada $x$ cai em um só. II é um arco. III tem um pulo, com bolinha aberta e fechada em lugares diferentes: cada $x$ continua com um só valor.`,
        r`IV é uma onda "deitada": a reta $x=0$ (o próprio eixo $y$) corta a curva várias vezes. Não é função de $x$.`,
      ],
      r`(A) IV`,
      {
        options: ["IV", "I", "II", "III", "Nenhum"],
        figures: [
          {
            label: "I",
            plot: mini("Dois ramos: um em forma de U acima, à direita, e um em forma de arco abaixo, à esquerda.", {
              x: [-3, 3], y: [-3, 3],
              curves: [{ f: (x) => (Math.abs(x) < 0.15 ? NaN : 1 / x + (x > 0 ? x * 0.4 : x * 0.4)), label: "I", color: 1 }],
            }),
          },
          {
            label: "II",
            plot: mini("Um arco de semicircunferência acima do eixo x.", {
              x: [-3, 3], y: [-0.5, 3],
              curves: [{ f: (x) => (Math.abs(x) <= 2 ? Math.sqrt(4 - x * x) : NaN), label: "II", color: 1 }],
            }),
          },
          {
            label: "III",
            plot: mini("Degraus: um segmento à esquerda do eixo y em altura alta, um ponto fechado em x = 0 no meio e um segmento mais baixo à direita, começando com bolinha aberta.", {
              x: [-3, 3], y: [-2, 2],
              curves: [
                { f: between(-3, 0, step(1.5)), label: "III-a", color: 1 },
                { f: between(0, 3, step(-1)), label: "III-b", color: 1 },
              ],
              points: [
                { x: 0, y: 1.5, open: true },
                { x: 0, y: 0.3 },
                { x: 0, y: -1, open: true },
              ],
            }),
          },
          {
            label: "IV",
            plot: mini("Uma onda deitada, que sobe e desce em volta do eixo y, cortando o eixo y várias vezes.", {
              x: [-3, 3], y: [-3, 3],
              curves: [],
              paths: [{ at: (t) => [1.5 * Math.sin(2 * t), t], t: [-2.8, 2.8], color: 1 }],
            }),
          },
        ],
      },
    ),
    q(
      r`Considere uma função $f(x)$ tal que: $f'(x)$ é constante positiva para $x<3$; $\displaystyle\lim_{x\to3^-}f(x)=-2$; $\displaystyle\lim_{x\to3^+}f(x)=1$; $f(3)=1$; $f'(x)=0$ para $x>3$. Qual dos gráficos representa $f$?`,
      [
        r`Antes de $3$: derivada constante positiva, então é uma **reta subindo**, que chega perto de $y=-2$ quando $x\to3^-$ (bolinha aberta em $(3,-2)$).`,
        r`Depois de $3$: derivada zero, então é **horizontal**, na altura $1$ (o limite pela direita). E $f(3)=1$: bolinha fechada em $(3,1)$.`,
        r`I continua subindo depois de $3$; III tem uma curva (não uma reta) antes de $3$; IV fica com o pedaço da direita na altura errada. Só II tem tudo isso.`,
      ],
      r`(A) II`,
      {
        options: ["II", "I", "III", "IV", "Todos"],
        figures: [
          {
            label: "I",
            plot: mini("Uma reta subindo que passa por (3, 1) com ponto fechado e continua subindo depois de 3.", {
              x: [-0.5, 5.5], y: [-3, 3],
              curves: [{ f: between(0, 5, (x) => 1 + 0.9 * (x - 3)), label: "I", color: 1 }],
              points: [{ x: 3, y: 1 }],
            }),
          },
          {
            label: "II",
            plot: mini("Reta subindo até (3, −2) com bolinha aberta; depois, reta horizontal em y = 1 começando com ponto fechado em (3, 1).", {
              x: [-0.5, 5.5], y: [-3, 3],
              curves: [
                { f: between(0, 3, (x) => -2.6 + 0.2 * x), label: "II-a", color: 1 },
                { f: between(3, 5.5, step(1)), label: "II-b", color: 1 },
              ],
              points: [
                { x: 3, y: -2, open: true },
                { x: 3, y: 1 },
              ],
            }),
          },
          {
            label: "III",
            plot: mini("Antes de 3, uma curva que desce até perto de y = −2; depois, reta horizontal em y = 1 com ponto fechado em (3, 1).", {
              x: [-0.5, 5.5], y: [-3, 3],
              curves: [
                { f: between(0, 3, (x) => -2 + 0.6 * ((3 - x) / 3) ** 2), label: "III-a", color: 1 },
                { f: between(3, 5.5, step(1)), label: "III-b", color: 1 },
              ],
              points: [
                { x: 3, y: -2, open: true },
                { x: 3, y: 1 },
              ],
            }),
          },
          {
            label: "IV",
            plot: mini("Reta subindo até (3, 1) com ponto fechado; depois, reta horizontal mais baixa, perto de y = −0,5, começando com bolinha aberta.", {
              x: [-0.5, 5.5], y: [-3, 3],
              curves: [
                { f: between(0, 3, (x) => -2.6 + 1.2 * x), label: "IV-a", color: 1 },
                { f: between(3, 5.5, step(-0.6)), label: "IV-b", color: 1 },
              ],
              points: [
                { x: 3, y: 1 },
                { x: 3, y: -0.6, open: true },
              ],
            }),
          },
        ],
      },
    ),
    q(
      r`Considere que $f(x)$ é derivável e atinge valor máximo no ponto onde $f(1)=2$. Qual é a equação da reta tangente ao seu gráfico nesse ponto?`,
      [
        r`Num máximo de uma função derivável (num ponto de dentro), a derivada é zero: $f'(1)=0$.`,
        r`Tangente: $y=f(1)+f'(1)(x-1)=2+0$.`,
      ],
      r`(A) $y=2$`,
      { options: [r`$y=2$`, r`$y=1$`, r`$y=x+1$`, r`$y=-2x$`, "Não há reta tangente."] },
    ),
    q(
      r`Na próxima figura, a reta representa o gráfico da função $f(x)$ (traço mais grosso), e o outro traço (mais fino) é o gráfico da função $g(x)$. Ambas são deriváveis. Marque a única alternativa **verdadeira**.`,
      [
        r`$f$ é a reta de $(0,0)$ a $(4,4)$: $f'(x)=1>0$ em todo ponto.`,
        r`$g$ sobe até um pico perto de $x=0{,}5$, desce até o vale em $x=2$ e volta a subir. Em $x=1$ ela está descendo ($g'(1)<0$) e no vale a tangente é horizontal ($g'(2)=0$). **(A) é verdadeira.**`,
        r`(B) pede um ponto onde as curvas se encostam com a mesma inclinação. Elas só se cruzam, com inclinações diferentes (a de $f$ é $1$, a de $g$ é negativa no cruzamento). Falsa.`,
        r`(C) e (E) falham porque $g$ desce em parte de $(0,4)$; (D) falha porque perto de $x=0$ temos $g>f$.`,
      ],
      r`(A) $g'(1)<0<f'(1)$ e $g'(2)=0$`,
      {
        options: [
          r`$g'(1)<0<f'(1)$ e $g'(2)=0$.`,
          r`Existe $a\in[0,4]$ onde $f(a)=g(a)$ e $f'(a)=g'(a)$.`,
          r`Para $x\in(0,4)$ temos $f'(x)>0$ e $g'(x)>0$.`,
          r`$f'(x)$ é constante e $f(x)>g(x)$ para $x\in(0,4)$.`,
          r`Em $0<x<4$, $f(x)$ e $g(x)$ são crescentes.`,
        ],
        plot: {
          alt: "A reta f(x) = x de (0, 0) a (4, 4) e uma curva ondulada g que começa perto de 2,5, sobe até 3 em x = 0,5, desce até 1 em x = 2 e sobe de novo.",
          caption: "Redesenho da figura da prova: $f$ é a reta e $g$ a curva ondulada.",
          x: [-0.3, 4.3],
          y: [-0.3, 4.3],
          curves: [
            { f: between(0, 4, (x) => x), label: "f", color: 1 },
            { f: between(0, 4, (x) => 2 + Math.cos((Math.PI * (x - 0.5)) / 1.5)), label: "g", color: 2 },
          ],
        },
      },
    ),
    q(
      r`O gráfico abaixo representa a função $f(x)$. Marque a única alternativa **verdadeira**.`,
      [
        r`O gráfico tem assíntotas verticais em $x=-2$ e $x=2$ e se aproxima do eixo $x$ ($y=0$) nos dois extremos.`,
        r`Logo depois de $x=2$ (pela direita), o ramo da direita dispara para cima: $\displaystyle\lim_{x\to2^+}f(x)=+\infty$. **(A) é verdadeira.**`,
        r`(B) e (C) erram: nos extremos o limite é $0$, não $\mp4$. (D) erra: logo depois de $-2$ o ramo do meio vem de $+\infty$. (E) erra: o gráfico passa pela origem, $f(0)=0$.`,
      ],
      r`(A) $\displaystyle\lim_{x\to2^+}f(x)=+\infty$`,
      {
        options: [
          r`$\displaystyle\lim_{x\to2^+}f(x)=+\infty$.`,
          r`$\displaystyle\lim_{x\to-\infty}f(x)=-4$.`,
          r`$\displaystyle\lim_{x\to+\infty}f(x)=4$.`,
          r`$\displaystyle\lim_{x\to-2^+}f(x)=-\infty$.`,
          r`$\displaystyle\lim_{x\to0}f(x)=+\infty$.`,
        ],
        plot: {
          alt: "Três ramos: à esquerda de x = −2 a curva fica abaixo do eixo e desce para −∞ perto de −2; entre −2 e 2 ela vem de +∞, passa pela origem e desce para −∞; à direita de 2 vem de +∞ e se aproxima do eixo x.",
          caption: "Redesenho da figura da prova, com as assíntotas $x=\\pm2$ tracejadas.",
          x: [-5, 5],
          y: [-3, 3],
          curves: [{ f: (x) => x / (x * x - 4), label: "f", color: 1 }],
          guides: [{ x: -2 }, { x: 2 }],
        },
      },
    ),
    q(
      r`A próxima figura representa o gráfico de $f'(x)$. Qual dos gráficos representa $f(x)$?`,
      [
        r`$f'$ é zero em $x=0$, positiva em $(0,1)$, zero em $x=1$ e negativa depois. Então $f$ começa com tangente horizontal, **sobe** em $(0,1)$, tem **máximo em $x=1$** e **desce** depois.`,
        r`Além disso, $f'$ cresce e depois decresce em $(0,1)$: $f$ começa côncava para cima e depois fica côncava para baixo.`,
        r`I tem o máximo antes de $x=1$; II sobe e desce logo no começo; III tem mínimo (é o contrário). IV sobe até o máximo em $x=1$ e depois cai: é ele.`,
      ],
      r`(D) IV`,
      {
        options: ["I", "II", "III", "IV", "Nenhum"],
        plot: {
          alt: "Gráfico de f′: começa em zero na origem, sobe formando um arco e volta a zero em x = 1, ficando negativo depois.",
          caption: "O gráfico de $f'(x)$ dado na prova.",
          x: [-0.3, 1.6],
          y: [-0.8, 0.8],
          curves: [{ f: between(0, 1.6, (x) => 2 * x * (1 - x)), label: "f′", color: 1 }],
        },
        figures: [
          {
            label: "I",
            plot: mini("Sobe até um máximo perto de x = 0,6 e cai até zero perto de x = 1,5.", {
              x: [-0.2, 1.8], y: [-0.2, 1.2],
              curves: [{ f: between(0, 1.6, (x) => 0.5 + Math.sin(Math.min(x, 1.6) * 2.6) * 0.4 - x * 0.2), label: "I", color: 1 }],
            }),
          },
          {
            label: "II",
            plot: mini("Sobe rápido até um pico perto de x = 0,3 e depois desce e se achata.", {
              x: [-0.2, 1.8], y: [-0.2, 1.2],
              curves: [{ f: between(0, 1.7, (x) => 0.3 + 2.4 * x * Math.exp(-3.3 * x)), label: "II", color: 1 }],
            }),
          },
          {
            label: "III",
            plot: mini("Em forma de U, com mínimo em x = 1.", {
              x: [-0.2, 1.8], y: [-0.2, 1.2],
              curves: [{ f: between(0, 1.7, (x) => 0.3 + 0.6 * (x - 1) ** 2), label: "III", color: 1 }],
            }),
          },
          {
            label: "IV",
            plot: mini("Começa com tangente horizontal, sobe até o máximo em x = 1 e depois cai.", {
              x: [-0.2, 1.8], y: [-0.2, 1.2],
              curves: [{ f: between(0, 1.55, (x) => 0.35 + 1.2 * (x * x - (2 * x ** 3) / 3)), label: "IV", color: 1 }],
            }),
          },
        ],
      },
    ),
    q(
      r`Considere $f(x)=x^3+2$ e $g(x)=x^2-2$. Calcule a derivada de $h(x)=\dfrac{f(x)}{g(x)}$.`,
      [
        r`Regra do quociente: $h'=\dfrac{f'g-fg'}{g^2}=\dfrac{3x^2(x^2-2)-(x^3+2)\cdot2x}{(x^2-2)^2}$.`,
        r`Numerador: $3x^4-6x^2-2x^4-4x=x^4-6x^2-4x$.`,
      ],
      r`(A) $h'(x)=\dfrac{x^4-6x^2-4x}{(x^2-2)^2}$`,
      {
        options: [
          r`$h'(x)=\dfrac{x^4-6x^2-4x}{(x^2-2)^2}$`,
          r`$h'(x)=\dfrac{x^4-4x^2-4x}{x^2-2}$`,
          r`$h'(x)=\dfrac{x^4-2x^2+2x}{(x^2-2)^2}$`,
          r`$h'(x)=\dfrac{x^4-x^2+4x}{(x^2-2)^2}$`,
          r`$h'(x)=\dfrac{x^2-6x-4}{x^2-2}$`,
        ],
      },
    ),
    q(
      r`De acordo com a tabela abaixo, utilize a taxa de variação média para identificar o intervalo em que a função $f(x)$ **cresce** mais rapidamente.

$$\begin{array}{c|cccccc} x & 1{,}0 & 1{,}3 & 1{,}6 & 1{,}8 & 2{,}2 & 2{,}3 \\ \hline f(x) & 120 & 150 & 180 & 208 & 228 & 220 \end{array}$$`,
      [
        r`Taxa média em cada intervalo: $\dfrac{\Delta f}{\Delta x}$.`,
        r`$[1{,}0;1{,}3]$: $\frac{30}{0{,}3}=100$. $[1{,}3;1{,}6]$: $\frac{30}{0{,}3}=100$. $[1{,}6;1{,}8]$: $\frac{28}{0{,}2}=140$.`,
        r`$[1{,}8;2{,}2]$: $\frac{20}{0{,}4}=50$. $[2{,}2;2{,}3]$: $\frac{-8}{0{,}1}=-80$.`,
        r`A maior é $140$, em $[1{,}6;1{,}8]$. Repare que o maior salto de $f$ não basta: é preciso dividir pelo tamanho do intervalo.`,
      ],
      r`(A) $[1{,}6;\,1{,}8]$`,
      { options: [r`$[1{,}6;\,1{,}8]$`, r`$[1{,}3;\,1{,}6]$`, r`$[1{,}0;\,1{,}3]$`, r`$[1{,}8;\,2{,}2]$`, r`$[2{,}2;\,2{,}3]$`] },
    ),
    q(
      r`Considere as funções $f(x)=3x^7-x^6+1$ e $g(x)$, ambas deriváveis. Sabendo que $g(-1)=1$ e $g'(-1)=-1$, e que $h(x)=f(x)g(x)$, calcule $h'(-1)$.`,
      [
        r`Regra do produto: $h'(-1)=f'(-1)g(-1)+f(-1)g'(-1)$.`,
        r`$f(-1)=-3-1+1=-3$ e $f'(x)=21x^6-6x^5$, então $f'(-1)=21+6=27$.`,
        r`$h'(-1)=27\cdot1+(-3)(-1)=30$.`,
      ],
      r`(A) $30$`,
      { options: [r`$30$`, r`$-1$`, r`$-27$`, r`$20$`, r`$40$`] },
    ),
    q(
      r`Foi determinado que o gasto de energia durante a operação de um maquinário é dado pela função $E(L)=L^4-32L+50$, onde $L\in(0,10)$ é o comprimento, em metros, de uma peça importante para o funcionamento. Determine o comprimento que minimiza o gasto de energia durante a operação:`,
      [
        r`$E'(L)=4L^3-32=0$ dá $L^3=8$, ou seja, $L=2$.`,
        r`$E''(L)=12L^2>0$: é mínimo. Como é o único ponto crítico em $(0,10)$, é o mínimo absoluto ali.`,
      ],
      r`(A) $2$`,
      { options: [r`$2$`, r`$8$`, r`$\sqrt[3]{32}$`, r`$\sqrt[4]{32}$`, r`$4$`] },
    ),
    q(
      r`Seja $f(x)=\frac12x^2+3x-1$. Assinale a equação da reta tangente ao gráfico de $f$ no ponto $(2,7)$.`,
      [
        r`$f'(x)=x+3$, então a inclinação em $x=2$ é $5$. (E $f(2)=2+6-1=7$: o ponto está no gráfico.)`,
        r`$y=7+5(x-2)=5x-3$.`,
      ],
      r`(A) $y=5x-3$`,
      { options: [r`$y=5x-3$`, r`$y=10x+3$`, r`$y=x$`, r`$y=5x+5$`, r`$y=5$`] },
    ),
    q(
      r`Considere a função $f(x)=1+\dfrac{x+2}{x^2-4}$ definida em $D=\{x\in\mathbb R\mid x\ne-2,\ x\ne2\}$. Quais afirmações são **verdadeiras**?

(I) As retas $x=2$ e $x=-2$ são assíntotas verticais ao gráfico de $f(x)$.

(II) Não há assíntota vertical em $x=-2$ porque $\displaystyle\lim_{x\to-2}f(x)=\frac34$.

(III) $\displaystyle\lim_{x\to+\infty}f(x)=\lim_{x\to-\infty}f(x)=1$.

(IV) Não há assíntotas horizontais ao gráfico de $f(x)$.`,
      [
        r`Como $x^2-4=(x-2)(x+2)$, para $x\ne-2$ fica $f(x)=1+\dfrac{1}{x-2}$.`,
        r`Em $x=-2$ o fator some: $f\to1+\frac{1}{-4}=\frac34$. Não é assíntota (é um "buraco"). **(I) falsa, (II) verdadeira.**`,
        r`Quando $x\to\pm\infty$, $\frac1{x-2}\to0$ e $f\to1$. **(III) verdadeira**, e por isso $y=1$ é assíntota horizontal: **(IV) falsa.**`,
      ],
      r`(A) Apenas II e III são verdadeiras`,
      {
        options: [
          "Apenas II, III são verdadeiras.",
          "Todas são falsas.",
          "Apenas I, IV são verdadeiras.",
          "Todas são verdadeiras.",
          "Apenas III, IV são verdadeiras.",
        ],
      },
    ),
    q(
      r`A reta $r_s$ intercepta o gráfico da função $f(x)=x^4-x+1$ para $x=-1$ e $x=1$. A reta $r_p$ é a reta que cruza o eixo vertical em $y=1$ e tem a mesma inclinação que a reta tangente ao gráfico de $f$ no ponto $(-1,3)$. Qual é o valor da primeira coordenada do ponto de interseção de $r_s$ e $r_p$?`,
      [
        r`$f(-1)=3$ e $f(1)=1$. A reta $r_s$ passa por $(-1,3)$ e $(1,1)$: inclinação $-1$, logo $r_s:\ y=-x+2$.`,
        r`$f'(x)=4x^3-1$, então $f'(-1)=-5$. Com corte em $y=1$: $r_p:\ y=-5x+1$.`,
        r`$-x+2=-5x+1$ dá $4x=-1$.`,
      ],
      r`(A) $-\dfrac14$`,
      { options: [r`$-1/4$`, r`$-1/2$`, r`$1$`, r`$2$`, r`$0$`] },
    ),
    q(
      r`Considere as funções deriváveis $f(x)$, $g(x)$, e $h(x)=\dfrac{f(x)}{g(x)}$. Sabendo que $f(2)>0$, $g(2)<0$, $f'(2)>0$, $g'(2)>0$, o que sabemos sobre $h'(2)$?`,
      [
        r`$h'(2)=\dfrac{f'(2)g(2)-f(2)g'(2)}{g(2)^2}$.`,
        r`$f'(2)g(2)$ é (positivo)·(negativo) $<0$. $f(2)g'(2)$ é (positivo)·(positivo) $>0$, e entra com sinal de menos.`,
        r`O numerador é negativo menos positivo: negativo. O denominador é um quadrado: positivo. Então $h'(2)<0$.`,
      ],
      r`(A) $h'(2)<0$`,
      {
        options: [r`$h'(2)<0$`, r`$h'(2)=0$`, r`$h'(2)>0$`, r`$h'(2)$ não está definido.`, r`Nada, porque depende de $h(2)$.`],
      },
    ),
    q(
      r`Sejam $f$ e $g$ definidas e deriváveis para todo $x$, tais que $f'(x)<0$ e $g'(x)>0$. Marque a única alternativa que é **sempre verdadeira** para todas as funções $f$ e $g$ que se encaixam nessas condições.`,
      [
        r`$f'<0$: $f$ é decrescente, então $f(1)<f(0)$. $g'>0$: $g$ é crescente, então $g(1)>g(0)$. **(A) vale sempre.**`,
        r`As outras comparam $f$ com $g$ ou falam do sinal delas, e isso as derivadas não controlam. Por exemplo, $f(x)=10-x$ e $g(x)=x$: $f>g$ em $x=0$, mas $f<g$ em $x=6$.`,
      ],
      r`(A) $f(1)<f(0)$ e $g(1)>g(0)$`,
      {
        options: [
          r`$f(1)<f(0)$ e $g(1)>g(0)$.`,
          r`$f(1)<g(1)$ e $f(0)<g(0)$.`,
          r`$f(x)<g(x)$ para todo $x\in\mathbb R$.`,
          r`$f(x)<0$ e $g(x)>0$ para todo $x\in\mathbb R$.`,
          r`$f(x)>g(x)$ para todo $x\in\mathbb R$.`,
        ],
      },
    ),
  ],
};
