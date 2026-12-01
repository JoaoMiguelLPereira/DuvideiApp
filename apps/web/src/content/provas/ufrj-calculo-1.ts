import type { Exam, ExamQuestion } from "./types";
import {
  p1_2018_2,
  p1_2019_1,
  p2_2018_2,
  p2_2019_1,
  pf_2019_1,
} from "./ufrj-calculo-1-2018-2019";
import { p1_2022_2 } from "./ufrj-calculo-1-p1-2022-2";
import { p1_2023_1 } from "./ufrj-calculo-1-p1-2023-1";
import { p1_2023_2 } from "./ufrj-calculo-1-p1-2023-2";
import { p1_2024_1 } from "./ufrj-calculo-1-p1-2024-1";
import { p1_2024_2 } from "./ufrj-calculo-1-p1-2024-2";
import { p1_2025_1 } from "./ufrj-calculo-1-p1-2025-1";
import { p1_2025_2 } from "./ufrj-calculo-1-p1-2025-2";
import { p2_2022_1 } from "./ufrj-calculo-1-p2-2022-1";
import { p2_2022_2 } from "./ufrj-calculo-1-p2-2022-2";
import { p2_2024_1 } from "./ufrj-calculo-1-p2-2024-1";
import { p2_2024_2 } from "./ufrj-calculo-1-p2-2024-2";
import { p2_2025_1 } from "./ufrj-calculo-1-p2-2025-1";
import { p2_2025_2 } from "./ufrj-calculo-1-p2-2025-2";
import { p3_2024_1 } from "./ufrj-calculo-1-p3-2024-1";
import { pf_2022_2 } from "./ufrj-calculo-1-pf-2022-2";
import { p3_2024_2 } from "./ufrj-calculo-1-p3-2024-2";
import { p3_2025_1 } from "./ufrj-calculo-1-p3-2025-1";
import { p3_2025_2 } from "./ufrj-calculo-1-p3-2025-2";

/**
 * Provas de Cálculo I (MAC118) publicadas pelo Instituto de Matemática da
 * UFRJ em arquimedes.nce.ufrj.br/calculo1/pastpapers.php. Os enunciados são
 * os da prova; as resoluções são nossas.
 */
const r = String.raw;
const PAPERS = "https://arquimedes.nce.ufrj.br/calculo1/papers/";

/**
 * Contorno do retângulo inscrito entre y = x² e y = 4, com vértices de baixo
 * em (±s, s²): para t de 0 a 4, percorre os quatro lados.
 */
function insideRectangle(s: number) {
  const corners: [number, number][] = [
    [-s, s * s],
    [s, s * s],
    [s, 4],
    [-s, 4],
    [-s, s * s],
  ];
  return (t: number): [number, number] => {
    const side = Math.min(3, Math.floor(t));
    const k = t - side;
    const [x0, y0] = corners[side];
    const [x1, y1] = corners[side + 1];
    return [x0 + (x1 - x0) * k, y0 + (y1 - y0) * k];
  };
}

const q = (
  statement: string,
  steps: string[],
  answer: string,
  extra: Partial<ExamQuestion> = {},
): ExamQuestion => ({ statement, steps, answer, ...extra });

