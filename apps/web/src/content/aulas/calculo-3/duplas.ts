import type { Lesson } from "../types";

const r = String.raw;

export const duplas: Lesson = {
  slug: "integrais-duplas",
  title: "Integrais duplas",
  summary: "Volumes sob superfícies, regiões gerais, troca da ordem e coordenadas polares.",
  goals: [
    "Calcular integrais duplas iteradas",
    "Descrever regiões e trocar a ordem de integração",
    "Usar coordenadas polares",
    "Calcular área, volume, massa e centro de massa",
  ],
  sections: [
    {
      id: "fubini",
      title: "Integral dupla em retângulos",
      blocks: [
        {
          type: "text",
          text: r`$\iint_R f\,dA$ soma $f$ sobre a região $R$. Se $f\ge0$, é o volume sob o gráfico. Para calcular, integre uma variável de cada vez, de dentro para fora.`,
        },
        {
          type: "formula",
          title: "Teorema de Fubini",
          text: r`$$\iint_{[a,b]\times[c,d]}f\,dA=\int_a^b\!\!\int_c^d f(x,y)\,dy\,dx=\int_c^d\!\!\int_a^b f(x,y)\,dx\,dy$$`,
        },
        {
          type: "example",
          statement: r`Calcule $\displaystyle\iint_R(x+2y)\,dA$ em $R=[0,1]\times[0,2]$.`,
          steps: [
            r`Por dentro, em $y$: $\displaystyle\int_0^2(x+2y)\,dy=2x+4$.`,
            r`Por fora: $\displaystyle\int_0^1(2x+4)\,dx=1+4$.`,
          ],
          answer: r`$5$`,
        },
      ],
    },
    {
      id: "regioes-gerais",
      title: "Regiões gerais e troca da ordem",
      blocks: [
        {
          type: "text",
          text: r`Em regiões que não são retângulos, os limites de dentro dependem da variável de fora. Desenhe a região: para cada $x$ fixo, de onde até onde vai o $y$?`,
        },
        {
          type: "plot",
          plot: {
            alt: "Região entre a reta y igual a x e a parábola y igual a x ao quadrado, de x igual a 0 a 1.",
            caption: "Para cada x entre 0 e 1, o y vai da parábola até a reta.",
            x: [-0.3, 1.4],
            y: [-0.2, 1.4],
            curves: [
              { f: (x) => x, label: "y = x", color: 1 },
              { f: (x) => x * x, label: "y = x²", color: 2 },
            ],
            area: { top: (x) => x, bottom: (x) => x * x, from: 0, to: 1 },
          },
        },
        {
          type: "example",
          statement: r`Calcule $\displaystyle\int_0^1\!\!\int_x^1e^{y^2}\,dy\,dx$.`,
          steps: [
            r`$e^{y^2}$ não tem primitiva conhecida: troque a ordem. A região é $0\le x\le y\le1$.`,
            r`$\displaystyle\int_0^1\!\!\int_0^ye^{y^2}\,dx\,dy=\int_0^1ye^{y^2}\,dy=\left[\frac{e^{y^2}}2\right]_0^1$.`,
          ],
          answer: r`$\dfrac{e-1}{2}$`,
        },
      ],
    },
    {
      id: "polares",
      title: "Coordenadas polares",
      blocks: [
        {
          type: "text",
          text: r`Discos, anéis e setores ficam simples em polares: $x=r\cos\theta$, $y=r\sen\theta$ e $x^2+y^2=r^2$.`,
        },
        {
          type: "formula",
          title: "Troca para polares",
          text: r`$$dA=r\,dr\,d\theta$$`,
        },
        {
          type: "warning",
          text: r`Não esqueça o $r$ em $dA$. Ele é o erro mais comum nessa troca.`,
        },
        {
          type: "example",
          statement: r`Calcule $\displaystyle\iint_D e^{-(x^2+y^2)}\,dA$ no disco de raio $2$.`,
          steps: [r`$\displaystyle\int_0^{2\pi}\!\!\int_0^2e^{-r^2}r\,dr\,d\theta=2\pi\left[-\frac{e^{-r^2}}2\right]_0^2$.`],
          answer: r`$\pi\left(1-e^{-4}\right)$`,
        },
      ],
    },
    {
      id: "aplicacoes",
      title: "Aplicações",
      blocks: [
        {
          type: "list",
          items: [
            r`**Área:** $\iint_D1\,dA$.`,
            r`**Volume** sob $z=f\ge0$: $\iint_Df\,dA$.`,
            r`**Massa** com densidade $\rho$: $m=\iint_D\rho\,dA$.`,
            r`**Centro de massa:** $\bar x=\frac1m\iint_Dx\rho\,dA$ e $\bar y=\frac1m\iint_Dy\rho\,dA$.`,
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Calcule $\displaystyle\int_0^2\!\!\int_0^3xy\,dy\,dx$.`,
        hint: r`O integrando se separa em $x$ vezes $y$.`,
        steps: [r`$\displaystyle\int_0^2x\,dx\cdot\int_0^3y\,dy=2\cdot\frac92$.`],
        answer: r`$9$`,
      },
      {
        statement: r`Calcule $\displaystyle\int_0^1\!\!\int_0^xy\,dy\,dx$.`,
        hint: r`Por dentro, $\frac{y^2}2$ de $0$ a $x$.`,
        steps: [r`$\displaystyle\int_0^1\frac{x^2}2\,dx$.`],
        answer: r`$\dfrac16$`,
      },
      {
        statement: r`Use uma integral dupla para achar a área entre $y=x$ e $y=x^2$.`,
        hint: r`Integre $1$ sobre a região do gráfico da aula.`,
        steps: [r`$\displaystyle\int_0^1\!\!\int_{x^2}^{x}dy\,dx=\int_0^1(x-x^2)\,dx=\frac12-\frac13$.`],
        answer: r`$\dfrac16$`,
      },
      {
        statement: r`Calcule $\displaystyle\iint_Ry\sen x\,dA$ em $R=[0,\pi]\times[0,1]$.`,
        hint: r`Separe em $x$ e $y$.`,
        steps: [r`$\displaystyle\int_0^\pi\sen x\,dx\cdot\int_0^1y\,dy=2\cdot\frac12$.`],
        answer: r`$1$`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\iint_Dxy\,dA$, com $D$ entre $y=x^2$ e $y=\sqrt x$.`,
        hint: r`Elas se cruzam em $x=0$ e $x=1$; a raiz fica por cima.`,
        steps: [
          r`$\displaystyle\int_0^1x\left[\frac{y^2}2\right]_{x^2}^{\sqrt x}dx=\frac12\int_0^1(x^2-x^5)\,dx$.`,
          r`$\frac12\left(\frac13-\frac16\right)$.`,
        ],
        answer: r`$\dfrac1{12}$`,
      },
      {
        statement: r`Calcule $\displaystyle\iint_D(x^2+y^2)\,dA$ no disco $x^2+y^2\le4$.`,
        hint: r`Polares: o integrando vira $r^2$.`,
        steps: [r`$\displaystyle\int_0^{2\pi}\!\!\int_0^2r^2\cdot r\,dr\,d\theta=2\pi\cdot\frac{16}4$.`],
        answer: r`$8\pi$`,
      },
      {
        statement: r`Ache o volume do sólido sob $z=6-x-2y$ no primeiro octante.`,
        hint: r`A base é o triângulo onde $x+2y\le6$, com $x,y\ge0$.`,
        steps: [
          r`$\displaystyle\int_0^6\!\!\int_0^{(6-x)/2}(6-x-2y)\,dy\,dx$. Por dentro: $\dfrac{(6-x)^2}4$.`,
          r`$\displaystyle\int_0^6\frac{(6-x)^2}4\,dx=\frac{216}{12}$.`,
        ],
        answer: r`$18$`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\int_0^1\!\!\int_y^1\sen(x^2)\,dx\,dy$.`,
        hint: r`Troque a ordem: a região é $0\le y\le x\le1$.`,
        steps: [r`$\displaystyle\int_0^1\!\!\int_0^x\sen(x^2)\,dy\,dx=\int_0^1x\sen(x^2)\,dx=\left[-\frac{\cos(x^2)}2\right]_0^1$.`],
        answer: r`$\dfrac{1-\cos 1}{2}$`,
      },
      {
        statement: r`Calcule $\displaystyle\iint_Dy\,dA$ no semidisco superior de raio $1$.`,
        hint: r`Polares, com $\theta$ de $0$ a $\pi$.`,
        steps: [r`$\displaystyle\int_0^\pi\!\!\int_0^1r\sen\theta\cdot r\,dr\,d\theta=2\cdot\frac13$.`],
        answer: r`$\dfrac23$`,
      },
      {
        statement: r`Uma placa ocupa $[0,1]\times[0,1]$ com densidade $\rho=x+y$. Ache a massa e $\bar x$.`,
        hint: r`$m=\iint\rho\,dA$ e $\bar x=\frac1m\iint x\rho\,dA$.`,
        steps: [
          r`$m=\displaystyle\int_0^1\!\!\int_0^1(x+y)\,dy\,dx=\frac12+\frac12=1$.`,
          r`$\displaystyle\iint x(x+y)\,dA=\frac13+\frac14$.`,
        ],
        answer: r`Massa $1$ e $\bar x=\dfrac7{12}$`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\int_{-\infty}^{\infty}e^{-x^2}\,dx$.`,
        hint: r`Eleve ao quadrado: vira uma integral dupla no plano todo, que se faz em polares.`,
        steps: [
          r`$I^2=\displaystyle\iint_{\mathbb R^2}e^{-(x^2+y^2)}\,dA=\int_0^{2\pi}\!\!\int_0^\infty e^{-r^2}r\,dr\,d\theta=2\pi\cdot\frac12=\pi$.`,
          r`Como $I>0$, $I=\sqrt\pi$.`,
        ],
        answer: r`$\sqrt\pi$`,
      },
      {
        statement: r`Use polares para achar o volume da bola de raio $a$.`,
        hint: r`Dobre o volume sob $z=\sqrt{a^2-x^2-y^2}$.`,
        steps: [
          r`$V=2\displaystyle\int_0^{2\pi}\!\!\int_0^a\sqrt{a^2-r^2}\,r\,dr\,d\theta$.`,
          r`$\displaystyle\int_0^a\sqrt{a^2-r^2}\,r\,dr=\frac{a^3}3$, logo $V=2\cdot2\pi\cdot\frac{a^3}3$.`,
        ],
        answer: r`$\dfrac43\pi a^3$`,
      },
      {
        statement: r`Calcule $\displaystyle\int_0^1\!\!\int_{2y}^2e^{x^2}\,dx\,dy$.`,
        hint: r`Troque a ordem: $0\le y\le\frac x2$ e $0\le x\le2$.`,
        steps: [r`$\displaystyle\int_0^2\!\!\int_0^{x/2}e^{x^2}\,dy\,dx=\int_0^2\frac x2e^{x^2}\,dx=\left[\frac{e^{x^2}}4\right]_0^2$.`],
        answer: r`$\dfrac{e^4-1}{4}$`,
      },
    ],
  ],
  moreTopics: [],
};
