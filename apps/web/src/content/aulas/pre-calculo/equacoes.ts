import type { Lesson } from "../types";

const r = String.raw;

export const equacoes: Lesson = {
  slug: "equacoes",
  title: "Equações e inequações",
  summary: "Do 1º grau ao módulo: achar x e saber em que intervalo ele vale.",
  goals: [
    "Resolver equações de 1º e 2º grau e sistemas",
    "Conferir soluções de equações com raiz e fração",
    "Trabalhar com módulo",
    "Resolver inequações com o estudo do sinal",
  ],
  sections: [
    {
      id: "primeiro-e-segundo-grau",
      title: "1º e 2º grau",
      blocks: [
        {
          type: "text",
          text: r`No 1º grau, isole o $x$: o que soma passa subtraindo, o que multiplica passa dividindo. No 2º grau, $ax^2+bx+c=0$, tente fatorar; se não sair de cabeça, use a fórmula.`,
        },
        {
          type: "formula",
          title: "Fórmula de Bhaskara",
          text: r`$$x=\frac{-b\pm\sqrt{\Delta}}{2a},\qquad \Delta=b^2-4ac$$ $\Delta>0$: duas raízes. $\Delta=0$: uma raiz dupla. $\Delta<0$: nenhuma raiz real. A soma das raízes é $-\frac ba$ e o produto, $\frac ca$.`,
        },
        {
          type: "example",
          statement: r`Resolva $2x^2-3x-2=0$.`,
          steps: [
            r`$\Delta=9+16=25$.`,
            r`$x=\dfrac{3\pm5}{4}$.`,
          ],
          answer: r`$x=2$ ou $x=-\dfrac12$`,
        },
      ],
    },
    {
      id: "raiz-e-fracao",
      title: "Equações com raiz e fração",
      blocks: [
        {
          type: "text",
          text: r`Para tirar a raiz, isole e eleve ao quadrado. Para tirar a fração, multiplique pelo denominador. Os dois passos podem criar soluções falsas, então **confira** cada resposta na equação original.`,
        },
        {
          type: "example",
          statement: r`Resolva $\sqrt{2x+3}=x$.`,
          steps: [
            r`Eleve ao quadrado: $2x+3=x^2$, isto é, $x^2-2x-3=0$, com raízes $3$ e $-1$.`,
            r`Confira: $x=3$ dá $\sqrt9=3$, certo. $x=-1$ dá $\sqrt1=-1$, falso.`,
          ],
          answer: r`$x=3$`,
        },
      ],
    },
    {
      id: "modulo",
      title: "Módulo",
      blocks: [
        {
          type: "text",
          text: r`$|x|$ é a distância de $x$ até o zero, então nunca é negativo: $|x|=x$ se $x\ge0$ e $|x|=-x$ se $x<0$. E $|x-a|$ é a distância entre $x$ e $a$.`,
        },
        {
          type: "formula",
          title: "Com k > 0",
          text: r`$$|x|=k\iff x=\pm k\qquad |x|<k\iff -k<x<k\qquad |x|>k\iff x<-k\ \text{ou}\ x>k$$`,
        },
        {
          type: "example",
          statement: r`Resolva $|x-2|\le 3$.`,
          steps: [
            r`$-3\le x-2\le 3$.`,
            r`Some $2$ nos três lados.`,
          ],
          answer: r`$-1\le x\le 5$`,
        },
      ],
    },
    {
      id: "inequacoes",
      title: "Inequações e estudo do sinal",
      blocks: [
        {
          type: "text",
          text: r`Uma inequação pergunta onde algo é positivo ou negativo. O caminho é sempre o mesmo: passe tudo para um lado, fatore, ache os zeros e estude o sinal de cada fator entre eles.`,
        },
        {
          type: "plot",
          plot: {
            alt: "Parábola x ao quadrado menos x menos 6, cortando o eixo x em -2 e 3, negativa entre eles.",
            caption: "A parábola fica abaixo do eixo só entre as raízes −2 e 3.",
            x: [-4, 5],
            y: [-7, 7],
            curves: [{ f: (x) => x * x - x - 6, label: "y = x² − x − 6", color: 1 }],
            points: [
              { x: -2, y: 0, label: "−2" },
              { x: 3, y: 0, label: "3" },
            ],
          },
        },
        {
          type: "warning",
          text: r`Multiplicar ou dividir uma inequação por número negativo **inverte** o sinal. E nunca multiplique pelo denominador sem saber o sinal dele: estude o sinal da fração inteira.`,
        },
        {
          type: "example",
          statement: r`Resolva $x^2-x-6<0$.`,
          steps: [
            r`Fatore: $(x-3)(x+2)<0$. Zeros em $-2$ e $3$.`,
            r`O produto é negativo quando os fatores têm sinais opostos, o que só acontece entre as raízes.`,
          ],
          answer: r`$-2<x<3$`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Resolva $3(x-2)=2x+5$.`,
        hint: r`Faça a distributiva e isole o $x$.`,
        steps: [r`$3x-6=2x+5$, logo $x=11$.`],
        answer: r`$x=11$`,
      },
      {
        statement: r`Resolva $x^2-7x+10=0$.`,
        hint: r`Soma $7$, produto $10$.`,
        steps: [r`$(x-2)(x-5)=0$.`],
        answer: r`$x=2$ ou $x=5$`,
      },
      {
        statement: r`Resolva $|x-4|=3$.`,
        hint: r`$x-4$ vale $3$ ou $-3$.`,
        steps: [r`$x-4=3$ dá $x=7$; $x-4=-3$ dá $x=1$.`],
        answer: r`$x=1$ ou $x=7$`,
      },
      {
        statement: r`Resolva $2x-5<7$.`,
        hint: r`Isole como numa equação; aqui não há divisão por negativo.`,
        steps: [r`$2x<12$, logo $x<6$.`],
        answer: r`$x<6$`,
      },
    ],
    [
      {
        statement: r`Resolva $x^2-4x-5\le 0$.`,
        hint: r`Ache as raízes e veja onde a parábola fica abaixo do eixo.`,
        steps: [
          r`$x^2-4x-5=(x-5)(x+1)$, com zeros em $-1$ e $5$.`,
          r`A parábola abre para cima: fica $\le 0$ entre as raízes, incluindo-as.`,
        ],
        answer: r`$[-1,5]$`,
      },
      {
        statement: r`Resolva o sistema $2x+3y=12$ e $x-y=1$.`,
        hint: r`Isole $x$ na segunda e substitua.`,
        steps: [
          r`$x=y+1$. Na primeira: $2y+2+3y=12$, então $y=2$.`,
          r`$x=2+1=3$.`,
        ],
        answer: r`$x=3$ e $y=2$`,
      },
      {
        statement: r`Resolva $\sqrt{x+3}=x-3$.`,
        hint: r`Eleve ao quadrado e confira as respostas.`,
        steps: [
          r`$x+3=x^2-6x+9$, ou seja, $x^2-7x+6=0$: raízes $1$ e $6$.`,
          r`$x=6$: $\sqrt9=3$, certo. $x=1$: $\sqrt4=2$ e $1-3=-2$, falso.`,
        ],
        answer: r`$x=6$`,
      },
    ],
    [
      {
        statement: r`Resolva $\dfrac{x-3}{x+1}\le 0$.`,
        hint: r`Estude o sinal de cada fator. O denominador não pode zerar.`,
        steps: [
          r`Zeros: $x=3$ no numerador e $x=-1$ no denominador.`,
          r`A fração é negativa quando os sinais diferem, o que ocorre entre $-1$ e $3$. Ela vale $0$ em $x=3$; em $x=-1$ não existe.`,
        ],
        answer: r`$(-1,3]$`,
      },
      {
        statement: r`Resolva $|2x-1|<5$.`,
        hint: r`$-5<2x-1<5$.`,
        steps: [r`$-4<2x<6$, logo $-2<x<3$.`],
        answer: r`$-2<x<3$`,
      },
      {
        statement: r`Para quais valores de $k$ a equação $x^2+kx+9=0$ tem uma única raiz real?`,
        hint: r`Raiz dupla acontece quando $\Delta=0$.`,
        steps: [r`$\Delta=k^2-36=0$.`],
        answer: r`$k=6$ ou $k=-6$`,
      },
    ],
    [
      {
        statement: r`Resolva $x^4-5x^2+4=0$.`,
        hint: r`Chame $x^2$ de $u$.`,
        steps: [
          r`$u^2-5u+4=0$ dá $u=1$ ou $u=4$.`,
          r`$x^2=1$ e $x^2=4$.`,
        ],
        answer: r`$x=\pm1$ ou $x=\pm2$`,
      },
      {
        statement: r`Resolva $\dfrac1x<2$.`,
        hint: r`Passe tudo para um lado: $\dfrac{1-2x}{x}<0$.`,
        steps: [
          r`$\dfrac1x-2=\dfrac{1-2x}{x}$. Zeros: $x=\frac12$ em cima e $x=0$ embaixo.`,
          r`Estudando os sinais, a fração é negativa para $x<0$ e para $x>\frac12$.`,
        ],
        answer: r`$(-\infty,0)\cup\left(\frac12,+\infty\right)$`,
      },
      {
        statement: r`Resolva $|x-1|+|x+2|=5$.`,
        hint: r`Separe em três casos, pelos pontos $x=-2$ e $x=1$.`,
        steps: [
          r`Se $x\ge1$: $(x-1)+(x+2)=5$ dá $x=2$, que serve.`,
          r`Se $-2\le x<1$: $(1-x)+(x+2)=3$, que nunca é $5$.`,
          r`Se $x<-2$: $(1-x)-(x+2)=5$ dá $x=-3$, que serve.`,
        ],
        answer: r`$x=-3$ ou $x=2$`,
      },
    ],
  ],
  moreTopics: [],
};
