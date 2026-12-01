import type { Exam, ExamQuestion } from "./types";

/**
 * P1 de 2025.2 de Cálculo I (turma de veteranos) da UFRJ. Os enunciados são os
 * da prova; as resoluções são nossas. Ainda sem o PDF oficial publicado.
 */
const r = String.raw;

const q = (
  statement: string,
  steps: string[],
  answer: string,
  extra: Partial<ExamQuestion> = {},
): ExamQuestion => ({ statement, steps, answer, ...extra });

export const p1_2025_2: Exam = {
  slug: "p1-2025-2",
  title: "P1",
  semester: "2025.2",
  details: "Cálculo 1 (Veteranos), Primeira Prova",
  questions: [
    q(
      r`Encontre uma fórmula para a função $f$ cujo gráfico é a metade superior da circunferência $$x^2+(y-1)^2=9.$$ Qual é o domínio de $f$?`,
      [
        r`A circunferência tem centro $(0,1)$ e raio $3$. Isolando $y$: $(y-1)^2=9-x^2$, então $y-1=\pm\sqrt{9-x^2}$.`,
        r`A metade **superior** é a dos pontos com $y\ge1$, ou seja, a raiz com sinal $+$: $f(x)=1+\sqrt{9-x^2}$.`,
        r`A raiz só existe quando $9-x^2\ge0$, isto é, $x^2\le9$, ou seja, $-3\le x\le3$. Faz sentido: a circunferência vai de $x=-3$ a $x=3$.`,
      ],
      r`$f(x)=1+\sqrt{9-x^2}$, com domínio $[-3,\,3]$`,
    ),
    q(
      r`Encontre o domínio da função $$f(x)=\sqrt{\frac{x^2-4}{x^2-x-6}}.$$`,
      [
        r`Duas condições: o denominador não pode ser zero e o que está dentro da raiz tem que ser $\ge0$.`,
        r`Fatorando: $x^2-4=(x-2)(x+2)$ e $x^2-x-6=(x-3)(x+2)$. O denominador zera em $x=3$ e $x=-2$, que ficam de fora.`,
        r`Para $x\ne-2$, dá para cancelar $(x+2)$: $\dfrac{x^2-4}{x^2-x-6}=\dfrac{x-2}{x-3}$.`,
        r`Estudo do sinal de $\dfrac{x-2}{x-3}$: é positivo para $x<2$, vale $0$ em $x=2$, é negativo entre $2$ e $3$ e positivo para $x>3$. Então $\dfrac{x-2}{x-3}\ge0$ quando $x\le2$ ou $x>3$.`,
        r`Tirando o $x=-2$ (onde a expressão original é $\frac00$, não definida): $D=(-\infty,-2)\cup(-2,\,2]\cup(3,+\infty)$.`,
      ],
      r`$D=(-\infty,-2)\cup(-2,\,2]\cup(3,+\infty)$`,
    ),
    q(
      r`Determine as assíntotas horizontais e verticais da função $$f(x)=\frac{\sen^2x}{x^2(x^2-1)}.$$`,
      [
        r`O denominador zera em $x=0$, $x=1$ e $x=-1$: são os candidatos a assíntota vertical.`,
        r`**Em $x=\pm1$:** o numerador vale $\sen^2(\pm1)\ne0$ e o denominador vai a $0$, então $f$ explode. Para $x\to1^+$, $x^2-1\to0^+$ e $f\to+\infty$; para $x\to1^-$, $f\to-\infty$. Em $x=-1$ é igual, pela simetria ($f$ é par). Logo $x=1$ e $x=-1$ **são** assíntotas verticais.`,
        r`**Em $x=0$:** separando, $f(x)=\left(\dfrac{\sen x}{x}\right)^2\cdot\dfrac{1}{x^2-1}$. Pelo limite fundamental, $\dfrac{\sen x}{x}\to1$, então $f(x)\to1^2\cdot\dfrac{1}{-1}=-1$. O limite é finito: $x=0$ **não** é assíntota vertical (é só um buraco no gráfico).`,
        r`**Horizontal:** $0\le\sen^2x\le1$, então $0\le|f(x)|\le\dfrac{1}{x^2|x^2-1|}\to0$ quando $x\to\pm\infty$. Pelo Teorema do Confronto, $f(x)\to0$ nos dois lados: $y=0$ é assíntota horizontal.`,
      ],
      r`Verticais: $x=1$ e $x=-1$ ($x=0$ não é). Horizontal: $y=0$`,
    ),
    q(
      r`Considere a função definida por partes: $$f(x)=\begin{cases}x^2+2x+a, & \text{se } x<2\\ b, & \text{se } x=2\\ 4x-1, & \text{se } x>2\end{cases}$$ Determine os valores das constantes $a$ e $b$ para que $f(x)$ seja contínua em $x=2$.`,
      [
        r`Contínua em $2$ quer dizer: os limites laterais existem, são iguais, e valem $f(2)$.`,
        r`Pela esquerda: $\displaystyle\lim_{x\to2^-}(x^2+2x+a)=4+4+a=8+a$.`,
        r`Pela direita: $\displaystyle\lim_{x\to2^+}(4x-1)=8-1=7$.`,
        r`Limites iguais: $8+a=7$, então $a=-1$.`,
        r`O valor no ponto tem que ser o limite: $f(2)=b=7$.`,
      ],
      r`$a=-1$ e $b=7$`,
    ),
    q(
      r`Determine a reta que é tangente à curva $y=f(x)$ com $$f(x)=\frac{2x-1}{x-1}$$ e que passa pelo ponto $(1,\,1)$.`,
      [
        r`Cuidado: $(1,1)$ **não** está no gráfico ($f$ nem está definida em $x=1$). Então o ponto de tangência é um ponto desconhecido $(t,\,f(t))$, e a reta tangente ali tem que passar por $(1,1)$.`,
        r`Derivada pela regra do quociente: $f'(x)=\dfrac{2(x-1)-(2x-1)\cdot1}{(x-1)^2}=\dfrac{-1}{(x-1)^2}$.`,
        r`Reta tangente em $t$: $y=f(t)+f'(t)(x-t)$. Impondo que passe por $(1,1)$: $1=\dfrac{2t-1}{t-1}-\dfrac{1-t}{(t-1)^2}=\dfrac{2t-1}{t-1}+\dfrac{1}{t-1}=\dfrac{2t}{t-1}$.`,
        r`$\dfrac{2t}{t-1}=1\Rightarrow 2t=t-1\Rightarrow t=-1$.`,
        r`No ponto $t=-1$: $f(-1)=\dfrac{-3}{-2}=\dfrac32$ e $f'(-1)=-\dfrac{1}{4}$. A reta é $y=\dfrac32-\dfrac14(x+1)$, ou seja, $y=-\dfrac{x}{4}+\dfrac54$.`,
        r`Conferindo: em $x=1$, $y=-\frac14+\frac54=1$. ✓`,
      ],
      r`$y=-\dfrac{x}{4}+\dfrac{5}{4}$ (tangente no ponto $\left(-1,\tfrac32\right)$)`,
    ),
    q(
      r`Calcule as derivadas das seguintes funções:

a) $f(x)=\sqrt{1+2e^{3x}}$

b) $f(x)=\left(\dfrac{x^2+1}{x^2-1}\right)^3$`,
      [
        r`**(a)** Regra da cadeia com $f=u^{1/2}$ e $u=1+2e^{3x}$: $f'=\dfrac{1}{2\sqrt u}\cdot u'$.`,
        r`$u'=2\cdot e^{3x}\cdot3=6e^{3x}$ (cadeia de novo, na exponencial). Então $f'(x)=\dfrac{6e^{3x}}{2\sqrt{1+2e^{3x}}}=\dfrac{3e^{3x}}{\sqrt{1+2e^{3x}}}$.`,
        r`**(b)** Regra da cadeia com $f=u^3$ e $u=\dfrac{x^2+1}{x^2-1}$: $f'=3u^2\cdot u'$.`,
        r`Quociente: $u'=\dfrac{2x(x^2-1)-(x^2+1)\,2x}{(x^2-1)^2}=\dfrac{2x\,[(x^2-1)-(x^2+1)]}{(x^2-1)^2}=\dfrac{-4x}{(x^2-1)^2}$.`,
        r`Juntando: $f'(x)=3\left(\dfrac{x^2+1}{x^2-1}\right)^2\cdot\dfrac{-4x}{(x^2-1)^2}=-\dfrac{12x\,(x^2+1)^2}{(x^2-1)^4}$.`,
      ],
      r`(a) $f'(x)=\dfrac{3e^{3x}}{\sqrt{1+2e^{3x}}}$; (b) $f'(x)=-\dfrac{12x\,(x^2+1)^2}{(x^2-1)^4}$`,
    ),
  ],
};
