import type { Lesson } from "../types";

const r = String.raw;

export const tecnicas: Lesson = {
  slug: "tecnicas-de-integracao",
  title: "Técnicas de integração",
  summary: "Potências de seno e cosseno, substituição trigonométrica e frações parciais.",
  goals: [
    "Integrar potências de funções trigonométricas",
    "Usar substituição trigonométrica em raízes",
    "Decompor frações com fatores repetidos e quadráticos",
    "Escolher a técnica olhando para a integral",
  ],
  sections: [
    {
      id: "potencias-trig",
      title: "Potências de seno e cosseno",
      blocks: [
        {
          type: "text",
          text: r`Em $\displaystyle\int\sen^m x\cos^n x\,dx$, o truque é sobrar **um** seno ou **um** cosseno para fazer papel de $du$, e trocar o resto com $\sen^2x+\cos^2x=1$.`,
        },
        {
          type: "list",
          items: [
            r`**Seno com expoente ímpar:** separe um $\sen x$, troque $\sen^2x=1-\cos^2x$ e use $u=\cos x$.`,
            r`**Cosseno com expoente ímpar:** separe um $\cos x$, troque $\cos^2x=1-\sen^2x$ e use $u=\sen x$.`,
            r`**Os dois pares:** reduza o grau com $\sen^2x=\frac{1-\cos 2x}{2}$ e $\cos^2x=\frac{1+\cos 2x}{2}$.`,
          ],
        },
        {
          type: "example",
          statement: r`Calcule $\displaystyle\int\sen^3x\,dx$.`,
          steps: [
            r`$\sen^3x=\sen x(1-\cos^2x)$. Com $u=\cos x$, $du=-\sen x\,dx$.`,
            r`$\displaystyle-\int(1-u^2)\,du=-u+\frac{u^3}{3}+C$.`,
          ],
          answer: r`$-\cos x+\dfrac{\cos^3x}{3}+C$`,
        },
      ],
    },
    {
      id: "substituicao-trigonometrica",
      title: "Substituição trigonométrica",
      blocks: [
        {
          type: "text",
          text: r`Raízes de soma ou diferença de quadrados somem com a substituição certa, porque viram uma identidade trigonométrica.`,
        },
        {
          type: "formula",
          title: "Qual substituição usar",
          text: r`$$\sqrt{a^2-x^2}:\ x=a\sen\theta\qquad \sqrt{a^2+x^2}:\ x=a\tg\theta\qquad \sqrt{x^2-a^2}:\ x=a\sec\theta$$ No fim, volte para $x$ desenhando o triângulo retângulo que a substituição define.`,
        },
        {
          type: "example",
          statement: r`Calcule $\displaystyle\int\frac{dx}{(x^2+4)^{3/2}}$.`,
          steps: [
            r`$x=2\tg\theta$: $dx=2\sec^2\theta\,d\theta$ e $x^2+4=4\sec^2\theta$, logo $(x^2+4)^{3/2}=8\sec^3\theta$.`,
            r`$\displaystyle\int\frac{2\sec^2\theta}{8\sec^3\theta}\,d\theta=\frac14\int\cos\theta\,d\theta=\frac14\sen\theta+C$.`,
            r`No triângulo com $\tg\theta=\frac x2$, a hipotenusa é $\sqrt{x^2+4}$ e $\sen\theta=\frac{x}{\sqrt{x^2+4}}$.`,
          ],
          answer: r`$\dfrac{x}{4\sqrt{x^2+4}}+C$`,
        },
      ],
    },
    {
      id: "fracoes-parciais",
      title: "Frações parciais",
      blocks: [
        {
          type: "text",
          text: r`Uma fração de polinômios, com o grau de cima menor que o de baixo, vira soma de frações simples. Se o grau de cima não for menor, divida antes.`,
        },
        {
          type: "formula",
          title: "Uma parcela para cada fator do denominador",
          text: r`$$(x-a)\to\frac{A}{x-a}\qquad (x-a)^2\to\frac{A}{x-a}+\frac{B}{(x-a)^2}\qquad (x^2+bx+c)\ \text{irredutível}\to\frac{Ax+B}{x^2+bx+c}$$`,
        },
        {
          type: "example",
          statement: r`Calcule $\displaystyle\int\frac{x+1}{x(x^2+1)}\,dx$.`,
          steps: [
            r`$\dfrac{x+1}{x(x^2+1)}=\dfrac Ax+\dfrac{Bx+C}{x^2+1}$, ou seja, $x+1=A(x^2+1)+(Bx+C)x$.`,
            r`Comparando coeficientes: $A=1$, $A+B=0$ e $C=1$. Então $B=-1$.`,
            r`$\displaystyle\int\left(\frac1x-\frac{x}{x^2+1}+\frac{1}{x^2+1}\right)dx$.`,
          ],
          answer: r`$\ln|x|-\dfrac12\ln(x^2+1)+\operatorname{arctg}x+C$`,
        },
      ],
    },
    {
      id: "estrategia",
      title: "Como escolher a técnica",
      blocks: [
        {
          type: "list",
          items: [
            r`Primeiro, simplifique: abra produtos, use identidades, separe frações.`,
            r`Alguma parte é derivada de outra? **Substituição**.`,
            r`Produto de tipos diferentes, como $x\cdot e^x$ ou $x\ln x$? **Por partes**.`,
            r`Potências de seno, cosseno, tangente ou secante? Identidades da primeira parte.`,
            r`Raiz de $a^2\pm x^2$ ou $x^2-a^2$? **Substituição trigonométrica**.`,
            r`Fração de polinômios? **Frações parciais**.`,
          ],
        },
        {
          type: "warning",
          text: r`Nem toda integral tem primitiva com funções conhecidas: $\int e^{-x^2}dx$ e $\int\frac{\sen x}{x}dx$ não têm. Se nada funciona, confira o enunciado antes de insistir.`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Calcule $\displaystyle\int\sen^2x\cos x\,dx$.`,
        hint: r`$u=\sen x$.`,
        steps: [r`$du=\cos x\,dx$, e a integral vira $\displaystyle\int u^2\,du$.`],
        answer: r`$\dfrac{\sen^3x}{3}+C$`,
      },
      {
        statement: r`Calcule $\displaystyle\int xe^x\,dx$.`,
        hint: r`Por partes, com $u=x$.`,
        steps: [r`$u=x$, $dv=e^x\,dx$: $xe^x-\displaystyle\int e^x\,dx$.`],
        answer: r`$(x-1)e^x+C$`,
      },
      {
        statement: r`Calcule $\displaystyle\int\frac{dx}{x^2-4}$.`,
        hint: r`$x^2-4=(x-2)(x+2)$.`,
        steps: [
          r`$1=A(x+2)+B(x-2)$: com $x=2$, $A=\frac14$; com $x=-2$, $B=-\frac14$.`,
          r`$\frac14\ln|x-2|-\frac14\ln|x+2|$.`,
        ],
        answer: r`$\dfrac14\ln\left|\dfrac{x-2}{x+2}\right|+C$`,
      },
      {
        statement: r`Calcule $\displaystyle\int\cos^2x\,dx$.`,
        hint: r`$\cos^2x=\frac{1+\cos2x}{2}$.`,
        steps: [r`$\displaystyle\int\frac{1+\cos 2x}{2}\,dx=\frac x2+\frac{\sen 2x}{4}$.`],
        answer: r`$\dfrac x2+\dfrac{\sen 2x}{4}+C$`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\int\sen^3x\cos^2x\,dx$.`,
        hint: r`O seno tem expoente ímpar: separe um $\sen x$.`,
        steps: [
          r`$\sen^3x\cos^2x=\sen x(1-\cos^2x)\cos^2x$. Com $u=\cos x$, $du=-\sen x\,dx$.`,
          r`$\displaystyle-\int(u^2-u^4)\,du=-\frac{u^3}{3}+\frac{u^5}{5}$.`,
        ],
        answer: r`$-\dfrac{\cos^3x}{3}+\dfrac{\cos^5x}{5}+C$`,
      },
      {
        statement: r`Calcule $\displaystyle\int x^2\ln x\,dx$.`,
        hint: r`Por partes, com $u=\ln x$.`,
        steps: [
          r`$u=\ln x$, $dv=x^2\,dx$: $du=\frac{dx}x$ e $v=\frac{x^3}3$.`,
          r`$\dfrac{x^3\ln x}{3}-\displaystyle\int\frac{x^2}{3}\,dx$.`,
        ],
        answer: r`$\dfrac{x^3\ln x}{3}-\dfrac{x^3}{9}+C$`,
      },
      {
        statement: r`Calcule $\displaystyle\int\frac{3x+1}{(x-1)(x+2)}\,dx$.`,
        hint: r`Ache $A$ e $B$ substituindo $x=1$ e $x=-2$.`,
        steps: [
          r`$3x+1=A(x+2)+B(x-1)$. Com $x=1$: $4=3A$. Com $x=-2$: $-5=-3B$.`,
          r`$A=\frac43$ e $B=\frac53$.`,
        ],
        answer: r`$\dfrac43\ln|x-1|+\dfrac53\ln|x+2|+C$`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\int\frac{dx}{x^2\sqrt{x^2+4}}$.`,
        hint: r`$x=2\tg\theta$.`,
        steps: [
          r`$dx=2\sec^2\theta\,d\theta$ e $\sqrt{x^2+4}=2\sec\theta$: $\displaystyle\int\frac{2\sec^2\theta}{4\tg^2\theta\cdot2\sec\theta}\,d\theta=\frac14\int\frac{\cos\theta}{\sen^2\theta}\,d\theta$.`,
          r`Com $w=\sen\theta$: $\frac14\displaystyle\int w^{-2}\,dw=-\frac{1}{4\sen\theta}$.`,
          r`No triângulo, $\sen\theta=\dfrac{x}{\sqrt{x^2+4}}$.`,
        ],
        answer: r`$-\dfrac{\sqrt{x^2+4}}{4x}+C$`,
      },
      {
        statement: r`Calcule $\displaystyle\int\frac{dx}{x(x-1)^2}$.`,
        hint: r`O fator $(x-1)$ é repetido: use $\frac Ax+\frac B{x-1}+\frac C{(x-1)^2}$.`,
        steps: [
          r`$1=A(x-1)^2+Bx(x-1)+Cx$. Com $x=0$: $A=1$. Com $x=1$: $C=1$.`,
          r`O coeficiente de $x^2$ dá $A+B=0$, logo $B=-1$.`,
          r`$\displaystyle\int\left(\frac1x-\frac1{x-1}+\frac1{(x-1)^2}\right)dx$.`,
        ],
        answer: r`$\ln|x|-\ln|x-1|-\dfrac{1}{x-1}+C$`,
      },
      {
        statement: r`Calcule $\displaystyle\int\tg^3x\sec x\,dx$.`,
        hint: r`Troque $\tg^2x=\sec^2x-1$ e use $u=\sec x$.`,
        steps: [
          r`$\tg^3x\sec x=(\sec^2x-1)\cdot\sec x\tg x$, e $(\sec x)'=\sec x\tg x$.`,
          r`Com $u=\sec x$: $\displaystyle\int(u^2-1)\,du$.`,
        ],
        answer: r`$\dfrac{\sec^3x}{3}-\sec x+C$`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\int_0^1\sqrt{1-x^2}\,dx$ de duas formas.`,
        hint: r`Uma é a geometria; a outra, $x=\sen\theta$.`,
        steps: [
          r`Geometria: é a área de um quarto do círculo de raio $1$.`,
          r`Cálculo: com $x=\sen\theta$, $\displaystyle\int_0^{\pi/2}\cos^2\theta\,d\theta=\left[\frac\theta2+\frac{\sen2\theta}4\right]_0^{\pi/2}=\frac\pi4$.`,
        ],
        answer: r`$\dfrac\pi4$`,
      },
      {
        statement: r`Calcule $\displaystyle\int\frac{e^x}{e^{2x}+3e^x+2}\,dx$.`,
        hint: r`$u=e^x$ e depois frações parciais.`,
        steps: [
          r`$du=e^x\,dx$: $\displaystyle\int\frac{du}{u^2+3u+2}=\int\frac{du}{(u+1)(u+2)}$.`,
          r`$\dfrac{1}{(u+1)(u+2)}=\dfrac1{u+1}-\dfrac1{u+2}$.`,
          r`$\ln(u+1)-\ln(u+2)$, sem módulo porque $u=e^x>0$.`,
        ],
        answer: r`$\ln\dfrac{e^x+1}{e^x+2}+C$`,
      },
      {
        statement: r`Calcule $\displaystyle\int\sec^3x\,dx$.`,
        hint: r`Por partes com $u=\sec x$ e $dv=\sec^2x\,dx$; a integral volta e você isola.`,
        steps: [
          r`$I=\sec x\tg x-\displaystyle\int\sec x\tg^2x\,dx=\sec x\tg x-\int\sec x(\sec^2x-1)\,dx$.`,
          r`$I=\sec x\tg x-I+\displaystyle\int\sec x\,dx$, e $\displaystyle\int\sec x\,dx=\ln|\sec x+\tg x|$.`,
          r`$2I=\sec x\tg x+\ln|\sec x+\tg x|$.`,
        ],
        answer: r`$\dfrac12\left(\sec x\tg x+\ln|\sec x+\tg x|\right)+C$`,
      },
    ],
  ],
  moreTopics: ["tecnicas-de-integracao"],
};
