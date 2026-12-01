import type { Exam, ExamQuestion } from "./types";

/**
 * P2 de 2025.1 de Cálculo I (turma de veteranos) da UFRJ. Os enunciados são os
 * da prova; as resoluções são nossas. Ainda sem o PDF oficial publicado.
 */
const r = String.raw;

const q = (
  statement: string,
  steps: string[],
  answer: string,
  extra: Partial<ExamQuestion> = {},
): ExamQuestion => ({ statement, steps, answer, ...extra });

/** f(x) = (x² − 1)/(x² + 4), da questão 2 */
const f2 = (x: number) => (x * x - 1) / (x * x + 4);
const inflection = 2 / Math.sqrt(3);

export const p2_2025_1: Exam = {
  slug: "p2-2025-1",
  title: "P2",
  semester: "2025.1",
  details: "Cálculo 1 (Veteranos), Segunda Prova",
  questions: [
    q(
      r`Calcule o limite abaixo e explique o seu raciocínio. $$\lim_{x\to+\infty}\frac{(\ln x)^2-3}{2x}$$`,
      [
        r`Quando $x\to+\infty$, o numerador e o denominador vão a $+\infty$: indeterminação $\dfrac\infty\infty$. Dá para usar L'Hôpital.`,
        r`Derivando em cima e embaixo: $\dfrac{2\ln x\cdot\frac1x}{2}=\dfrac{\ln x}{x}$. Ainda $\dfrac\infty\infty$.`,
        r`L'Hôpital de novo: $\dfrac{1/x}{1}=\dfrac1x\to0$.`,
        r`Intuição: qualquer potência de $\ln x$ cresce mais devagar que $x$.`,
      ],
      r`$0$`,
      { label: "Questão 1a" },
    ),
    q(
      r`Calcule o limite abaixo e explique o seu raciocínio. $$\lim_{x\to0^+}\big(1+\sen(5x)\big)^{\frac2x}$$`,
      [
        r`A base vai a $1$ e o expoente a $+\infty$: indeterminação $1^\infty$. Escreva com exponencial: $\big(1+\sen5x\big)^{2/x}=e^{\frac{2\ln(1+\sen5x)}{x}}$.`,
        r`O expoente é $\dfrac00$. Por L'Hôpital: $\dfrac{2\cdot\frac{5\cos5x}{1+\sen5x}}{1}\to\dfrac{2\cdot5\cdot1}{1+0}=10$.`,
        r`(Ou pelas aproximações: perto de $0$, $\ln(1+u)\approx u$ e $\sen5x\approx5x$, então o expoente é $\approx\frac{2\cdot5x}{x}=10$.)`,
        r`Logo o limite é $e^{10}$.`,
      ],
      r`$e^{10}$`,
      { label: "Questão 1b" },
    ),
    q(
      r`Considere o gráfico da função $f(x)=\dfrac{x^2-1}{x^2+4}$.

(a) Descreva o domínio da função e encontre as interseções de $f$ com os eixos coordenados.

(b) Encontre as assíntotas horizontais e verticais, caso existam.

(c) Determine os intervalos de crescimento e decrescimento de $f$.

(d) Determine os pontos de inflexão e os intervalos de concavidade para cima e para baixo de $f$.

(e) Encontre os pontos de máximo e mínimo locais de $f$, caso existam.

(f) Use as informações acima para fazer um esboço do gráfico de $f$.`,
      [
        r`**(a)** $x^2+4>0$ sempre, então o domínio é $\mathbb R$. Eixo $y$: $f(0)=-\frac14$, ponto $\left(0,-\frac14\right)$. Eixo $x$: $x^2-1=0$, pontos $(-1,0)$ e $(1,0)$.`,
        r`**(b)** O denominador nunca zera: **não há assíntota vertical**. Quando $x\to\pm\infty$, $f(x)\to\dfrac{1}{1}=1$ (razão dos coeficientes de $x^2$): **assíntota horizontal $y=1$**, dos dois lados.`,
        r`**(c)** Fica mais fácil escrevendo $f(x)=1-\dfrac{5}{x^2+4}$. Então $f'(x)=\dfrac{10x}{(x^2+4)^2}$, com o sinal de $x$: $f$ é **decrescente** em $(-\infty,0]$ e **crescente** em $[0,+\infty)$.`,
        r`**(d)** Derivando $f'(x)=10x\,(x^2+4)^{-2}$ pela regra do produto: $f''(x)=\dfrac{10\,(x^2+4)-40x^2}{(x^2+4)^3}=\dfrac{10\,(4-3x^2)}{(x^2+4)^3}$. Zera em $x=\pm\dfrac{2}{\sqrt3}$.`,
        r`$f''>0$ entre as raízes: **côncava para cima** em $\left(-\frac{2}{\sqrt3},\frac{2}{\sqrt3}\right)$ e **para baixo** fora. **Inflexões** em $\left(\pm\frac{2}{\sqrt3},\,\frac1{16}\right)$, porque com $x^2=\frac43$: $f=\dfrac{\frac43-1}{\frac43+4}=\dfrac{1/3}{16/3}=\dfrac1{16}$.`,
        r`**(e)** Em $x=0$, $f$ passa de decrescente para crescente: **mínimo local** (e global) em $\left(0,-\frac14\right)$. Não há máximo: a função sobe para $1$ sem nunca chegar.`,
        r`**(f)** O gráfico é simétrico em relação ao eixo $y$ ($f$ é par). Tem a forma de um vale: mínimo em $\left(0,-\frac14\right)$, corta o eixo em $\pm1$, muda de concavidade em $x\approx\pm1{,}15$ e se aproxima de $y=1$ pelos dois lados, sempre por baixo.`,
      ],
      r`(a) domínio $\mathbb R$; interseções $\left(0,-\frac14\right)$, $(\pm1,0)$; (b) só a horizontal $y=1$; (c) decrescente em $(-\infty,0]$, crescente em $[0,\infty)$; (d) côncava para cima em $\left(-\frac2{\sqrt3},\frac2{\sqrt3}\right)$, para baixo fora, inflexões em $\left(\pm\frac2{\sqrt3},\frac1{16}\right)$; (e) mínimo local $\left(0,-\frac14\right)$, sem máximo`,
      {
        label: "Questão 2",
        solutionPlot: {
          alt: "Gráfico de f(x) = (x² − 1)/(x² + 4): um vale simétrico com mínimo em (0, −1/4), cortando o eixo x em −1 e 1, e se aproximando da reta y = 1 pelos dois lados.",
          caption: "Esboço de $f(x)=\\dfrac{x^2-1}{x^2+4}$, com a assíntota $y=1$ tracejada.",
          x: [-7, 7],
          y: [-0.6, 1.3],
          curves: [{ f: f2, label: "f(x)", color: 1 }],
          guides: [{ y: 1 }],
          points: [
            { x: 0, y: -0.25, label: "mín" },
            { x: -1, y: 0 },
            { x: 1, y: 0 },
            { x: -inflection, y: f2(inflection), label: "inflexão" },
            { x: inflection, y: f2(inflection), label: "inflexão" },
          ],
          hideLegend: true,
        },
      },
    ),
    q(
      r`Determine quais são os pontos da curva $y=f(x)=1+40x^3-3x^5$ que possuem reta tangente com maior inclinação.`,
      [
        r`A inclinação da tangente em cada ponto é $m(x)=f'(x)=120x^2-15x^4$. Queremos o **máximo** de $m$.`,
        r`$m'(x)=240x-60x^3=60x\,(4-x^2)$, que zera em $x=0$ e $x=\pm2$.`,
        r`$m(0)=0$ e $m(\pm2)=120\cdot4-15\cdot16=480-240=240$. Como $m(x)\to-\infty$ quando $|x|\to\infty$ (domina o $-15x^4$), o maior valor é $240$, em $x=\pm2$.`,
        r`Os pontos da curva: $f(2)=1+320-96=225$ e $f(-2)=1-320+96=-223$.`,
      ],
      r`$(2,\,225)$ e $(-2,\,-223)$, com inclinação $240$`,
      { label: "Questão 3" },
    ),
    q(
      r`A altura de um triângulo cresce a uma taxa de $1\,\text{cm/min}$, enquanto a área do triângulo cresce a uma taxa de $2\,\text{cm}^2/\text{min}$. A que taxa varia a base do triângulo quando a altura é $10\,\text{cm}$ e a área, $100\,\text{cm}^2$?`,
      [
        r`Com base $b$ e altura $h$: $A=\dfrac{bh}{2}$. Sabemos $\dfrac{dh}{dt}=1$ e $\dfrac{dA}{dt}=2$; queremos $\dfrac{db}{dt}$.`,
        r`No instante pedido: $100=\dfrac{b\cdot10}{2}$, então $b=20\,\text{cm}$.`,
        r`Derivando $A$ pela regra do produto: $\dfrac{dA}{dt}=\dfrac12\left(\dfrac{db}{dt}\,h+b\,\dfrac{dh}{dt}\right)$.`,
        r`$2=\dfrac12\left(10\,\dfrac{db}{dt}+20\cdot1\right)\Rightarrow4=10\,\dfrac{db}{dt}+20\Rightarrow\dfrac{db}{dt}=-1{,}6\,\text{cm/min}$.`,
        r`O sinal negativo quer dizer que a base está **diminuindo**: a altura cresce rápido demais para a área crescer só $2\,\text{cm}^2/\text{min}$.`,
      ],
      r`A base diminui a $1{,}6\ \text{cm/min}$ ($\frac{db}{dt}=-1{,}6$)`,
      { label: "Questão 4" },
    ),
  ],
};
