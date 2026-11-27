import type { Lesson } from "../types";

const r = String.raw;

export const trigonometria: Lesson = {
  slug: "trigonometria",
  title: "Trigonometria",
  summary: "Radianos, círculo trigonométrico, identidades, soma de arcos e arco duplo.",
  goals: [
    "Converter graus e radianos",
    "Reduzir ângulos ao 1º quadrante",
    "Usar as identidades fundamentais",
    "Usar soma de arcos e arco duplo",
  ],
  sections: [
    {
      id: "circulo",
      title: "Radianos e círculo trigonométrico",
      blocks: [
        {
          type: "text",
          text: r`Um radiano é o ângulo que enxerga um arco do tamanho do raio. A volta inteira tem $2\pi$ rad, então $\pi\text{ rad}=180^\circ$. No círculo de raio $1$, o ângulo $x$ marca o ponto $(\cos x,\sen x)$.`,
        },
        {
          type: "list",
          items: [
            r`**Sinais:** o seno é positivo no 1º e no 2º quadrantes; o cosseno, no 1º e no 4º; a tangente, no 1º e no 3º.`,
            r`**Redução ao 1º quadrante:** $\sen(\pi-x)=\sen x$, $\cos(\pi-x)=-\cos x$, $\sen(\pi+x)=-\sen x$, $\cos(2\pi-x)=\cos x$.`,
          ],
        },
        {
          type: "example",
          statement: r`Calcule $\sen\dfrac{5\pi}6$ e $\cos\dfrac{5\pi}6$.`,
          steps: [r`$\frac{5\pi}6=\pi-\frac\pi6$, no 2º quadrante: o seno mantém o sinal e o cosseno troca.`],
          answer: r`$\sen\dfrac{5\pi}6=\dfrac12$ e $\cos\dfrac{5\pi}6=-\dfrac{\sqrt3}2$`,
        },
      ],
    },
    {
      id: "identidades",
      title: "Identidades",
      blocks: [
        {
          type: "formula",
          title: "Fundamentais",
          text: r`$$\sen^2x+\cos^2x=1\qquad \tg x=\frac{\sen x}{\cos x}\qquad \sec x=\frac1{\cos x}\qquad \operatorname{cossec}x=\frac1{\sen x}\qquad \operatorname{cotg}x=\frac{\cos x}{\sen x}$$ Dividindo a primeira por $\cos^2x$: $1+\tg^2x=\sec^2x$.`,
        },
        {
          type: "formula",
          title: "Soma de arcos e arco duplo",
          text: r`$$\sen(a\pm b)=\sen a\cos b\pm\cos a\sen b\qquad \cos(a\pm b)=\cos a\cos b\mp\sen a\sen b$$ $$\tg(a\pm b)=\frac{\tg a\pm\tg b}{1\mp\tg a\tg b}\qquad \sen2x=2\sen x\cos x\qquad \cos2x=\cos^2x-\sen^2x$$`,
        },
        {
          type: "example",
          statement: r`Calcule $\cos75^\circ$.`,
          steps: [r`$\cos(45^\circ+30^\circ)=\dfrac{\sqrt2}2\cdot\dfrac{\sqrt3}2-\dfrac{\sqrt2}2\cdot\dfrac12$.`],
          answer: r`$\dfrac{\sqrt6-\sqrt2}{4}$`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Converta $150^\circ$ para radianos.`,
        hint: r`Multiplique por $\frac\pi{180}$.`,
        steps: [r`$150\cdot\frac{\pi}{180}$.`],
        answer: r`$\dfrac{5\pi}6$`,
      },
      {
        statement: r`Converta $\dfrac{7\pi}4$ para graus.`,
        hint: r`Troque $\pi$ por $180^\circ$.`,
        steps: [r`$\frac{7\cdot180^\circ}4$.`],
        answer: r`$315^\circ$`,
      },
      {
        statement: r`Calcule $\cos\dfrac{4\pi}3$ e $\tg\dfrac{4\pi}{3}$.`,
        hint: r`$\frac{4\pi}3=\pi+\frac\pi3$, no 3º quadrante.`,
        steps: [r`No 3º quadrante, o cosseno é negativo e a tangente, positiva: $-\cos\frac\pi3$ e $\tg\frac\pi3$.`],
        answer: r`$\cos\dfrac{4\pi}3=-\dfrac12$ e $\tg\dfrac{4\pi}3=\sqrt3$`,
      },
      {
        statement: r`Sabendo que $\cos x=\dfrac45$ e que $x$ está no 4º quadrante, ache $\sen x$ e $\tg x$.`,
        hint: r`No 4º quadrante, o seno é negativo.`,
        steps: [r`$\sen^2x=1-\frac{16}{25}$, logo $\sen x=-\frac35$, e $\tg x=\dfrac{-3/5}{4/5}$.`],
        answer: r`$\sen x=-\dfrac35$ e $\tg x=-\dfrac34$`,
      },
    ],
    [
      {
        statement: r`Calcule $\sen15^\circ$.`,
        hint: r`$45^\circ-30^\circ$.`,
        steps: [r`$\dfrac{\sqrt2}2\cdot\dfrac{\sqrt3}2-\dfrac{\sqrt2}2\cdot\dfrac12$.`],
        answer: r`$\dfrac{\sqrt6-\sqrt2}{4}$`,
      },
      {
        statement: r`Simplifique $\dfrac{1-\cos^2x}{\sen x\cos x}$.`,
        hint: r`$1-\cos^2x=\sen^2x$.`,
        steps: [r`$\dfrac{\sen^2x}{\sen x\cos x}=\dfrac{\sen x}{\cos x}$.`],
        answer: r`$\tg x$`,
      },
      {
        statement: r`Se $\sen x=\dfrac35$ e $x$ está no 1º quadrante, calcule $\sen2x$.`,
        hint: r`Ache $\cos x$ primeiro.`,
        steps: [r`$\cos x=\frac45$ e $\sen 2x=2\cdot\frac35\cdot\frac45$.`],
        answer: r`$\dfrac{24}{25}$`,
      },
    ],
    [
      {
        statement: r`Mostre que $\sec^2x-\tg^2x=1$.`,
        hint: r`Escreva tudo com seno e cosseno.`,
        steps: [r`$\dfrac1{\cos^2x}-\dfrac{\sen^2x}{\cos^2x}=\dfrac{1-\sen^2x}{\cos^2x}=\dfrac{\cos^2x}{\cos^2x}$.`],
        answer: r`Vale $1$ sempre que $\cos x\ne0$`,
      },
      {
        statement: r`Se $\tg x=\dfrac12$, calcule $\tg\left(\dfrac\pi4+x\right)$.`,
        hint: r`$\tg\frac\pi4=1$.`,
        steps: [r`$\dfrac{1+\frac12}{1-\frac12}$.`],
        answer: r`$3$`,
      },
      {
        statement: r`Se $\sen x=\dfrac13$, calcule $\cos 2x$.`,
        hint: r`Use $\cos2x=1-2\sen^2x$, que não pede o cosseno.`,
        steps: [r`$1-2\cdot\frac19$.`],
        answer: r`$\dfrac79$`,
      },
    ],
    [
      {
        statement: r`Mostre que $\sen3x=3\sen x-4\sen^3x$.`,
        hint: r`$3x=2x+x$.`,
        steps: [
          r`$\sen(2x+x)=\sen2x\cos x+\cos2x\sen x=2\sen x\cos^2x+(1-2\sen^2x)\sen x$.`,
          r`Com $\cos^2x=1-\sen^2x$: $2\sen x-2\sen^3x+\sen x-2\sen^3x$.`,
        ],
        answer: r`$\sen3x=3\sen x-4\sen^3x$`,
      },
      {
        statement: r`Calcule $\sen15^\circ\cos15^\circ$ sem achar cada fator.`,
        hint: r`Arco duplo.`,
        steps: [r`$\sen15^\circ\cos15^\circ=\frac12\sen30^\circ$.`],
        answer: r`$\dfrac14$`,
      },
      {
        statement: r`Simplifique $\dfrac{\sen x+\sen3x}{\cos x+\cos3x}$.`,
        hint: r`Escreva $x=2x-x$ e $3x=2x+x$ e abra com a soma de arcos.`,
        steps: [
          r`$\sen(2x+x)+\sen(2x-x)=2\sen2x\cos x$.`,
          r`$\cos(2x+x)+\cos(2x-x)=2\cos2x\cos x$.`,
        ],
        answer: r`$\tg2x$`,
      },
    ],
  ],
  moreTopics: [],
};
