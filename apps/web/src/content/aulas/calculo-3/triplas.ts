import type { Lesson } from "../types";

const r = String.raw;

export const triplas: Lesson = {
  slug: "integrais-triplas",
  title: "Integrais triplas",
  summary: "Volumes e massas no espaço, com coordenadas cilíndricas e esféricas.",
  goals: [
    "Montar integrais triplas com os limites certos",
    "Usar coordenadas cilíndricas",
    "Usar coordenadas esféricas",
    "Calcular volume, massa e centro de massa",
  ],
  sections: [
    {
      id: "triplas",
      title: "Integrais triplas",
      blocks: [
        {
          type: "text",
          text: r`$\iiint_Ef\,dV$ soma $f$ num sólido $E$. Com $f=1$, dá o volume; com $f$ igual à densidade, a massa. Os limites seguem a mesma lógica das duplas: por dentro, o que depende das variáveis de fora.`,
        },
        {
          type: "example",
          statement: r`Calcule $\displaystyle\iiint_Bxyz\,dV$ em $B=[0,1]\times[0,2]\times[0,3]$.`,
          steps: [r`Separa: $\displaystyle\int_0^1x\,dx\int_0^2y\,dy\int_0^3z\,dz=\frac12\cdot2\cdot\frac92$.`],
          answer: r`$\dfrac92$`,
        },
      ],
    },
    {
      id: "cilindricas",
      title: "Coordenadas cilíndricas",
      blocks: [
        {
          type: "text",
          text: r`São polares no plano $xy$, mais o $z$. Servem para cilindros, cones e paraboloides com eixo vertical.`,
        },
        {
          type: "formula",
          title: "Cilíndricas",
          text: r`$$x=r\cos\theta\qquad y=r\sen\theta\qquad z=z\qquad dV=r\,dz\,dr\,d\theta$$`,
        },
        {
          type: "example",
          statement: r`Calcule $\displaystyle\iiint_E(x^2+y^2)\,dV$ no cilindro $r\le1$, $0\le z\le2$.`,
          steps: [r`$\displaystyle\int_0^{2\pi}\!\!\int_0^1\!\!\int_0^2r^2\cdot r\,dz\,dr\,d\theta=2\pi\cdot\frac14\cdot2$.`],
          answer: r`$\pi$`,
        },
      ],
    },
    {
      id: "esfericas",
      title: "Coordenadas esféricas",
      blocks: [
        {
          type: "text",
          text: r`$\rho$ é a distância à origem, $\varphi$ é o ângulo a partir do eixo $z$ (de $0$ a $\pi$) e $\theta$ é o mesmo das polares. Servem para bolas, cascas e cones com vértice na origem.`,
        },
        {
          type: "formula",
          title: "Esféricas",
          text: r`$$x=\rho\sen\varphi\cos\theta\qquad y=\rho\sen\varphi\sen\theta\qquad z=\rho\cos\varphi$$ $$dV=\rho^2\sen\varphi\,d\rho\,d\varphi\,d\theta$$`,
        },
        {
          type: "example",
          statement: r`Ache o volume da bola de raio $a$.`,
          steps: [r`$\displaystyle\int_0^{2\pi}\!\!\int_0^\pi\!\!\int_0^a\rho^2\sen\varphi\,d\rho\,d\varphi\,d\theta=2\pi\cdot2\cdot\frac{a^3}3$.`],
          answer: r`$\dfrac43\pi a^3$`,
        },
        {
          type: "warning",
          text: r`O fator $\rho^2\sen\varphi$ é obrigatório, como o $r$ nas polares. E $\varphi$ só vai até $\pi$, não até $2\pi$.`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Calcule $\displaystyle\int_0^1\!\!\int_0^1\!\!\int_0^1(x+y+z)\,dx\,dy\,dz$.`,
        hint: r`Cada parcela dá $\frac12$.`,
        steps: [r`$\frac12+\frac12+\frac12$.`],
        answer: r`$\dfrac32$`,
      },
      {
        statement: r`Ache o volume do tetraedro $x,y,z\ge0$, $x+y+z\le1$.`,
        hint: r`$\displaystyle\int_0^1\!\!\int_0^{1-x}\!\!\int_0^{1-x-y}dz\,dy\,dx$.`,
        steps: [r`Por dentro: $1-x-y$. Depois: $\frac{(1-x)^2}2$. Por fim: $\displaystyle\int_0^1\frac{(1-x)^2}2\,dx$.`],
        answer: r`$\dfrac16$`,
      },
      {
        statement: r`Calcule $\displaystyle\int_0^1\!\!\int_0^z\!\!\int_0^ydx\,dy\,dz$.`,
        hint: r`De dentro para fora.`,
        steps: [r`$\displaystyle\int_0^1\!\!\int_0^zy\,dy\,dz=\int_0^1\frac{z^2}2\,dz$.`],
        answer: r`$\dfrac16$`,
      },
      {
        statement: r`Escreva o ponto $(1,1,\sqrt2)$ em coordenadas esféricas.`,
        hint: r`$\rho=\sqrt{x^2+y^2+z^2}$ e $\cos\varphi=\frac z\rho$.`,
        steps: [
          r`$\rho=\sqrt{1+1+2}=2$ e $\cos\varphi=\frac{\sqrt2}2$, logo $\varphi=\frac\pi4$.`,
          r`$\tg\theta=1$ no 1º quadrante: $\theta=\frac\pi4$.`,
        ],
        answer: r`$\rho=2$, $\varphi=\dfrac\pi4$, $\theta=\dfrac\pi4$`,
      },
    ],
    [
      {
        statement: r`Ache o volume entre o paraboloide $z=x^2+y^2$ e o plano $z=4$.`,
        hint: r`Cilíndricas: $z$ de $r^2$ a $4$, com $r$ até $2$.`,
        steps: [r`$\displaystyle\int_0^{2\pi}\!\!\int_0^2(4-r^2)r\,dr\,d\theta=2\pi(8-4)$.`],
        answer: r`$8\pi$`,
      },
      {
        statement: r`Calcule $\displaystyle\iiint_B(x^2+y^2+z^2)\,dV$ na bola de raio $1$.`,
        hint: r`Em esféricas, o integrando é $\rho^2$.`,
        steps: [r`$\displaystyle\int_0^{2\pi}\!\!\int_0^\pi\!\!\int_0^1\rho^4\sen\varphi\,d\rho\,d\varphi\,d\theta=2\pi\cdot2\cdot\frac15$.`],
        answer: r`$\dfrac{4\pi}5$`,
      },
      {
        statement: r`Ache a massa do cubo $[0,1]^3$ com densidade $\rho=xyz$.`,
        hint: r`O integrando se separa.`,
        steps: [r`$\left(\frac12\right)^3$.`],
        answer: r`$\dfrac18$`,
      },
    ],
    [
      {
        statement: r`Ache o volume acima do cone $z=\sqrt{x^2+y^2}$ e dentro da esfera $x^2+y^2+z^2=2$.`,
        hint: r`Esféricas: o cone é $\varphi=\frac\pi4$ e a esfera, $\rho=\sqrt2$.`,
        steps: [
          r`$\displaystyle\int_0^{2\pi}\!\!\int_0^{\pi/4}\!\!\int_0^{\sqrt2}\rho^2\sen\varphi\,d\rho\,d\varphi\,d\theta=2\pi\left(1-\frac{\sqrt2}2\right)\frac{2\sqrt2}3$.`,
          r`Simplificando: $2\pi\cdot\dfrac{2\sqrt2-2}3$.`,
        ],
        answer: r`$\dfrac{4\pi\left(\sqrt2-1\right)}{3}$`,
      },
      {
        statement: r`Calcule $\displaystyle\iiint_Ez\,dV$ no cilindro $x^2+y^2\le1$, $0\le z\le3$.`,
        hint: r`Cilíndricas; a base tem área $\pi$.`,
        steps: [r`$\displaystyle\int_0^{2\pi}\!\!\int_0^1\!\!\int_0^3z\,r\,dz\,dr\,d\theta=2\pi\cdot\frac12\cdot\frac92$.`],
        answer: r`$\dfrac{9\pi}2$`,
      },
      {
        statement: r`Ache a altura do centro de massa da meia bola sólida $x^2+y^2+z^2\le1$, $z\ge0$, com densidade constante.`,
        hint: r`$\bar z=\frac1V\iiint z\,dV$, com $V=\frac{2\pi}3$.`,
        steps: [
          r`$\displaystyle\iiint z\,dV=\int_0^{2\pi}\!\!\int_0^{\pi/2}\!\!\int_0^1\rho\cos\varphi\cdot\rho^2\sen\varphi\,d\rho\,d\varphi\,d\theta=2\pi\cdot\frac12\cdot\frac14=\frac\pi4$.`,
          r`$\bar z=\dfrac{\pi/4}{2\pi/3}$.`,
        ],
        answer: r`$\bar z=\dfrac38$`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\iiint_Be^{(x^2+y^2+z^2)^{3/2}}\,dV$ na bola de raio $1$.`,
        hint: r`Esféricas; depois, $u=\rho^3$.`,
        steps: [
          r`$\displaystyle\int_0^{2\pi}\!\!\int_0^\pi\!\!\int_0^1e^{\rho^3}\rho^2\sen\varphi\,d\rho\,d\varphi\,d\theta=4\pi\int_0^1e^{\rho^3}\rho^2\,d\rho$.`,
          r`$\displaystyle\int_0^1e^{\rho^3}\rho^2\,d\rho=\frac{e-1}3$.`,
        ],
        answer: r`$\dfrac{4\pi(e-1)}{3}$`,
      },
      {
        statement: r`Ache o volume dentro da esfera $x^2+y^2+z^2=4$ e fora do cilindro $x^2+y^2=1$.`,
        hint: r`Cilíndricas: $r$ de $1$ a $2$, e $z$ de $-\sqrt{4-r^2}$ a $\sqrt{4-r^2}$.`,
        steps: [
          r`$V=\displaystyle\int_0^{2\pi}\!\!\int_1^22\sqrt{4-r^2}\,r\,dr\,d\theta$.`,
          r`$\displaystyle\int_1^2\sqrt{4-r^2}\,r\,dr=\left[-\frac{(4-r^2)^{3/2}}3\right]_1^2=\sqrt3$, logo $V=2\pi\cdot2\sqrt3$.`,
        ],
        answer: r`$4\sqrt3\,\pi$`,
      },
      {
        statement: r`Reescreva $\displaystyle\int_0^1\!\!\int_0^x\!\!\int_0^yf\,dz\,dy\,dx$ com $x$ por dentro e $z$ por fora.`,
        hint: r`A região é $0\le z\le y\le x\le1$.`,
        steps: [
          r`Fixando $z$: $y$ vai de $z$ a $1$, e para cada $y$, $x$ vai de $y$ a $1$.`,
        ],
        answer: r`$\displaystyle\int_0^1\!\!\int_z^1\!\!\int_y^1f\,dx\,dy\,dz$`,
      },
    ],
  ],
  moreTopics: [],
};
