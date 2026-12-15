import type { Lesson } from "../types";

const r = String.raw;

export const integraisEPvi: Lesson = {
  slug: "integrais-e-problema-do-valor-inicial",
  title: "Integrais e Problema do Valor Inicial",
  summary:
    "Achar a função a partir da derivada e de um valor conhecido: o +C deixa de ser qualquer e vira um número.",
  goals: [
    "achar uma função a partir da derivada e de um valor dela",
    "resolver quando o dado é a segunda derivada",
    "achar posição e velocidade a partir da aceleração",
  ],
  sections: [
    {
      id: "pvi",
      title: "O problema do valor inicial",
      blocks: [
        {
          type: "text",
          text: r`Um **problema de valor inicial** (PVI) dá a derivada de uma função desconhecida e o valor dela em um ponto: $$y'=f(x),\qquad y(x_0)=y_0.$$ Integrando, $y=\int f(x)\,dx=F(x)+C$: são infinitas curvas, todas "paralelas" (uma é a outra deslocada na vertical). A condição $y(x_0)=y_0$ escolhe **uma** delas, porque fixa o $C$.`,
        },
        {
          type: "example",
          statement: r`Resolva $y'=2x$ com $y(1)=5$.`,
          steps: [
            r`Integre: $y=x^2+C$.`,
            r`Use a condição: $y(1)=1+C=5$, então $C=4$.`,
          ],
          answer: r`$y=x^2+4$`,
        },
        {
          type: "plot",
          plot: {
            alt: "Várias parábolas y igual a x ao quadrado mais C, deslocadas na vertical; a de C igual a 4 passa pelo ponto (1, 5).",
            caption: r`Algumas soluções de $y'=2x$. Só $y=x^2+4$ passa por $(1,5)$.`,
            x: [-2.5, 2.5],
            y: [-2, 10],
            curves: [
              { f: (x) => x * x, label: "C = 0", color: 2, dashed: true },
              { f: (x) => x * x + 4, label: "C = 4", color: 1 },
              { f: (x) => x * x - 1, label: "C = −1", color: 3, dashed: true },
            ],
            points: [{ x: 1, y: 5, label: "(1, 5)" }],
          },
        },
        {
          type: "formula",
          title: "Pelo Teorema Fundamental",
          text: r`$$y(x)=y_0+\int_{x_0}^{x} f(t)\,dt$$ Já sai com a condição embutida: em $x=x_0$ a integral vale $0$ e sobra $y_0$.`,
        },
      ],
    },
    {
      id: "segunda-ordem",
      title: "Quando é a segunda derivada",
      blocks: [
        {
          type: "text",
          text: r`Com $y''=f(x)$, integra-se **duas vezes**, e cada integração traz uma constante nova. Por isso são necessárias **duas** condições, como $y(x_0)$ e $y'(x_0)$.`,
        },
        {
          type: "example",
          statement: r`Resolva $y''=6x$ com $y(0)=1$ e $y'(0)=2$.`,
          steps: [
            r`Primeira integração: $y'=3x^2+C_1$. Com $y'(0)=2$, $C_1=2$.`,
            r`Segunda: $y=x^3+2x+C_2$. Com $y(0)=1$, $C_2=1$.`,
          ],
          answer: r`$y=x^3+2x+1$`,
        },
        {
          type: "warning",
          text: r`Ache cada constante **assim que ela aparece**. Deixar $C_1$ para depois e integrar de novo faz surgir um $C_1x$ que muita gente esquece.`,
        },
      ],
    },
    {
      id: "movimento",
      title: "Movimento: aceleração, velocidade e posição",
      blocks: [
        {
          type: "formula",
          title: "As três ligadas pela derivada",
          text: r`$$v(t)=s'(t)\qquad a(t)=v'(t)$$ Indo ao contrário: $v=\int a\,dt$ e $s=\int v\,dt$. A velocidade inicial $v(0)$ e a posição inicial $s(0)$ são as condições do PVI.`,
        },
        {
          type: "example",
          statement: r`Uma bola é lançada para cima a $20$ m/s, de $5$ m de altura. Use $g=10$ m/s². Qual a altura máxima?`,
          steps: [
            r`$a(t)=-10$, então $v(t)=-10t+C_1$, e $v(0)=20$ dá $v(t)=-10t+20$.`,
            r`$s(t)=-5t^2+20t+C_2$, e $s(0)=5$ dá $s(t)=-5t^2+20t+5$.`,
            r`Altura máxima quando $v=0$: $t=2$ s, e $s(2)=-20+40+5=25$.`,
          ],
          answer: r`$25$ m, em $t=2$ s`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Resolva $y'=3x^2$ com $y(0)=2$.`,
        hint: r`Integre e use $x=0$.`,
        steps: [r`$y=x^3+C$; $y(0)=C=2$.`],
        answer: r`$y=x^3+2$`,
      },
      {
        statement: r`Resolva $y'=\cos x$ com $y(0)=1$.`,
        hint: r`Uma primitiva de $\cos x$ é $\sen x$.`,
        steps: [r`$y=\sen x+C$; $y(0)=0+C=1$.`],
        answer: r`$y=\sen x+1$`,
      },
      {
        statement: r`Resolva $y'=e^x$ com $y(0)=3$.`,
        hint: r`$e^0=1$.`,
        steps: [r`$y=e^x+C$; $y(0)=1+C=3$, então $C=2$.`],
        answer: r`$y=e^x+2$`,
      },
      {
        statement: r`Resolva $y'=\dfrac1x$ ($x>0$) com $y(1)=0$.`,
        hint: r`$\ln1=0$.`,
        steps: [r`$y=\ln x+C$; $y(1)=0+C=0$.`],
        answer: r`$y=\ln x$`,
      },
    ],
    [
      {
        statement: r`Resolva $y'=4x^3-2x+1$ com $y(1)=3$.`,
        hint: r`Integre termo a termo.`,
        steps: [
          r`$y=x^4-x^2+x+C$.`,
          r`$y(1)=1-1+1+C=3$, então $C=2$.`,
        ],
        answer: r`$y=x^4-x^2+x+2$`,
      },
      {
        statement: r`Resolva $y'=\sqrt x$ com $y(4)=0$.`,
        hint: r`$\int x^{1/2}\,dx=\frac23x^{3/2}$, e $4^{3/2}=8$.`,
        steps: [
          r`$y=\dfrac23x^{3/2}+C$.`,
          r`$y(4)=\dfrac{16}3+C=0$, então $C=-\dfrac{16}3$.`,
        ],
        answer: r`$y=\dfrac23x^{3/2}-\dfrac{16}3$`,
      },
      {
        statement: r`Resolva $y''=2$ com $y(0)=1$ e $y'(0)=-3$.`,
        hint: r`Integre duas vezes, achando cada constante na hora.`,
        steps: [
          r`$y'=2x+C_1$ e $y'(0)=-3$: $y'=2x-3$.`,
          r`$y=x^2-3x+C_2$ e $y(0)=1$: $C_2=1$.`,
        ],
        answer: r`$y=x^2-3x+1$`,
      },
      {
        statement: r`A velocidade de uma partícula é $v(t)=3t^2+2$ m/s e ela parte de $s(0)=4$ m. Onde ela está em $t=2$ s?`,
        hint: r`$s=\int v\,dt$.`,
        steps: [
          r`$s(t)=t^3+2t+C$ e $s(0)=4$: $s(t)=t^3+2t+4$.`,
          r`$s(2)=8+4+4=16$.`,
        ],
        answer: r`$16$ m`,
      },
    ],
    [
      {
        statement: r`Resolva $y'=\sec^2x$ com $y\!\left(\frac\pi4\right)=3$, para $-\frac\pi2<x<\frac\pi2$.`,
        hint: r`A derivada de $\tg x$ é $\sec^2x$, e $\tg\frac\pi4=1$.`,
        steps: [r`$y=\tg x+C$; $1+C=3$, então $C=2$.`],
        answer: r`$y=\tg x+2$`,
      },
      {
        statement: r`Resolva $y''=12x^2-6$ com $y(0)=1$ e $y(1)=2$.`,
        understand: r`Aqui as duas condições são valores de $y$, não de $y'$: as constantes saem de um sistema.`,
        hint: r`Integre duas vezes deixando $C_1$ e $C_2$ e depois use as duas condições.`,
        steps: [
          r`$y'=4x^3-6x+C_1$ e $y=x^4-3x^2+C_1x+C_2$.`,
          r`$y(0)=C_2=1$.`,
          r`$y(1)=1-3+C_1+1=C_1-1=2$, então $C_1=3$.`,
        ],
        answer: r`$y=x^4-3x^2+3x+1$`,
      },
      {
        statement: r`Um carro a $30$ m/s freia com desaceleração constante de $6$ m/s². Quanto tempo leva para parar e quantos metros anda freando?`,
        hint: r`$a=-6$, $v(0)=30$, $s(0)=0$.`,
        steps: [
          r`$v(t)=30-6t$, que zera em $t=5$ s.`,
          r`$s(t)=30t-3t^2$, e $s(5)=150-75=75$.`,
        ],
        answer: r`Para em $5$ s, depois de $75$ m`,
        pitfalls: [r`Usar a desaceleração com sinal positivo: o carro nunca pararia.`],
      },
      {
        statement: r`Resolva $y'=x\,e^{x^2}$ com $y(0)=2$.`,
        hint: r`Substituição $u=x^2$, $du=2x\,dx$.`,
        steps: [
          r`$\displaystyle\int x\,e^{x^2}dx=\frac12e^{x^2}+C$.`,
          r`$y(0)=\dfrac12+C=2$, então $C=\dfrac32$.`,
        ],
        answer: r`$y=\dfrac{e^{x^2}+3}{2}$`,
      },
    ],
    [
      {
        statement: r`A inclinação da reta tangente a uma curva no ponto $(x,y)$ é $2x+1$, e a curva passa por $(1,4)$. Ache a curva e o ponto em que a tangente é horizontal.`,
        hint: r`"Inclinação da tangente" é $y'$.`,
        steps: [
          r`$y'=2x+1$ dá $y=x^2+x+C$; $y(1)=2+C=4$, então $C=2$.`,
          r`Tangente horizontal: $2x+1=0$, $x=-\frac12$, e $y=\frac14-\frac12+2=\frac74$.`,
        ],
        answer: r`$y=x^2+x+2$; tangente horizontal em $\left(-\frac12,\frac74\right)$`,
      },
      {
        statement: r`Resolva $y''=\sen x$ com $y(0)=0$ e $y'(0)=0$.`,
        hint: r`Cuidado com os sinais: $\int\sen x\,dx=-\cos x$.`,
        steps: [
          r`$y'=-\cos x+C_1$ e $y'(0)=-1+C_1=0$: $y'=1-\cos x$.`,
          r`$y=x-\sen x+C_2$ e $y(0)=C_2=0$.`,
        ],
        answer: r`$y=x-\sen x$`,
        pitfalls: [r`Achar que $C_1=0$ porque $y'(0)=0$: o $-\cos0$ vale $-1$.`],
      },
      {
        statement: r`Uma pedra é solta (sem velocidade inicial) do alto de uma torre de $80$ m. Com $g=10$ m/s², quando ela chega ao chão e com que velocidade?`,
        hint: r`$a=-10$, $v(0)=0$, $s(0)=80$.`,
        steps: [
          r`$v(t)=-10t$ e $s(t)=80-5t^2$.`,
          r`$s(t)=0$ dá $t^2=16$, $t=4$ s.`,
          r`$v(4)=-40$: $40$ m/s para baixo.`,
        ],
        answer: r`Em $t=4$ s, a $40$ m/s`,
      },
      {
        statement: r`Resolva $y'=\dfrac{1}{1+x^2}$ com $y(1)=0$ e calcule $y(0)$.`,
        hint: r`$\int\frac{dx}{1+x^2}=\arctg x$, e $\arctg1=\frac\pi4$.`,
        steps: [
          r`$y=\arctg x+C$; $y(1)=\dfrac\pi4+C=0$, então $C=-\dfrac\pi4$.`,
          r`$y(0)=0-\dfrac\pi4$.`,
        ],
        answer: r`$y=\arctg x-\dfrac\pi4$ e $y(0)=-\dfrac\pi4$`,
      },
    ],
  ],
  moreTopics: ["Problema de valor inicial", "Primitivas", "Integral indefinida"],
};
