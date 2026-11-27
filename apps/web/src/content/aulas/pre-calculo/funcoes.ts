import type { Lesson } from "../types";

const r = String.raw;

export const funcoesBasicas: Lesson = {
  slug: "funcoes",
  title: "Funções e gráficos",
  summary: "Retas e parábolas, domínio, composição e inversa.",
  goals: [
    "Achar a reta que passa por dois pontos",
    "Encontrar vértice e raízes de uma parábola",
    "Calcular domínio, composição e inversa",
    "Reconhecer funções pares e ímpares",
  ],
  sections: [
    {
      id: "funcao-afim",
      title: "Função afim: retas",
      blocks: [
        {
          type: "text",
          text: r`Em $f(x)=mx+b$, o gráfico é uma reta. O número $m$ é a **inclinação**: quanto $y$ sobe quando $x$ anda $1$. O $b$ é onde a reta corta o eixo $y$.`,
        },
        {
          type: "formula",
          title: "Reta por dois pontos",
          text: r`$$m=\frac{y_2-y_1}{x_2-x_1}\qquad\qquad y-y_1=m(x-x_1)$$`,
        },
        {
          type: "example",
          statement: r`Ache a reta que passa por $(1,2)$ e $(3,8)$.`,
          steps: [
            r`$m=\dfrac{8-2}{3-1}=3$.`,
            r`$y-2=3(x-1)$.`,
          ],
          answer: r`$y=3x-1$`,
        },
      ],
    },
    {
      id: "quadratica",
      title: "Função quadrática: parábolas",
      blocks: [
        {
          type: "text",
          text: r`Em $f(x)=ax^2+bx+c$, o gráfico é uma parábola, para cima se $a>0$ e para baixo se $a<0$. O ponto mais alto ou mais baixo é o **vértice**, e é ele que responde perguntas de máximo e mínimo.`,
        },
        {
          type: "formula",
          title: "Vértice",
          text: r`$$x_v=-\frac{b}{2a}\qquad y_v=f(x_v)$$ O $x_v$ também é a média das raízes, quando elas existem.`,
        },
        {
          type: "plot",
          plot: {
            alt: "Parábola x ao quadrado menos 6x mais 5 com vértice em (3, -4) e raízes 1 e 5.",
            caption: "Vértice em (3, −4), no meio das raízes 1 e 5.",
            x: [-1, 7],
            y: [-5, 6],
            curves: [{ f: (x) => x * x - 6 * x + 5, label: "y = x² − 6x + 5", color: 1 }],
            points: [
              { x: 3, y: -4, label: "vértice" },
              { x: 1, y: 0 },
              { x: 5, y: 0 },
            ],
          },
        },
        {
          type: "example",
          statement: r`Ache o vértice de $y=x^2-6x+5$.`,
          steps: [
            r`$x_v=\dfrac{6}{2}=3$.`,
            r`$y_v=9-18+5=-4$.`,
          ],
          answer: r`$(3,-4)$`,
        },
      ],
    },
    {
      id: "composicao-e-inversa",
      title: "Domínio, composição e inversa",
      blocks: [
        {
          type: "list",
          items: [
            r`**Domínio:** os $x$ permitidos. Corte quem zera denominador, quem deixa raiz par negativa e quem deixa logaritmo sem argumento positivo.`,
            r`**Composição:** em $f(g(x))$, aplique primeiro $g$ e depois $f$.`,
            r`**Inversa:** escreva $y=f(x)$, isole $x$ e troque as letras. Ela só existe se a função for injetora; às vezes é preciso restringir o domínio.`,
          ],
        },
        {
          type: "example",
          statement: r`Com $f(x)=2x+1$ e $g(x)=x^2$, calcule $f(g(2))$ e $g(f(2))$.`,
          steps: [
            r`$g(2)=4$ e $f(4)=9$.`,
            r`$f(2)=5$ e $g(5)=25$.`,
          ],
          answer: r`$f(g(2))=9$ e $g(f(2))=25$`,
        },
      ],
    },
    {
      id: "simetrias",
      title: "Funções pares e ímpares",
      blocks: [
        {
          type: "text",
          text: r`Uma função é **par** se $f(-x)=f(x)$: o gráfico é espelhado no eixo $y$, como $x^2$. É **ímpar** se $f(-x)=-f(x)$: o gráfico é simétrico em relação à origem, como $x^3$. A maioria das funções não é nenhuma das duas.`,
        },
        {
          type: "example",
          statement: r`$f(x)=x^3-x$ é par, ímpar ou nenhuma?`,
          steps: [r`$f(-x)=-x^3+x=-(x^3-x)=-f(x)$.`],
          answer: r`Ímpar`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Ache a reta que passa por $(-1,5)$ e $(2,-1)$.`,
        hint: r`Comece pela inclinação.`,
        steps: [
          r`$m=\dfrac{-1-5}{2-(-1)}=-2$.`,
          r`$y-5=-2(x+1)$.`,
        ],
        answer: r`$y=-2x+3$`,
      },
      {
        statement: r`Ache o vértice de $y=-x^2+4x+1$.`,
        hint: r`$x_v=-\frac{b}{2a}$.`,
        steps: [
          r`$x_v=-\dfrac{4}{-2}=2$.`,
          r`$y_v=-4+8+1=5$.`,
        ],
        answer: r`$(2,5)$, um máximo`,
      },
      {
        statement: r`Com $f(x)=3x-2$, resolva $f(x)=10$ e calcule $f(f(1))$.`,
        hint: r`Para a segunda parte, calcule $f(1)$ primeiro.`,
        steps: [
          r`$3x-2=10$ dá $x=4$.`,
          r`$f(1)=1$, e $f(1)=1$ de novo.`,
        ],
        answer: r`$x=4$; $f(f(1))=1$`,
      },
      {
        statement: r`Qual é o domínio de $f(x)=\dfrac{1}{x^2-4}$?`,
        hint: r`O denominador não pode zerar.`,
        steps: [r`$x^2-4=0$ em $x=\pm2$.`],
        answer: r`Todos os reais menos $-2$ e $2$`,
      },
    ],
    [
      {
        statement: r`Encontre a inversa de $f(x)=\dfrac{x+3}{2}$.`,
        hint: r`Isole $x$ em $y=\frac{x+3}{2}$.`,
        steps: [r`$2y=x+3$, logo $x=2y-3$.`],
        answer: r`$f^{-1}(x)=2x-3$`,
      },
      {
        statement: r`Qual é o domínio de $f(x)=\sqrt{x^2-9}$?`,
        hint: r`É preciso $x^2\ge 9$.`,
        steps: [r`$x^2\ge9$ quando $x\le-3$ ou $x\ge3$.`],
        answer: r`$(-\infty,-3]\cup[3,+\infty)$`,
      },
      {
        statement: r`Ache a função quadrática com raízes $1$ e $5$ que passa por $(0,10)$.`,
        hint: r`Escreva $f(x)=a(x-1)(x-5)$.`,
        steps: [
          r`$f(0)=a\cdot5=10$, logo $a=2$.`,
          r`$2(x-1)(x-5)=2x^2-12x+10$.`,
        ],
        answer: r`$f(x)=2x^2-12x+10$`,
      },
    ],
    [
      {
        statement: r`Entre os retângulos de perímetro $40$, qual tem a maior área?`,
        hint: r`Com lados $x$ e $20-x$, a área é uma parábola.`,
        steps: [
          r`$A(x)=x(20-x)=-x^2+20x$.`,
          r`Vértice em $x=10$: $A=10\cdot10$.`,
        ],
        answer: r`O quadrado de lado $10$, com área $100$`,
      },
      {
        statement: r`Ache a inversa de $f(x)=x^2-2x$, com $x\ge1$.`,
        hint: r`Complete o quadrado: $x^2-2x=(x-1)^2-1$.`,
        steps: [
          r`$y=(x-1)^2-1$, logo $(x-1)^2=y+1$.`,
          r`Como $x\ge1$, $x-1=\sqrt{y+1}$.`,
        ],
        answer: r`$f^{-1}(x)=1+\sqrt{x+1}$, com $x\ge-1$`,
      },
      {
        statement: r`Classifique como par, ímpar ou nenhuma: $f(x)=x^3-x$, $g(x)=x^4+x^2$ e $h(x)=x^2+x$.`,
        hint: r`Calcule cada uma em $-x$.`,
        steps: [
          r`$f(-x)=-x^3+x=-f(x)$.`,
          r`$g(-x)=x^4+x^2=g(x)$.`,
          r`$h(-x)=x^2-x$, que não é $h(x)$ nem $-h(x)$.`,
        ],
        answer: r`$f$ é ímpar, $g$ é par e $h$ não é nenhuma`,
      },
    ],
    [
      {
        statement: r`Para quais $m$ a reta $y=mx$ toca a parábola $y=x^2+1$ em um único ponto?`,
        hint: r`Iguale e exija $\Delta=0$.`,
        steps: [
          r`$x^2+1=mx$, isto é, $x^2-mx+1=0$.`,
          r`Um único ponto quando $\Delta=m^2-4=0$.`,
        ],
        answer: r`$m=2$ ou $m=-2$`,
      },
      {
        statement: r`Sabendo que $f(x+1)=x^2+3x$ para todo $x$, ache $f(x)$.`,
        hint: r`Chame $t=x+1$, ou seja, $x=t-1$.`,
        steps: [
          r`$f(t)=(t-1)^2+3(t-1)=t^2-2t+1+3t-3$.`,
          r`$f(t)=t^2+t-2$. Troque $t$ por $x$.`,
        ],
        answer: r`$f(x)=x^2+x-2$`,
      },
      {
        statement: r`Uma loja vende $100-2p$ unidades por dia ao preço $p$, e cada unidade custa $10$. Qual preço dá o maior lucro, e quanto é esse lucro?`,
        hint: r`Lucro é $(p-10)$ vezes a quantidade vendida.`,
        steps: [
          r`$L(p)=(p-10)(100-2p)$, uma parábola para baixo com raízes $10$ e $50$.`,
          r`O vértice fica no meio: $p=30$.`,
          r`$L(30)=20\cdot40$.`,
        ],
        answer: r`Preço $30$, com lucro $800$`,
      },
    ],
  ],
  moreTopics: [],
};
