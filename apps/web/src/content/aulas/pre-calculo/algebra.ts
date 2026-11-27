import type { Lesson } from "../types";

const r = String.raw;

export const algebra: Lesson = {
  slug: "algebra",
  title: "Álgebra básica",
  summary: "Potências, raízes, fatoração e frações: as contas de todo dia no Cálculo.",
  goals: [
    "Usar as regras de potências e raízes sem decorar casos",
    "Reconhecer produtos notáveis e fatorar",
    "Simplificar frações algébricas",
    "Racionalizar denominadores",
  ],
  sections: [
    {
      id: "potencias-e-raizes",
      title: "Potências e raízes",
      blocks: [
        {
          type: "text",
          text: r`Uma potência $a^n$ é $a$ multiplicado por ele mesmo $n$ vezes. As regras saem dessa ideia: multiplicar potências de mesma base soma os expoentes, dividir subtrai.`,
        },
        {
          type: "formula",
          title: "Regras de potência (a, b > 0)",
          text: r`$$a^m a^n=a^{m+n}\qquad \frac{a^m}{a^n}=a^{m-n}\qquad (a^m)^n=a^{mn}\qquad (ab)^n=a^nb^n$$ $$a^0=1\qquad a^{-n}=\frac{1}{a^n}\qquad a^{p/q}=\sqrt[q]{a^p}$$`,
        },
        {
          type: "warning",
          text: r`$(a+b)^2$ **não** é $a^2+b^2$, e $\sqrt{a+b}$ **não** é $\sqrt a+\sqrt b$. As regras valem para produto e divisão, nunca para soma.`,
        },
        {
          type: "example",
          statement: r`Simplifique $\dfrac{2^3\cdot 4^{-1}}{8^{1/3}}$.`,
          steps: [
            r`Escreva tudo na base $2$: $4^{-1}=2^{-2}$ e $8^{1/3}=(2^3)^{1/3}=2$.`,
            r`Junte os expoentes: $2^{3-2-1}=2^0$.`,
          ],
          answer: r`$1$`,
        },
      ],
    },
    {
      id: "fatoracao",
      title: "Produtos notáveis e fatoração",
      blocks: [
        {
          type: "text",
          text: r`Fatorar é escrever uma soma como produto. É o que permite cancelar termos e resolver equações, e no Cálculo vai aparecer em quase todo limite.`,
        },
        {
          type: "formula",
          title: "Para reconhecer de cara",
          text: r`$$(a\pm b)^2=a^2\pm 2ab+b^2\qquad a^2-b^2=(a-b)(a+b)$$ $$a^3-b^3=(a-b)(a^2+ab+b^2)\qquad a^3+b^3=(a+b)(a^2-ab+b^2)$$`,
        },
        {
          type: "list",
          items: [
            r`**Fator comum:** sempre tente primeiro. $6x^2+9x=3x(2x+3)$.`,
            r`**Trinômio:** $x^2+sx+p=(x+m)(x+n)$ quando $m+n=s$ e $mn=p$.`,
            r`**Agrupamento:** $ax+ay+bx+by=(a+b)(x+y)$.`,
          ],
        },
        {
          type: "example",
          statement: r`Fatore $2x^3-18x$.`,
          steps: [
            r`Fator comum: $2x(x^2-9)$.`,
            r`Diferença de quadrados: $x^2-9=(x-3)(x+3)$.`,
          ],
          answer: r`$2x(x-3)(x+3)$`,
        },
      ],
    },
    {
      id: "fracoes",
      title: "Frações algébricas",
      blocks: [
        {
          type: "text",
          text: r`Para simplificar uma fração, fatore em cima e embaixo e cancele os **fatores** iguais. Para somar, use o mesmo denominador, como com números.`,
        },
        {
          type: "warning",
          text: r`Só se cancela o que está multiplicando. Em $\dfrac{x+2}{x}$ não dá para cortar o $x$: ele está somando no numerador.`,
        },
        {
          type: "example",
          statement: r`Simplifique $\dfrac{x^2-1}{x^2+2x+1}$.`,
          steps: [
            r`Fatore: $x^2-1=(x-1)(x+1)$ e $x^2+2x+1=(x+1)^2$.`,
            r`Cancele um fator $x+1$, lembrando que $x\ne -1$.`,
          ],
          answer: r`$\dfrac{x-1}{x+1}$, com $x\ne -1$`,
        },
      ],
    },
    {
      id: "racionalizacao",
      title: "Racionalização",
      blocks: [
        {
          type: "text",
          text: r`Racionalizar é tirar a raiz do denominador. Com uma raiz só, multiplique por ela. Com soma ou diferença, multiplique pelo **conjugado**, que troca o sinal do meio, e use $(a-b)(a+b)=a^2-b^2$.`,
        },
        {
          type: "example",
          statement: r`Racionalize $\dfrac{6}{\sqrt5-\sqrt2}$.`,
          steps: [
            r`Multiplique em cima e embaixo por $\sqrt5+\sqrt2$.`,
            r`Embaixo: $(\sqrt5)^2-(\sqrt2)^2=3$. Em cima: $6(\sqrt5+\sqrt2)$.`,
          ],
          answer: r`$2(\sqrt5+\sqrt2)$`,
        },
        {
          type: "text",
          text: r`No Cálculo, o mesmo truque desfaz indeterminações $\frac00$ em limites com raiz.`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Simplifique $\dfrac{2^5\cdot 2^{-3}}{2^{-1}}$.`,
        hint: r`Some os expoentes de cima e subtraia o de baixo.`,
        steps: [r`$2^{5-3-(-1)}=2^3$.`],
        answer: r`$8$`,
      },
      {
        statement: r`Calcule $27^{2/3}+16^{-1/2}$.`,
        hint: r`Primeiro a raiz, depois a potência.`,
        steps: [
          r`$27^{2/3}=(\sqrt[3]{27})^2=3^2=9$.`,
          r`$16^{-1/2}=\dfrac{1}{\sqrt{16}}=\dfrac14$.`,
        ],
        answer: r`$\dfrac{37}{4}$`,
      },
      {
        statement: r`Desenvolva $(2x-3)^2$.`,
        hint: r`Quadrado da diferença.`,
        steps: [r`$(2x)^2-2\cdot 2x\cdot 3+3^2$.`],
        answer: r`$4x^2-12x+9$`,
      },
      {
        statement: r`Fatore $x^2-5x+6$.`,
        hint: r`Dois números com soma $5$ e produto $6$.`,
        steps: [r`$2+3=5$ e $2\cdot3=6$, então $x^2-5x+6=(x-2)(x-3)$.`],
        answer: r`$(x-2)(x-3)$`,
      },
    ],
    [
      {
        statement: r`Simplifique $\dfrac{x^2-9}{x^2+6x+9}$.`,
        hint: r`Em cima, diferença de quadrados; embaixo, quadrado perfeito.`,
        steps: [r`$\dfrac{(x-3)(x+3)}{(x+3)^2}$. Cancele um $x+3$.`],
        answer: r`$\dfrac{x-3}{x+3}$, com $x\ne -3$`,
      },
      {
        statement: r`Racionalize $\dfrac{4}{3-\sqrt5}$.`,
        hint: r`Conjugado: $3+\sqrt5$.`,
        steps: [
          r`Embaixo: $9-5=4$. Em cima: $4(3+\sqrt5)$.`,
          r`O $4$ cancela.`,
        ],
        answer: r`$3+\sqrt5$`,
      },
      {
        statement: r`Simplifique $\dfrac{\frac1x-\frac1y}{x-y}$, com $x\ne y$.`,
        hint: r`Junte a fração de cima e repare que $y-x=-(x-y)$.`,
        steps: [
          r`$\dfrac1x-\dfrac1y=\dfrac{y-x}{xy}=\dfrac{-(x-y)}{xy}$.`,
          r`Dividir por $x-y$ cancela esse fator.`,
        ],
        answer: r`$-\dfrac{1}{xy}$`,
      },
    ],
    [
      {
        statement: r`Fatore completamente $x^4-16$.`,
        hint: r`Diferença de quadrados duas vezes.`,
        steps: [
          r`$x^4-16=(x^2-4)(x^2+4)$.`,
          r`$x^2-4=(x-2)(x+2)$. Já $x^2+4$ não fatora nos reais.`,
        ],
        answer: r`$(x-2)(x+2)(x^2+4)$`,
      },
      {
        statement: r`Simplifique $\sqrt{50}+\sqrt{18}-\sqrt8$.`,
        hint: r`Tire o maior quadrado perfeito de cada raiz.`,
        steps: [r`$5\sqrt2+3\sqrt2-2\sqrt2$.`],
        answer: r`$6\sqrt2$`,
      },
      {
        statement: r`Simplifique $\dfrac{x^3-1}{x^2-1}$.`,
        hint: r`Diferença de cubos em cima.`,
        steps: [
          r`$x^3-1=(x-1)(x^2+x+1)$ e $x^2-1=(x-1)(x+1)$.`,
          r`Cancele $x-1$.`,
        ],
        answer: r`$\dfrac{x^2+x+1}{x+1}$, com $x\ne 1$ e $x\ne -1$`,
      },
    ],
    [
      {
        statement: r`Racionalize $\dfrac{1}{\sqrt[3]{2}-1}$.`,
        hint: r`Use $a^3-b^3=(a-b)(a^2+ab+b^2)$ com $a=\sqrt[3]2$ e $b=1$.`,
        steps: [
          r`Multiplique em cima e embaixo por $\sqrt[3]4+\sqrt[3]2+1$.`,
          r`Embaixo fica $(\sqrt[3]2)^3-1^3=2-1=1$.`,
        ],
        answer: r`$\sqrt[3]4+\sqrt[3]2+1$`,
      },
      {
        statement: r`Se $x+\dfrac1x=3$, calcule $x^2+\dfrac1{x^2}$ e $x^3+\dfrac1{x^3}$.`,
        hint: r`Eleve a igualdade ao quadrado e ao cubo.`,
        steps: [
          r`$\left(x+\frac1x\right)^2=x^2+2+\frac1{x^2}=9$, logo $x^2+\frac1{x^2}=7$.`,
          r`$\left(x+\frac1x\right)^3=x^3+\frac1{x^3}+3\left(x+\frac1x\right)$, então $27=x^3+\frac1{x^3}+9$.`,
        ],
        answer: r`$7$ e $18$`,
      },
      {
        statement: r`Escreva $\sqrt{7+4\sqrt3}$ sem a raiz de fora.`,
        hint: r`Procure $(a+b\sqrt3)^2=7+4\sqrt3$.`,
        steps: [
          r`$(a+b\sqrt3)^2=a^2+3b^2+2ab\sqrt3$. Queremos $a^2+3b^2=7$ e $ab=2$.`,
          r`$a=2$ e $b=1$ servem: $(2+\sqrt3)^2=4+3+4\sqrt3$.`,
        ],
        answer: r`$2+\sqrt3$`,
      },
    ],
  ],
  moreTopics: [],
};
