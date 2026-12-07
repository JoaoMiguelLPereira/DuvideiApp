import type { Lesson, LessonExercise } from "./types";

/**
 * Exercícios a mais para os blocos que tinham menos de 20 questões. Entram no
 * fim de cada nível, então a posição dos que já existiam (e as explicações
 * presas a ela) não muda.
 */
const r = String.raw;

type Extra = [LessonExercise[], LessonExercise[], LessonExercise[], LessonExercise[]];

/** Junta os extras no fim de cada nível da aula. */
export function withExtras(lesson: Lesson, extra: Extra): Lesson {
  return {
    ...lesson,
    exercises: lesson.exercises.map((group, level) => [
      ...group,
      ...extra[level],
    ]) as Lesson["exercises"],
  };
}

// ---------------------------------------------------------------------------
// Cálculo 1: limites
// ---------------------------------------------------------------------------

export const LIMITES_EXTRAS: Extra = [
  [
    {
      statement: r`Calcule $\displaystyle\lim_{x\to 2}\frac{x^2-4}{x^2-3x+2}$.`,
      hint: r`Em $x=2$ dá $\frac00$: fatore em cima e embaixo.`,
      steps: [
        r`$x^2-4=(x-2)(x+2)$ e $x^2-3x+2=(x-1)(x-2)$.`,
        r`Cortando $(x-2)$: $\dfrac{x+2}{x-1}$, que em $x=2$ vale $\dfrac41$.`,
      ],
      answer: r`$4$`,
      takeaway: r`Deu $\frac00$ com polinômios? A raiz zera os dois: fatore e corte o fator comum.`,
    },
    {
      statement: r`Calcule $\displaystyle\lim_{x\to 0}\frac{\sen 3x}{x}$.`,
      hint: r`Multiplique e divida por $3$ para aparecer o limite fundamental.`,
      steps: [
        r`$\dfrac{\sen 3x}{x}=3\cdot\dfrac{\sen 3x}{3x}$.`,
        r`Com $u=3x\to0$, $\dfrac{\sen u}{u}\to1$.`,
      ],
      answer: r`$3$`,
      takeaway: r`$\dfrac{\sen(ax)}{x}\to a$: ajuste o denominador para ficar igual ao argumento do seno.`,
    },
  ],
  [
    {
      statement: r`Calcule $\displaystyle\lim_{x\to 1}\frac{x^3-1}{x^2-1}$.`,
      hint: r`Use $a^3-b^3=(a-b)(a^2+ab+b^2)$.`,
      steps: [
        r`$\dfrac{(x-1)(x^2+x+1)}{(x-1)(x+1)}=\dfrac{x^2+x+1}{x+1}$.`,
        r`Em $x=1$: $\dfrac{3}{2}$.`,
      ],
      answer: r`$\dfrac32$`,
      takeaway: r`Diferença de cubos é a fatoração que mais aparece em limite de prova.`,
    },
    {
      statement: r`Calcule $\displaystyle\lim_{x\to+\infty}\left(\sqrt{x^2+4x}-x\right)$.`,
      hint: r`É $\infty-\infty$: multiplique pelo conjugado $\sqrt{x^2+4x}+x$.`,
      steps: [
        r`$\dfrac{(x^2+4x)-x^2}{\sqrt{x^2+4x}+x}=\dfrac{4x}{\sqrt{x^2+4x}+x}$.`,
        r`Dividindo por $x$ (com $x>0$): $\dfrac{4}{\sqrt{1+\frac4x}+1}\to\dfrac{4}{2}$.`,
      ],
      answer: r`$2$`,
      takeaway: r`Raiz menos algo indo para o infinito: conjugado primeiro, depois divide pela maior potência.`,
    },
  ],
  [
    {
      statement: r`Calcule $\displaystyle\lim_{x\to 0}\frac{\tg x-\sen x}{x^3}$.`,
      hint: r`Coloque $\sen x$ em evidência e use $\dfrac{1-\cos x}{x^2}\to\dfrac12$.`,
      steps: [
        r`$\tg x-\sen x=\dfrac{\sen x}{\cos x}-\sen x=\dfrac{\sen x\,(1-\cos x)}{\cos x}$.`,
        r`Então $\dfrac{\tg x-\sen x}{x^3}=\dfrac{\sen x}{x}\cdot\dfrac{1-\cos x}{x^2}\cdot\dfrac{1}{\cos x}$.`,
        r`Os três fatores vão para $1$, $\dfrac12$ e $1$.`,
      ],
      answer: r`$\dfrac12$`,
      pitfalls: [
        r`Separar em $\dfrac{\tg x}{x^3}-\dfrac{\sen x}{x^3}$: cada parte vai para o infinito e não dá para concluir nada.`,
      ],
      takeaway: r`Diferença de funções trigonométricas: junte numa fração só e procure os limites fundamentais.`,
    },
    {
      statement: r`Calcule os limites laterais de $f(x)=\dfrac{x-5}{x-3}$ em $x=3$. O que eles dizem sobre o gráfico?`,
      hint: r`Perto de $3$ o numerador fica perto de $-2$. Olhe o sinal do denominador de cada lado.`,
      steps: [
        r`Quando $x\to3^+$, $x-3\to0^+$ e o numerador $\to-2$: a fração vai para $-\infty$.`,
        r`Quando $x\to3^-$, $x-3\to0^-$: $\dfrac{-2}{0^-}\to+\infty$.`,
        r`Os laterais são infinitos, então $x=3$ é assíntota vertical.`,
      ],
      answer: r`$\displaystyle\lim_{x\to3^+}f=-\infty$, $\displaystyle\lim_{x\to3^-}f=+\infty$; assíntota vertical $x=3$`,
      takeaway: r`Número diferente de zero sobre algo indo a zero: o limite é infinito, e o sinal decide se é $+$ ou $-$.`,
    },
  ],
  [
    {
      statement: r`Ache $k$ para que $\displaystyle\lim_{x\to 1}\frac{\sqrt{x+k}-3}{x-1}$ exista (seja um número) e calcule o limite.`,
      hint: r`O denominador vai a zero. Para o limite ser finito, o numerador também precisa ir a zero.`,
      steps: [
        r`Em $x=1$ o numerador vale $\sqrt{1+k}-3$. Para dar $\frac00$: $\sqrt{1+k}=3$, logo $k=8$.`,
        r`Com $k=8$, pelo conjugado: $\dfrac{(x+8)-9}{(x-1)(\sqrt{x+8}+3)}=\dfrac{1}{\sqrt{x+8}+3}$.`,
        r`Em $x=1$: $\dfrac{1}{3+3}$.`,
      ],
      answer: r`$k=8$ e o limite vale $\dfrac16$`,
      takeaway: r`"Ache a constante para o limite existir": force o $\frac00$ primeiro, depois calcule.`,
    },
  ],
];

