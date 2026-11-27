import type { Lesson } from "../types";

const r = String.raw;

export const expLogTrig: Lesson = {
  slug: "exponencial-log-trigonometria",
  title: "Exponencial, logaritmo e trigonometria",
  summary: "As funções que aparecem em todo o Cálculo, e as equações com elas.",
  goals: [
    "Resolver equações exponenciais e logarítmicas",
    "Usar as propriedades do logaritmo",
    "Usar o círculo trigonométrico e os valores notáveis",
    "Resolver equações trigonométricas simples",
  ],
  sections: [
    {
      id: "exponencial",
      title: "Exponencial",
      blocks: [
        {
          type: "text",
          text: r`Em $f(x)=a^x$, com $a>0$ e $a\ne1$, o $x$ está no expoente. Se $a>1$ ela cresce cada vez mais rápido; se $0<a<1$, decresce. Ela nunca vale zero nem fica negativa.`,
        },
        {
          type: "text",
          text: r`Para resolver uma equação exponencial, tente escrever os dois lados na **mesma base** e igualar os expoentes. Quando não dá, aplique o logaritmo.`,
        },
        {
          type: "example",
          statement: r`Resolva $2^{x+1}=32$.`,
          steps: [r`$32=2^5$, então $x+1=5$.`],
          answer: r`$x=4$`,
        },
      ],
    },
    {
      id: "logaritmo",
      title: "Logaritmo",
      blocks: [
        {
          type: "text",
          text: r`$\log_a b$ responde: "a que expoente elevo $a$ para dar $b$?". Por isso $\log_2 8=3$. Só existe para $b>0$. O $\ln$ é o logaritmo na base $e\approx2{,}718$.`,
        },
        {
          type: "formula",
          title: "Propriedades (a, b, c > 0, a ≠ 1)",
          text: r`$$\log_a(bc)=\log_a b+\log_a c\qquad \log_a\frac bc=\log_a b-\log_a c\qquad \log_a b^p=p\log_a b$$ $$\log_a b=\frac{\log_c b}{\log_c a}\quad\text{(mudança de base)}$$`,
        },
        {
          type: "example",
          statement: r`Resolva $\log_2(x-1)+\log_2(x+1)=3$.`,
          steps: [
            r`É preciso $x>1$. Junte: $\log_2(x^2-1)=3$, logo $x^2-1=8$.`,
            r`$x=3$ serve; $x=-3$ está fora do domínio.`,
          ],
          answer: r`$x=3$`,
        },
      ],
    },
    {
      id: "trigonometria",
      title: "Círculo trigonométrico",
      blocks: [
        {
          type: "text",
          text: r`No círculo de raio $1$, o ângulo $x$ (em radianos, com $\pi$ rad $=180^\circ$) marca o ponto $(\cos x,\sen x)$. Daí saem as identidades e os sinais em cada quadrante.`,
        },
        {
          type: "formula",
          title: "Valores e identidades",
          text: r`$$\sen\tfrac\pi6=\tfrac12\qquad \sen\tfrac\pi4=\tfrac{\sqrt2}2\qquad \sen\tfrac\pi3=\tfrac{\sqrt3}2\qquad(\text{no cosseno, a ordem inverte})$$ $$\sen^2x+\cos^2x=1\qquad \tg x=\frac{\sen x}{\cos x}\qquad \sen 2x=2\sen x\cos x$$`,
        },
        {
          type: "plot",
          plot: {
            alt: "Gráficos de seno e cosseno entre -pi e 2 pi, ondas de altura 1.",
            caption: "Seno e cosseno: a mesma onda, deslocada de π/2.",
            x: [-3.5, 7],
            y: [-1.6, 1.6],
            curves: [
              { f: Math.sin, label: "y = sen x", color: 1 },
              { f: Math.cos, label: "y = cos x", color: 2, dashed: true },
            ],
          },
        },
        {
          type: "example",
          statement: r`Resolva $\cos x=-\dfrac12$ em $[0,2\pi]$.`,
          steps: [
            r`O cosseno vale $\frac12$ em $\frac\pi3$. Ele é negativo no 2º e no 3º quadrantes.`,
            r`$\pi-\frac\pi3$ e $\pi+\frac\pi3$.`,
          ],
          answer: r`$x=\dfrac{2\pi}3$ ou $x=\dfrac{4\pi}3$`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Resolva $3^{x-2}=81$.`,
        hint: r`$81=3^4$.`,
        steps: [r`$x-2=4$.`],
        answer: r`$x=6$`,
      },
      {
        statement: r`Calcule $\log_3 81$.`,
        hint: r`$3$ elevado a quanto dá $81$?`,
        steps: [r`$3^4=81$.`],
        answer: r`$4$`,
      },
      {
        statement: r`Calcule $\log_2 8+\log_5 25$.`,
        hint: r`Um de cada vez.`,
        steps: [r`$\log_2 8=3$ e $\log_5 25=2$.`],
        answer: r`$5$`,
      },
      {
        statement: r`Calcule $\sen\dfrac\pi6+\cos\dfrac\pi3$.`,
        hint: r`Os dois valem o mesmo.`,
        steps: [r`$\dfrac12+\dfrac12$.`],
        answer: r`$1$`,
      },
    ],
    [
      {
        statement: r`Resolva $9^x=27$.`,
        hint: r`Escreva os dois lados na base $3$.`,
        steps: [r`$3^{2x}=3^3$, logo $2x=3$.`],
        answer: r`$x=\dfrac32$`,
      },
      {
        statement: r`Resolva $\ln(2x-1)=\ln(x+3)$.`,
        hint: r`O logaritmo é injetor: iguale os argumentos e confira o domínio.`,
        steps: [
          r`$2x-1=x+3$ dá $x=4$.`,
          r`Em $x=4$, os dois argumentos valem $7>0$.`,
        ],
        answer: r`$x=4$`,
      },
      {
        statement: r`Resolva $\sen x=\dfrac{\sqrt2}{2}$ em $[0,2\pi]$.`,
        hint: r`O seno é positivo no 1º e no 2º quadrantes.`,
        steps: [r`$x=\frac\pi4$ ou $x=\pi-\frac\pi4$.`],
        answer: r`$x=\dfrac\pi4$ ou $x=\dfrac{3\pi}4$`,
      },
    ],
    [
      {
        statement: r`Resolva $4^x-3\cdot2^x-4=0$.`,
        hint: r`Com $u=2^x$, vira uma equação do 2º grau.`,
        steps: [
          r`$u^2-3u-4=0$ dá $u=4$ ou $u=-1$.`,
          r`$2^x$ nunca é negativo, então $2^x=4$.`,
        ],
        answer: r`$x=2$`,
      },
      {
        statement: r`Sabendo que $\sen x=\dfrac35$ e que $x$ está no 2º quadrante, calcule $\cos x$ e $\tg x$.`,
        hint: r`Use $\sen^2x+\cos^2x=1$ e o sinal do cosseno no 2º quadrante.`,
        steps: [
          r`$\cos^2x=1-\frac9{25}=\frac{16}{25}$. No 2º quadrante o cosseno é negativo: $\cos x=-\frac45$.`,
          r`$\tg x=\dfrac{3/5}{-4/5}$.`,
        ],
        answer: r`$\cos x=-\dfrac45$ e $\tg x=-\dfrac34$`,
      },
      {
        statement: r`Uma substância tem meia-vida de $5$ anos. Uma amostra de $80$ g fica com quantos gramas depois de $t$ anos? Quando restarão $10$ g?`,
        hint: r`A cada $5$ anos, a massa cai pela metade.`,
        steps: [
          r`$m(t)=80\left(\frac12\right)^{t/5}$.`,
          r`$80\left(\frac12\right)^{t/5}=10$ dá $\left(\frac12\right)^{t/5}=\frac18=\left(\frac12\right)^3$, logo $\frac t5=3$.`,
        ],
        answer: r`$m(t)=80\cdot\left(\frac12\right)^{t/5}$; restam $10$ g em $t=15$ anos`,
      },
    ],
    [
      {
        statement: r`Resolva $2\sen^2x-\sen x-1=0$ em $[0,2\pi]$.`,
        hint: r`Com $u=\sen x$, fatore $2u^2-u-1$.`,
        steps: [
          r`$2u^2-u-1=(2u+1)(u-1)$, então $\sen x=1$ ou $\sen x=-\frac12$.`,
          r`$\sen x=1$ em $\frac\pi2$. $\sen x=-\frac12$ no 3º e no 4º quadrantes: $\pi+\frac\pi6$ e $2\pi-\frac\pi6$.`,
        ],
        answer: r`$x=\dfrac\pi2$, $x=\dfrac{7\pi}6$ ou $x=\dfrac{11\pi}6$`,
      },
      {
        statement: r`Resolva $\log_2 x+\log_4 x=6$.`,
        hint: r`Passe $\log_4 x$ para a base $2$.`,
        steps: [
          r`$\log_4x=\dfrac{\log_2x}{\log_2 4}=\dfrac{\log_2 x}{2}$.`,
          r`$\frac32\log_2x=6$, logo $\log_2x=4$.`,
        ],
        answer: r`$x=16$`,
      },
      {
        statement: r`Mostre que $(\sen x+\cos x)^2=1+\sen 2x$ e use isso para achar $\sen 2x$ quando $\sen x+\cos x=\dfrac12$.`,
        hint: r`Desenvolva o quadrado e use as duas identidades da aula.`,
        steps: [
          r`$(\sen x+\cos x)^2=\sen^2x+\cos^2x+2\sen x\cos x=1+\sen 2x$.`,
          r`Com $\sen x+\cos x=\frac12$: $\frac14=1+\sen 2x$.`,
        ],
        answer: r`$\sen 2x=-\dfrac34$`,
      },
    ],
  ],
  moreTopics: [],
};
