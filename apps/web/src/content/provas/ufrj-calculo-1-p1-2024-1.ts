import type { Exam, ExamQuestion } from "./types";
import { WAVE_FIGURES } from "./ufrj-calculo-1-p1-2024-2";

/**
 * P1 de 2024.1 de Cálculo I (turma de veteranos) da UFRJ. Os enunciados são os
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

/** f só no intervalo (from, to), aberto: fora dele não desenha. */
const inside = (from: number, to: number, f: (x: number) => number) => (x: number) =>
  x > from && x < to ? f(x) : NaN;

// Questão 2: F' tem mínimo 0 na origem, máximo perto de d e fica negativa
// depois; G' começa negativa em a, fica quase reta entre b e c e cruza F' em
// b, c e d.
const fPrime = (x: number) => 1.5 * x * x - 0.5 * x ** 3;
const D = 2.1;
const gPrime = (x: number) =>
  x <= D
    ? 0.6 + 0.15 * x ** 3
    : 0.6 + 0.15 * D ** 3 + 0.99 * (1 - Math.exp(-2 * (x - D)));

export const p1_2024_1: Exam = {
  slug: "p1-2024-1",
  title: "P1",
  semester: "2024.1",
  details: "Cálculo 1 (Veteranos), Primeira Prova",
  questions: [
    q(
      r`A função $f(x)$ é derivável e atinge valor mínimo $y=0$ em $x=0{,}5$. Assinale a equação da reta tangente ao gráfico de $f(x)$ nesse ponto.`,
      [
        r`Num mínimo de uma função derivável, a derivada é zero: $f'(0{,}5)=0$. A reta tangente ali é **horizontal**.`,
        r`Ela passa pelo ponto $(0{,}5;\ 0)$, então é a reta $y=0$.`,
      ],
      r`(A) $y=0$`,
      { options: [r`$y=0$`, r`$y=2x$`, r`$y=x$`, r`$y=1$`, r`$y=2x+1$`] },
    ),
    q(
      r`A figura abaixo representa os gráficos das funções $F'$ e $G'$, que são, respectivamente, as derivadas das funções $F$ e $G$. Escolha a única alternativa correta:`,
      [
        r`O gráfico mostra **derivadas**: a altura de cada curva é a inclinação de $F$ ou de $G$, não o valor delas.`,
        r`**(A) é verdadeira.** Em $x=d$ as curvas se cruzam: $F'(d)=G'(d)$, ou seja, as inclinações são iguais. Isso não diz nada sobre os valores $F(d)$ e $G(d)$, porque somar uma constante a $F$ não muda $F'$. Então não dá para garantir $F(d)=G(d)$, mas pode acontecer.`,
        r`**(B) é falsa.** Logo depois de $a$, $G'$ está **abaixo** do eixo $x$: $G$ decresce no começo de $(a,b)$.`,
        r`**(C) é falsa.** Em $x=c$ as curvas se cruzam: as taxas de $F$ e $G$ são **iguais**, não uma maior que a outra.`,
        r`**(D) é falsa.** $F'(0)=0$, mas $F'\ge0$ dos dois lados de $0$ (é o mínimo de $F'$). $F$ não troca de crescente para decrescente ali, então não tem máximo em $0$.`,
        r`**(E) é falsa.** Em $x=b$, $F'(b)$ está acima do eixo: a inclinação da tangente é positiva.`,
      ],
      r`(A) Não podemos garantir que $F(d)=G(d)$, mas isso pode ocorrer.`,
      {
        statementPlot: {
          alt: "Duas curvas. F' vem de cima pela esquerda, desce até 0 na origem, sobe até um máximo perto de x = d e depois cai para valores negativos. G' começa negativa em x = a, cruza o eixo antes de b, fica quase reta entre b e c e sobe até encontrar F' em x = d. As curvas se cruzam em b, c e d.",
          caption: "$F'$ (em azul, traço mais grosso no original) e $G'$ (em laranja).",
          x: [-2.6, 3.6],
          y: [-2, 3.4],
          curves: [
            { f: fPrime, label: "F'(x)", color: 1 },
            { f: inside(-2.2, 3.6, gPrime), label: "G'(x)", color: 2 },
          ],
          points: [
            { x: -2.2, y: 0, label: "a" },
            { x: -0.57, y: 0, label: "b" },
            { x: 0.78, y: 0, label: "c" },
            { x: D, y: 0, label: "d" },
          ],
        },
        options: [
          r`Não podemos garantir que $F(d)=G(d)$, mas isso pode ocorrer.`,
          r`$G(x)$ é crescente no intervalo $(a,\,b)$.`,
          r`Em $x=c$, a taxa de variação instantânea de $F(x)$ é maior que a de $G(x)$.`,
          r`$F(x)$ tem um valor máximo em $x=0$.`,
          r`A reta tangente ao gráfico de $F(x)$ no ponto $(b,\,F(b))$ tem coeficiente angular negativo.`,
        ],
      },
    ),
    q(
      r`Julgue as afirmações.

(I) A taxa de variação média de uma função constante em um intervalo $I$ é nula nesse intervalo.

(II) Se a taxa de variação média de uma função é positiva em um intervalo $I$, então ela é crescente no intervalo $I$.

(III) Se uma função é decrescente em um intervalo $I$, então sua taxa de variação média é negativa em $I$.

É correto afirmar que:`,
      [
        r`A taxa de variação média em $[a,b]$ é $\dfrac{f(b)-f(a)}{b-a}$: só olha as pontas do intervalo.`,
        r`**I é verdadeira.** Função constante: $f(b)=f(a)$, então a taxa é $0$.`,
        r`**II é falsa.** Taxa média positiva só diz que $f(b)>f(a)$. No meio a função pode descer: $f(x)=x^2$ em $[-1,2]$ tem taxa média $\frac{4-1}{3}=1>0$, mas decresce em $[-1,0]$.`,
        r`**III é verdadeira.** Se $f$ é decrescente, $b>a$ implica $f(b)<f(a)$, então $\dfrac{f(b)-f(a)}{b-a}<0$.`,
      ],
      r`(A) Apenas (I) e (III) são verdadeiras.`,
      {
        options: [
          "Apenas (I) e (III) são verdadeiras.",
          "Apenas (I) e (II) são verdadeiras.",
          "Apenas (II) e (III) são verdadeiras.",
          "Todas são verdadeiras.",
          "Todas são falsas.",
        ],
      },
    ),
    q(
      r`Considere a função $f(x)$ representada pelo gráfico abaixo. Assinale a única alternativa que corresponde ao gráfico da função $f'(x)$.`,
      [
        r`Leia as inclinações de $f$: ela **sobe** de $0$ até o máximo perto de $x=1{,}5$, **desce** até o mínimo perto de $x=4{,}5$ e **sobe** de novo depois.`,
        r`Então $f'$ é **positiva** em $(0;\,1{,}5)$, **zero** em $1{,}5$, **negativa** em $(1{,}5;\,4{,}5)$, **zero** em $4{,}5$ e **positiva** depois.`,
        r`A descida mais íngreme de $f$ é em $x=3$, onde ela cruza o eixo: ali $f'$ atinge o seu **mínimo**. E em $x=0$ a subida é a mais forte: $f'$ começa no máximo.`,
        r`I começa no alto, cruza o eixo perto de $1{,}5$, chega ao mínimo em $3$ e volta a subir, cruzando em $4{,}5$: é ela. II tem o sinal trocado, III só cruza o eixo uma vez e IV oscila rápido demais.`,
      ],
      r`(A) I`,
      {
        statementPlot: {
          alt: "Gráfico de f(x) entre 0 e 6: começa em 0, sobe até 1 perto de x = 1,5, cruza o eixo em x = 3, desce até −1 perto de x = 4,5 e volta a 0 em x = 6.",
          caption: "Gráfico de $f(x)$.",
          x: [-0.5, 6.5],
          y: [-1.3, 1.3],
          curves: [
            { f: (x) => (x >= 0 && x <= 6 ? Math.sin((Math.PI / 3) * x) : NaN), label: "f", color: 1 },
          ],
          hideLegend: true,
        },
        options: ["I", "II", "IV", "III", "Nenhum"],
        figures: WAVE_FIGURES,
      },
    ),
    q(
      r`Um empresário pretende criar uma nova empresa. Num estudo anterior, foi verificada a possibilidade de serem contratados até $120$ funcionários. De acordo com a sua equipe contábil, o lucro anual esperado, em função do número de funcionários contratados, é dado por $$L(x)=-x^3+120x^2,\quad 0\le x\le120.$$ Qual o número de funcionários a contratar que maximiza o seu lucro anual esperado?`,
      [
        r`Máximo num intervalo fechado: compare os pontos críticos de dentro com as pontas.`,
        r`$L'(x)=-3x^2+240x=-3x\,(x-80)$. Zera em $x=0$ e $x=80$.`,
        r`$L(0)=0$, $L(120)=-120^3+120\cdot120^2=0$ e $L(80)=-512\,000+768\,000=256\,000$.`,
        r`O maior valor é em $x=80$. (Também dá para ver pela segunda derivada: $L''(80)=-6\cdot80+240=-240<0$.)`,
      ],
      r`(A) $80$ funcionários`,
      { options: [r`$80$`, r`$70$`, r`$75$`, r`$90$`, r`$85$`] },
    ),
    q(
      r`O gráfico abaixo representa a função $f(x)$. Assinale a alternativa onde todas as afirmações são verdadeiras.`,
      [
        r`Leia o gráfico nas assíntotas verticais $x=-3$ e $x=3$ e nas pontas:`,
        r`Em $x=-3$: pela esquerda e pela direita, a curva sobe para $+\infty$. Os dois limites laterais são iguais, então $\displaystyle\lim_{x\to-3}f(x)=+\infty$.`,
        r`Em $x=3$: pela esquerda a curva desce para $-\infty$; pela direita sobe para $+\infty$. Os laterais são diferentes, então $\displaystyle\lim_{x\to3}f(x)$ não existe.`,
        r`Nas pontas, a curva se aproxima da altura $2$: $\displaystyle\lim_{x\to\pm\infty}f(x)=2$.`,
        r`(A) junta duas afirmações verdadeiras. As outras têm pelo menos uma falsa: (B) usa o limite em $3$, que não existe; (C) erra o lado esquerdo de $-3$; (D) erra o lado esquerdo de $3$; (E) erra os limites no infinito.`,
      ],
      r`(A) $\displaystyle\lim_{x\to-3}f(x)=+\infty$ e $\displaystyle\lim_{x\to-\infty}f(x)=2$`,
      {
        statementPlot: {
          alt: "Gráfico com assíntotas verticais em x = −3 e x = 3. À esquerda de −3, a curva vem da altura 2 e sobe para +∞. Entre −3 e 3, desce de +∞ passando perto da origem até −∞. À direita de 3, desce de +∞ e se aproxima da altura 2.",
          caption: "Gráfico de $f(x)$.",
          x: [-7, 7],
          y: [-4, 7],
          curves: [
            {
              f: (x) => (Math.abs(x) > 3 ? 2 + 6 / (x * x - 9) : NaN),
              label: "f (fora)",
              color: 1,
            },
            { f: inside(-3, 3, (x) => (-3 * x) / (9 - x * x)), label: "f (meio)", color: 1 },
          ],
          points: [{ x: 0, y: 2, label: "2" }],
          hideLegend: true,
        },
        options: [
          r`$\displaystyle\lim_{x\to-3}f(x)=+\infty$ e $\displaystyle\lim_{x\to-\infty}f(x)=2$`,
          r`$\displaystyle\lim_{x\to3}f(x)=+\infty$ e $\displaystyle\lim_{x\to+\infty}f(x)=2$`,
          r`$\displaystyle\lim_{x\to-3^+}f(x)=+\infty$ e $\displaystyle\lim_{x\to-3^-}f(x)=-\infty$`,
          r`$\displaystyle\lim_{x\to3^-}f(x)=+\infty$ e $\displaystyle\lim_{x\to3^+}f(x)=+\infty$`,
          r`$\displaystyle\lim_{x\to-\infty}f(x)=0$ e $\displaystyle\lim_{x\to+\infty}f(x)=0$`,
        ],
      },
    ),
    q(
      r`Em quantos pontos do gráfico da função $f(x)=x^3+3x-1/2$ sua reta tangente é paralela à reta $y=-3x+5$?`,
      [
        r`Paralela à reta $y=-3x+5$ quer dizer inclinação $-3$. Procuramos $x$ com $f'(x)=-3$.`,
        r`$f'(x)=3x^2+3$. Como $x^2\ge0$, temos $f'(x)\ge3$ sempre.`,
        r`A inclinação nunca é negativa, então nunca vale $-3$: nenhum ponto.`,
      ],
      r`(A) Nenhum`,
      { options: ["Nenhum.", r`$1$`, r`$2$`, r`$3$`, r`$4$`] },
    ),
    q(
      r`Sejam $f(x)=x^2-9$ e $g(x)=2x-4$. A derivada de $h(x)=\dfrac{f(x)}{g(x)}$ é:`,
      [
        r`Regra do quociente: $h'=\dfrac{f'g-fg'}{g^2}$, com $f'=2x$ e $g'=2$.`,
        r`Numerador: $2x(2x-4)-2(x^2-9)=4x^2-8x-2x^2+18=2x^2-8x+18=2\,(x^2-4x+9)$.`,
        r`Denominador: $(2x-4)^2=4\,(x-2)^2$.`,
        r`$h'(x)=\dfrac{2\,(x^2-4x+9)}{4\,(x-2)^2}=\dfrac{x^2-4x+9}{2\,(x-2)^2}$.`,
      ],
      r`(A) $h'(x)=\dfrac{x^2-4x+9}{2(x-2)^2}$`,
      {
        options: [
          r`$h'(x)=\dfrac{x^2-4x+9}{2(x-2)^2}$`,
          r`$h'(x)=\dfrac{2x}{(2x-4)^2}$`,
          r`$h'(x)=\dfrac{x^2-4x+9}{(x-2)^2}$`,
          r`$h'(x)=\dfrac{x^2-4x}{2(x-2)^2}$`,
          r`$h'(x)=\dfrac{x^2-4x+9}{(2x-4)^2}$`,
        ],
      },
    ),
    q(
      r`Considere a dedução da derivada da função $f(x)=2x+3$ pela definição formal de derivada. Dentre as alternativas a seguir, indique a única que corresponde à conclusão a que chegamos durante essa dedução:`,
      [
        r`Pela definição, $f'(x)=\displaystyle\lim_{\Delta x\to0}\frac{f(x+\Delta x)-f(x)}{\Delta x}$. O quociente certo tem o $-(2x+3)$: as alternativas sem ele já estão erradas.`,
        r`$\dfrac{2(x+\Delta x)+3-(2x+3)}{\Delta x}=\dfrac{2\Delta x}{\Delta x}=2$, para todo $\Delta x\ne0$.`,
        r`É constante, então tende a $2$ quando $\Delta x\to0$, pelos dois lados. A função tem derivada $f'(x)=2$.`,
      ],
      r`(A) O quociente tende a $2$ quando $\Delta x$ tende a $0$.`,
      {
        options: [
          r`$\dfrac{2(x+\Delta x)+3-(2x+3)}{\Delta x}$ tende para $2$ quando $\Delta x$ tende a $0$.`,
          r`$\dfrac{2(x+\Delta x)+3}{\Delta x}$ tende para $2x$ quando $\Delta x$ tende a $0$.`,
          r`$\dfrac{2(x+\Delta x)+3}{\Delta x}$ tende para $2$ quando $\Delta x$ tende a $0$.`,
          r`$\dfrac{2(x+\Delta x)+3-(2x+3)}{\Delta x}$ é um limite indeterminado quando $\Delta x$ tende a $0$, logo a função não tem derivada.`,
          r`$\dfrac{2(x+\Delta x)+3-(2x+3)}{\Delta x}$ tende a valores diferentes se $\Delta x$ tende a $0$ pela esquerda ou pela direita, logo a função não tem derivada.`,
        ],
      },
    ),
    q(
      r`Seja a função $f(x)$ representada pelo gráfico abaixo. Assinale a única alternativa onde todas as afirmações são verdadeiras.`,
      [
        r`Lendo o gráfico: para $x<3$, um segmento de reta **subindo**, que chega a $-2$ com bolinha aberta em $x=3$. Para $x\ge3$, um segmento **descendo**, que começa com bolinha fechada em $(3,\,2)$.`,
        r`Então: $\displaystyle\lim_{x\to3^-}f(x)=-2$, $\displaystyle\lim_{x\to3^+}f(x)=2$ (o limite em $3$ não existe), $f(3)=2$, $f'$ é uma constante **positiva** para $x<3$ e uma constante **negativa** para $x>3$.`,
        r`**(A)**: o limite pela esquerda é $-2$ ✓, e $f'(2)>0>f'(4)$ ✓. Todas verdadeiras.`,
        r`(B) erra o limite em $3$ (não existe). (C) erra $f(3)$, que vale $2$. (D) erra $f'=0$, porque o segmento é inclinado. (E) erra o sinal de $f'$ depois de $3$.`,
      ],
      r`(A) $\displaystyle\lim_{x\to3^-}f(x)=-2$; $f'(2)>f'(4)$`,
      {
        statementPlot: {
          alt: "Dois segmentos de reta. Para x menor que 3, um segmento subindo até a altura −2, com bolinha aberta em (3, −2). Para x a partir de 3, um segmento descendo, que começa com bolinha fechada em (3, 2).",
          caption: "Gráfico de $f(x)$.",
          x: [-0.5, 5.5],
          y: [-3.5, 3.5],
          curves: [
            { f: (x) => (x >= 1 && x < 3 ? -2 + 0.35 * (x - 3) : NaN), label: "esquerda", color: 1 },
            { f: (x) => (x >= 3 && x <= 5 ? 2 - 0.35 * (x - 3) : NaN), label: "direita", color: 1 },
          ],
          points: [
            { x: 3, y: -2, open: true },
            { x: 3, y: 2 },
          ],
          hideLegend: true,
        },
        options: [
          r`$\displaystyle\lim_{x\to3^-}f(x)=-2$; $f'(2)>f'(4)$.`,
          r`$\displaystyle\lim_{x\to3}f(x)=2$; $f'(x)<0$ para $x>3$.`,
          r`$f'(x)$ é constante para $x<3$; $f(3)=-2$.`,
          r`$f'(x)=0$ para $x<3$; $\displaystyle\lim_{x\to3^+}f(x)=2$.`,
          r`$f(3)=2$; $f'(x)>0$ para $x>3$.`,
        ],
      },
    ),
    q(
      r`Considere a função $h(x)=\left(x^{100}-100x\right)g(x)$. Sabendo que $g$ é derivável, $g(1)=1$ e $g'(1)=-1$, podemos afirmar que o valor de $h'(1)$ é igual a:`,
      [
        r`Não precisa da fórmula de $g$: a regra do produto só usa $g(1)$ e $g'(1)$.`,
        r`$h'(x)=\left(100x^{99}-100\right)g(x)+\left(x^{100}-100x\right)g'(x)$.`,
        r`Em $x=1$: $(100-100)\cdot1+(1-100)\cdot(-1)=0+99=99$.`,
      ],
      r`(A) $99$`,
      {
        options: [
          r`$99$`,
          r`$0$`,
          r`$-99$`,
          r`Nada podemos afirmar por não conhecermos a expressão algébrica de $g$.`,
          r`$199$`,
        ],
      },
    ),
    q(
      r`A figura abaixo representa o gráfico de $f(x)$ no intervalo $(-4,\,4)$. Considere as afirmações.

(I) $\displaystyle\lim_{x\to0^+}f(x)=-\infty$ e $\displaystyle\lim_{x\to2^-}f(x)=+\infty$.

(II) $\displaystyle\lim_{x\to0^-}f(x)=+\infty$ e $\displaystyle\lim_{x\to0^+}f(x)=-\infty$.

(III) $\displaystyle\lim_{x\to0^+}f(x)=-\infty$ e $\displaystyle\lim_{x\to2^-}f(x)=-\infty$.`,
      [
        r`Olhe só onde as afirmações perguntam: em volta de $x=0$ e à esquerda de $x=2$.`,
        r`**Perto de $0$:** à esquerda do eixo $y$, a curva sobe para $+\infty$, então $\displaystyle\lim_{x\to0^-}f(x)=+\infty$. À direita, o ramo começa lá embaixo, então $\displaystyle\lim_{x\to0^+}f(x)=-\infty$.`,
        r`**À esquerda de $2$:** o ramo em forma de "$\cap$" entre $1$ e $2$ desce para $-\infty$ quando $x\to2^-$.`,
        r`I erra o limite em $2^-$. II e III estão certas.`,
      ],
      r`(A) Estão corretas apenas (II) e (III).`,
      {
        statementPlot: {
          alt: "Gráfico com várias assíntotas verticais entre −4 e 4. À esquerda do eixo y, a curva fica perto do eixo x e sobe para +∞ quando x se aproxima de 0 pela esquerda. Entre 0 e 1, um ramo sobe de −∞ a +∞. Entre 1 e 2, um ramo em forma de ∩ abaixo do eixo, que desce para −∞ nas duas pontas. Logo depois de 2, um ramo em forma de U lá em cima. Depois, um ramo que sobe de −∞ e cruza o eixo perto de x = 2,8.",
          caption: "Gráfico de $f(x)$ em $(-4,\,4)$.",
          x: [-4, 4],
          y: [-4, 4],
          curves: [
            { f: inside(-4, -3.5, (x) => 0.3 / (x + 3.5)), label: "a", color: 1 },
            { f: inside(-3.5, 0, (x) => 0.25 / (x + 3.5) - 0.3 / x - 0.4), label: "b", color: 1 },
            { f: inside(0, 1, (x) => 0.5 * Math.tan(Math.PI * (x - 0.5))), label: "c", color: 1 },
            { f: inside(1, 2, (x) => -0.3 / ((x - 1) * (2 - x))), label: "d", color: 1 },
            { f: inside(2, 2.4, (x) => 0.08 / ((x - 2) * (2.4 - x))), label: "e", color: 1 },
            { f: inside(2.4, 4, (x) => 0.6 - 0.3 / (x - 2.4)), label: "f", color: 1 },
          ],
          hideLegend: true,
        },
        options: [
          "Estão corretas apenas (II) e (III).",
          "Todas as afirmações estão corretas.",
          "Estão corretas apenas (I) e (II).",
          "Apenas a (II) está correta.",
          "Apenas a (III) está correta.",
        ],
      },
    ),
    q(
      r`Sejam $f$ e $g$ funções definidas e deriváveis para todo $x\in\mathbb R$, tais que $f(1)=g(1)$, $f(x)\ne g(x)$ para todo $x\ne1$, e $f'(1)>g'(1)$. Marque a única alternativa que é sempre verdadeira para todas as funções $f$ e $g$ que se encaixem nessas condições.`,
      [
        r`Olhe para a diferença $h(x)=f(x)-g(x)$. Ela é derivável (logo contínua), $h(1)=0$, $h(x)\ne0$ para $x\ne1$ e $h'(1)=f'(1)-g'(1)>0$.`,
        r`Como $h'(1)>0$, perto de $1$ a função $h$ é negativa à esquerda e positiva à direita.`,
        r`$h$ é contínua e não zera fora de $x=1$. Pelo Teorema do Valor Intermediário, ela não troca de sinal em $(1,\infty)$ nem em $(-\infty,1)$. Então $h>0$ para todo $x>1$ e $h<0$ para todo $x<1$.`,
        r`Ou seja: $f>g$ quando $x>1$ e $f<g$ quando $x<1$. A (E) não vale sempre: $f(x)=x^3$ e $g(x)=x^3-(x-1)$ satisfazem as condições, mas $g'(x)=3x^2-1>0$ para $x$ grande, então $g$ não é decrescente.`,
      ],
      r`(A) $f(x)>g(x)$ quando $x>1$ e $f(x)<g(x)$ quando $x<1$.`,
      {
        options: [
          r`$f(x)>g(x)$ quando $x>1$ e $f(x)<g(x)$ quando $x<1$.`,
          r`$f(x)<g(x)$ quando $x>1$ e $f(x)>g(x)$ quando $x<1$.`,
          r`$f(x)>g(x)$ para todo $x\ne1$.`,
          r`$f(x)<g(x)$ para todo $x\ne1$.`,
          r`$f$ é crescente e $g$ é decrescente.`,
        ],
      },
    ),
    q(
      r`Seja $f(x)$ uma função derivável e considere $h(x)=\dfrac{f(x)}{1-\sqrt x}$. Sabendo que $f(x)$ é positiva e decrescente no intervalo $(1,\infty)$, o que sabemos sobre $h(x)$?`,
      [
        r`**Sinal:** para $x>1$, $\sqrt x>1$, então $1-\sqrt x<0$. Positivo dividido por negativo: $h(x)<0$.`,
        r`**Crescimento:** pela regra do quociente, $h'(x)=\dfrac{f'(x)\,(1-\sqrt x)+f(x)\cdot\frac{1}{2\sqrt x}}{(1-\sqrt x)^2}$.`,
        r`No numerador: $f'(x)\le0$ (decrescente) e $1-\sqrt x<0$, então $f'(x)(1-\sqrt x)\ge0$. E $\dfrac{f(x)}{2\sqrt x}>0$. A soma é positiva, e o denominador também: $h'(x)>0$.`,
        r`Logo $h$ é negativa e crescente em $(1,\infty)$. Como é sempre crescente, também não atinge máximo nesse intervalo aberto.`,
      ],
      r`(A) $h(x)$ é negativa e crescente no intervalo $(1,\infty)$.`,
      {
        options: [
          r`$h(x)$ é negativa e crescente no intervalo $(1,\infty)$.`,
          r`$h(x)$ é positiva e crescente no intervalo $(1,\infty)$.`,
          r`$h(x)$ é positiva e decrescente no intervalo $(1,\infty)$.`,
          r`$h(x)$ é negativa e decrescente no intervalo $(1,\infty)$.`,
          r`$h(x)$ atinge um valor máximo em $(1,\infty)$.`,
        ],
      },
    ),
  ],
};
