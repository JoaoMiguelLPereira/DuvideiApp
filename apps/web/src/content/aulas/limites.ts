import { LIMITES_EXTRAS, withExtras } from "./exercicios-extras";
import type { Lesson } from "./types";

const r = String.raw;

const base: Lesson = {
  slug: "limites",
  title: "Limites",
  summary: "Para onde a função vai quando x chega perto de um ponto.",
  goals: [
    "Entender o que um limite diz sobre o gráfico",
    "Resolver indeterminações fatorando e racionalizando",
    "Calcular limites no infinito e achar assíntotas",
    "Decidir se uma função é contínua",
  ],
  sections: [
    {
      id: "a-ideia",
      title: "A ideia de limite",
      blocks: [
        {
          type: "text",
          text: r`O limite responde: "quando $x$ chega **perto** de $a$, de que número $f(x)$ chega perto?". Não importa o que acontece exatamente em $a$. A função pode até nem existir lá.`,
        },
        {
          type: "text",
          text: r`Veja $f(x)=\dfrac{x^2-4}{x-2}$. Em $x=2$ dá $\frac00$, que não é número. Mas para $x\ne 2$ dá para simplificar: $f(x)=x+2$. Perto de $2$, os valores chegam perto de $4$.`,
        },
        {
          type: "plot",
          plot: {
            alt: "Reta y igual a x mais 2 com um furo no ponto (2, 4).",
            caption: "Há um furo em x = 2, mas o limite existe e vale 4.",
            x: [-2, 5],
            y: [-1, 7],
            curves: [{ f: (x) => x + 2, label: "y = (x² − 4)/(x − 2)", color: 1 }],
            points: [{ x: 2, y: 4, open: true, label: "(2, 4)" }],
          },
        },
        {
          type: "formula",
          title: "Notação",
          text: r`$$\lim_{x\to a}f(x)=L$$ Lê-se: "o limite de $f(x)$ quando $x$ tende a $a$ é $L$".`,
        },
      ],
    },
    {
      id: "laterais",
      title: "Limites laterais",
      blocks: [
        {
          type: "text",
          text: r`Dá para chegar em $a$ por dois lados: pela esquerda, $x\to a^-$, e pela direita, $x\to a^+$. O limite só existe se os dois lados chegarem ao **mesmo** número.`,
        },
        {
          type: "example",
          statement: r`Existe $\displaystyle\lim_{x\to 0}\frac{|x|}{x}$?`,
          steps: [
            r`Pela direita, $x>0$ e $|x|=x$: o quociente é $1$.`,
            r`Pela esquerda, $x<0$ e $|x|=-x$: o quociente é $-1$.`,
            r`Os lados não concordam.`,
          ],
          answer: r`O limite não existe`,
        },
        {
          type: "text",
          text: r`Use os limites laterais sempre que houver módulo, função definida por partes ou denominador que zera.`,
        },
      ],
    },
    {
      id: "calculando",
      title: "Como calcular",
      blocks: [
        {
          type: "text",
          text: r`Primeiro, **substitua**. Se sair um número, acabou. Se sair $\frac00$, é uma indeterminação: existe um fator escondido que zera em cima e embaixo, e a tarefa é cancelá-lo.`,
        },
        {
          type: "list",
          items: [
            r`Polinômio sobre polinômio: **fatore** e cancele.`,
            r`Raiz quadrada: **racionalize**, multiplicando pelo conjugado.`,
            r`Fração dentro de fração: junte em uma fração só.`,
          ],
        },
        {
          type: "example",
          statement: r`Calcule $\displaystyle\lim_{x\to 4}\frac{\sqrt{x}-2}{x-4}$.`,
          steps: [
            r`Substituindo, dá $\frac00$. Há raiz, então multiplique pelo conjugado $\sqrt{x}+2$.`,
            r`$$\frac{\sqrt{x}-2}{x-4}\cdot\frac{\sqrt{x}+2}{\sqrt{x}+2}=\frac{x-4}{(x-4)(\sqrt{x}+2)}=\frac{1}{\sqrt{x}+2}$$`,
            r`Agora substitua $x=4$.`,
          ],
          answer: r`$\dfrac14$`,
        },
        {
          type: "warning",
          text: r`$\frac00$ não quer dizer zero, nem "não existe". Quer dizer "ainda não dá para saber". Já $\frac{5}{0}$ é outra história: a função explode, e o próximo assunto trata disso.`,
        },
      ],
    },
    {
      id: "infinito",
      title: "Infinito e assíntotas",
      blocks: [
        {
          type: "text",
          text: r`Se o numerador vai para um número diferente de zero e o denominador vai para zero, $f(x)$ cresce sem parar. O sinal de cada lado diz se é $+\infty$ ou $-\infty$, e a reta $x=a$ é uma **assíntota vertical**.`,
        },
        {
          type: "text",
          text: r`Quando $x\to\pm\infty$, quem manda é o termo de maior grau. Se o resultado é um número $L$, a reta $y=L$ é uma **assíntota horizontal**.`,
        },
        {
          type: "formula",
          title: "Polinômio sobre polinômio, com x no infinito",
          text: r`Divida tudo pela maior potência do **denominador**. Graus iguais: razão dos coeficientes principais. Grau maior embaixo: limite zero. Grau maior em cima: limite infinito.`,
        },
        {
          type: "plot",
          plot: {
            alt: "Gráfico de (2x + 1)/(x − 1), com assíntota vertical em x igual a 1 e horizontal em y igual a 2.",
            caption: "Assíntotas: x = 1 (vertical) e y = 2 (horizontal).",
            x: [-6, 8],
            y: [-5, 9],
            curves: [
              { f: (x) => (2 * x + 1) / (x - 1), label: "y = (2x + 1)/(x − 1)", color: 1 },
            ],
            guides: [{ x: 1 }, { y: 2 }],
          },
        },
        {
          type: "example",
          statement: r`Calcule $\displaystyle\lim_{x\to+\infty}\frac{3x^2-x}{2x^2+5}$.`,
          steps: [
            r`Divida em cima e embaixo por $x^2$: $\dfrac{3-\frac1x}{2+\frac{5}{x^2}}$.`,
            r`Os termos $\frac1x$ e $\frac{5}{x^2}$ vão para zero.`,
          ],
          answer: r`$\dfrac32$`,
        },
        {
          type: "warning",
          text: r`Com $x\to-\infty$, cuidado com a raiz: $\sqrt{x^2}=|x|=-x$, porque $x$ é negativo.`,
        },
      ],
    },
    {
      id: "fundamentais",
      title: "Limites fundamentais e confronto",
      blocks: [
        {
          type: "formula",
          title: "Dois limites para guardar",
          text: r`$$\lim_{x\to 0}\frac{\sen x}{x}=1\qquad\qquad \lim_{x\to\infty}\left(1+\frac1x\right)^{x}=e$$`,
        },
        {
          type: "text",
          text: r`No primeiro, o que está dentro do seno precisa ser igual ao denominador. Se não for, ajuste multiplicando e dividindo.`,
        },
        {
          type: "example",
          statement: r`Calcule $\displaystyle\lim_{x\to 0}\frac{\sen 5x}{\sen 3x}$.`,
          steps: [
            r`Faça aparecer o limite fundamental em cima e embaixo: $$\frac{\sen 5x}{\sen 3x}=\frac{\sen 5x}{5x}\cdot\frac{3x}{\sen 3x}\cdot\frac{5x}{3x}.$$`,
            r`Os dois primeiros fatores tendem a $1$, e o último é $\frac53$.`,
          ],
          answer: r`$\dfrac53$`,
        },
        {
          type: "formula",
          title: "Teorema do confronto",
          text: r`Se $g(x)\le f(x)\le h(x)$ perto de $a$, e $g$ e $h$ têm o mesmo limite $L$, então $f$ também tem limite $L$.`,
        },
        {
          type: "example",
          statement: r`Calcule $\displaystyle\lim_{x\to 0}x^2\sen\frac1x$.`,
          steps: [
            r`O seno fica sempre entre $-1$ e $1$: $-x^2\le x^2\sen\frac1x\le x^2$.`,
            r`As duas pontas tendem a $0$.`,
          ],
          answer: r`$0$`,
        },
      ],
    },
    {
      id: "continuidade",
      title: "Continuidade",
      blocks: [
        {
          type: "text",
          text: r`Uma função é contínua em $a$ quando o gráfico passa por lá sem furo e sem salto. Em símbolos, as três coisas precisam acontecer: $f(a)$ existe, o limite existe e os dois são iguais.`,
        },
        {
          type: "formula",
          title: "Continuidade em a",
          text: r`$$\lim_{x\to a}f(x)=f(a)$$`,
        },
        {
          type: "formula",
          title: "Teorema do valor intermediário",
          text: r`Se $f$ é contínua em $[a,b]$, ela passa por **todos** os valores entre $f(a)$ e $f(b)$. Em especial, se $f(a)$ e $f(b)$ têm sinais opostos, existe uma raiz entre $a$ e $b$.`,
        },
        {
          type: "example",
          statement: r`Mostre que $x^3+x-1=0$ tem solução entre $0$ e $1$.`,
          steps: [
            r`$f(x)=x^3+x-1$ é um polinômio, logo é contínua.`,
            r`$f(0)=-1<0$ e $f(1)=1>0$: os sinais são opostos.`,
          ],
          answer: r`Pelo teorema do valor intermediário, há uma raiz em $(0,1)$`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Calcule $\displaystyle\lim_{x\to -1}\left(2x^3-x+4\right)$.`,
        hint: r`É um polinômio: basta substituir.`,
        steps: [r`$2(-1)^3-(-1)+4=-2+1+4$.`],
        answer: r`$3$`,
      },
      {
        statement: r`Calcule $\displaystyle\lim_{x\to 3}\frac{x^2-9}{x-3}$.`,
        hint: r`Diferença de quadrados.`,
        steps: [
          r`Substituir dá $\frac00$. Fatore: $x^2-9=(x-3)(x+3)$.`,
          r`Cancele $x-3$. Sobra $x+3$, que em $x=3$ vale $6$.`,
        ],
        answer: r`$6$`,
      },
      {
        statement: r`Seja $f(x)=x+1$ se $x<1$, e $f(x)=4-x$ se $x\ge 1$. Existe $\displaystyle\lim_{x\to 1}f(x)$?`,
        hint: r`Calcule um lado de cada vez.`,
        steps: [
          r`Pela esquerda: $1+1=2$.`,
          r`Pela direita: $4-1=3$.`,
        ],
        answer: r`Não existe, porque os limites laterais são $2$ e $3$`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\lim_{x\to 0}\frac{\sqrt{x+9}-3}{x}$.`,
        hint: r`Multiplique pelo conjugado $\sqrt{x+9}+3$.`,
        steps: [
          r`$$\frac{(\sqrt{x+9}-3)(\sqrt{x+9}+3)}{x(\sqrt{x+9}+3)}=\frac{x}{x(\sqrt{x+9}+3)}=\frac{1}{\sqrt{x+9}+3}$$`,
          r`Em $x=0$: $\frac{1}{3+3}$.`,
        ],
        answer: r`$\dfrac16$`,
      },
      {
        statement: r`Calcule $\displaystyle\lim_{x\to+\infty}\frac{5x^3-2x}{2x^3+x^2+1}$ e diga qual assíntota isso revela.`,
        hint: r`Divida tudo por $x^3$.`,
        steps: [
          r`$\dfrac{5-\frac{2}{x^2}}{2+\frac1x+\frac{1}{x^3}}\to\dfrac52$.`,
        ],
        answer: r`$\dfrac52$; assíntota horizontal $y=\dfrac52$`,
      },
      {
        statement: r`Calcule $\displaystyle\lim_{x\to 0}\frac{\sen 4x}{\tg 7x}$.`,
        hint: r`Escreva a tangente como seno sobre cosseno.`,
        steps: [
          r`$\dfrac{\sen 4x}{\tg 7x}=\dfrac{\sen 4x}{\sen 7x}\cdot\cos 7x$.`,
          r`$\dfrac{\sen 4x}{\sen 7x}=\dfrac{\sen 4x}{4x}\cdot\dfrac{7x}{\sen 7x}\cdot\dfrac47\to\dfrac47$, e $\cos 7x\to 1$.`,
        ],
        answer: r`$\dfrac47$`,
      },
      {
        statement: r`Calcule $\displaystyle\lim_{x\to+\infty}\frac{2x+1}{\sqrt{4x^2+x}}$.`,
        hint: r`Divida em cima e embaixo por $x$; para $x>0$, $\sqrt{x^2}=x$.`,
        steps: [
          r`$\dfrac{2+\frac1x}{\sqrt{4+\frac1x}}$, porque $\dfrac{\sqrt{4x^2+x}}{x}=\sqrt{4+\frac1x}$ quando $x>0$.`,
          r`Com $x\to+\infty$: $\dfrac{2}{\sqrt4}$.`,
        ],
        answer: r`$1$`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\lim_{x\to-\infty}\left(\sqrt{x^2+6x}+x\right)$.`,
        hint: r`Racionalize e lembre que $\sqrt{x^2}=-x$ quando $x<0$.`,
        steps: [
          r`Multiplique pelo conjugado: $$\frac{(x^2+6x)-x^2}{\sqrt{x^2+6x}-x}=\frac{6x}{\sqrt{x^2+6x}-x}.$$`,
          r`Como $x<0$, $\sqrt{x^2+6x}=-x\sqrt{1+\frac6x}$.`,
          r`Divida em cima e embaixo por $-x$: $\dfrac{-6}{\sqrt{1+\frac6x}+1}\to\dfrac{-6}{2}$.`,
        ],
        answer: r`$-3$`,
      },
      {
        statement: r`Ache $a$ e $b$ para que seja contínua a função dada por $x^2+a$ se $x\le 1$, por $bx+1$ se $1<x<3$, e por $x+2a$ se $x\ge 3$.`,
        hint: r`Iguale os limites laterais em $x=1$ e em $x=3$.`,
        steps: [
          r`Em $x=1$: $1+a=b+1$, logo $a=b$.`,
          r`Em $x=3$: $3b+1=3+2a$.`,
          r`Com $a=b$: $3b+1=3+2b$, e então $b=2$.`,
        ],
        answer: r`$a=2$ e $b=2$`,
      },
      {
        statement: r`Calcule $\displaystyle\lim_{x\to 0}\frac{1-\cos 3x}{x^2}$.`,
        hint: r`Multiplique em cima e embaixo por $1+\cos 3x$.`,
        steps: [
          r`$\dfrac{1-\cos 3x}{x^2}=\dfrac{1-\cos^2 3x}{x^2(1+\cos 3x)}=\dfrac{\sen^2 3x}{x^2}\cdot\dfrac{1}{1+\cos 3x}$.`,
          r`$\dfrac{\sen^2 3x}{x^2}=9\left(\dfrac{\sen 3x}{3x}\right)^2\to 9$.`,
          r`$\dfrac{1}{1+\cos 3x}\to\dfrac12$.`,
        ],
        answer: r`$\dfrac92$`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\lim_{x\to 0}\frac{\sqrt[3]{8+x}-2}{\sqrt{1+x}-1}$.`,
        hint: r`Use $u^3-8=(u-2)(u^2+2u+4)$ com $u=\sqrt[3]{8+x}$.`,
        steps: [
          r`Com $u=\sqrt[3]{8+x}$, temos $u^3-8=x$, logo $u-2=\dfrac{x}{u^2+2u+4}$.`,
          r`Pelo conjugado, $\sqrt{1+x}-1=\dfrac{x}{\sqrt{1+x}+1}$.`,
          r`Dividindo, o $x$ cancela: $\dfrac{\sqrt{1+x}+1}{u^2+2u+4}$.`,
          r`Quando $x\to 0$, $u\to 2$: $\dfrac{2}{4+4+4}$.`,
        ],
        answer: r`$\dfrac16$`,
      },
      {
        statement: r`Ache $a$ e $b$ tais que $\displaystyle\lim_{x\to 2}\frac{x^2+ax+b}{x^2-x-2}=5$.`,
        hint: r`O denominador zera em $x=2$. O que precisa acontecer com o numerador?`,
        steps: [
          r`Se o numerador não zerasse em $2$, o quociente explodiria. Logo $4+2a+b=0$, isto é, $b=-4-2a$.`,
          r`Fatore: $x^2+ax-4-2a=(x-2)(x+2+a)$ e $x^2-x-2=(x-2)(x+1)$.`,
          r`Cancelando, o limite é $\dfrac{4+a}{3}=5$, portanto $a=11$ e $b=-26$.`,
        ],
        answer: r`$a=11$ e $b=-26$`,
      },
      {
        statement: r`Seja $f$ contínua em $[0,2]$ com $f(0)=f(2)$. Prove que existe $c\in[0,1]$ com $f(c)=f(c+1)$.`,
        hint: r`Estude a função $g(x)=f(x+1)-f(x)$.`,
        steps: [
          r`Defina $g(x)=f(x+1)-f(x)$ em $[0,1]$. Ela é contínua, por ser diferença de contínuas.`,
          r`$g(0)=f(1)-f(0)$ e $g(1)=f(2)-f(1)=f(0)-f(1)=-g(0)$.`,
          r`Se $g(0)=0$, tome $c=0$. Se não, $g(0)$ e $g(1)$ têm sinais opostos.`,
          r`Pelo teorema do valor intermediário, existe $c$ em $(0,1)$ com $g(c)=0$, que é o que queríamos.`,
        ],
        answer: r`Existe $c\in[0,1]$ com $g(c)=0$, isto é, $f(c+1)=f(c)$`,
      },
    ],
  ],
  moreTopics: ["limites", "continuidade"],
};

/** com os exercícios a mais, para o bloco de limites passar de 20 questões */
export const limites: Lesson = withExtras(base, LIMITES_EXTRAS);