// ---------------------------------------------------------------------------
// Cálculo 3: integrais duplas
// ---------------------------------------------------------------------------

export const INTRO_DUPLAS_EXTRAS: Extra = [
  [],
  [
    {
      statement: r`Calcule $\displaystyle\iint_R(x^2+3y^2)\,dA$ em $R=[0,2]\times[-1,1]$.`,
      hint: r`Separe em duas integrais; em cada uma, uma variável é constante.`,
      steps: [
        r`$\displaystyle\int_0^2\!\!\int_{-1}^1x^2\,dy\,dx=\int_0^2 2x^2\,dx=\frac{16}3$.`,
        r`$\displaystyle\int_0^2\!\!\int_{-1}^13y^2\,dy\,dx=\int_0^2 2\,dx=4$.`,
        r`Somando: $\dfrac{16}3+4$.`,
      ],
      answer: r`$\dfrac{28}3$`,
      takeaway: r`Em retângulo, a integral de uma soma é a soma das integrais, e cada pedaço sai fácil.`,
    },
  ],
  [
    {
      statement: r`Calcule $\displaystyle\iint_Rx\cos(xy)\,dA$ em $R=[0,1]\times[0,\pi]$.`,
      hint: r`Integre primeiro em $y$: o $x$ na frente é exatamente o que a primitiva pede.`,
      steps: [
        r`$\displaystyle\int_0^\pi x\cos(xy)\,dy=\Big[\sen(xy)\Big]_0^\pi=\sen(\pi x)$.`,
        r`$\displaystyle\int_0^1\sen(\pi x)\,dx=\Big[-\frac{\cos(\pi x)}{\pi}\Big]_0^1=\frac{2}{\pi}$.`,
      ],
      answer: r`$\dfrac2\pi$`,
      pitfalls: [r`Começar por $x$: aparece uma integração por partes desnecessária.`],
      takeaway: r`Fubini deixa escolher a ordem: comece pela variável que tem a primitiva mais simples.`,
    },
  ],
  [
    {
      statement: r`Ache o volume do sólido abaixo de $z=4-x^2-y^2$ e acima do quadrado $[-1,1]\times[-1,1]$. Qual é o valor médio de $f=4-x^2-y^2$ nesse quadrado?`,
      hint: r`Volume é $\iint f\,dA$. Valor médio é essa integral dividida pela área do quadrado.`,
      steps: [
        r`No quadrado, $x^2+y^2\le2<4$, então $f>0$ e a integral é o volume.`,
        r`$\displaystyle\iint 4\,dA=4\cdot4=16$ e $\displaystyle\iint x^2\,dA=\iint y^2\,dA=2\cdot\frac23=\frac43$.`,
        r`Volume $=16-\dfrac43-\dfrac43=\dfrac{40}3$. Valor médio $=\dfrac{40/3}{4}$.`,
      ],
      answer: r`Volume $\dfrac{40}3$; valor médio $\dfrac{10}3$`,
      takeaway: r`Valor médio de $f$ em $R$: $\dfrac{1}{\text{área}(R)}\iint_Rf\,dA$.`,
    },
  ],
];

