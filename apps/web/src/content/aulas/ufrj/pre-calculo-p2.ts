import type { Lesson } from "../types";

const r = String.raw;

export const polinomios: Lesson = {
  slug: "polinomios",
  title: "Polinômios",
  summary: "Divisão, Briot-Ruffini, teorema do resto, raízes racionais e relações de Girard.",
  goals: [
    "Dividir polinômios pela chave e por Briot-Ruffini",
    "Usar o teorema do resto",
    "Achar raízes e fatorar",
    "Usar soma e produto das raízes",
  ],
  sections: [
    {
      id: "divisao",
      title: "Divisão e Briot-Ruffini",
      blocks: [
        {
          type: "text",
          text: r`Dividir $P$ por $D$ é achar $Q$ e $R$ com $P=D\cdot Q+R$, e grau de $R$ menor que o de $D$. Para dividir por $x-a$, o **Briot-Ruffini** é o atalho: só os coeficientes e a raiz $a$.`,
        },
        {
          type: "example",
          statement: r`Divida $x^3-2x^2+3$ por $x-1$.`,
          steps: [
            r`Coeficientes $1,\ -2,\ 0,\ 3$ (não esqueça o $0$ de $x$). Com $a=1$: desce $1$; $1\cdot1-2=-1$; $-1\cdot1+0=-1$; $-1\cdot1+3=2$.`,
          ],
          answer: r`$Q=x^2-x-1$ e $R=2$`,
        },
      ],
    },
    {
      id: "resto-e-raizes",
      title: "Teorema do resto e raízes",
      blocks: [
        {
          type: "formula",
          title: "Teorema do resto",
          text: r`O resto da divisão de $P(x)$ por $x-a$ é $P(a)$. Em especial, $a$ é raiz se, e só se, $P$ é divisível por $x-a$.`,
        },
        {
          type: "list",
          items: [
            r`**Raízes racionais:** numa equação com coeficientes inteiros, as raízes racionais $\frac pq$ têm $p$ dividindo o termo independente e $q$ dividindo o coeficiente principal. Teste os candidatos.`,
            r`**Girard (grau 3):** em $ax^3+bx^2+cx+d$, a soma das raízes é $-\frac ba$ e o produto é $-\frac da$.`,
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Calcule $P(-1)$ para $P(x)=2x^3-x+5$.`,
        hint: r`Substitua.`,
        steps: [r`$-2+1+5$.`],
        answer: r`$4$`,
      },
      {
        statement: r`Ache o resto de $x^4-3x+1$ por $x-2$.`,
        hint: r`Teorema do resto.`,
        steps: [r`$P(2)=16-6+1$.`],
        answer: r`$11$`,
      },
    ],
    [
      {
        statement: r`Divida $x^3-6x^2+11x-6$ por $x-1$ e ache todas as raízes.`,
        hint: r`Briot-Ruffini e depois Bhaskara.`,
        steps: [
          r`Coeficientes $1,-6,11,-6$ com $a=1$: $1,-5,6$ e resto $0$.`,
          r`$x^2-5x+6=(x-2)(x-3)$.`,
        ],
        answer: r`Raízes $1$, $2$ e $3$`,
      },
      {
        statement: r`Ache $k$ para que $x^3+kx-6$ seja divisível por $x-2$.`,
        hint: r`$P(2)=0$.`,
        steps: [r`$8+2k-6=0$.`],
        answer: r`$k=-1$`,
      },
    ],
    [
      {
        statement: r`Ache as raízes de $2x^3-3x^2-3x+2$.`,
        hint: r`Teste os candidatos $\pm1,\pm2,\pm\frac12$.`,
        steps: [
          r`$P(2)=16-12-6+2=0$. Dividindo por $x-2$: $2x^2+x-1$.`,
          r`$2x^2+x-1=(2x-1)(x+1)$.`,
        ],
        answer: r`$2$, $\dfrac12$ e $-1$`,
      },
      {
        statement: r`As raízes de $x^3-4x^2+x+6$ são inteiras. Use Girard para achá-las.`,
        hint: r`Soma $4$ e produto $-6$; teste divisores de $6$.`,
        steps: [r`$P(-1)=-1-4-1+6=0$. Dividindo: $x^2-5x+6$, com raízes $2$ e $3$. Soma $4$ e produto $-6$ conferem.`],
        answer: r`$-1$, $2$ e $3$`,
      },
    ],
    [
      {
        statement: r`$P(1)=3$ e $P(2)=5$. Qual é o resto da divisão de $P(x)$ por $(x-1)(x-2)$?`,
        hint: r`O resto tem grau no máximo $1$: $R=ax+b$, com $R(1)=P(1)$ e $R(2)=P(2)$.`,
        steps: [r`$a+b=3$ e $2a+b=5$: $a=2$ e $b=1$.`],
        answer: r`$R(x)=2x+1$`,
      },
    ],
  ],
  moreTopics: [],
};

export const funcoesUfrj: Lesson = {
  slug: "funcoes-modular-exponencial-log",
  title: "Funções",
  summary: "Função modular, exponencial e logarítmica: gráficos, inversas e equações.",
  goals: [
    "Esboçar gráficos com módulo",
    "Trabalhar com exponencial e logaritmo como funções",
    "Achar inversas e resolver equações com módulo",
  ],
  sections: [
    {
      id: "modular",
      title: "Função modular",
      blocks: [
        {
          type: "text",
          text: r`Para desenhar $y=|f(x)|$, desenhe $f$ e espelhe para cima a parte que estiver abaixo do eixo $x$. Para resolver equações com módulo, separe em casos pelo sinal de dentro.`,
        },
        {
          type: "plot",
          plot: {
            alt: "Gráfico de x ao quadrado menos 4 tracejado e de seu módulo, que espelha para cima a parte entre -2 e 2.",
            caption: "Entre −2 e 2, a parábola ficava abaixo do eixo; com o módulo, ela é espelhada.",
            x: [-3.5, 3.5],
            y: [-4.5, 6],
            curves: [
              { f: (x) => x * x - 4, label: "y = x² − 4", color: 2, dashed: true },
              { f: (x) => Math.abs(x * x - 4), label: "y = |x² − 4|", color: 1 },
            ],
          },
        },
      ],
    },
    {
      id: "exp-log",
      title: "Exponencial e logarítmica",
      blocks: [
        {
          type: "text",
          text: r`$f(x)=a^x$ e $g(x)=\log_ax$ são inversas: o gráfico de uma é o da outra espelhado em $y=x$. A exponencial tem domínio $\mathbb R$ e imagem $(0,\infty)$; o logaritmo, o contrário.`,
        },
        {
          type: "formula",
          title: "Crescente ou decrescente",
          text: r`Base $a>1$: as duas crescem. Base $0<a<1$: as duas decrescem. Isso importa nas inequações da próxima aula.`,
        },
        {
          type: "example",
          statement: r`Ache a inversa de $f(x)=2^{x-1}$.`,
          steps: [r`$y=2^{x-1}$ dá $x-1=\log_2y$.`],
          answer: r`$f^{-1}(x)=1+\log_2x$, para $x>0$`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Para $f(x)=|2x-4|$, ache o zero e $f(0)$.`,
        hint: r`O módulo zera onde o de dentro zera.`,
        steps: [r`$2x-4=0$ em $x=2$. $f(0)=|-4|$.`],
        answer: r`Zero em $x=2$; $f(0)=4$`,
      },
      {
        statement: r`Qual é o domínio de $f(x)=\ln(5-x)$?`,
        hint: r`Argumento positivo.`,
        steps: [r`$5-x>0$.`],
        answer: r`$x<5$`,
      },
    ],
    [
      {
        statement: r`Para $f(x)=3\cdot2^x$, calcule $f(3)$ e resolva $f(x)=96$.`,
        hint: r`Divida $96$ por $3$.`,
        steps: [r`$f(3)=24$. $2^x=32$.`],
        answer: r`$f(3)=24$ e $x=5$`,
      },
      {
        statement: r`Ache a inversa de $f(x)=\log_3(x+2)$.`,
        hint: r`Isole $x$: $3^y=x+2$.`,
        steps: [r`$x=3^y-2$.`],
        answer: r`$f^{-1}(x)=3^x-2$`,
      },
    ],
    [
      {
        statement: r`Resolva $|x-2|=2x+1$.`,
        hint: r`Separe $x\ge2$ e $x<2$, e confira.`,
        steps: [
          r`$x\ge2$: $x-2=2x+1$ dá $x=-3$, fora do caso.`,
          r`$x<2$: $2-x=2x+1$ dá $x=\frac13$, que serve.`,
        ],
        answer: r`$x=\dfrac13$`,
      },
      {
        statement: r`Quantas soluções tem $|x^2-4|=3$?`,
        hint: r`$x^2-4=3$ ou $x^2-4=-3$. Veja o gráfico da aula.`,
        steps: [r`$x^2=7$ ou $x^2=1$: $\pm\sqrt7$ e $\pm1$.`],
        answer: r`$4$ soluções`,
      },
    ],
    [
      {
        statement: r`Para quais $x$ vale $\log_2x>\log_4x$?`,
        hint: r`$\log_4x=\frac{\log_2x}2$.`,
        steps: [r`$\log_2x>\frac{\log_2x}2$ equivale a $\log_2x>0$.`],
        answer: r`$x>1$`,
      },
    ],
  ],
  moreTopics: [],
};

export const inequacoes: Lesson = {
  slug: "inequacoes",
  title: "Inequações",
  summary: "Produto, quociente, módulo, exponencial e logaritmo, com o estudo do sinal.",
  goals: [
    "Montar o quadro de sinais",
    "Resolver inequações-quociente sem multiplicar pelo denominador",
    "Resolver inequações com módulo, exponencial e logaritmo",
  ],
  sections: [
    {
      id: "quadro-de-sinais",
      title: "Quadro de sinais",
      blocks: [
        {
          type: "text",
          text: r`Passe tudo para um lado, fatore, marque os zeros de cada fator na reta e veja o sinal de cada um em cada intervalo. O sinal do produto ou do quociente é o produto dos sinais.`,
        },
        {
          type: "warning",
          text: r`Em quocientes, o zero do denominador nunca entra na resposta. E não multiplique pelo denominador sem saber o sinal dele.`,
        },
        {
          type: "example",
          statement: r`Resolva $(x-1)(x+2)(x-4)\le0$.`,
          steps: [
            r`Zeros: $-2$, $1$ e $4$. Para $x$ muito grande, o produto é positivo, e o sinal alterna a cada zero.`,
            r`Negativo antes de $-2$ e entre $1$ e $4$; os zeros entram.`,
          ],
          answer: r`$x\le-2$ ou $1\le x\le4$`,
        },
      ],
    },
    {
      id: "exp-log",
      title: "Exponenciais e logarítmicas",
      blocks: [
        {
          type: "formula",
          title: "Mesma base",
          text: r`Base $a>1$: $a^u<a^v\iff u<v$. Base $0<a<1$: o sentido **inverte**. Com logaritmo, vale o mesmo, mais a condição de domínio (argumento positivo).`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Resolva $3-2x\ge7$.`,
        hint: r`Ao dividir por $-2$, o sinal inverte.`,
        steps: [r`$-2x\ge4$, logo $x\le-2$.`],
        answer: r`$x\le-2$`,
      },
      {
        statement: r`Resolva $x^2-9>0$.`,
        hint: r`Fora das raízes.`,
        steps: [r`Raízes $\pm3$; a parábola é positiva fora delas.`],
        answer: r`$x<-3$ ou $x>3$`,
      },
    ],
    [
      {
        statement: r`Resolva $\dfrac{2x-1}{x-3}>1$.`,
        hint: r`Passe o $1$ para o lado esquerdo e junte.`,
        steps: [
          r`$\dfrac{2x-1-(x-3)}{x-3}=\dfrac{x+2}{x-3}>0$.`,
          r`Zeros $-2$ e $3$: positivo fora deles.`,
        ],
        answer: r`$x<-2$ ou $x>3$`,
      },
      {
        statement: r`Resolva $|x+1|\ge3$.`,
        hint: r`$x+1\ge3$ ou $x+1\le-3$.`,
        steps: [r`$x\ge2$ ou $x\le-4$.`],
        answer: r`$x\le-4$ ou $x\ge2$`,
      },
    ],
    [
      {
        statement: r`Resolva $\left(\dfrac12\right)^x>8$.`,
        hint: r`$8=\left(\frac12\right)^{-3}$ e a base é menor que $1$.`,
        steps: [r`$\left(\frac12\right)^x>\left(\frac12\right)^{-3}$, com o sentido invertido: $x<-3$.`],
        answer: r`$x<-3$`,
      },
      {
        statement: r`Resolva $\dfrac{x^2-4}{x}\le0$.`,
        hint: r`Zeros $-2$, $0$ e $2$.`,
        steps: [r`O quociente é negativo para $x<-2$ e para $0<x<2$; vale $0$ em $\pm2$; não existe em $0$.`],
        answer: r`$x\le-2$ ou $0<x\le2$`,
      },
    ],
    [
      {
        statement: r`Resolva $\log_{1/3}(x-1)>-2$.`,
        hint: r`Domínio $x>1$; a base é menor que $1$.`,
        steps: [
          r`$-2=\log_{1/3}9$. Com base menor que $1$, o sentido inverte: $x-1<9$.`,
          r`Junto com $x>1$.`,
        ],
        answer: r`$1<x<10$`,
      },
    ],
  ],
  moreTopics: [],
};
