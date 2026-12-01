import type { Exam, ExamQuestion } from "./types";

/**
 * P3 de 2025.2 de Cálculo I (turma de veteranos) da UFRJ. Os enunciados são os
 * da prova; as resoluções são nossas. Ainda sem o PDF oficial publicado.
 */
const r = String.raw;

const q = (
  statement: string,
  steps: string[],
  answer: string,
  extra: Partial<ExamQuestion> = {},
): ExamQuestion => ({ statement, steps, answer, ...extra });

export const p3_2025_2: Exam = {
  slug: "p3-2025-2",
  title: "P3",
  semester: "2025.2",
  details: "Cálculo 1 (Veteranos), Terceira Prova",
  questions: [
    q(
      r`Assinale a derivada da função $f(x)=\sen\!\left(e^{-x^2}\right)$:`,
      [
        r`Três funções encaixadas: $\sen(u)$, $u=e^{v}$ e $v=-x^2$. Regra da cadeia de fora para dentro.`,
        r`$f'(x)=\cos\!\left(e^{-x^2}\right)\cdot e^{-x^2}\cdot(-2x)=-2x\,e^{-x^2}\cos\!\left(e^{-x^2}\right)$.`,
        r`As outras alternativas esquecem uma das derivadas de dentro, ou trocam o cosseno por seno.`,
      ],
      r`(A) $f'(x)=-2x\,e^{-x^2}\cos\!\left(e^{-x^2}\right)$`,
      {
        options: [
          r`$f'(x)=-2x\,e^{-x^2}\cos\!\left(e^{-x^2}\right)$`,
          r`$f'(x)=e^{2x}\cos\!\left(e^{-x^2}\right)$`,
          r`$f'(x)=2x\,e^{-x^2}\sen\!\left(e^{-x^2}\right)$`,
          r`$f'(x)=-2x\cos\!\left(e^{-x^2}\right)$`,
          "Não sei",
        ],
      },
    ),
    q(
      r`Utilize aproximação linear e assinale a melhor aproximação para $\ln(2{,}2)$, sabendo que $\ln(2)\approx0{,}693$:`,
      [
        r`Linearize $\ln x$ em $x_0=2$: $L(x)=\ln2+\dfrac{1}{2}(x-2)$, porque $(\ln x)'=\dfrac1x$.`,
        r`$\ln(2{,}2)\approx0{,}693+\dfrac12\cdot0{,}2=0{,}693+0{,}1=0{,}793$.`,
        r`(O valor exato é $\approx0{,}788$: a reta tangente fica um pouco acima, porque $\ln$ é côncava.)`,
      ],
      r`(A) $0{,}793$`,
      { options: [r`$0{,}793$`, r`$0{,}780$`, r`$0{,}801$`, r`$0{,}805$`, "Não sei"] },
    ),
    q(
      r`Calcule a área entre os gráficos das funções $e^x$ e $\sqrt x$ no intervalo $[0,1]$:`,
      [
        r`Quem fica por cima? Em $[0,1]$, $e^x\ge1+x\ge\sqrt x$ (porque $1+x\ge1\ge\sqrt x$ para $x\le1$). Então $e^x$ está sempre acima.`,
        r`Área $=\displaystyle\int_0^1\left(e^x-\sqrt x\right)dx=\Big[e^x-\tfrac23x^{3/2}\Big]_0^1=\left(e-\tfrac23\right)-1$.`,
        r`$=e-\dfrac53$.`,
      ],
      r`(A) $e-\frac53$`,
      { options: [r`$e-\frac53$`, r`$e-1$`, r`$\ln2-e$`, r`$e^2-1$`, "Não sei"] },
    ),
    q(
      r`Assinale o valor de $f'(1)$, onde $f(x)$ satisfaz: $$f''(x)=12x^2+e^x,\quad f(0)=2\quad\text{e}\quad f'(0)=5.$$`,
      [
        r`Integre $f''$ uma vez: $f'(x)=4x^3+e^x+C$.`,
        r`Use $f'(0)=5$: $0+1+C=5$, então $C=4$ e $f'(x)=4x^3+e^x+4$.`,
        r`$f'(1)=4+e+4=e+8$. (O dado $f(0)=2$ só seria preciso para achar $f$.)`,
      ],
      r`(A) $e+8$`,
      { options: [r`$e+8$`, r`$e+5$`, r`$e+4$`, r`$e+2$`, "Não sei"] },
    ),
    q(
      r`Quantas das integrais impróprias abaixo possuem o valor $1$? $$\int_0^\infty e^{-x}\,dx,\qquad\int_1^\infty\frac{1}{x^2}\,dx,\qquad\int_0^1\frac1x\,dx,\qquad\int_0^1\frac{1}{\sqrt x}\,dx$$`,
      [
        r`$\displaystyle\int_0^\infty e^{-x}\,dx=\lim_{b\to\infty}\left(1-e^{-b}\right)=1$. ✓`,
        r`$\displaystyle\int_1^\infty\frac{dx}{x^2}=\lim_{b\to\infty}\left(1-\frac1b\right)=1$. ✓`,
        r`$\displaystyle\int_0^1\frac{dx}{x}=\lim_{a\to0^+}\left(-\ln a\right)=+\infty$: diverge.`,
        r`$\displaystyle\int_0^1\frac{dx}{\sqrt x}=\lim_{a\to0^+}\left(2-2\sqrt a\right)=2$: converge, mas vale $2$.`,
        r`Só as duas primeiras valem $1$.`,
      ],
      r`(A) $2$`,
      { options: [r`$2$`, r`$1$`, r`$3$`, r`$4$`, "Não sei"] },
    ),
    q(
      r`Seja $F(x)$ uma primitiva de $f(x)=\dfrac{(\ln x)^3}{x}$. Se $F(1)=1$, assinale o valor de $F(9)$:`,
      [
        r`Substituição $u=\ln x$, $du=\dfrac{dx}{x}$: $\displaystyle\int\frac{(\ln x)^3}{x}\,dx=\int u^3\,du=\frac{(\ln x)^4}{4}+C$.`,
        r`$F(1)=\frac{0}{4}+C=1$, então $C=1$.`,
        r`$F(9)=\dfrac{(\ln9)^4}{4}+1$. Como $\ln9=2\ln3$: $\dfrac{16(\ln3)^4}{4}+1=1+4(\ln3)^4$.`,
      ],
      r`(A) $1+4(\ln3)^4$`,
      {
        options: [
          r`$1+4(\ln3)^4$`,
          r`$1+(\ln3)^4$`,
          r`$\dfrac{(\ln9)^4}{4}$`,
          r`$\dfrac{(\ln9)^3}{3}+1$`,
          "Não sei",
        ],
      },
    ),
    q(
      r`Considere a função $f(x)=\sqrt{3-x^2}$. Geramos um sólido $S$ com a rotação da região sob o gráfico de $f$ no intervalo $\left[0,\sqrt3\right]$ em torno do eixo horizontal $y=0$. Assinale o volume de $S$:`,
      [
        r`Método dos discos: $V=\pi\displaystyle\int_0^{\sqrt3}f(x)^2\,dx=\pi\int_0^{\sqrt3}\left(3-x^2\right)dx$.`,
        r`$=\pi\left[3x-\dfrac{x^3}{3}\right]_0^{\sqrt3}=\pi\left(3\sqrt3-\dfrac{3\sqrt3}{3}\right)=2\sqrt3\,\pi$.`,
        r`Conferência: é meia esfera de raio $\sqrt3$, cujo volume é $\frac12\cdot\frac43\pi(\sqrt3)^3=2\sqrt3\,\pi$. ✓`,
      ],
      r`(A) $2\sqrt3\,\pi$`,
      {
        options: [r`$2\sqrt3\,\pi$`, r`$6\pi$`, r`$\dfrac{\sqrt3\,\pi}{2}$`, r`$\dfrac83\pi$`, "Não sei"],
      },
    ),
    q(
      r`Assinale o valor da seguinte integral definida: $$\int_2^3\frac{3x^2-4x+2}{x(x-1)^2}\,dx$$`,
      [
        r`Frações parciais com fator repetido: $\dfrac{3x^2-4x+2}{x(x-1)^2}=\dfrac Ax+\dfrac{B}{x-1}+\dfrac{C}{(x-1)^2}$, ou seja, $3x^2-4x+2=A(x-1)^2+Bx(x-1)+Cx$.`,
        r`Em $x=0$: $2=A$. Em $x=1$: $1=C$. Coeficiente de $x^2$: $3=A+B$, então $B=1$.`,
        r`Primitiva: $2\ln x+\ln(x-1)+\dfrac{-1}{x-1}$ (porque $\int(x-1)^{-2}dx=-(x-1)^{-1}$).`,
        r`De $2$ a $3$: $\left(2\ln3+\ln2-\frac12\right)-\left(2\ln2+0-1\right)=2\ln3-\ln2+\frac12=\ln\frac92+\frac12$.`,
      ],
      r`(A) $\ln\frac92+\frac12$`,
      {
        options: [r`$\ln\frac92+\frac12$`, r`$2\ln3-1$`, r`$3\ln2-1$`, r`$\ln9-\frac12$`, "Não sei"],
      },
    ),
    q(
      r`Assinale a integral que é igual ao valor do comprimento de arco da função $e^x$ no intervalo $[0,1]$:`,
      [
        r`Comprimento de arco: $\displaystyle\int_0^1\sqrt{1+\left(f'(x)\right)^2}\,dx=\int_0^1\sqrt{1+e^{2x}}\,dx$.`,
        r`Nenhuma alternativa tem essa forma direto: veja a substituição $s=e^x$. Então $ds=e^x\,dx=s\,dx$, ou seja, $dx=\dfrac{ds}{s}$, e os limites viram $e^0=1$ e $e^1=e$.`,
        r`$\displaystyle\int_0^1\sqrt{1+e^{2x}}\,dx=\int_1^e\frac{\sqrt{1+s^2}}{s}\,ds$.`,
      ],
      r`(A) $\displaystyle\int_1^e\frac{\sqrt{1+s^2}}{s}\,ds$`,
      {
        options: [
          r`$\displaystyle\int_1^e\frac{\sqrt{1+s^2}}{s}\,ds$`,
          r`$\displaystyle\int_1^e\frac{e^x}{1+e^{2x}}\,dx$`,
          r`$\displaystyle\int_0^e\sqrt{1+t^2}\,dt$`,
          r`$\displaystyle\int_0^e\frac{u}{1+u}\,du$`,
          "Não sei",
        ],
      },
    ),
    q(
      r`Água escoa do fundo de um reservatório a uma taxa de $$f(t)=200-4t\ \text{(litros por minuto)},\quad0\le t\le50.$$ Se, no instante $t=0$, há $5000$ litros de água no reservatório, determine quais das seguintes afirmações são verdadeiras:

(I) Entre os instantes $t=5$ e $t=10$, $850$ litros saem do reservatório.

(II) Em $t=5$, restam apenas $850$ litros no reservatório.

(III) Em $t=10$, $1800$ litros já saíram do reservatório.

(IV) Em $t=50$, o reservatório está vazio.`,
      [
        r`A quantidade que sai entre $a$ e $b$ é a integral da taxa: $\displaystyle\int_a^b(200-4t)\,dt=\Big[200t-2t^2\Big]_a^b$. Seja $S(t)=200t-2t^2$ o total que saiu até $t$.`,
        r`$S(5)=1000-50=950$, $S(10)=2000-200=1800$ e $S(50)=10\,000-5000=5000$.`,
        r`**(I) Verdadeira:** $S(10)-S(5)=1800-950=850$.`,
        r`**(II) Falsa:** em $t=5$ restam $5000-950=4050$ litros. ($850$ é o que sai entre $5$ e $10$.)`,
        r`**(III) Verdadeira:** $S(10)=1800$.`,
        r`**(IV) Verdadeira:** $S(50)=5000$, exatamente o que havia.`,
      ],
      r`(A) (I), (III) e (IV)`,
      {
        options: ["(I), (III) e (IV)", "Apenas (II)", "(I) e (III)", "(I) e (IV)", "Não sei"],
      },
    ),
    q(
      r`Deseja-se construir um tanque cilíndrico **sem tampa**, com volume $V=2\,\text{m}^3$. O material das paredes laterais custa $1$ real por $\text{m}^2$ e o material da base custa **o triplo**. Assinale o custo mínimo:`,
      [
        r`Volume: $\pi r^2h=2$, então $h=\dfrac{2}{\pi r^2}$. Sem tampa: só a lateral ($2\pi rh$) e a base ($\pi r^2$).`,
        r`Custo: $C(r)=1\cdot2\pi rh+3\cdot\pi r^2=\dfrac{4}{r}+3\pi r^2$.`,
        r`$C'(r)=-\dfrac{4}{r^2}+6\pi r=0\Rightarrow r^3=\dfrac{2}{3\pi}$. É mínimo: $C''=\frac{8}{r^3}+6\pi>0$.`,
        r`Truque para simplificar: no ótimo, $6\pi r=\frac{4}{r^2}$, ou seja, $3\pi r^2=\frac2r$. Então $C=\frac2r+\frac4r=\frac6r=6\left(\frac{3\pi}{2}\right)^{1/3}\approx10{,}06$ reais.`,
        r`(A (C) parece parecida, mas dá $\approx9{,}37$, menos que o mínimo: tem um expoente errado.)`,
      ],
      r`(A) $6\left(\frac{3\pi}{2}\right)^{1/3}$`,
      {
        options: [
          r`$6\left(\frac{3\pi}{2}\right)^{\frac13}$`,
          r`$3\pi+2\sqrt{2\pi}$`,
          r`$\left(3\pi\right)^{\frac23}\left(\frac{2}{3\pi}\right)^{\frac13}+4\left(\frac{3\pi}{2}\right)^{\frac13}$`,
          r`$3\pi\left(\frac2\pi\right)^{\frac23}+4\left(\frac2\pi\right)^{-\frac13}$`,
          "Não sei",
        ],
      },
    ),
    q(
      r`O intervalo fechado $[a,b]$ está dividido em $n$ subintervalos iguais, $[x_{i-1},x_i]$, com $a=x_0\le x_1\le\dots\le x_{n-1}\le x_n=b$, cada um de comprimento $\Delta x$. Assinale o valor de $\displaystyle\lim_{n\to\infty}\sum_{i=1}^n\sqrt{x_i}\,\Delta x$:`,
      [
        r`É a definição da integral (soma de Riemann à direita): o limite é $\displaystyle\int_a^b\sqrt x\,dx$.`,
        r`$\displaystyle\int_a^b x^{1/2}\,dx=\left[\frac23x^{3/2}\right]_a^b=\frac23\left(\sqrt{b^3}-\sqrt{a^3}\right)$.`,
      ],
      r`(A) $\frac23\left(\sqrt{b^3}-\sqrt{a^3}\right)$`,
      {
        options: [
          r`$\frac23\left(\sqrt{b^3}-\sqrt{a^3}\right)$`,
          r`$\sqrt b-\sqrt a$`,
          r`$\frac13\left(\sqrt[3]{b^2}-\sqrt{a^3}\right)$`,
          r`$\frac12\left(\sqrt{b^3}-\sqrt[3]{a^2}\right)$`,
          "Não sei",
        ],
      },
    ),
    q(
      r`A velocidade de um objeto ao longo de um eixo horizontal é dada por $$v(t)=te^{-t^2}+\frac{1}{1+t^2},\quad t\ge0,$$ e $s(t)$ é a sua posição no tempo $t$. Sabe-se que $s(0)=3$. Assinale o valor de $s(1)$:`,
      [
        r`Pelo Teorema Fundamental: $s(1)=s(0)+\displaystyle\int_0^1v(t)\,dt$.`,
        r`$\displaystyle\int_0^1te^{-t^2}\,dt$: com $u=-t^2$, $du=-2t\,dt$, a primitiva é $-\frac12e^{-t^2}$. De $0$ a $1$: $-\frac12e^{-1}+\frac12=\dfrac{1-e^{-1}}{2}$.`,
        r`$\displaystyle\int_0^1\frac{dt}{1+t^2}=\arctan1-\arctan0=\frac\pi4$.`,
        r`$s(1)=3+\dfrac{1-e^{-1}}{2}+\dfrac\pi4$.`,
      ],
      r`(A) $3+\frac{1-e^{-1}}{2}+\frac\pi4$`,
      {
        options: [
          r`$3+\frac{1-e^{-1}}{2}+\frac\pi4$`,
          r`$3+\frac{1+e^{-1}}{2}+\frac\pi4$`,
          r`$3+\frac{1-e^{-1}}{2}+\frac\pi2$`,
          r`$3+\frac12+\frac1e+\frac\pi2$`,
          "Não sei",
        ],
      },
    ),
  ],
};