export const DUPLAS_PARTE_1_EXTRAS: Extra = [
  [],
  [
    {
      statement: r`Calcule $\displaystyle\iint_Dx\,dA$, com $D$ a região entre $y=x^2$ e $y=2x$.`,
      hint: r`As curvas se cruzam em $x=0$ e $x=2$; entre elas, $2x$ fica por cima.`,
      steps: [
        r`Tipo I: $0\le x\le2$, $x^2\le y\le2x$.`,
        r`$\displaystyle\int_0^2\!\!\int_{x^2}^{2x}x\,dy\,dx=\int_0^2x(2x-x^2)\,dx=\int_0^2(2x^2-x^3)\,dx$.`,
        r`$=\dfrac{16}3-4$.`,
      ],
      answer: r`$\dfrac43$`,
      takeaway: r`Ache os cruzamentos e veja qual curva está por cima: isso dá os quatro limites.`,
    },
  ],
  [
    {
      statement: r`Calcule $\displaystyle\int_0^1\!\!\int_{\sqrt y}^1\sqrt{x^3+1}\,dx\,dy$.`,
      hint: r`$\sqrt{x^3+1}$ não tem primitiva elementar em $x$. Troque a ordem.`,
      steps: [
        r`Região: $0\le y\le1$ e $\sqrt y\le x\le1$, isto é, $0\le x\le1$ e $0\le y\le x^2$.`,
        r`$\displaystyle\int_0^1\!\!\int_0^{x^2}\sqrt{x^3+1}\,dy\,dx=\int_0^1x^2\sqrt{x^3+1}\,dx$.`,
        r`Com $u=x^3+1$: $\dfrac13\displaystyle\int_1^2\sqrt u\,du=\dfrac29\left(2\sqrt2-1\right)$.`,
      ],
      answer: r`$\dfrac29\left(2\sqrt2-1\right)$`,
      takeaway: r`Integral impossível na ordem dada é o sinal de que a questão quer a troca da ordem.`,
    },
  ],
  [],
];

