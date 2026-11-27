import type { Lesson } from "../types";

const r = String.raw;

export const series: Lesson = {
  slug: "sequencias-e-series",
  title: "Sequências e séries",
  summary: "Somas infinitas: quando dão um número, e como escrever funções como polinômios.",
  goals: [
    "Calcular limites de sequências",
    "Somar séries geométricas e telescópicas",
    "Escolher o teste de convergência certo",
    "Achar raio de convergência e séries de Taylor",
  ],
  sections: [
    {
      id: "sequencias",
      title: "Sequências",
      blocks: [
        {
          type: "text",
          text: r`Uma sequência é uma lista infinita $a_1,a_2,a_3,\dots$. Ela **converge** se os termos se aproximam de um número quando $n\to\infty$. Na prática, calcule o limite como se $n$ fosse $x$: as técnicas do Cálculo 1 valem.`,
        },
        {
          type: "example",
          statement: r`Calcule $\displaystyle\lim_{n\to\infty}\frac{3n^2+1}{n^2+5n}$.`,
          steps: [r`Divida tudo por $n^2$: $\dfrac{3+\frac1{n^2}}{1+\frac5n}\to3$.`],
          answer: r`$3$`,
        },
      ],
    },
    {
      id: "series",
      title: "Séries: somar infinitos termos",
      blocks: [
        {
          type: "text",
          text: r`A série $\sum a_n$ é o limite das somas parciais $S_N=a_1+\dots+a_N$. Duas famílias têm soma exata e aparecem o tempo todo.`,
        },
        {
          type: "formula",
          title: "Geométrica e teste da divergência",
          text: r`$$\sum_{n=0}^\infty r^n=\frac{1}{1-r}\quad\text{se }|r|<1\ (\text{e diverge se }|r|\ge1)$$ Se $a_n$ **não** tende a $0$, a série diverge. A volta é falsa: $\frac1n\to0$, mas $\sum\frac1n$ diverge.`,
        },
        {
          type: "text",
          text: r`Numa série **telescópica**, cada termo cancela parte do próximo, e a soma parcial fica com poucos termos. O exemplo típico é $\frac1{n(n+1)}=\frac1n-\frac1{n+1}$.`,
        },
      ],
    },
    {
      id: "testes",
      title: "Testes de convergência",
      blocks: [
        {
          type: "list",
          items: [
            r`**Série p:** $\sum\frac1{n^p}$ converge se, e só se, $p>1$.`,
            r`**Comparação:** compare com uma série $p$ ou geométrica, olhando os termos de maior grau.`,
            r`**Razão:** se $\left|\frac{a_{n+1}}{a_n}\right|\to L$, converge com $L<1$ e diverge com $L>1$. Ótimo com fatorial e potências $c^n$. Com $L=1$, o teste não decide.`,
            r`**Alternada:** $\sum(-1)^nb_n$ com $b_n$ decrescendo a $0$ converge.`,
          ],
        },
        {
          type: "warning",
          text: r`Converge **absolutamente** quem converge mesmo com todos os sinais positivos. $\sum\frac{(-1)^n}{n}$ converge, mas só **condicionalmente**: sem os sinais, vira $\sum\frac1n$.`,
        },
      ],
    },
    {
      id: "taylor",
      title: "Séries de potências e de Taylor",
      blocks: [
        {
          type: "text",
          text: r`Uma série de potências $\sum c_nx^n$ converge num intervalo em volta do centro, de raio $R$. Ache $R$ pelo teste da razão e teste as pontas à parte.`,
        },
        {
          type: "formula",
          title: "Séries para guardar (centradas em 0)",
          text: r`$$e^x=\sum_{n=0}^\infty\frac{x^n}{n!}\qquad \sen x=\sum_{n=0}^\infty\frac{(-1)^nx^{2n+1}}{(2n+1)!}\qquad \cos x=\sum_{n=0}^\infty\frac{(-1)^nx^{2n}}{(2n)!}$$ $$\frac1{1-x}=\sum_{n=0}^\infty x^n\ (|x|<1)\qquad \ln(1+x)=\sum_{n=1}^\infty\frac{(-1)^{n+1}x^n}{n}\ (-1<x\le1)$$`,
        },
        {
          type: "plot",
          plot: {
            alt: "Seno de x e seus polinômios de Taylor de grau 1 e 3, que coincidem com o seno perto de zero.",
            caption: "Perto de 0, os polinômios de Taylor colam no seno; quanto maior o grau, mais longe a aproximação vale.",
            x: [-4, 4],
            y: [-2.5, 2.5],
            curves: [
              { f: Math.sin, label: "y = sen x", color: 1 },
              { f: (x) => x, label: "grau 1: x", color: 2, dashed: true },
              { f: (x) => x - x ** 3 / 6, label: "grau 3: x − x³/6", color: 3 },
            ],
          },
        },
        {
          type: "example",
          statement: r`Ache a série de $x\,e^{x^2}$ em torno de $0$.`,
          steps: [
            r`Troque $x$ por $x^2$ na série de $e^x$: $e^{x^2}=\displaystyle\sum\frac{x^{2n}}{n!}$.`,
            r`Multiplique por $x$.`,
          ],
          answer: r`$\displaystyle\sum_{n=0}^\infty\frac{x^{2n+1}}{n!}$, para todo $x$`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Calcule $\displaystyle\lim_{n\to\infty}\frac{2n-1}{5n+4}$.`,
        hint: r`Divida por $n$.`,
        steps: [r`$\dfrac{2-\frac1n}{5+\frac4n}\to\dfrac25$.`],
        answer: r`$\dfrac25$`,
      },
      {
        statement: r`Calcule $\displaystyle\sum_{n=0}^\infty\left(\frac13\right)^n$.`,
        hint: r`Geométrica com $r=\frac13$.`,
        steps: [r`$\dfrac1{1-\frac13}$.`],
        answer: r`$\dfrac32$`,
      },
      {
        statement: r`Decida se $\displaystyle\sum_{n=1}^\infty\frac{n}{n+1}$ converge.`,
        hint: r`Para onde vai o termo geral?`,
        steps: [r`$\dfrac{n}{n+1}\to1\ne0$. Pelo teste da divergência, diverge.`],
        answer: r`Diverge`,
      },
      {
        statement: r`Decida se $\displaystyle\sum_{n=1}^\infty\frac1{n^2}$ e $\displaystyle\sum_{n=1}^\infty\frac{1}{\sqrt n}$ convergem.`,
        hint: r`Séries $p$.`,
        steps: [r`A primeira tem $p=2>1$; a segunda, $p=\frac12\le1$.`],
        answer: r`A primeira converge; a segunda diverge`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\sum_{n=1}^\infty\frac{1}{n(n+1)}$.`,
        hint: r`$\frac1{n(n+1)}=\frac1n-\frac1{n+1}$.`,
        steps: [
          r`$S_N=\left(1-\frac12\right)+\left(\frac12-\frac13\right)+\dots+\left(\frac1N-\frac1{N+1}\right)=1-\frac1{N+1}$.`,
          r`$S_N\to1$.`,
        ],
        answer: r`$1$`,
      },
      {
        statement: r`Decida se $\displaystyle\sum_{n=1}^\infty\frac{2^n}{n!}$ converge.`,
        hint: r`Teste da razão.`,
        steps: [r`$\dfrac{a_{n+1}}{a_n}=\dfrac{2^{n+1}}{(n+1)!}\cdot\dfrac{n!}{2^n}=\dfrac{2}{n+1}\to0<1$.`],
        answer: r`Converge (a soma é $e^2-1$)`,
      },
      {
        statement: r`Decida se $\displaystyle\sum_{n=1}^\infty\frac{(-1)^{n+1}}{n}$ converge, e de que forma.`,
        hint: r`Teste da série alternada, e depois sem os sinais.`,
        steps: [
          r`$\frac1n$ decresce e tende a $0$: pela alternada, converge.`,
          r`Sem os sinais, vira $\sum\frac1n$, que diverge.`,
        ],
        answer: r`Converge condicionalmente (a soma é $\ln 2$)`,
      },
    ],
    [
      {
        statement: r`Ache o raio e o intervalo de convergência de $\displaystyle\sum_{n=1}^\infty\frac{x^n}{n}$.`,
        hint: r`Razão para o raio; nas pontas, compare com séries conhecidas.`,
        steps: [
          r`$\left|\dfrac{x^{n+1}}{n+1}\cdot\dfrac{n}{x^n}\right|\to|x|$: converge se $|x|<1$, logo $R=1$.`,
          r`Em $x=1$: $\sum\frac1n$ diverge. Em $x=-1$: $\sum\frac{(-1)^n}{n}$ converge (alternada).`,
        ],
        answer: r`$R=1$; intervalo $[-1,1)$`,
      },
      {
        statement: r`Decida se $\displaystyle\sum_{n=1}^\infty\frac{n}{n^3+1}$ converge.`,
        hint: r`Para $n$ grande, o termo se parece com $\frac1{n^2}$.`,
        steps: [r`$0<\dfrac{n}{n^3+1}<\dfrac{n}{n^3}=\dfrac1{n^2}$, e $\sum\frac1{n^2}$ converge.`],
        answer: r`Converge`,
      },
      {
        statement: r`Ache a série de $\dfrac1{1+x^2}$ em torno de $0$ e onde ela vale.`,
        hint: r`Troque $x$ por $-x^2$ na série de $\frac1{1-x}$.`,
        steps: [
          r`$\dfrac1{1-(-x^2)}=\displaystyle\sum(-x^2)^n$.`,
          r`Vale quando $|-x^2|<1$, ou seja, $|x|<1$.`,
        ],
        answer: r`$\displaystyle\sum_{n=0}^\infty(-1)^nx^{2n}$, para $|x|<1$`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\sum_{n=1}^\infty\frac{n}{2^n}$.`,
        hint: r`Derive $\sum x^n=\frac1{1-x}$, multiplique por $x$ e use $x=\frac12$.`,
        steps: [
          r`Derivando: $\displaystyle\sum_{n=1}^\infty nx^{n-1}=\frac1{(1-x)^2}$. Multiplicando por $x$: $\displaystyle\sum_{n=1}^\infty nx^n=\frac{x}{(1-x)^2}$.`,
          r`Com $x=\frac12$: $\dfrac{1/2}{1/4}$.`,
        ],
        answer: r`$2$`,
      },
      {
        statement: r`Use a série de Taylor para calcular $\displaystyle\lim_{x\to0}\frac{\sen x-x}{x^3}$.`,
        hint: r`$\sen x=x-\frac{x^3}6+\frac{x^5}{120}-\dots$`,
        steps: [
          r`$\sen x-x=-\dfrac{x^3}6+\dfrac{x^5}{120}-\dots$`,
          r`Dividindo por $x^3$: $-\dfrac16+\dfrac{x^2}{120}-\dots\to-\dfrac16$.`,
        ],
        answer: r`$-\dfrac16$`,
      },
      {
        statement: r`Ache o raio de convergência de $\displaystyle\sum_{n=1}^\infty\frac{n!}{n^n}x^n$.`,
        hint: r`Na razão, aparece $\left(\frac{n}{n+1}\right)^n$, que tende a $\frac1e$.`,
        steps: [
          r`$\dfrac{a_{n+1}}{a_n}=\dfrac{(n+1)!}{(n+1)^{n+1}}\cdot\dfrac{n^n}{n!}=\left(\dfrac{n}{n+1}\right)^n$.`,
          r`$\left(1+\frac1n\right)^{-n}\to\frac1e$. Converge se $\frac{|x|}e<1$.`,
        ],
        answer: r`$R=e$`,
      },
    ],
  ],
  moreTopics: [],
};