const p2_2023_2: Exam = {
  slug: "p2-2023-2",
  title: "P2",
  semester: "2023.2",
  details: "Cálculo 1 Unificado, Segunda Prova, versão A",
  source: `${PAPERS}P2_calc1_2023_2.pdf`,
  questions: [
    q(
      r`Quais afirmações são **verdadeiras**?

I. Se $f(x)$ é contínua em $\mathbb R$, com $f'(x)>0$, $f(2)=-2$ e $f(10)=4$, então $f$ tem uma raiz no intervalo $[2,10]$.

II. Se $\displaystyle\lim_{x\to+\infty}f(x)=+\infty$ e $\displaystyle\lim_{x\to+\infty}g(x)=+\infty$, então $\displaystyle\lim_{x\to+\infty}\frac{f(x)}{g(x)}=1$.

III. Se $f$ é função derivável em $\mathbb R$ e possui 2 raízes, então sua derivada possui ao menos uma raiz.

IV. Se $f$ é função derivável em $\mathbb R$ e $f'(20)=0$, então $x=20$ é um ponto de máximo ou de mínimo de $f$.`,
      [
        r`**I é verdadeira.** $f$ é contínua em $[2,10]$, vale $-2<0$ em $2$ e $4>0$ em $10$. Pelo Teorema do Valor Intermediário, ela passa por $0$ no meio do caminho.`,
        r`**II é falsa.** Os dois limites infinitos não dizem nada sobre o quociente. Com $f(x)=2x$ e $g(x)=x$, os dois vão a $+\infty$, mas $\frac{f(x)}{g(x)}=2$.`,
        r`**III é verdadeira.** Se $f(a)=f(b)=0$ com $a<b$, o Teorema de Rolle garante um $c$ entre $a$ e $b$ com $f'(c)=0$.`,
        r`**IV é falsa.** Derivada nula não basta. Com $f(x)=(x-20)^3$, temos $f'(20)=0$, mas $f$ é crescente: em $20$ não há máximo nem mínimo.`,
      ],
      r`(F) I e III`,
      {
        points: "1,2 ponto",
        options: ["I", "II", "III", "IV", "I, II", "I, III", "I, IV", "II, III", "II, IV", "III, IV", "I, II, III", "I, II, IV", "I, III, IV", "II, III, IV"],
      },
    ),
    q(
      r`Calcule $f'(1)$ sabendo que $f(x)=\sen\big(2\ln x\big)$.`,
      [
        r`Regra da cadeia: a derivada de fora é $\cos(2\ln x)$ e a de dentro é $\dfrac{2}{x}$.`,
        r`$f'(x)=\cos(2\ln x)\cdot\dfrac2x$.`,
        r`Em $x=1$: $\ln 1=0$, então $f'(1)=\cos 0\cdot 2=2$.`,
      ],
      r`(D) $2$`,
      { points: "1,2 ponto", options: [r`$-2$`, r`$0$`, r`$1$`, r`$2$`, r`$2\cos(2)$`] },
    ),
    q(
      r`Ache a aproximação linear $L(x)$ ao redor de $x=0$ para $f(x)=\dfrac{x^3}{3}+4e^x+2$, e estime $f(0{,}1)$.`,
      [
        r`A aproximação linear em $0$ é $L(x)=f(0)+f'(0)\,x$.`,
        r`$f(0)=0+4+2=6$.`,
        r`$f'(x)=x^2+4e^x$, então $f'(0)=4$.`,
        r`$L(x)=4x+6$, e $f(0{,}1)\approx L(0{,}1)=6{,}4$.`,
      ],
      r`(C) $L(x)=4x+6$ e $f(0{,}1)\approx6{,}4$`,
      {
        points: "1,2 ponto",
        options: [
          r`$L(x)=x^2+6$; $f(0{,}1)\approx6{,}01$`,
          r`$L(x)=x^2+6$; $f(0{,}1)\approx6{,}3$`,
          r`$L(x)=4x+6$; $f(0{,}1)\approx6{,}4$`,
          r`$L(x)=4x+6$; $f(0{,}1)\approx e^{0{,}1}+2$`,
          r`$L(x)=4x$; $f(0{,}1)\approx0{,}4$`,
          r`$L(x)=4x$; $f(0{,}1)\approx e^{0{,}1}$`,
          r`$L(x)=2x+3$; $f(0{,}1)\approx3{,}2$`,
          r`$L(x)=2x+3$; $f(0{,}1)\approx6{,}5$`,
        ],
      },
    ),
    q(
      r`Considere uma caixa cilíndrica com $1\,\text{m}^3$ de volume. O material da parte lateral e do fundo custa 10 reais por metro quadrado. O material da tampa custa 20 reais por metro quadrado. Seja $r$ o raio do círculo da base do cilindro. A expressão que define o custo $C(r)$ de construção da caixa é:`,
      [
        r`Volume $1$: $\pi r^2h=1$, logo a altura é $h=\dfrac{1}{\pi r^2}$.`,
        r`Fundo e tampa têm área $\pi r^2$ cada: custam $10\pi r^2+20\pi r^2=30\pi r^2$.`,
        r`A lateral tem área $2\pi rh=2\pi r\cdot\dfrac1{\pi r^2}=\dfrac2r$ e custa $10\cdot\dfrac2r=\dfrac{20}r$.`,
        r`Somando: $C(r)=30\pi r^2+\dfrac{20}{r}$.`,
      ],
      r`(A) $C(r)=30\pi r^2+\dfrac{20}{r}$`,
      {
        points: "1,2 ponto",
        options: [r`$30\pi r^2+\dfrac{20}{r}$`, r`$20\pi r^2+\dfrac{20}{r}$`, r`$30\pi r^2+\dfrac{30}{r}$`, r`$20\pi r^2+\dfrac{30}{r}$`, r`$20\pi r^2+\dfrac{30}{r^2}$`],
      },
    ),
    q(
      r`Considere $$f(x)=\begin{cases}e^x, & x\le0\\[2pt] \dfrac{x^2-2}{k}, & x>0.\end{cases}$$ Responda cada item, justificando:

(a) Determine o valor da constante $k$ para que $f(x)$ seja contínua. Use este valor de $k$ nos itens (b) e (c).

(b) Encontre o valor de $x<0$ onde a reta $y=\frac12$ intersecta o gráfico de $f$.

(c) Diga o número de pontos de intersecção da reta $y=c$ com o gráfico de $f$, para $c=-5000$, $c=\frac13$ e $c=10$.`,
      [
        r`**(a)** Fora de $0$, as duas fórmulas já são contínuas. Em $0$: $f(0)=e^0=1$ e, pela direita, $\dfrac{x^2-2}{k}\to-\dfrac2k$. Contínua exige $-\dfrac2k=1$, ou seja, $k=-2$.`,
        r`Com $k=-2$, para $x>0$ fica $f(x)=1-\dfrac{x^2}{2}$: começa em $1$ e desce até $-\infty$. Para $x\le0$, $e^x$ cresce de perto de $0$ até $1$, sem nunca chegar a $0$.`,
        r`**(b)** Para $x<0$: $e^x=\frac12$, então $x=\ln\frac12=-\ln2$.`,
        r`**(c)** $c=-5000$: o lado $e^x$ é sempre positivo, então não corta; o lado $1-\frac{x^2}2$ passa uma vez por $-5000$. **1 ponto.**`,
        r`$c=\frac13$: $e^x=\frac13$ dá $x=-\ln3$, e $1-\frac{x^2}{2}=\frac13$ dá $x=\frac{2}{\sqrt3}$. **2 pontos.**`,
        r`$c=10$: $f$ nunca passa de $1$. **Nenhum ponto.**`,
      ],
      r`(a) $k=-2$; (b) $x=-\ln2$; (c) 1, 2 e 0 pontos`,
      { points: "1,2 ponto" },
    ),
    q(
      r`Considere $f(x)=3x^3-4x+2$, definida em $x\in[0,1]$. Dê os valores de máximo e mínimo absolutos/globais de $f$ em $[0,1]$, indicando onde os valores ocorrem. Justifique!`,
      [
        r`$f$ é contínua num intervalo fechado: os extremos estão nos pontos críticos de dentro ou nas pontas.`,
        r`$f'(x)=9x^2-4=0$ dá $x=\pm\frac23$; só $x=\frac23$ está em $[0,1]$.`,
        r`Valores: $f(0)=2$, $f(1)=3-4+2=1$ e $f\!\left(\frac23\right)=\frac89-\frac83+2=\frac29$.`,
        r`O maior é $2$ e o menor é $\frac29$.`,
      ],
      r`Máximo $2$ em $x=0$; mínimo $\frac29$ em $x=\frac23$`,
      { points: "1 ponto" },
    ),
    q(
      r`Seja $f(x)=\ln(1+x^2)$. Então $f'(x)=\dfrac{2x}{1+x^2}$ e $f''(x)=\dfrac{2-2x^2}{(1+x^2)^2}$. Justificando:

- Dê o domínio da função $f$, e os intervalos onde a função $f$ é crescente e onde é decrescente.
- Verifique se o gráfico de $f$ tem retas assíntotas horizontais e verticais, e escreva suas equações caso existam.
- Indique os pontos críticos de $f$ e os valores de máximo ou mínimo locais de $f$, se existirem.
- Dê os intervalos onde $f$ tem concavidade para cima e onde tem concavidade para baixo. Determine os pontos de inflexão, caso existam.
- Use as informações acima para esboçar o gráfico da função $f$.`,
      [
        r`**Domínio:** $1+x^2>0$ sempre, então o domínio é $\mathbb R$.`,
        r`**Crescimento:** o sinal de $f'$ é o de $x$. Decrescente em $(-\infty,0)$ e crescente em $(0,+\infty)$.`,
        r`**Assíntotas:** $f$ é contínua em $\mathbb R$, então não há vertical. Como $\ln(1+x^2)\to+\infty$ quando $x\to\pm\infty$, também não há horizontal.`,
        r`**Extremos:** o único ponto crítico é $x=0$. Ali $f'$ passa de negativa a positiva: mínimo local (e global) $f(0)=0$. Não há máximo.`,
        r`**Concavidade:** o sinal de $f''$ é o de $2-2x^2$. Para cima em $(-1,1)$; para baixo em $(-\infty,-1)$ e em $(1,+\infty)$.`,
        r`**Inflexão:** em $x=\pm1$, com $f(\pm1)=\ln2$: pontos $(-1,\ln2)$ e $(1,\ln2)$.`,
      ],
      r`Domínio $\mathbb R$; decresce em $(-\infty,0)$ e cresce em $(0,\infty)$; sem assíntotas; mínimo $0$ em $x=0$; inflexões em $(\pm1,\ln2)$`,
      {
        points: "2 pontos",
        solutionPlot: {
          alt: "Gráfico de y = ln(1 + x²): uma curva em forma de vale com mínimo na origem, côncava para cima entre −1 e 1 e para baixo fora disso.",
          caption: "Esboço de $y=\\ln(1+x^2)$, com as inflexões em $x=\\pm1$.",
          x: [-4, 4],
          y: [-0.5, 3],
          curves: [{ f: (x) => Math.log(1 + x * x), label: "f", color: 1 }],
          points: [
            { x: 0, y: 0, label: "mín" },
            { x: -1, y: Math.log(2), label: "inflexão" },
            { x: 1, y: Math.log(2), label: "inflexão" },
          ],
        },
      },
    ),
    q(
      r`Seja $f(x)$ uma função e $g(x)=2x^3+\sin(x-1)$ sua derivada. Calcule $\displaystyle\lim_{x\to0}\frac{f(1+x)-f(1)}{x}$. Justifique!`,
      [
        r`O limite é exatamente a definição da derivada de $f$ em $1$ (com o incremento chamado de $x$).`,
        r`Logo ele vale $f'(1)=g(1)=2\cdot1^3+\sin(0)=2$.`,
      ],
      r`$2$`,
      { points: "1 ponto" },
    ),
  ],
};