export const DUPLAS_PARTE_2_EXTRAS: Extra = [
  [],
  [],
  [
    {
      statement: r`Calcule $\displaystyle\iint_D\frac{1}{1+x^2+y^2}\,dA$ no disco $x^2+y^2\le1$.`,
      hint: r`Polares: $x^2+y^2=r^2$ e $dA=r\,dr\,d\theta$.`,
      steps: [
        r`$\displaystyle\int_0^{2\pi}\!\!\int_0^1\frac{r}{1+r^2}\,dr\,d\theta$.`,
        r`$\displaystyle\int_0^1\frac{r}{1+r^2}\,dr=\frac12\ln(1+r^2)\Big|_0^1=\frac{\ln2}{2}$.`,
        r`Vezes $2\pi$.`,
      ],
      answer: r`$\pi\ln2$`,
      takeaway: r`O $r$ do $dA$ é o que faz a substituição $u=1+r^2$ funcionar. Nunca esqueça dele.`,
    },
  ],
  [
    {
      statement: r`Uma placa ocupa o quarto de disco $x^2+y^2\le1$, $x,y\ge0$, com densidade $\rho=\sqrt{x^2+y^2}$. Ache a massa e $\bar x$.`,
      hint: r`Em polares, $\rho=r$. Massa $=\iint\rho\,dA$ e $\bar x=\dfrac1M\iint x\rho\,dA$.`,
      steps: [
        r`$M=\displaystyle\int_0^{\pi/2}\!\!\int_0^1r\cdot r\,dr\,d\theta=\frac\pi2\cdot\frac13=\frac\pi6$.`,
        r`$\displaystyle\iint x\rho\,dA=\int_0^{\pi/2}\!\!\int_0^1(r\cos\theta)\,r\cdot r\,dr\,d\theta=1\cdot\frac14=\frac14$.`,
        r`$\bar x=\dfrac{1/4}{\pi/6}=\dfrac{3}{2\pi}$.`,
      ],
      answer: r`$M=\dfrac\pi6$ e $\bar x=\dfrac3{2\pi}$`,
      takeaway: r`Centro de massa: duas integrais com o mesmo $\rho$, uma com $x$ a mais. Em polares, o $r$ do $dA$ entra nas duas.`,
    },
  ],
];

// ---------------------------------------------------------------------------
// Cálculo 3: integrais triplas
// ---------------------------------------------------------------------------

export const INTRO_TRIPLAS_EXTRAS: Extra = [
  [],
  [
    {
      statement: r`Calcule $\displaystyle\iiint_B(2x+yz)\,dV$ em $B=[0,1]\times[0,1]\times[0,2]$.`,
      hint: r`Separe em duas integrais; numa caixa, cada uma vira produto de integrais simples.`,
      steps: [
        r`$\displaystyle\iiint2x\,dV=\left(\int_0^12x\,dx\right)\cdot1\cdot2=2$.`,
        r`$\displaystyle\iiint yz\,dV=1\cdot\left(\int_0^1y\,dy\right)\left(\int_0^2z\,dz\right)=\frac12\cdot2=1$.`,
      ],
      answer: r`$3$`,
      takeaway: r`Em caixas, produto de funções de uma variável vira produto de integrais.`,
    },
  ],
  [
    {
      statement: r`Use uma integral tripla para achar o volume do sólido no primeiro octante abaixo do plano $2x+y+z=2$.`,
      hint: r`$z$ vai de $0$ a $2-2x-y$. A sombra no plano $xy$ é o triângulo $x,y\ge0$, $2x+y\le2$.`,
      steps: [
        r`$\displaystyle\int_0^1\!\!\int_0^{2-2x}\!\!\int_0^{2-2x-y}dz\,dy\,dx=\int_0^1\!\!\int_0^{2-2x}(2-2x-y)\,dy\,dx$.`,
        r`A integral de dentro dá $\dfrac{(2-2x)^2}{2}=2(1-x)^2$.`,
        r`$\displaystyle\int_0^12(1-x)^2\,dx=\frac23$.`,
      ],
      answer: r`$\dfrac23$`,
      takeaway: r`Tetraedro com interceptos $a,b,c$ tem volume $\dfrac{abc}6$; use isso para conferir a conta.`,
    },
    {
      statement: r`Calcule $\displaystyle\iiint_Ez\,dV$, com $E$ dado por $0\le x\le1$, $0\le y\le x$ e $0\le z\le x+y$.`,
      hint: r`Integre na ordem $dz\,dy\,dx$, como os limites já estão.`,
      steps: [
        r`$\displaystyle\int_0^{x+y}z\,dz=\frac{(x+y)^2}2$.`,
        r`$\displaystyle\int_0^x\frac{(x+y)^2}2\,dy=\frac{(x+y)^3}6\Big|_0^x=\frac{8x^3-x^3}6=\frac{7x^3}6$.`,
        r`$\displaystyle\int_0^1\frac{7x^3}6\,dx=\frac7{24}$.`,
      ],
      answer: r`$\dfrac7{24}$`,
      takeaway: r`De dentro para fora: cada integral elimina uma variável, e os limites de fora nunca dependem das de dentro.`,
    },
  ],
  [
    {
      statement: r`O cubo $[0,1]^3$ tem densidade $\rho=x+y+z$. Ache a massa e $\bar x$.`,
      hint: r`$M=\iiint\rho\,dV$ e $\bar x=\dfrac1M\iiint x\rho\,dV$. Use a simetria entre $x$, $y$ e $z$.`,
      steps: [
        r`$\displaystyle\iiint x\,dV=\frac12$; por simetria, o mesmo para $y$ e $z$. Então $M=\dfrac32$.`,
        r`$\displaystyle\iiint x(x+y+z)\,dV=\iiint x^2+\iiint xy+\iiint xz=\frac13+\frac14+\frac14=\frac56$.`,
        r`$\bar x=\dfrac{5/6}{3/2}=\dfrac59$.`,
      ],
      answer: r`$M=\dfrac32$ e $\bar x=\dfrac59$`,
      takeaway: r`A densidade puxa o centro de massa para onde ela é maior: aqui $\bar x>\frac12$.`,
    },
  ],
];

