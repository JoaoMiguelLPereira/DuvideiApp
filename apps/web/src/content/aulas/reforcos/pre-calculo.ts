import type { Reforco } from "./types";

const r = String.raw;

/** Pré-cálculo: polinômios e inequações. */
export const PRE_CALCULO: Record<string, Reforco> = {
  polinomios: {
    after: [
      {
        id: "achar-raizes",
        title: "Como achar as raízes de um polinômio",
        blocks: [
          {
            type: "text",
            text: r`Um polinômio de grau $n$ tem exatamente $n$ raízes complexas, contando multiplicidades (Teorema Fundamental da Álgebra). Raízes complexas de polinômios com coeficientes reais vêm em pares conjugados: se $1+i$ é raiz, $1-i$ também é.`,
          },
          {
            type: "formula",
            title: "Teste das raízes racionais",
            text: r`Se $P(x)=a_nx^n+\dots+a_0$ tem coeficientes inteiros, toda raiz racional $\frac pq$ (fração irredutível) tem $p$ dividindo $a_0$ e $q$ dividindo $a_n$. Quando $a_n=1$, as raízes racionais são divisores inteiros de $a_0$.`,
          },
          {
            type: "example",
            statement: r`Fatore $x^3-2x^2-5x+6$.`,
            steps: [
              r`Candidatos: $\pm1,\pm2,\pm3,\pm6$. $P(1)=1-2-5+6=0$.`,
              r`Briot-Ruffini por $x-1$: quociente $x^2-x-6=(x-3)(x+2)$.`,
            ],
            answer: r`$(x-1)(x-3)(x+2)$`,
          },
          {
            type: "formula",
            title: "Relações de Girard (grau 3)",
            text: r`Para $ax^3+bx^2+cx+d$ com raízes $r_1,r_2,r_3$: $\ r_1+r_2+r_3=-\frac ba$, $\ r_1r_2+r_1r_3+r_2r_3=\frac ca$, $\ r_1r_2r_3=-\frac da$.`,
          },
          {
            type: "warning",
            text: r`A **multiplicidade** de uma raiz é quantas vezes o fator $(x-r)$ aparece. Em $(x-1)^2(x+2)$, $1$ é raiz dupla: o gráfico toca o eixo em $x=1$ sem atravessar.`,
          },
        ],
      },
    ],
    exercises: [
      [
        {
          statement: r`Qual é o grau e o coeficiente líder de $3x^4-x+2$?`,
          hint: r`O termo de maior expoente.`,
          steps: [r`$3x^4$.`],
          answer: r`Grau $4$, coeficiente líder $3$`,
        },
        {
          statement: r`Calcule $P(2)$ para $P(x)=x^3-2x+1$.`,
          hint: r`Substitua.`,
          steps: [r`$8-4+1$.`],
          answer: r`$5$`,
        },
        {
          statement: r`$x=2$ é raiz de $x^2-5x+6$?`,
          hint: r`Calcule $P(2)$.`,
          steps: [r`$4-10+6=0$.`],
          answer: r`Sim`,
        },
      ],
      [
        {
          statement: r`Fatore $x^3-2x^2-5x+6$.`,
          hint: r`$x=1$ é raiz.`,
          steps: [r`$(x-1)(x^2-x-6)$.`],
          answer: r`$(x-1)(x-3)(x+2)$`,
        },
        {
          statement: r`Divida $x^3+2x^2-x+3$ por $x+1$ (Briot-Ruffini).`,
          hint: r`Use $-1$ e os coeficientes $1,2,-1,3$.`,
          steps: [r`Linha de baixo: $1,\ 1,\ -2,\ 5$.`],
          answer: r`Quociente $x^2+x-2$, resto $5$`,
        },
        {
          statement: r`Qual é o resto da divisão de $x^{100}$ por $x+1$?`,
          hint: r`Teorema do resto: $P(-1)$.`,
          steps: [r`$(-1)^{100}=1$.`],
          answer: r`$1$`,
        },
      ],
      [
        {
          statement: r`Ache as raízes de $x^3-7x-6$.`,
          hint: r`Teste $-1$.`,
          steps: [r`$-1+7-6=0$; quociente $x^2-x-6$.`],
          answer: r`$-1$, $-2$ e $3$`,
        },
        {
          statement: r`Ache $a$ e $b$ para que $x^3+ax+b$ seja divisível por $(x-1)(x+2)$.`,
          hint: r`$P(1)=0$ e $P(-2)=0$.`,
          steps: [r`$1+a+b=0$ e $-8-2a+b=0$; subtraindo: $9+3a=0$.`],
          answer: r`$a=-3$ e $b=2$`,
        },
        {
          statement: r`Qual é a multiplicidade da raiz $1$ em $x^3-3x+2$?`,
          hint: r`Divida por $x-1$ duas vezes.`,
          steps: [r`$x^3-3x+2=(x-1)^2(x+2)$.`],
          answer: r`$2$ (raiz dupla)`,
        },
      ],
      [
        {
          statement: r`Ache a soma e o produto das raízes de $2x^3-6x^2+4x-8$.`,
          hint: r`Girard.`,
          steps: [r`Soma $-\frac{-6}2$; produto $-\frac{-8}2$.`],
          answer: r`Soma $3$ e produto $4$`,
        },
        {
          statement: r`Ache o polinômio de grau $3$ com raízes $1$, $2$ e $-3$ e com $P(0)=12$.`,
          hint: r`$P=a(x-1)(x-2)(x+3)$.`,
          steps: [r`$P(0)=a\cdot(-1)(-2)(3)=6a=12$.`],
          answer: r`$P(x)=2(x-1)(x-2)(x+3)$`,
        },
        {
          statement: r`Sabe-se que $P(1)=2$ e $P(-1)=4$. Qual é o resto da divisão de $P$ por $x^2-1$?`,
          hint: r`O resto é $ax+b$, com $P(\pm1)=\pm a+b$.`,
          steps: [r`$a+b=2$ e $-a+b=4$.`],
          answer: r`$-x+3$`,
        },
        {
          statement: r`Sabendo que $1+i$ é raiz de $x^3-x^2+2$, ache as outras raízes.`,
          hint: r`O conjugado também é raiz; o produto das três é $-2$.`,
          steps: [r`$(1+i)(1-i)=2$, então a terceira raiz é $\frac{-2}{2}$.`],
          answer: r`$1-i$ e $-1$`,
        },
      ],
    ],
  },

  inequacoes: {
    after: [
      {
        id: "produto-quociente",
        title: "Inequações produto e quociente, com o quadro de sinais",
        blocks: [
          {
            type: "list",
            items: [
              r`Passe tudo para um lado: a comparação tem que ser com **zero**.`,
              r`Fatore e ache os pontos onde cada fator zera.`,
              r`Monte o quadro: em cada intervalo, o sinal de cada fator; o sinal final é o produto.`,
              r`Escolha os intervalos com o sinal pedido. As raízes do **denominador** nunca entram.`,
            ],
          },
          {
            type: "example",
            statement: r`Resolva $\dfrac{(x^2-1)(x-3)}{x+2}\le0$.`,
            steps: [
              r`Pontos: $-2$, $-1$, $1$, $3$.`,
              r`Sinais da esquerda para a direita: $+,\ -,\ +,\ -,\ +$.`,
              r`Queremos $\le0$: os intervalos negativos, com as raízes do numerador e sem $-2$.`,
            ],
            answer: r`$(-2,-1]\cup[1,3]$`,
          },
          {
            type: "warning",
            text: r`Nunca multiplique os dois lados por uma expressão com $x$ (como $x-3$) sem saber o sinal dela: se for negativa, o sentido da desigualdade inverte. Passe tudo para um lado e use o quadro.`,
          },
        ],
      },
      {
        id: "modulo",
        title: "Inequações com módulo",
        blocks: [
          {
            type: "formula",
            title: "Com a > 0",
            text: r`$$|u|<a\iff-a<u<a\qquad\qquad|u|>a\iff u<-a\ \text{ou}\ u>a$$`,
          },
          {
            type: "text",
            text: r`Com mais de um módulo, divida a reta nos pontos onde cada módulo zera e resolva em cada pedaço, tirando os módulos com o sinal certo.`,
          },
        ],
      },
    ],
    exercises: [
      [
        {
          statement: r`Resolva $2x+5<1$.`,
          hint: r`Isole $x$.`,
          steps: [r`$2x<-4$.`],
          answer: r`$x<-2$`,
        },
        {
          statement: r`Resolva $x^2-4x\le0$.`,
          hint: r`$x(x-4)\le0$.`,
          steps: [r`Negativa entre as raízes.`],
          answer: r`$0\le x\le4$`,
        },
        {
          statement: r`Resolva $|x|<3$.`,
          hint: r`$-3<x<3$.`,
          steps: [r`Direto da regra.`],
          answer: r`$-3<x<3$`,
        },
      ],
      [
        {
          statement: r`Resolva $(x-1)(x+3)>0$.`,
          hint: r`Raízes $-3$ e $1$.`,
          steps: [r`Positiva fora das raízes.`],
          answer: r`$x<-3$ ou $x>1$`,
        },
        {
          statement: r`Resolva $|2x-1|\le5$.`,
          hint: r`$-5\le2x-1\le5$.`,
          steps: [r`$-4\le2x\le6$.`],
          answer: r`$-2\le x\le3$`,
        },
        {
          statement: r`Resolva $x^2+x-6\ge0$.`,
          hint: r`$(x+3)(x-2)$.`,
          steps: [r`Fora das raízes, incluindo-as.`],
          answer: r`$x\le-3$ ou $x\ge2$`,
        },
      ],
      [
        {
          statement: r`Resolva $\dfrac{x+2}{x-1}\ge0$.`,
          hint: r`Quadro com $-2$ e $1$; $1$ não entra.`,
          steps: [r`Sinais: $+,-,+$.`],
          answer: r`$x\le-2$ ou $x>1$`,
        },
        {
          statement: r`Resolva $2^{x^2}<16$.`,
          hint: r`$16=2^4$ e a base é maior que $1$.`,
          steps: [r`$x^2<4$.`],
          answer: r`$-2<x<2$`,
        },
        {
          statement: r`Resolva $\ln(x-2)<0$.`,
          hint: r`Domínio $x>2$ e $\ln u<0\iff0<u<1$.`,
          steps: [r`$0<x-2<1$.`],
          answer: r`$2<x<3$`,
        },
      ],
      [
        {
          statement: r`Resolva $\dfrac1x<x$.`,
          hint: r`$\frac{x^2-1}{x}>0$.`,
          steps: [r`Pontos $-1$, $0$, $1$; sinais $-,+,-,+$.`],
          answer: r`$-1<x<0$ ou $x>1$`,
          pitfalls: [r`Multiplicar por $x$ direto: para $x<0$ o sentido inverte.`],
        },
        {
          statement: r`Resolva $|x-1|+|x+2|\le5$.`,
          hint: r`Pedaços: $x<-2$, $-2\le x<1$, $x\ge1$.`,
          steps: [r`$x\ge1$: $2x+1\le5$, $x\le2$. Meio: $3\le5$, sempre. $x<-2$: $-2x-1\le5$, $x\ge-3$.`],
          answer: r`$-3\le x\le2$`,
        },
        {
          statement: r`Resolva $\dfrac{(x^2-1)(x-3)}{x+2}\le0$.`,
          hint: r`Pontos $-2,-1,1,3$.`,
          steps: [r`Sinais $+,-,+,-,+$.`],
          answer: r`$(-2,-1]\cup[1,3]$`,
        },
        {
          statement: r`Resolva $\sqrt{x+3}>x+1$.`,
          hint: r`Domínio $x\ge-3$. Separe $x+1<0$ e $x+1\ge0$.`,
          steps: [r`Se $-3\le x<-1$, o lado direito é negativo: vale.`, r`Se $x\ge-1$, eleve ao quadrado: $x^2+x-2<0$, ou seja, $-2<x<1$.`],
          answer: r`$-3\le x<1$`,
        },
      ],
    ],
  },
};