/** f da questão 8 da P3 2023.2: retas e uma semicircunferência. */
function graficoP3Q8(x: number): number {
  if (x < -4 || x > 3) return NaN;
  if (x <= -2) return x + 5;
  if (x <= -1) return -3 * x - 3;
  if (x <= 1) return -Math.sqrt(Math.max(0, 1 - x * x));
  return -(x - 1) / 2;
}

const p3_2023_2: Exam = {
  slug: "p3-2023-2",
  title: "P3",
  semester: "2023.2",
  details: "Cálculo 1 Unificado, Terceira Prova, versão A",
  source: `${PAPERS}P3_calc1_2023_2.pdf`,
  questions: [
    q(
      r`Determine $\displaystyle\int 3x^3\sin(x^4+2)\,dx$.`,
      [
        r`Substituição $u=x^4+2$, com $du=4x^3\,dx$, ou seja, $3x^3\,dx=\frac34\,du$.`,
        r`$\displaystyle\int\frac34\sin u\,du=-\frac34\cos u+C$.`,
      ],
      r`(B) $-\dfrac34\cos(x^4+2)+C$`,
      {
        points: "1 ponto",
        options: [r`$\cos(x^4+2)+C$`, r`$-\dfrac34\cos(x^4+2)+C$`, r`$\dfrac34\cos(x^4)+C$`, r`$-\dfrac13\cos(x^4+2)+C$`, r`$3\dfrac{x^4}{4}\cos(x^4+2)+C$`],
      },
    ),
    q(
      r`Calcule $\displaystyle\int_0^{\frac{\ln 2}{3}} t\,e^{3t}\,dt$.`,
      [
        r`Por partes, com $u=t$ e $dv=e^{3t}dt$: $\displaystyle\int te^{3t}dt=\frac{te^{3t}}{3}-\frac{e^{3t}}{9}$.`,
        r`No limite de cima, $e^{3t}=e^{\ln2}=2$: vale $\dfrac{2}{3}\cdot\dfrac{\ln2}{3}-\dfrac29=\dfrac{2\ln2-2}{9}$.`,
        r`Em $t=0$ vale $-\dfrac19$. Subtraindo: $\dfrac{2\ln2-2}{9}+\dfrac19=\dfrac{2\ln2-1}{9}$.`,
      ],
      r`(C) $\dfrac{2\ln2-1}{9}$`,
      {
        points: "1 ponto",
        options: [r`$\dfrac{\ln2}{3}$`, r`$\dfrac{te^{3t}}{3}-\dfrac19$`, r`$\dfrac{2\ln2-1}{9}$`, r`$\dfrac19$`, r`$\dfrac{2-\ln2}{3}$`],
      },
    ),
    q(
      r`Sabendo que $\dfrac{dy}{dx}=2x\sqrt{x^2+1}$ e que $y(0)=2$, encontre $y(\sqrt3)$.`,
      [
        r`Com $u=x^2+1$: $y=\displaystyle\int\sqrt u\,du=\frac23(x^2+1)^{3/2}+C$.`,
        r`$y(0)=\frac23+C=2$, então $C=\frac43$.`,
        r`$y(\sqrt3)=\frac23\cdot4^{3/2}+\frac43=\frac{16}{3}+\frac43=\frac{20}{3}$.`,
      ],
      r`(B) $\dfrac{20}{3}$`,
      { points: "1 ponto", options: [r`$\dfrac{16}{3}$`, r`$\dfrac{20}{3}$`, r`$8$`, r`$10$`, r`$\dfrac{\sqrt3}{2}$`] },
    ),
    q(
      r`Após uma bomba ser ligada no instante $t=0$ segundos, injeta-se água em um reservatório a uma taxa de $5+\dfrac{10}{(2t+1)^2}$ litros por segundo. Sabendo que o reservatório já continha 10 litros de água em $t=0$ segundos, calcule o volume de água no reservatório em $t=2$ segundos.`,
      [
        r`Volume em $t=2$ = volume inicial + o que entrou: $10+\displaystyle\int_0^2\left(5+\frac{10}{(2t+1)^2}\right)dt$.`,
        r`$\displaystyle\int\frac{10}{(2t+1)^2}dt=-\frac{5}{2t+1}$, que de $0$ a $2$ dá $-1+5=4$.`,
        r`A parte constante dá $5\cdot2=10$. Total: $10+10+4=24$ litros.`,
      ],
      r`(A) 24 L`,
      { points: "1 ponto", options: ["24 L", "10 L", "4 L", "35 L", "5 L"] },
    ),
    q(
      r`Um certo gás tem sua pressão ($P$), volume ($V$) e temperatura ($T$) relacionados (adimensionalmente) por $P\cdot V=10\cdot T\cdot e^T+5$. Considerando que $t$ significa tempo, responda o que se pede para cada situação.

(a) Quando $T=1$ e $V=5$, quanto vale $P$?

(b) Considere que a taxa de variação do volume em relação ao tempo é $\frac52$ e que a taxa de variação de pressão em relação ao tempo é $-e$. Qual é a taxa de variação da temperatura em relação ao tempo quando $T=1$ e $V=5$?

(c) Considerando a situação em que o volume não varia com a temperatura, encontre a taxa de variação da pressão em relação à temperatura quando $T=3$ e $V=2$.`,
      [
        r`**(a)** $5P=10e+5$, então $P=2e+1$.`,
        r`**(b)** Derivando no tempo: $P'V+PV'=10\,(e^T+Te^T)\,T'$.`,
        r`Em $T=1$, $V=5$, $P=2e+1$: o lado esquerdo é $(-e)\cdot5+(2e+1)\cdot\frac52=\frac52$ e o direito é $20e\,T'$.`,
        r`Logo $T'=\dfrac{5/2}{20e}=\dfrac{1}{8e}$.`,
        r`**(c)** Com $V=2$ fixo: $2P=10Te^T+5$. Derivando em $T$: $2\dfrac{dP}{dT}=10(e^T+Te^T)$, ou seja, $\dfrac{dP}{dT}=5e^T(1+T)$.`,
        r`Em $T=3$: $5e^3\cdot4=20e^3$.`,
      ],
      r`(a) $P=2e+1$; (b) $\dfrac{dT}{dt}=\dfrac1{8e}$; (c) $\dfrac{dP}{dT}=20e^3$`,
      { points: "1,5 ponto" },
    ),
    q(
      r`Considere a região $R$ delimitada pela função $f(x)=e^{-x}+2$ e pelas retas $y=0$, $x=0$ e $x=4$. Faça um esboço da região $R$. Calcule o volume do sólido obtido ao rotacionar $R$ em torno do eixo $x$.`,
      [
        r`Girando em torno do eixo $x$, cada fatia é um disco de raio $f(x)$: $V=\pi\displaystyle\int_0^4\left(e^{-x}+2\right)^2dx$.`,
        r`Expandindo: $(e^{-x}+2)^2=e^{-2x}+4e^{-x}+4$.`,
        r`Primitiva: $-\dfrac{e^{-2x}}{2}-4e^{-x}+4x$.`,
        r`De $0$ a $4$: $\left(-\frac{e^{-8}}2-4e^{-4}+16\right)-\left(-\frac12-4\right)=\frac{41}{2}-4e^{-4}-\frac{e^{-8}}{2}$.`,
      ],
      r`$V=\pi\left(\dfrac{41}{2}-4e^{-4}-\dfrac{e^{-8}}{2}\right)\approx64{,}2$`,
      {
        points: "1,5 ponto",
        solutionPlot: {
          alt: "Região sob a curva y = e^(−x) + 2, de x = 0 a x = 4, acima do eixo x.",
          caption: "A região $R$, que gira em torno do eixo $x$.",
          x: [-0.5, 4.5],
          y: [-0.5, 3.5],
          curves: [{ f: (x) => Math.exp(-x) + 2, label: "f", color: 1 }],
          area: { top: (x) => Math.exp(-x) + 2, bottom: () => 0, from: 0, to: 4 },
        },
      },
    ),
    q(
      r`Os gráficos de $f(x)=\dfrac{1}{(x-2)^2}$ (linha tracejada), $g(x)=\dfrac{1}{x^2}$ (linha cheia) e o eixo $x$ delimitam uma região $R$ que é ilimitada e está esboçada abaixo. Usando integrais impróprias, é possível atribuir um valor à área de $R$. Calcule essa área.`,
      [
        r`As curvas se cruzam quando $(x-2)^2=x^2$, ou seja, em $x=1$. À esquerda de $1$ a curva de baixo é $f$; à direita, é $g$.`,
        r`Área $=\displaystyle\int_{-\infty}^{1}\frac{dx}{(x-2)^2}+\int_{1}^{\infty}\frac{dx}{x^2}$.`,
        r`Primeira: $\left[-\frac{1}{x-2}\right]_{-\infty}^{1}=1-0=1$.`,
        r`Segunda: $\left[-\frac1x\right]_{1}^{\infty}=0+1=1$.`,
      ],
      r`Área $=2$`,
      {
        points: "1,5 ponto",
        plot: {
          alt: "Duas curvas em forma de sino invertido: 1/x² com assíntota em x = 0 e 1/(x−2)² tracejada com assíntota em x = 2. A região sombreada fica abaixo das duas, acima do eixo x.",
          caption: "A região $R$ fica abaixo das duas curvas; elas se cruzam em $x=1$.",
          x: [-4, 6],
          y: [-0.3, 3],
          curves: [
            { f: (x) => 1 / ((x - 2) * (x - 2)), label: "f", color: 2, dashed: true },
            { f: (x) => 1 / (x * x), label: "g", color: 1 },
          ],
          area: {
            top: (x) => Math.min(1 / ((x - 2) * (x - 2)), 1 / (x * x)),
            bottom: () => 0,
            from: -4,
            to: 6,
          },
          guides: [{ x: 0 }, { x: 2 }],
          points: [{ x: 1, y: 1, label: "(1, 1)" }],
        },
      },
    ),
    q(
      r`Seja $f$ a função contínua definida em $x\in[-4,3]$, cujo gráfico abaixo é formado por retas e uma semicircunferência. Seja $g(x)=\displaystyle\int_1^x f(t)\,dt$.

(a) Encontre o valor de $g(3)$.

(b) Encontre o valor de $g(-2)$.

(c) Diga quem é $g'(x)$.

(d) Identifique os pontos críticos de $g(x)$.`,
      [
        r`**(a)** $g(3)=\displaystyle\int_1^3f$: um triângulo abaixo do eixo, de base $2$ e altura $1$. Vale $-1$.`,
        r`**(b)** $g(-2)=\displaystyle\int_1^{-2}f=-\int_{-2}^{1}f$.`,
        r`De $-2$ a $-1$ há um triângulo acima do eixo, de base $1$ e altura $3$: área $\frac32$. De $-1$ a $1$ há meio círculo de raio $1$ abaixo do eixo: $-\frac\pi2$.`,
        r`Então $\displaystyle\int_{-2}^1f=\frac32-\frac\pi2$, e $g(-2)=\frac\pi2-\frac32$.`,
        r`**(c)** Pelo Teorema Fundamental do Cálculo, $g'(x)=f(x)$.`,
        r`**(d)** Pontos críticos de $g$: onde $g'=f=0$ dentro do intervalo, isto é, $x=-1$ e $x=1$.`,
      ],
      r`(a) $-1$; (b) $\dfrac\pi2-\dfrac32$; (c) $g'(x)=f(x)$; (d) $x=-1$ e $x=1$`,
      {
        points: "1,5 ponto",
        plot: {
          alt: "Gráfico de f em [−4, 3]: reta de (−4, 1) a (−2, 3), reta de (−2, 3) a (−1, 0), meia circunferência abaixo do eixo de −1 a 1, e reta de (1, 0) a (3, −1).",
          caption: "O gráfico de $f$ dado na prova.",
          x: [-4.5, 3.5],
          y: [-1.5, 3.5],
          curves: [{ f: graficoP3Q8, label: "f", color: 1 }],
          points: [
            { x: -4, y: 1, label: "(−4, 1)" },
            { x: -2, y: 3, label: "(−2, 3)" },
            { x: 1, y: 0, label: "(1, 0)" },
            { x: 3, y: -1, label: "(3, −1)" },
          ],
        },
      },
    ),
  ],
};

