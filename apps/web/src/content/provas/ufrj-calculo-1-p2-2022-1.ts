import type { Exam, ExamQuestion } from "./types";

/**
 * P2 de 2022.1 de Cálculo I (turma de veteranos) da UFRJ. Os enunciados são os
 * da prova; as resoluções são nossas. Ainda sem o PDF oficial publicado.
 */
const r = String.raw;

const q = (
  statement: string,
  steps: string[],
  answer: string,
  extra: Partial<ExamQuestion> = {},
): ExamQuestion => ({ statement, steps, answer, ...extra });

export const p2_2022_1: Exam = {
  slug: "p2-2022-1",
  title: "P2",
  semester: "2022.1",
  details: "Cálculo 1 (Veteranos), Segunda Prova",
  questions: [
    q(
      r`Calcule a integral $$\int\left(5x^2+e^x\right)dx.$$`,
      [
        r`A integral da soma é a soma das integrais, e a constante $5$ sai para fora.`,
        r`$\displaystyle\int5x^2\,dx=\frac{5x^3}{3}$ (regra da potência) e $\displaystyle\int e^x\,dx=e^x$.`,
      ],
      r`$\dfrac{5x^3}{3}+e^x+C$`,
      { label: "Questão 1a" },
    ),
    q(
      r`Calcule a integral $$\int_0^{\pi/2}x\cos(2x)\,dx.$$`,
      [
        r`Produto de polinômio por trigonométrica: por partes, com $u=x$ (que some ao derivar) e $dv=\cos(2x)\,dx$. Então $du=dx$ e $v=\dfrac{\sen(2x)}{2}$.`,
        r`$\displaystyle\int_0^{\pi/2}x\cos(2x)\,dx=\left[\frac{x\sen(2x)}{2}\right]_0^{\pi/2}-\int_0^{\pi/2}\frac{\sen(2x)}{2}\,dx$.`,
        r`O primeiro termo é $0$: em $x=\frac\pi2$, $\sen\pi=0$, e em $x=0$ o $x$ zera.`,
        r`$\displaystyle\int_0^{\pi/2}\frac{\sen(2x)}{2}\,dx=\left[-\frac{\cos(2x)}{4}\right]_0^{\pi/2}=-\frac{\cos\pi}{4}+\frac{\cos0}{4}=\frac14+\frac14=\frac12$.`,
        r`Resultado: $0-\frac12=-\frac12$.`,
      ],
      r`$-\dfrac12$`,
      { label: "Questão 1b" },
    ),
    q(
      r`Calcule a integral $$\int\tan^2(\theta)\,\sec^4(\theta)\,d\theta.$$`,
      [
        r`Com potência par de secante, guarde um $\sec^2\theta$ (que é a derivada da tangente) e troque o resto por tangente: $\sec^4\theta=\sec^2\theta\cdot\sec^2\theta=\left(1+\tan^2\theta\right)\sec^2\theta$.`,
        r`Substituição $u=\tan\theta$, $du=\sec^2\theta\,d\theta$: $\displaystyle\int u^2\left(1+u^2\right)du=\int\left(u^2+u^4\right)du=\frac{u^3}{3}+\frac{u^5}{5}+C$.`,
        r`Voltando: $\dfrac{\tan^3\theta}{3}+\dfrac{\tan^5\theta}{5}+C$.`,
      ],
      r`$\dfrac{\tan^3\theta}{3}+\dfrac{\tan^5\theta}{5}+C$`,
      { label: "Questão 1c" },
    ),
    q(
      r`Calcule a integral $$\int\frac{x+11}{x^2-3x-4}\,dx.$$`,
      [
        r`Fatore o denominador: $x^2-3x-4=(x-4)(x+1)$. Frações parciais: $\dfrac{x+11}{(x-4)(x+1)}=\dfrac{A}{x-4}+\dfrac{B}{x+1}$.`,
        r`Multiplicando: $x+11=A(x+1)+B(x-4)$. Em $x=4$: $15=5A$, $A=3$. Em $x=-1$: $10=-5B$, $B=-2$.`,
        r`$\displaystyle\int\left(\frac{3}{x-4}-\frac{2}{x+1}\right)dx=3\ln|x-4|-2\ln|x+1|+C$.`,
      ],
      r`$3\ln|x-4|-2\ln|x+1|+C$`,
      { label: "Questão 1d" },
    ),
    q(
      r`Seja $R$ a região do plano limitada pelas curvas $y=2x-x^2$ e $y=x$. Seja $S$ o sólido de revolução obtido após girar $R$ em torno do eixo $x$. Calcule o volume de $S$.`,
      [
        r`Encontros: $2x-x^2=x\iff x(1-x)=0$, ou seja, $x=0$ e $x=1$. Entre eles, a parábola fica por cima (em $x=\frac12$: $\frac34>\frac12$).`,
        r`Girando em torno do eixo $x$, cada fatia é uma arruela: raio externo $2x-x^2$ e raio interno $x$.`,
        r`$V=\pi\displaystyle\int_0^1\left[(2x-x^2)^2-x^2\right]dx=\pi\int_0^1\left(4x^2-4x^3+x^4-x^2\right)dx=\pi\int_0^1\left(3x^2-4x^3+x^4\right)dx$.`,
        r`$=\pi\left[x^3-x^4+\frac{x^5}{5}\right]_0^1=\pi\left(1-1+\frac15\right)=\dfrac\pi5$.`,
      ],
      r`$V=\dfrac{\pi}{5}$`,
      {
        label: "Questão 2",
        solutionPlot: {
          alt: "A parábola y = 2x − x² e a reta y = x, que se cruzam em (0, 0) e (1, 1); a região entre elas está pintada.",
          caption: "A região $R$, entre $x=0$ e $x=1$, que gira em torno do eixo $x$.",
          x: [-0.3, 2.2],
          y: [-0.3, 1.4],
          curves: [
            { f: (x) => 2 * x - x * x, label: "y = 2x − x²", color: 1 },
            { f: (x) => x, label: "y = x", color: 2 },
          ],
          area: { top: (x) => 2 * x - x * x, bottom: (x) => x, from: 0, to: 1 },
        },
      },
    ),
    q(
      r`Seja $f$ uma função contínua em $\mathbb R$ tal que $$\int_1^4\big(2+3f(x)\big)\,dx=2\quad\text{e}\quad\int_1^2f(x)\,dx=3.$$ Determine o valor de $\displaystyle\int_2^4f(x)\,dx$.`,
      [
        r`Linearidade: $\displaystyle\int_1^4\big(2+3f\big)\,dx=\int_1^42\,dx+3\int_1^4f\,dx=6+3\int_1^4f\,dx$.`,
        r`$6+3\displaystyle\int_1^4f\,dx=2\Rightarrow\int_1^4f\,dx=-\frac43$.`,
        r`Separando o intervalo: $\displaystyle\int_1^4f=\int_1^2f+\int_2^4f$, então $\displaystyle\int_2^4f=-\frac43-3=-\frac{13}{3}$.`,
      ],
      r`$-\dfrac{13}{3}$`,
      { label: "Questão 3a" },
    ),
    q(
      r`Considere a função $$g(x)=\int_0^{2x}\cos\!\left(t^2\right)dt$$ e seja $h(x)=(x+1)\,g(x)$. Determine $h'(0)$.`,
      [
        r`Regra do produto: $h'(x)=g(x)+(x+1)\,g'(x)$, então $h'(0)=g(0)+g'(0)$.`,
        r`$g(0)=\displaystyle\int_0^0\cos(t^2)\,dt=0$ (intervalo de tamanho zero).`,
        r`Teorema Fundamental com regra da cadeia: $g'(x)=\cos\!\big((2x)^2\big)\cdot2=2\cos(4x^2)$, então $g'(0)=2$.`,
        r`$h'(0)=0+2=2$.`,
      ],
      r`$h'(0)=2$`,
      { label: "Questão 3b" },
    ),
    q(
      r`Considere uma reta vertical que intercepta os gráficos $y=16x^2$ e $y=-1/x^2$ nos pontos $P$ e $Q$, respectivamente. Sabendo que o comprimento $L$ do segmento $\overline{PQ}$ é o menor possível, determine o valor de $L$.`,
      [
        r`A reta é $x=a$, com $a\ne0$. Então $P=(a,\,16a^2)$ e $Q=\left(a,\,-\frac{1}{a^2}\right)$. Como $P$ está acima e $Q$ abaixo do eixo, $L=16a^2+\dfrac{1}{a^2}$.`,
        r`Só depende de $a^2$. Com $u=a^2>0$: $L(u)=16u+\dfrac1u$, e $L'(u)=16-\dfrac{1}{u^2}=0\Rightarrow u^2=\dfrac1{16}\Rightarrow u=\dfrac14$.`,
        r`É mínimo: $L''(u)=\dfrac{2}{u^3}>0$. (E $L\to\infty$ quando $u\to0^+$ ou $u\to\infty$.)`,
        r`Com $u=\frac14$ (ou seja, $a=\pm\frac12$): $L=16\cdot\frac14+4=4+4=8$.`,
      ],
      r`$L=8$, nas retas $x=\pm\frac12$`,
      { label: "Questão 4" },
    ),
  ],
};
