import type { Exam, ExamQuestion } from "./types";

/**
 * P2 de 2022.2 de Cálculo I (turma de veteranos) da UFRJ. Os enunciados são os
 * da prova; as resoluções são nossas. Ainda sem o PDF oficial publicado.
 */
const r = String.raw;

const q = (
  statement: string,
  steps: string[],
  answer: string,
  extra: Partial<ExamQuestion> = {},
): ExamQuestion => ({ statement, steps, answer, ...extra });

const third = Math.PI / 3;

export const p2_2022_2: Exam = {
  slug: "p2-2022-2",
  title: "P2",
  semester: "2022.2",
  details: "Cálculo 1 (Veteranos), Segunda Prova",
  questions: [
    q(
      r`A integral definida $\displaystyle\int_2^5\frac{1}{\sqrt{x^3+1}}\,dx$ é representada pelo limite:`,
      [
        r`Soma de Riemann à direita em $[a,b]$ com $n$ pedaços: $\displaystyle\int_a^bf(x)\,dx=\lim_{n\to\infty}\sum_{i=1}^n f(x_i)\,\Delta x$, com $\Delta x=\dfrac{b-a}{n}$ e $x_i=a+i\,\Delta x$.`,
        r`Aqui $a=2$, $b=5$: $\Delta x=\dfrac3n$ e $x_i=2+\dfrac{3i}{n}$.`,
        r`Então a soma é $\displaystyle\frac3n\sum_{i=1}^n\frac{1}{\sqrt{\left(2+\frac{3i}{n}\right)^3+1}}$. As outras alternativas erram o $\Delta x$ (a largura tem que ser $\frac3n$, não $\frac1n$ nem $\frac{3}{n^2}$) ou o ponto $x_i$.`,
      ],
      r`(B) $\displaystyle\lim_{n\to+\infty}\frac3n\sum_{i=1}^n\frac{1}{\sqrt{\left(2+\frac{3i}{n}\right)^3+1}}$`,
      {
        label: "Questão 1.1",
        options: [
          r`$\displaystyle\lim_{n\to+\infty}\frac1n\sum_{i=1}^n\frac{1}{\sqrt{\left(2+\frac{i}{n}\right)^3+1}}$`,
          r`$\displaystyle\lim_{n\to+\infty}\frac3n\sum_{i=1}^n\frac{1}{\sqrt{\left(2+\frac{3i}{n}\right)^3+1}}$`,
          r`$\displaystyle\lim_{n\to+\infty}\frac{2}{n^2}\sum_{i=1}^n\frac{1}{\sqrt{\left(2+\frac{2i}{n}\right)^3+1}}$`,
          r`$\displaystyle\lim_{n\to+\infty}\frac{3}{n^2}\sum_{i=1}^n\frac{1}{\sqrt{\left(2+\frac{3i}{n}\right)^3+1}}$`,
        ],
      },
    ),
    q(
      r`Seja $f(x)=\displaystyle\int_0^{\sen x}e^{1-t^2}\,dt$, $x\in\mathbb R$. A derivada de $f$ é dada por:`,
      [
        r`Teorema Fundamental do Cálculo com regra da cadeia: se $f(x)=\displaystyle\int_0^{u(x)}h(t)\,dt$, então $f'(x)=h(u(x))\cdot u'(x)$.`,
        r`Aqui $h(t)=e^{1-t^2}$ e $u(x)=\sen x$: $f'(x)=e^{1-\sen^2x}\cdot\cos x$.`,
        r`Como $1-\sen^2x=\cos^2x$: $f'(x)=\cos x\,e^{\cos^2x}$.`,
      ],
      r`(C) $f'(x)=\cos x\,e^{\cos^2x}$`,
      {
        label: "Questão 1.2",
        options: [
          r`$f'(x)=\sen x\,e^{\cos^2x}$`,
          r`$f'(x)=e^{\cos^2x}$`,
          r`$f'(x)=\cos x\,e^{\cos^2x}$`,
          r`$f'(x)=-\cos x\,e^{1-\sen^2x}$`,
        ],
      },
    ),
    q(
      r`Seja $R$ a região finita do plano delimitada pelas curvas $y=\sqrt x$, $y=0$ e $x+2y=8$. A área dessa região é representada pela expressão integral:`,
      [
        r`Encontros: $\sqrt x$ e a reta se cruzam quando $x+2\sqrt x=8$. Com $u=\sqrt x$: $u^2+2u-8=0$, $u=2$, ou seja, o ponto $(4,\,2)$. A reta corta $y=0$ em $x=8$.`,
        r`Integrando em $y$ (de $0$ a $2$), cada faixa horizontal vai da curva $x=y^2$ (à esquerda) até a reta $x=8-2y$ (à direita).`,
        r`Área $=\displaystyle\int_0^2\big[(8-2y)-y^2\big]\,dy=\int_0^2\left(8-2y-y^2\right)dy$.`,
        r`(Em $x$ também daria, mas seriam duas integrais **somadas**: $\int_0^4\sqrt x\,dx+\int_4^8\left(4-\frac x2\right)dx$. A alternativa (B) subtrai, e (A) usa a reta desde $x=0$.)`,
      ],
      r`(D) $\displaystyle\int_0^2\left(8-2y-y^2\right)dy$`,
      {
        label: "Questão 1.3",
        options: [
          r`$\displaystyle\int_0^8\left(\sqrt x+4-\frac x2\right)dx$`,
          r`$\displaystyle\int_0^4\sqrt x\,dx-\int_4^8\left(4-\frac x2\right)dx$`,
          r`$\displaystyle\int_0^2\left(y^2+2y-8\right)dy$`,
          r`$\displaystyle\int_0^2\left(8-2y-y^2\right)dy$`,
        ],
        solutionPlot: {
          alt: "A curva y = √x, a reta x + 2y = 8 e o eixo x; a região entre elas, de x = 0 a x = 8, está pintada, com o encontro das curvas em (4, 2).",
          caption: "A região $R$: a curva e a reta se encontram em $(4,\\,2)$.",
          x: [-0.5, 9],
          y: [-0.5, 3],
          curves: [
            { f: (x) => (x >= 0 ? Math.sqrt(x) : NaN), label: "y = √x", color: 1 },
            { f: (x) => 4 - x / 2, label: "x + 2y = 8", color: 2 },
          ],
          area: { top: (x) => Math.min(Math.sqrt(x), 4 - x / 2), bottom: () => 0, from: 0, to: 8 },
          points: [{ x: 4, y: 2, label: "(4, 2)" }],
        },
      },
    ),
    q(
      r`Seja $F(x)$ uma função tal que $F(4)=\ln(20)$ e $F'(x)=\dfrac{3x-1}{x^2-2x-3}$, $x>3$. Determine o valor de $F(7)$.`,
      [
        r`Pelo Teorema Fundamental: $F(7)=F(4)+\displaystyle\int_4^7F'(x)\,dx$.`,
        r`Frações parciais: $x^2-2x-3=(x-3)(x+1)$ e $\dfrac{3x-1}{(x-3)(x+1)}=\dfrac{A}{x-3}+\dfrac{B}{x+1}$. Em $x=3$: $A=\frac{8}{4}=2$. Em $x=-1$: $B=\frac{-4}{-4}=1$.`,
        r`$\displaystyle\int_4^7\left(\frac{2}{x-3}+\frac{1}{x+1}\right)dx=\Big[2\ln(x-3)+\ln(x+1)\Big]_4^7=(2\ln4+\ln8)-(2\ln1+\ln5)=\ln\frac{16\cdot8}{5}=\ln\frac{128}{5}$.`,
        r`$F(7)=\ln20+\ln\dfrac{128}{5}=\ln\dfrac{20\cdot128}{5}=\ln512=9\ln2$.`,
      ],
      r`$F(7)=\ln512=9\ln2$`,
      { label: "Questão 1.4" },
    ),
    q(
      r`Dada a integral $I=\displaystyle\int_0^1x^{10}e^x\,dx$, assinale a afirmação verdadeira:`,
      [
        r`Compare os integrandos em $(0,1)$, onde $0<x<1$ e $1<e^x<e$. Se um integrando é menor que o outro em todo o intervalo, a integral também é.`,
        r`**(A) Verdadeira:** em $(0,1)$, $x^{10}<x^9$ (multiplicar por $x<1$ diminui), então $x^{10}e^x<x^9e^x$ e $I<\int_0^1x^9e^x\,dx$.`,
        r`**(B) Falsa:** $x^{10}<1$, então $x^{10}e^x<e^x$ e $I$ é **menor**.`,
        r`**(C) Falsa:** $e^x>1$, então $x^{10}e^x>x^{10}$ e $I$ é **maior** que $\int_0^1x^{10}\,dx$.`,
        r`**(D) Falsa:** $x^{11}<x^{10}$, então $\int_0^1x^{11}e^x\,dx<I$.`,
      ],
      r`(A) $I<\displaystyle\int_0^1x^9e^x\,dx$`,
      {
        label: "Questão 1.5",
        options: [
          r`$I<\displaystyle\int_0^1x^9e^x\,dx$`,
          r`$I>\displaystyle\int_0^1e^x\,dx$`,
          r`$I<\displaystyle\int_0^1x^{10}\,dx$`,
          r`$I<\displaystyle\int_0^1x^{11}e^x\,dx$`,
        ],
      },
    ),
    q(
      r`O custo de produção semanal de $q$ celulares, por parte de uma empresa, é dado pela expressão $$C(q)=q\left(q^2-40q+700\right).$$ Sabendo que o preço de venda é de $1000$ reais por unidade, determine a quantidade de celulares que **maximiza o lucro** da empresa e o correspondente valor do **lucro máximo**.

Observação: lembramos que o lucro total é dado pela expressão $L(q)=R(q)-C(q)$, onde $R(q)$ é o rendimento das vendas.`,
      [
        r`Rendimento: $R(q)=1000q$. Lucro: $L(q)=1000q-\left(q^3-40q^2+700q\right)=-q^3+40q^2+300q$, para $q\ge0$.`,
        r`$L'(q)=-3q^2+80q+300=0\iff3q^2-80q-300=0\iff q=\dfrac{80\pm\sqrt{6400+3600}}{6}=\dfrac{80\pm100}{6}$. Só a raiz positiva serve: $q=30$.`,
        r`$L''(q)=-6q+80$, e $L''(30)=-100<0$: é máximo. (E $L'>0$ antes de $30$ e $L'<0$ depois, então é o máximo global em $q\ge0$.)`,
        r`$L(30)=-27\,000+36\,000+9\,000=18\,000$.`,
      ],
      r`$30$ celulares por semana, com lucro máximo de $18\,000$ reais`,
      { label: "Questão 2" },
    ),
    q(
      r`Calcule a integral indefinida $$\int\frac{e^x}{e^{2x}+2e^x+2}\,dx.$$`,
      [
        r`Substituição $u=e^x$, $du=e^x\,dx$: fica $\displaystyle\int\frac{du}{u^2+2u+2}$.`,
        r`Completando o quadrado: $u^2+2u+2=(u+1)^2+1$.`,
        r`$\displaystyle\int\frac{du}{(u+1)^2+1}=\arctan(u+1)+C$.`,
        r`Voltando para $x$: $\arctan\!\left(e^x+1\right)+C$.`,
      ],
      r`$\arctan\!\left(e^x+1\right)+C$`,
      { label: "Questão 3a" },
    ),
    q(
      r`Calcule a integral indefinida $$\int x^2\ln(3x)\,dx.$$`,
      [
        r`Por partes, derivando o log: $u=\ln(3x)$, $dv=x^2\,dx$. Então $du=\dfrac{3}{3x}\,dx=\dfrac{dx}{x}$ e $v=\dfrac{x^3}{3}$.`,
        r`$\displaystyle\int x^2\ln(3x)\,dx=\frac{x^3}{3}\ln(3x)-\int\frac{x^3}{3}\cdot\frac1x\,dx=\frac{x^3}{3}\ln(3x)-\int\frac{x^2}{3}\,dx$.`,
        r`$=\dfrac{x^3}{3}\ln(3x)-\dfrac{x^3}{9}+C$.`,
      ],
      r`$\dfrac{x^3}{3}\ln(3x)-\dfrac{x^3}{9}+C$`,
      { label: "Questão 3b" },
    ),
    q(
      r`Seja $R$ a região do plano delimitada pelas curvas $y=\tan x$, $x=\dfrac\pi3$ e $y=0$. Determine o volume do sólido $S$ de revolução obtido da rotação de $R$ em torno da reta $y=2$.`,
      [
        r`A região vai de $x=0$ (onde $\tan x=0$) até $x=\frac\pi3$, entre $y=0$ e $y=\tan x$. Como $\tan\frac\pi3=\sqrt3<2$, ela fica toda abaixo do eixo de rotação.`,
        r`Método das arruelas: girando em torno de $y=2$, o raio externo é a distância até $y=0$, que é $2$; o interno é a distância até a curva, $2-\tan x$.`,
        r`$V=\pi\displaystyle\int_0^{\pi/3}\left[2^2-(2-\tan x)^2\right]dx=\pi\int_0^{\pi/3}\left(4\tan x-\tan^2x\right)dx$.`,
        r`Use $\tan^2x=\sec^2x-1$ e $\int\tan x\,dx=-\ln|\cos x|$: a primitiva é $-4\ln|\cos x|-\tan x+x$.`,
        r`$V=\pi\Big[-4\ln\cos x-\tan x+x\Big]_0^{\pi/3}=\pi\left(-4\ln\tfrac12-\sqrt3+\tfrac\pi3\right)=\pi\left(4\ln2-\sqrt3+\dfrac\pi3\right)\approx6{,}56$.`,
      ],
      r`$V=\pi\left(4\ln2-\sqrt3+\dfrac\pi3\right)$`,
      {
        label: "Questão 4",
        solutionPlot: {
          alt: "A curva y = tan x de 0 a π/3 e a região entre ela e o eixo x pintada; a reta y = 2, eixo da rotação, tracejada acima.",
          caption: "A região $R$ e o eixo de rotação $y=2$ (tracejado).",
          x: [-0.2, 1.4],
          y: [-0.3, 2.4],
          curves: [{ f: (x) => (x >= 0 && x <= third ? Math.tan(x) : NaN), label: "y = tan x", color: 1 }],
          area: { top: Math.tan, bottom: () => 0, from: 0, to: third },
          guides: [{ y: 2 }, { x: third }],
          hideLegend: true,
        },
      },
    ),
    q(
      r`Determine o valor de $\alpha>0$ tal que $$\int_0^{+\infty}\left(e^{-\alpha x}-\frac{\alpha}{1+x^2}\right)dx=0.$$`,
      [
        r`As duas parcelas convergem separadamente (para $\alpha>0$), então dá para separar a integral.`,
        r`$\displaystyle\int_0^{+\infty}e^{-\alpha x}\,dx=\lim_{b\to\infty}\left[-\frac{e^{-\alpha x}}{\alpha}\right]_0^b=\frac1\alpha$.`,
        r`$\displaystyle\int_0^{+\infty}\frac{\alpha}{1+x^2}\,dx=\alpha\lim_{b\to\infty}\arctan b=\alpha\cdot\frac\pi2$.`,
        r`Igualando: $\dfrac1\alpha=\dfrac{\alpha\pi}{2}\Rightarrow\alpha^2=\dfrac2\pi\Rightarrow\alpha=\sqrt{\dfrac2\pi}$ (a raiz positiva).`,
      ],
      r`$\alpha=\sqrt{\dfrac{2}{\pi}}$`,
      { label: "Questão 5" },
    ),
  ],
};