export const METODOS_TRIPLAS_EXTRAS: Extra = [
  [
    {
      statement: r`Use coordenadas cilíndricas para achar o volume do cilindro $x^2+y^2\le4$, $0\le z\le3$.`,
      hint: r`$dV=r\,dz\,dr\,d\theta$, com $0\le r\le2$, $0\le\theta\le2\pi$ e $0\le z\le3$.`,
      steps: [
        r`$\displaystyle\int_0^{2\pi}\!\!\int_0^2\!\!\int_0^3r\,dz\,dr\,d\theta=2\pi\cdot\frac{2^2}2\cdot3$.`,
      ],
      answer: r`$12\pi$`,
      takeaway: r`Confira com a fórmula: área da base $\pi\cdot2^2$ vezes altura $3$.`,
    },
  ],
  [],
  [
    {
      statement: r`Ache o volume do sólido entre os paraboloides $z=x^2+y^2$ e $z=2-x^2-y^2$.`,
      hint: r`Eles se cruzam onde $r^2=2-r^2$, isto é, $r=1$. Em cilíndricas, $z$ vai de $r^2$ a $2-r^2$.`,
      steps: [
        r`$\displaystyle\int_0^{2\pi}\!\!\int_0^1\!\!\int_{r^2}^{2-r^2}r\,dz\,dr\,d\theta=2\pi\int_0^1(2-2r^2)\,r\,dr$.`,
        r`$\displaystyle\int_0^1(2r-2r^3)\,dr=1-\frac12=\frac12$.`,
      ],
      answer: r`$\pi$`,
      takeaway: r`Sólido entre duas superfícies de revolução: iguale as duas para achar o raio da sombra.`,
    },
  ],
  [
    {
      statement: r`Calcule $\displaystyle\iiint_E\sqrt{x^2+y^2+z^2}\,dV$, com $E$ a casca $1\le x^2+y^2+z^2\le4$, $z\ge0$.`,
      hint: r`Esféricas: $\sqrt{x^2+y^2+z^2}=\rho$, $dV=\rho^2\sen\varphi\,d\rho\,d\varphi\,d\theta$, e $z\ge0$ é $0\le\varphi\le\frac\pi2$.`,
      steps: [
        r`$\displaystyle\int_0^{2\pi}\!\!\int_0^{\pi/2}\!\!\int_1^2\rho\cdot\rho^2\sen\varphi\,d\rho\,d\varphi\,d\theta$.`,
        r`$\displaystyle\int_1^2\rho^3\,d\rho=\frac{16-1}4=\frac{15}4$, $\displaystyle\int_0^{\pi/2}\sen\varphi\,d\varphi=1$ e $\displaystyle\int_0^{2\pi}d\theta=2\pi$.`,
      ],
      answer: r`$\dfrac{15\pi}2$`,
      pitfalls: [r`Esquecer o $\rho^2\sen\varphi$ do $dV$, o erro mais comum em esféricas.`],
      takeaway: r`Casca e meia bola viram limites constantes em esféricas: $\rho$ entre os raios e $\varphi$ até $\frac\pi2$.`,
    },
  ],
];
