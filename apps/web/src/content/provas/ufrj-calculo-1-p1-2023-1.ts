import type { Plot } from "@/content/aulas/types";

import type { Exam, ExamQuestion } from "./types";

/**
 * P1 de 2023.1 de Cálculo I (turma de veteranos) da UFRJ. Os enunciados são os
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

/** f só no intervalo [from, to]: fora dele não desenha. */
const between = (from: number, to: number, f: (x: number) => number) => (x: number) =>
  x >= from && x <= to ? f(x) : NaN;

/** f fora de x = 0 (onde explode) */
const noZero = (f: (x: number) => number) => (x: number) => (Math.abs(x) < 0.02 ? NaN : f(x));

// Questão 10: f'(x) = x(x − 0,8)(x − 2)/2 e uma primitiva dela.
const fPrime10 = (x: number) => 0.5 * x * (x - 0.8) * (x - 2);
const f10 = (x: number) => 0.5 * (x ** 4 / 4 - (2.8 * x ** 3) / 3 + 0.8 * x * x);

export const p1_2023_1: Exam = {
  slug: "p1-2023-1",
  title: "P1",
  semester: "2023.1",
  details: "Cálculo 1 (Veteranos), Primeira Prova",
  questions: [
    q(
      r`A figura abaixo mostra **só uma parte** do gráfico da função $f(x)$. O que podemos afirmar com certeza?`,
      [
        r`O gráfico só mostra $f$ entre $x=1$ e $x=10$. Fora disso, ou do lado esquerdo de $1$, não sabemos nada.`,
        r`**(A) é verdadeira.** Em $1<x<10$ a curva está acima do eixo ($f\ge0$) e sempre subindo ($f'\ge0$).`,
        r`**(B) e (C) falam do que não aparece:** uma assíntota horizontal depende do comportamento quando $x\to\pm\infty$, e "$\forall x$" inclui valores fora do desenho.`,
        r`**(D) também não dá para garantir:** o limite em $x=1$ depende dos dois lados, e só vemos o lado direito. À esquerda de $1$, a função pode fazer qualquer coisa.`,
      ],
      r`(A) $f(x)$ e $f'(x)$ são não negativos em $1<x<10$.`,
      {
        statementPlot: {
          alt: "Curva que começa em (1, 0) e sobe cada vez mais devagar até (10; 1,5). Só esse trecho aparece.",
          caption: "Só uma parte do gráfico de $f(x)$.",
          x: [-0.5, 11],
          y: [-0.3, 1.8],
          curves: [{ f: between(1, 10, (x) => Math.sqrt(x - 1) / 2), label: "f(x)", color: 1 }],
          points: [
            { x: 1, y: 0, label: "1" },
            { x: 10, y: 1.5, label: "1,5" },
          ],
          hideLegend: true,
        },
        options: [
          r`$f(x)$ e $f'(x)$ são não negativos em $1<x<10$.`,
          r`$f(x)$ tem uma assíntota horizontal.`,
          r`$f(x)$ e $f'(x)$ são não negativos $\forall x$.`,
          r`Pelo gráfico temos certeza que $\displaystyle\lim_{x\to1}f(x)=0$.`,
          "Não sei.",
        ],
      },
    ),
    q(
      r`Marque a alternativa verdadeira.`,
      [
        r`**Em $x=k$:** a curva passa por cima, com uma bolinha **aberta** no alto, e o valor da função é a bolinha **fechada** lá embaixo. Os dois lados chegam à mesma altura, então $\displaystyle\lim_{x\to k}f(x)$ existe, mas é diferente de $f(k)$.`,
        r`**Em $x=a$:** pela esquerda a curva chega embaixo (bolinha aberta); pela direita começa lá em cima (bolinha fechada). Os limites laterais são diferentes, então $\displaystyle\lim_{x\to a}f(x)$ **não existe**.`,
        r`Por isso (A) é a verdadeira. (B) erra porque o limite em $k$ não é $f(k)$; (C) erra o limite em $k$, que existe; (D) erra porque as bolinhas fechadas mostram que $f(k)$ e $f(a)$ estão definidos.`,
      ],
      r`(A) Existe $\displaystyle\lim_{x\to k}f(x)$, mas não existe $\displaystyle\lim_{x\to a}f(x)$.`,
      {
        statementPlot: {
          alt: "Curva que sobe até um ponto alto em x = k, marcado com bolinha aberta, e depois desce até perto de x = a, terminando em bolinha aberta embaixo. Em x = k há uma bolinha fechada abaixo da curva. Em x = a começa outro trecho com bolinha fechada lá em cima, que desce para a direita.",
          caption: "Gráfico de $f(x)$.",
          x: [-0.3, 4.6],
          y: [-0.3, 3.8],
          curves: [
            {
              f: (x) => (x >= 0 && x < 3 ? 2.2 + 0.8 * Math.cos((Math.PI * (x - 1)) / 1.6) : NaN),
              label: "esquerda",
              color: 1,
            },
            {
              f: (x) => (x >= 3 && x <= 4.4 ? 3.3 - 0.6 * (x - 3) - 0.8 * (x - 3) ** 2 : NaN),
              label: "direita",
              color: 1,
            },
          ],
          points: [
            { x: 1, y: 3, open: true },
            { x: 1, y: 1.2 },
            { x: 3, y: 2.2 + 0.8 * Math.cos((Math.PI * 2) / 1.6), open: true },
            { x: 3, y: 3.3 },
            { x: 1, y: 0, label: "k" },
            { x: 3, y: 0, label: "a" },
          ],
          hideLegend: true,
        },
        options: [
          r`Existe $\displaystyle\lim_{x\to k}f(x)$, mas não existe $\displaystyle\lim_{x\to a}f(x)$.`,
          r`$\displaystyle\lim_{x\to k}f(x)=f(k)$ e o limite $\displaystyle\lim_{x\to a^-}f(x)$ existe.`,
          r`Os limites $\displaystyle\lim_{x\to k}f(x)$ e $\displaystyle\lim_{x\to a}f(x)$ não existem.`,
          r`A função não está definida em $x=k$ e $x=a$.`,
          "Não sei.",
        ],
      },
    ),
    q(
      r`Marque a alternativa **verdadeira**.`,
      [
        r`**Valores em $x=1$:** a reta $g$ está na altura $3$; a curva $f$ ainda está abaixo dela (perto de $2{,}4$). Então $f(1)<g(1)$.`,
        r`**Derivadas em $x=1$:** $g$ é constante, então $g'(1)=0$. A curva $f$ está subindo, então $f'(1)>0=g'(1)$.`,
      ],
      r`(A) $f(1)<g(1)$, $f'(1)>g'(1)$`,
      {
        statementPlot: {
          alt: "A reta horizontal g(x) = 3 e uma curva f(x) que começa em (0, 2) e sobe cada vez mais rápido, cruzando a reta perto de x = 1,6.",
          caption: "Gráficos de $f(x)$ e $g(x)$.",
          x: [-0.2, 5],
          y: [-0.2, 5],
          curves: [
            { f: between(0, 5, (x) => 2 + 0.4 * x * x), label: "f(x)", color: 1 },
            { f: between(0, 5, () => 3), label: "g(x)", color: 2 },
          ],
        },
        options: [
          r`$f(1)<g(1),\ f'(1)>g'(1)$`,
          r`$f(1)>g(1),\ f'(1)<g'(1)$`,
          r`$f(1)<g(1),\ f'(1)<g'(1)$`,
          r`$f(1)>g(1),\ f'(1)>g'(1)$`,
          "Não sei.",
        ],
      },
    ),
    q(
      r`Se $f(x)$ e $g(x)$ são deriváveis, com $f'(x)>g'(x)$ no intervalo $(0,4)$ e $f(2)>g(2)$, podemos afirmar que:`,
      [
        r`Olhe para a diferença $h(x)=f(x)-g(x)$. Em $(0,4)$, $h'(x)=f'(x)-g'(x)>0$: $h$ é crescente ali. E $h(2)>0$.`,
        r`Para $2<x<4$: $h$ crescente dá $h(x)>h(2)>0$, ou seja, $f(x)>g(x)$. Isso é a (A).`,
        r`Para $0<x<2$ não dá para garantir: $h$ cresce até chegar em $h(2)>0$, mas pode ter começado negativa. Exemplo: $h(x)=x-1$. Por isso (B) e (D) não valem sempre, e (C) é falsa porque $h>0$ em $(2,4)$.`,
      ],
      r`(A) $f(x)>g(x)$ em $2<x<4$.`,
      {
        options: [
          r`$f(x)>g(x)$ em $2<x<4$.`,
          r`$f(x)>g(x)$ em $0<x<4$.`,
          r`$f(x)=g(x)$ para algum $x$ em $(2,4)$.`,
          r`$f(x)>g(x)$ para todo $x$.`,
          "Não sei.",
        ],
      },
    ),
    q(
      r`Considere $f$ e sua derivada $f'$ num intervalo $(a,b)$:

(I) Se $f'(x)>0$ em $(a,b)$, então $f(x)$ é crescente em $(a,b)$.

(II) Se $f(x)$ é constante em $(a,b)$, então $f'(x)<0$ em $(a,b)$.`,
      [
        r`**I é verdadeira:** derivada positiva em todo o intervalo é o critério de função crescente (consequência do Teorema do Valor Médio).`,
        r`**II é falsa:** a derivada de uma constante é $0$, não negativa.`,
      ],
      r`(A) Apenas I é verdadeira`,
      {
        options: [
          r`Apenas $I$ é verdadeira`,
          r`Apenas $II$ é verdadeira`,
          "Ambas são verdadeiras",
          "Ambas são falsas",
          "Não sei.",
        ],
      },
    ),
    q(
      r`Considere $f(x)=3x^3-2x+1$ e assinale a equação da reta tangente ao gráfico de $f$ no ponto $(-1,\,0)$:`,
      [
        r`Confirme que o ponto está no gráfico: $f(-1)=-3+2+1=0$. ✓`,
        r`$f'(x)=9x^2-2$, então a inclinação é $f'(-1)=9-2=7$.`,
        r`Reta: $y=0+7(x+1)=7x+7$.`,
      ],
      r`(A) $y=7x+7$`,
      { options: [r`$y=7x+7$`, r`$y=4x+4$`, r`$y=4x$`, r`$y=7x+1$`, "Não sei."] },
    ),
    q(
      r`Analise o gráfico da função $f(x)=x+\dfrac{1}{x^2}$ no intervalo $(-2,\,2)$. Qual dos esboços abaixo é o dele?`,
      [
        r`**Perto de $0$:** $\dfrac1{x^2}\to+\infty$ pelos dois lados, então $f\to+\infty$ dos dois lados de $x=0$.`,
        r`**Para $x<0$:** $f'(x)=1-\dfrac{2}{x^3}$ e $x^3<0$, então $f'>0$: o ramo da esquerda **sobe** o tempo todo. Ele começa em $f(-2)=-2+\frac14<0$ e cruza o eixo em $x=-1$, porque $f(-1)=-1+1=0$.`,
        r`**Para $x>0$:** $f'(x)=0$ quando $x^3=2$, ou seja, $x=\sqrt[3]2\approx1{,}26$. O ramo da direita **desce** de $+\infty$ até um mínimo positivo nesse ponto e depois **sobe**: tem forma de U.`,
        r`II tem exatamente isso: à esquerda, sobe cruzando o eixo; à direita, um U. I tem o ramo esquerdo todo acima do eixo, III tem o U do lado errado e IV vai a $-\infty$ pela esquerda.`,
      ],
      r`(A) II`,
      {
        options: ["II", "I", "III", "IV", "Não sei."],
        figures: [
          {
            label: "I",
            plot: mini("Os dois ramos acima do eixo x: o da esquerda sobe para +∞ perto de 0, e o da direita desce de +∞.", {
              x: [-2, 2], y: [-3, 5],
              curves: [{ f: noZero((x) => 1 / (x * x)), label: "I", color: 1 }],
            }),
          },
          {
            label: "II",
            plot: mini("O ramo da esquerda vem de baixo do eixo, cruza em x = −1 e sobe para +∞; o da direita desce de +∞ e volta a subir, em forma de U.", {
              x: [-2, 2], y: [-3, 5],
              curves: [{ f: noZero((x) => x + 1 / (x * x)), label: "II", color: 1 }],
            }),
          },
          {
            label: "III",
            plot: mini("O ramo da esquerda tem forma de U, acima do eixo; o da direita desce de +∞ e cruza o eixo em x = 1.", {
              x: [-2, 2], y: [-3, 5],
              curves: [{ f: noZero((x) => -x + 1 / (x * x)), label: "III", color: 1 }],
            }),
          },
          {
            label: "IV",
            plot: mini("O ramo da esquerda desce para −∞ perto de 0; o da direita desce de +∞.", {
              x: [-2, 2], y: [-3, 5],
              curves: [{ f: noZero((x) => 1 / x), label: "IV", color: 1 }],
            }),
          },
        ],
      },
    ),
    q(
      r`O lucro da venda de um produto é dado, em milhões de reais, pela função $L(p)=-p^2+5p+2$, onde $p\in[1,5]$ é o preço de venda. Assinale o preço para o qual o lucro é o maior possível:`,
      [
        r`$L'(p)=-2p+5=0\Rightarrow p=2{,}5$, que está dentro de $[1,5]$.`,
        r`$L''(p)=-2<0$: é máximo. (É uma parábola virada para baixo, e $2{,}5$ é o vértice.)`,
        r`Conferindo as pontas: $L(1)=6$, $L(5)=2$ e $L(2{,}5)=8{,}25$. O maior é em $p=2{,}5$.`,
      ],
      r`(A) $p=2{,}5$ reais`,
      {
        options: [
          r`$p=2{,}5$ reais`,
          r`$p=2{,}3$ reais`,
          r`$p=2{,}7$ reais`,
          r`$p=1{,}9$ reais`,
          "Não sei.",
        ],
      },
    ),
    q(
      r`Considere as tabelas e os gráficos com alguns valores de $3$ funções distintas, $f_1$, $f_2$ e $f_3$. Assinale a correspondência correta:

$$T_1:\ \begin{array}{|c|c|}\hline x & y\\\hline 0 & 1\\ 0{,}47 & 0{,}53\\ 1 & 0\\\hline\end{array}\qquad T_2:\ \begin{array}{|c|c|}\hline x & y\\\hline 0 & 1\\ 0{,}95 & 0{,}07\\ 1 & 0\\\hline\end{array}\qquad T_3:\ \begin{array}{|c|c|}\hline x & y\\\hline 0 & 1\\ 0{,}04 & 0{,}94\\ 1 & 0\\\hline\end{array}$$`,
      [
        r`As três funções ligam $(0,1)$ a $(1,0)$. No gráfico, $f_2$ é a **reta** do meio, $y=1-x$; $f_1$ fica **abaixo** dela e $f_3$ fica **acima**.`,
        r`Compare o ponto do meio de cada tabela com a reta $y=1-x$:`,
        r`$T_1$: em $x=0{,}47$, a reta dá $0{,}53$. É exatamente o valor: $T_1\to f_2$.`,
        r`$T_2$: em $x=0{,}95$, a reta dá $0{,}05$, e a tabela tem $0{,}07>0{,}05$. Está **acima** da reta: $T_2\to f_3$.`,
        r`$T_3$: em $x=0{,}04$, a reta dá $0{,}96$, e a tabela tem $0{,}94<0{,}96$. Está **abaixo** da reta: $T_3\to f_1$.`,
      ],
      r`(A) $T_1\to f_2,\ T_2\to f_3,\ T_3\to f_1$`,
      {
        statementPlot: {
          alt: "Três curvas de (0, 1) até (1, 0): f1 curvada para baixo, abaixo da reta; f2 é a reta y = 1 − x; f3 curvada para cima, acima da reta.",
          caption: "Gráficos de $f_1$, $f_2$ e $f_3$.",
          x: [-0.1, 1.2],
          y: [-0.1, 1.2],
          curves: [
            { f: between(0, 1, (x) => (1 - x) ** 2), label: "f₁", color: 1 },
            { f: between(0, 1, (x) => 1 - x), label: "f₂", color: 2 },
            { f: between(0, 1, (x) => 1 - x * x), label: "f₃", color: 3 },
          ],
        },
        options: [
          r`$T_1\to f_2,\ T_2\to f_3,\ T_3\to f_1$`,
          r`$T_1\to f_3,\ T_2\to f_1,\ T_3\to f_2$`,
          r`$T_1\to f_3,\ T_2\to f_2,\ T_3\to f_1$`,
          r`$T_1\to f_2,\ T_2\to f_1,\ T_3\to f_3$`,
          "Não sei.",
        ],
      },
    ),
    q(
      r`O gráfico da derivada $f'(x)$ é dado abaixo. Assinale o gráfico de $f(x)$:`,
      [
        r`Leia o sinal de $f'$: ela começa em $0$, fica **um pouco positiva** no começo, fica **negativa** até $x=2$ e depois fica **positiva e cresce rápido**.`,
        r`Então $f$ começa quase plana, **sobe um pouco**, **desce** até um mínimo em $x=2$ e depois **sobe cada vez mais rápido**.`,
        r`II e IV começam descendo: estão fora. Sobram I e III, que sobem, descem e sobem.`,
        r`O que decide é o **tamanho** das inclinações: $f'$ é pequena em $(0,2)$ (as ondinhas de $f'$ são baixas) e vale $0$ em $x=0$. Então $f$ varia pouco ali e começa plana. I faz isso; III começa subindo forte e tem uma subida e uma descida enormes, que pediriam valores grandes de $f'$.`,
      ],
      r`(A) I`,
      {
        statementPlot: {
          alt: "Gráfico de f'(x): começa em 0, fica um pouco positivo, fica um pouco negativo até x = 2 e depois sobe rápido.",
          caption: "Gráfico de $f'(x)$.",
          x: [-0.2, 2.8],
          y: [-0.5, 1.2],
          curves: [{ f: between(0, 2.6, fPrime10), label: "f'(x)", color: 1 }],
          points: [{ x: 2, y: 0, label: "2" }],
          hideLegend: true,
        },
        options: ["I", "II", "III", "IV", "Não sei."],
        figures: [
          {
            label: "I",
            plot: mini("Começa quase plana, sobe um pouco, desce devagar até um mínimo perto de x = 2 e depois sobe rápido.", {
              x: [-0.2, 3.1], y: [-0.3, 3.2],
              curves: [{ f: between(0, 3, (x) => 1 + 2 * f10(x)), label: "I", color: 1 }],
              points: [{ x: 2, y: 0, label: "2" }],
            }),
          },
          {
            label: "II",
            plot: mini("Desce desde o começo até um mínimo em x = 2, encostando no eixo, e depois sobe devagar.", {
              x: [-0.2, 3.1], y: [-0.3, 3.2],
              curves: [{ f: between(0, 3, (x) => 0.3 * (x - 2) ** 2), label: "II", color: 1 }],
              points: [{ x: 2, y: 0, label: "2" }],
            }),
          },
          {
            label: "III",
            plot: mini("Começa subindo forte até um máximo alto perto de x = 0,5, desce bastante até encostar no eixo em x = 2 e depois sobe.", {
              x: [-0.2, 3.1], y: [-0.3, 3.2],
              curves: [{ f: between(0, 3, (x) => 3 * (x ** 3 / 3 - 1.25 * x * x + x) + 1), label: "III", color: 1 }],
              points: [{ x: 2, y: 0, label: "2" }],
            }),
          },
          {
            label: "IV",
            plot: mini("Desce desde o começo até um mínimo perto de x = 0,8 e depois sobe rápido.", {
              x: [-0.2, 3.1], y: [-0.3, 3.2],
              curves: [{ f: between(0, 3, (x) => 0.8 + 0.6 * (x - 0.8) ** 2), label: "IV", color: 1 }],
              points: [{ x: 2, y: 0, label: "2" }],
            }),
          },
        ],
      },
    ),
    q(
      r`Sejam $f(x)=x^2$ e $g(x)=1-x^2$. Para cada $x\in(0,1)$, as retas tangentes a $f$ e a $g$ possuem um ponto de intersecção. Seja $C$ o conjunto de todos esses pontos de intersecção. Assinale o menor valor da primeira coordenada para os pontos de $C$:`,
      [
        r`Chame de $t\in(0,1)$ o ponto onde tiramos as duas tangentes.`,
        r`Tangente a $f$ em $t$: $y=t^2+2t(x-t)=2tx-t^2$. Tangente a $g$ em $t$: $y=(1-t^2)-2t(x-t)=-2tx+1+t^2$.`,
        r`Igualando: $2tx-t^2=-2tx+1+t^2\Rightarrow4tx=1+2t^2\Rightarrow x(t)=\dfrac{1}{4t}+\dfrac{t}{2}$.`,
        r`Minimizando: $x'(t)=-\dfrac{1}{4t^2}+\dfrac12=0\Rightarrow t^2=\dfrac12\Rightarrow t=\dfrac{\sqrt2}{2}$. É mínimo, porque $x'' =\dfrac{1}{2t^3}>0$.`,
        r`$x\!\left(\tfrac{\sqrt2}{2}\right)=\dfrac{1}{2\sqrt2}+\dfrac{\sqrt2}{4}=\dfrac{\sqrt2}{4}+\dfrac{\sqrt2}{4}=\dfrac{\sqrt2}{2}$.`,
      ],
      r`(A) $\dfrac{\sqrt2}{2}$`,
      {
        options: [
          r`$\dfrac{\sqrt2}{2}$`,
          r`$\dfrac{\sqrt3}{2}$`,
          r`$\dfrac{\sqrt2}{3}$`,
          r`$\dfrac{\sqrt3}{3}$`,
          "Não sei.",
        ],
      },
    ),
    q(
      r`Se $f(a)<g(a)<g(b)<f(b)$, então:

(I) A taxa de variação média em $[a,b]$ de $f$ é menor que a de $g$.

(II) $f$ pode ter taxa de variação média em $[a,b]$ igual a $0$.`,
      [
        r`As taxas médias são $\dfrac{f(b)-f(a)}{b-a}$ e $\dfrac{g(b)-g(a)}{b-a}$. Basta comparar os numeradores.`,
        r`$f(b)>g(b)$ e $f(a)<g(a)$, então $f(b)-f(a)>g(b)-g(a)$: a taxa de $f$ é **maior**. **I é falsa.**`,
        r`Da cadeia de desigualdades, $f(a)<f(b)$. Então $f(b)-f(a)>0$ e a taxa de $f$ é positiva, nunca $0$. **II é falsa.**`,
      ],
      r`(A) Ambas são falsas`,
      {
        options: [
          "Ambas são falsas",
          "Ambas são verdadeiras",
          r`apenas $I$ é verdadeira`,
          r`apenas $II$ é verdadeira`,
          "Não sei.",
        ],
      },
    ),
    q(
      r`Seja $L$ a reta tangente ao gráfico da função $y=x^3+7$ no ponto $(1,\,8)$. Assinale a área da região triangular formada por $L$ e pelos eixos $x$ e $y$:`,
      [
        r`$y'=3x^2$, então a inclinação em $x=1$ é $3$. A reta é $L:\ y=8+3(x-1)=3x+5$.`,
        r`Corta o eixo $y$ em $(0,\,5)$ e o eixo $x$ em $3x+5=0$, ou seja, $\left(-\frac53,\,0\right)$.`,
        r`O triângulo tem catetos $5$ e $\frac53$: área $=\dfrac12\cdot5\cdot\dfrac53=\dfrac{25}{6}$.`,
      ],
      r`(A) $\dfrac{25}{6}$`,
      {
        options: [
          r`$\dfrac{25}{6}$`,
          r`$\dfrac{23}{4}$`,
          r`$\dfrac{21}{5}$`,
          r`$\dfrac{27}{3}$`,
          "Não sei.",
        ],
      },
    ),
    q(
      r`Seja $h(x)=f(x)g(x)$, com $h(1)=24$, $g(1)=6$, $f'(1)=2$ e $h'(1)=20$. O valor de $g'(1)$ é:`,
      [
        r`De $h(1)=f(1)g(1)$: $24=f(1)\cdot6$, então $f(1)=4$.`,
        r`Regra do produto: $h'(1)=f'(1)g(1)+f(1)g'(1)$, ou seja, $20=2\cdot6+4\,g'(1)$.`,
        r`$4\,g'(1)=8$, então $g'(1)=2$.`,
      ],
      r`(A) $2$`,
      { options: [r`$2$`, r`$1$`, r`$-1$`, r`$0$`, "Não sei."] },
    ),
    q(
      r`Calcule a derivada de $f(x)=\dfrac{x^2-2x+3}{x-1}$.`,
      [
        r`Regra do quociente: $f'(x)=\dfrac{(2x-2)(x-1)-(x^2-2x+3)\cdot1}{(x-1)^2}$.`,
        r`Numerador: $(2x^2-4x+2)-(x^2-2x+3)=x^2-2x-1$.`,
        r`$f'(x)=\dfrac{x^2-2x-1}{(x-1)^2}$.`,
      ],
      r`(A) $\dfrac{x^2-2x-1}{(x-1)^2}$`,
      {
        options: [
          r`$\dfrac{x^2-2x-1}{(x-1)^2}$`,
          r`$\dfrac{x^2-2x+3}{(x-1)^2}$`,
          r`$\dfrac{x^2-3x+2}{(x-1)^2}$`,
          r`$\dfrac{x^2-2x+1}{(x-1)^2}$`,
          "Não sei.",
        ],
      },
    ),
  ],
};