const p2_2023_1: Exam = {
  slug: "p2-2023-1",
  title: "P2",
  semester: "2023.1",
  details: "Cálculo 1 Unificado, Segunda Prova, versão A",
  source: `${PAPERS}p2_2023_1.pdf`,
  questions: [
    q(
      r`Seja $f:[-2,2]\to\mathbb R$ definida por $f(x)=3x^5+2x^3+8x-6$. Indique se cada uma das afirmativas é verdadeira (V) ou falsa (F).

(a) $f$ é uma função crescente.

(b) O máximo absoluto de $f$ ocorre em $x=2$.

(c) $f$ admite uma raiz no intervalo $[-1,1]$.

(d) O máximo absoluto de $f$ ocorre em $x=-2$.`,
      [
        r`$f'(x)=15x^4+6x^2+8>0$ para todo $x$: $f$ é crescente. **(a) V.**`,
        r`Crescente em $[-2,2]$: o máximo fica na ponta direita, $x=2$. **(b) V** e **(d) F.**`,
        r`$f(-1)=-3-2-8-6=-19<0$ e $f(1)=3+2+8-6=7>0$. Pelo Teorema do Valor Intermediário há raiz em $[-1,1]$. **(c) V.**`,
      ],
      r`(a) V; (b) V; (c) V; (d) F`,
      { points: "1 ponto" },
    ),
    q(
      r`Seja $f:\mathbb R\to\mathbb R$ a função definida por $f(x)=e^{x^2+2x}$.

(a) Escreva a equação da reta tangente ao gráfico de $f$ no ponto $x=0$ na forma $y=ax+b$.

(b) Encontre a aproximação linear $L(x)$ de $f(x)$ no ponto $x=0$.

(c) Use a aproximação linear para estimar o valor de $f$ em $x=0{,}2$.`,
      [
        r`$f(0)=e^0=1$ e $f'(x)=(2x+2)\,e^{x^2+2x}$, então $f'(0)=2$.`,
        r`**(a)** Tangente: $y=1+2(x-0)$, isto é, $y=2x+1$: $a=2$ e $b=1$.`,
        r`**(b)** A aproximação linear é a própria tangente: $L(x)=2x+1$.`,
        r`**(c)** $f(0{,}2)\approx L(0{,}2)=1{,}4$.`,
      ],
      r`(a) $a=2$, $b=1$; (b) $L(x)=2x+1$; (c) $f(0{,}2)\approx1{,}4$`,
      { points: "2 pontos" },
    ),
    q(
      r`Seja $f:\mathbb R\to\mathbb R$ função derivável tal que $f(1)=1$ e $f'(1)=2$. Calcule $g'(1)$, onde $g(x)=\dfrac{f(x)}{2x^2+x+1}$.`,
      [
        r`Regra do quociente: $g'(x)=\dfrac{f'(x)\,(2x^2+x+1)-f(x)\,(4x+1)}{(2x^2+x+1)^2}$.`,
        r`Em $x=1$: o denominador de baixo vale $4$, então fica $\dfrac{2\cdot4-1\cdot5}{4^2}=\dfrac{3}{16}$.`,
      ],
      r`$g'(1)=\dfrac{3}{16}$`,
      { points: "1 ponto" },
    ),
    q(
      r`Seja $g(x)=\ln\big(f(x)\big)$ derivável, $g(4)=2$ e $g'(4)=5$. Calcule $d=f'(4)-f(4)$.`,
      [
        r`$g(4)=\ln f(4)=2$, logo $f(4)=e^2$.`,
        r`$g'(x)=\dfrac{f'(x)}{f(x)}$, logo $5=\dfrac{f'(4)}{e^2}$ e $f'(4)=5e^2$.`,
        r`$d=5e^2-e^2=4e^2$.`,
      ],
      r`$d=4e^2$`,
      { points: "1 ponto" },
    ),
    q(
      r`Encontre $a$ e $b$ reais que tornem a expressão verdadeira: $$\lim_{x\to0}\left(\frac{\cos(3x)}{x^2}+a+\frac{b}{x^2}\right)=0.$$`,
      [
        r`Juntando tudo: $\dfrac{\cos(3x)+ax^2+b}{x^2}$. O denominador vai a $0$; para o limite ser finito, o numerador também precisa ir: $1+b=0$, então $b=-1$.`,
        r`Agora o limite é $\displaystyle\lim_{x\to0}\frac{\cos(3x)-1}{x^2}+a$.`,
        r`Por L'Hôpital duas vezes (ou usando $1-\cos u\approx\frac{u^2}{2}$): $\dfrac{\cos(3x)-1}{x^2}\to-\dfrac92$.`,
        r`Então $-\frac92+a=0$, ou seja, $a=\frac92$.`,
      ],
      r`$a=\dfrac92$ e $b=-1$`,
      { points: "1 ponto" },
    ),
    q(
      r`Um retângulo com lados paralelos aos eixos coordenados deve ser inscrito na região $R$ delimitada pelos gráficos de $y=x^2$ e $y=4$ de modo que seu perímetro seja máximo. Justifique a resposta de cada item.

(a) Faça um desenho da região $R$ incluindo o desenho de um retângulo inscrito.

(b) Supondo que a coordenada $x$ do vértice inferior direito do retângulo seja $s$, escreva uma fórmula que expresse o perímetro $P$ em termos de $s$.

(c) Calcule o valor de $s$ que dá o valor máximo de $P$. Justifique que esse valor é realmente o máximo.`,
      [
        r`**(a)** A região fica entre a parábola $y=x^2$ e a reta $y=4$, para $-2\le x\le2$. O retângulo tem o lado de cima em $y=4$ e os vértices de baixo sobre a parábola.`,
        r`**(b)** Os vértices de baixo são $(\pm s,\,s^2)$, com $0\le s\le2$. Largura $2s$ e altura $4-s^2$: $P(s)=2\cdot2s+2(4-s^2)=-2s^2+4s+8$.`,
        r`**(c)** $P'(s)=-4s+4=0$ dá $s=1$. Como $P''(s)=-4<0$, é um máximo.`,
        r`Conferindo as pontas: $P(0)=P(2)=8$, enquanto $P(1)=10$. O máximo absoluto é em $s=1$.`,
      ],
      r`$P(s)=-2s^2+4s+8$; máximo em $s=1$, com perímetro $10$`,
      {
        points: "2 pontos",
        statementPlot: {
          alt: "Parábola y = x² e a reta y = 4, com a região entre elas pintada e um retângulo inscrito, com os vértices de baixo na parábola e o lado de cima na reta y = 4.",
          caption: "A região $R$ e um retângulo inscrito, com vértice inferior direito $(s,\\,s^2)$.",
          x: [-3, 3],
          y: [-0.5, 5],
          curves: [
            { f: (x) => x * x, label: "y = x²", color: 1 },
            { f: () => 4, label: "y = 4", color: 2 },
          ],
          area: { top: () => 4, bottom: (x) => x * x, from: -2, to: 2 },
          paths: [{ at: insideRectangle(1.5), t: [0, 4], color: 3 }],
          points: [
            { x: -1.5, y: 2.25, label: "(−s, s²)" },
            { x: 1.5, y: 2.25, label: "(s, s²)" },
          ],
          hideLegend: true,
        },
        solutionPlot: {
          alt: "Parábola y = x² e a reta y = 4, com a região entre elas pintada.",
          caption: "A região $R$; o melhor retângulo vai de $x=-1$ a $x=1$.",
          x: [-3, 3],
          y: [-0.5, 5],
          curves: [
            { f: (x) => x * x, label: "y = x²", color: 1 },
            { f: () => 4, label: "y = 4", color: 2 },
          ],
          area: { top: () => 4, bottom: (x) => x * x, from: -2, to: 2 },
          points: [
            { x: -1, y: 1, label: "(−s, s²)" },
            { x: 1, y: 1, label: "(s, s²)" },
          ],
        },
      },
    ),
    q(
      r`Seja $f(x)=\dfrac{1}{3x^2+1}+1$. Então $f'(x)=\dfrac{-6x}{(3x^2+1)^2}$ e $f''(x)=\dfrac{6(9x^2-1)}{(3x^2+1)^3}$. Justifique a resposta de cada item.

(a) Dê a equação das assíntotas verticais e horizontais de $f$, caso existam.

(b) Dê os intervalos onde a função $f$ é crescente e onde é decrescente.

(c) Indique os pontos críticos de $f$ e os valores máximo e/ou mínimo locais de $f$, se existirem.

(d) Determine os pontos de inflexão e descreva os intervalos onde a concavidade está para cima e onde está para baixo.

(e) Use as informações acima para fazer um esboço do gráfico de $f$.`,
      [
        r`**(a)** $3x^2+1>0$ sempre: não há assíntota vertical. Quando $x\to\pm\infty$, a fração vai a $0$ e $f\to1$: assíntota horizontal $y=1$.`,
        r`**(b)** O sinal de $f'$ é o de $-x$: crescente em $(-\infty,0)$ e decrescente em $(0,+\infty)$.`,
        r`**(c)** Ponto crítico só em $x=0$, onde $f'$ passa de positiva a negativa: máximo local $f(0)=2$. Não há mínimo.`,
        r`**(d)** $f''=0$ em $9x^2=1$, isto é, $x=\pm\frac13$. Para cima em $\left(-\infty,-\frac13\right)$ e $\left(\frac13,+\infty\right)$; para baixo em $\left(-\frac13,\frac13\right)$.`,
        r`Inflexões em $\left(\pm\frac13,\ \frac74\right)$, porque $f\!\left(\pm\frac13\right)=\frac{1}{4/3}+1=\frac74$.`,
      ],
      r`Assíntota $y=1$; cresce em $(-\infty,0)$ e decresce em $(0,\infty)$; máximo local $2$ em $x=0$; inflexões em $\left(\pm\frac13,\frac74\right)$`,
      {
        points: "2 pontos",
        solutionPlot: {
          alt: "Curva em forma de sino com pico em (0, 2), aproximando-se da reta y = 1 dos dois lados.",
          caption: "Esboço de $f$, com a assíntota $y=1$.",
          x: [-3, 3],
          y: [0, 2.5],
          curves: [{ f: (x) => 1 / (3 * x * x + 1) + 1, label: "f", color: 1 }],
          guides: [{ y: 1 }],
          points: [
            { x: 0, y: 2, label: "máx" },
            { x: -1 / 3, y: 7 / 4 },
            { x: 1 / 3, y: 7 / 4 },
          ],
        },
      },
    ),
  ],
};

const p3_2023_1: Exam = {
  slug: "p3-2023-1",
  title: "P3",
  semester: "2023.1",
  details: "Prova A, 11/07/2023",
  source: `${PAPERS}p3_2023_1.pdf`,
  questions: [
    q(
      r`Considere a integral $I=\displaystyle\int_0^1x\,dx$. Indique se cada uma das afirmativas é verdadeira (V) ou falsa (F).

(a) $I=2$.

(b) $\dfrac{d}{dx}(I)=x$.

(c) $I=\displaystyle\lim_{n\to\infty}\sum_{i=1}^{n}\frac{i}{n^2}$.

(d) $I=\dfrac{x^2}{2}$.

(e) $I$ representa a área de um triângulo retângulo de hipotenusa $\sqrt2$.`,
      [
        r`$I=\left[\frac{x^2}{2}\right]_0^1=\frac12$. É um **número**, não uma função de $x$.`,
        r`**(a) F**, porque $I=\frac12$. **(d) F**: $\frac{x^2}{2}$ é a primitiva, não o valor da integral.`,
        r`**(b) F**: $I$ é constante, então $\frac{d}{dx}(I)=0$.`,
        r`**(c) V**: é a soma de Riemann com $n$ retângulos de base $\frac1n$ e altura $\frac in$, e $\frac in\cdot\frac1n=\frac{i}{n^2}$.`,
        r`**(e) V**: sob $y=x$ de $0$ a $1$ há um triângulo de catetos $1$ e $1$; a hipotenusa é $\sqrt2$ e a área é $\frac12$.`,
      ],
      r`(a) F; (b) F; (c) V; (d) F; (e) V`,
      { points: "1 ponto" },
    ),
    q(
      r`Se $h(x)=\displaystyle\int_2^{x^2}e^{\frac{t^2}{2}}\,dt$, quanto vale $h'(\sqrt2)$?`,
      [
        r`Teorema Fundamental do Cálculo com regra da cadeia: $h'(x)=e^{\frac{(x^2)^2}{2}}\cdot2x=2x\,e^{\frac{x^4}{2}}$.`,
        r`Em $x=\sqrt2$: $x^4=4$, então $h'(\sqrt2)=2\sqrt2\,e^2$.`,
      ],
      r`(d) $2\sqrt2\,e^2$`,
      { points: "1 ponto", options: [r`$0$`, r`$e^2$`, r`$e^4$`, r`$2\sqrt2\,e^2$`, r`$2\sqrt2\,e^4$`] },
    ),
    q(
      r`Calcule $\displaystyle\int_1^e3x^2\ln(x)\,dx$.`,
      [
        r`Por partes, com $u=\ln x$ e $dv=3x^2dx$: $du=\frac{dx}{x}$ e $v=x^3$.`,
        r`$\displaystyle\int3x^2\ln x\,dx=x^3\ln x-\int x^2dx=x^3\ln x-\frac{x^3}{3}$.`,
        r`De $1$ a $e$: $\left(e^3-\frac{e^3}{3}\right)-\left(0-\frac13\right)=\frac{2e^3}{3}+\frac13$.`,
      ],
      r`(b) $\dfrac13\left(2e^3+1\right)$`,
      {
        points: "1 ponto",
        options: [r`$\dfrac13(2e^3-1)$`, r`$\dfrac13(2e^3+1)$`, r`$\dfrac19(2e^2-1)$`, r`$\dfrac19(2e^3+1)$`, r`$\dfrac19(1-3e^2)$`],
      },
    ),
    q(
      r`A integral $\displaystyle\int_0^\infty\frac{2\operatorname{arctg}(x)}{1+x^2}\,dx$:`,
      [
        r`Com $u=\operatorname{arctg}x$, $du=\dfrac{dx}{1+x^2}$: a primitiva é $\operatorname{arctg}^2x$.`,
        r`$\displaystyle\lim_{b\to\infty}\left[\operatorname{arctg}^2x\right]_0^b=\left(\frac\pi2\right)^2-0=\frac{\pi^2}{4}$.`,
      ],
      r`(e) vale $\dfrac{\pi^2}{4}$`,
      {
        points: "1 ponto",
        options: [r`vale $\dfrac{\pi^2}{2}$`, r`vale $\dfrac{\pi^2}{6}$`, r`vale $\dfrac{\pi^2-1}{4}$`, "diverge", r`vale $\dfrac{\pi^2}{4}$`],
      },
    ),
    q(
      r`Encontre uma equação da reta tangente à curva $y^2+xy+x^2=7$ no ponto $(1,2)$.`,
      [
        r`O ponto está na curva: $4+2+1=7$.`,
        r`Derivando implicitamente: $2yy'+y+xy'+2x=0$, então $y'=-\dfrac{y+2x}{2y+x}$.`,
        r`Em $(1,2)$: $y'=-\dfrac{2+2}{4+1}=-\dfrac45$.`,
        r`Reta: $y-2=-\frac45(x-1)$, ou seja, $4x+5y=14$.`,
      ],
      r`$y=-\dfrac45x+\dfrac{14}{5}$ (ou $4x+5y=14$)`,
      { points: "1 ponto" },
    ),
    q(
      r`Considere que a área superficial de um cubo está aumentando a uma taxa de $48\,\text{m}^2/\text{s}$. Quão rápido está aumentando o volume do cubo no instante em que seu lado tem comprimento $2\,\text{m}$?`,
      [
        r`Com lado $\ell$: área $A=6\ell^2$ e volume $V=\ell^3$.`,
        r`$A'=12\ell\,\ell'$. Com $A'=48$ e $\ell=2$: $24\ell'=48$, então $\ell'=2\,\text{m/s}$.`,
        r`$V'=3\ell^2\,\ell'=3\cdot4\cdot2=24$.`,
      ],
      r`$24\ \text{m}^3/\text{s}$`,
      { points: "1,5 ponto" },
    ),
    q(
      r`(a) Faça um esboço das curvas $y=2\sen(x)$ e $y=\tan(x)$ para $x$ no intervalo $\left(-\frac\pi2,\frac\pi2\right)$.

(b) Pinte a região delimitada por ambas as curvas e pelos pontos de interseção entre as curvas no **primeiro quadrante**.

(c) Calcule a área da região localizada no **primeiro quadrante**.`,
      [
        r`Interseções: $2\sen x=\dfrac{\sen x}{\cos x}$ dá $\sen x=0$ ou $\cos x=\frac12$, ou seja, $x=0$ e $x=\pm\frac\pi3$.`,
        r`No primeiro quadrante, entre $0$ e $\frac\pi3$, a curva de cima é $2\sen x$ (por exemplo, em $\frac\pi4$: $\sqrt2>1$).`,
        r`Área $=\displaystyle\int_0^{\pi/3}\big(2\sen x-\tan x\big)dx=\Big[-2\cos x+\ln|\cos x|\Big]_0^{\pi/3}$.`,
        r`$=\left(-1+\ln\frac12\right)-(-2+0)=1-\ln2$.`,
      ],
      r`Área $=1-\ln2\approx0{,}31$`,
      {
        points: "1,5 ponto",
        solutionPlot: {
          alt: "As curvas y = 2 sen x e y = tan x entre −π/2 e π/2; elas se cruzam em 0 e em ±π/3, e a região entre 0 e π/3 está pintada.",
          caption: "No primeiro quadrante, a região fica entre $x=0$ e $x=\\frac\\pi3$.",
          x: [-1.5, 1.5],
          y: [-3, 3],
          curves: [
            { f: (x) => 2 * Math.sin(x), label: "2 sen x", color: 1 },
            { f: (x) => Math.tan(x), label: "tan x", color: 2 },
          ],
          area: { top: (x) => 2 * Math.sin(x), bottom: (x) => Math.tan(x), from: 0, to: Math.PI / 3 },
          points: [{ x: Math.PI / 3, y: Math.sqrt(3), label: "(π/3, √3)" }],
        },
      },
    ),
    q(
      r`Considere o sólido obtido por rotação da região $R$ delimitada por $y=x$ e $y=2\sqrt x$ ao redor do eixo $x$. Faça um esboço da região $R$, determine uma integral que representa o volume do sólido, e calcule o volume.`,
      [
        r`Interseções: $x=2\sqrt x$ dá $x^2=4x$, ou seja, $x=0$ e $x=4$. Entre elas, $2\sqrt x\ge x$.`,
        r`Girando, cada fatia é um anel (arruela) de raio de fora $2\sqrt x$ e de dentro $x$: $V=\pi\displaystyle\int_0^4\left[(2\sqrt x)^2-x^2\right]dx$.`,
        r`$=\pi\displaystyle\int_0^4(4x-x^2)\,dx=\pi\left[2x^2-\frac{x^3}{3}\right]_0^4=\pi\left(32-\frac{64}{3}\right)$.`,
      ],
      r`$V=\pi\displaystyle\int_0^4\left(4x-x^2\right)dx=\dfrac{32\pi}{3}$`,
      {
        points: "2 pontos",
        solutionPlot: {
          alt: "A reta y = x e a curva y = 2√x, que se cruzam em (0, 0) e (4, 4); a região entre elas está pintada.",
          caption: "A região $R$, entre $x=0$ e $x=4$.",
          x: [-0.5, 5],
          y: [-0.5, 5],
          curves: [
            { f: (x) => (x >= 0 ? 2 * Math.sqrt(x) : NaN), label: "y = 2√x", color: 1 },
            { f: (x) => x, label: "y = x", color: 2 },
          ],
          area: { top: (x) => 2 * Math.sqrt(x), bottom: (x) => x, from: 0, to: 4 },
          points: [{ x: 4, y: 4, label: "(4, 4)" }],
        },
      },
    ),
  ],
};

/** Da mais recente para a mais antiga. */
export const ufrjCalculo1Exams: Exam[] = [
  p3_2025_2,
  p3_2025_1,
  p3_2024_2,
  p3_2024_1,
  p2_2025_2,
  p2_2025_1,
  p2_2024_2,
  p2_2024_1,
  p1_2025_2,
  p1_2025_1,
  p1_2024_2,
  p1_2024_1,
  p3_2023_2,
  p2_2023_2,
  p1_2023_2,
  p3_2023_1,
  p2_2023_1,
  p1_2023_1,
  p2_2022_2,
  p2_2022_1,
  pf_2022_2,
  p1_2022_2,
  pf_2019_1,
  p2_2019_1,
  p1_2019_1,
  p2_2018_2,
  p1_2018_2,
];
