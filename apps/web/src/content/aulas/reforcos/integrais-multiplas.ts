import type { Reforco } from "./types";

const r = String.raw;

/** Integrais duplas e triplas: Fubini, regiões gerais, polares, aplicações e coordenadas. */
export const INTEGRAIS_MULTIPLAS: Record<string, Reforco> = {
  "introducao-as-integrais-duplas": {
    before: [
      {
        id: "volume-ideia",
        title: "A ideia: volume sob uma superfície",
        blocks: [
          {
            type: "text",
            text: r`Assim como $\int_a^bf(x)\,dx$ soma faixas finas para dar uma área, $\iint_Rf(x,y)\,dA$ soma **colunas** finas sobre a região $R$ do plano. Se $f\ge0$, o resultado é o **volume** do sólido entre a região $R$ e a superfície $z=f(x,y)$. Com $f=1$, dá a **área** de $R$.`,
          },
          {
            type: "formula",
            title: "Teorema de Fubini (retângulos)",
            text: r`$$\iint_{[a,b]\times[c,d]}f\,dA=\int_a^b\!\!\int_c^df(x,y)\,dy\,dx=\int_c^d\!\!\int_a^bf(x,y)\,dx\,dy$$ A integral de **dentro** é feita primeiro, com a outra variável tratada como constante.`,
          },
          {
            type: "example",
            statement: r`Calcule $\displaystyle\int_0^1\!\!\int_0^2(x+2y)\,dy\,dx$.`,
            steps: [
              r`Dentro, em $y$ (com $x$ fixo): $\left[xy+y^2\right]_0^2=2x+4$.`,
              r`Fora: $\int_0^1(2x+4)\,dx=1+4$.`,
            ],
            answer: r`$5$`,
          },
          {
            type: "warning",
            text: r`Atalho: num retângulo, se $f(x,y)=g(x)\,h(y)$, a integral dupla é o produto $\left(\int_a^bg\right)\left(\int_c^dh\right)$. Isso não vale em regiões que não são retângulos.`,
          },
        ],
      },
    ],
    exercises: [
      [
        {
          statement: r`Calcule $\displaystyle\int_0^1\!\!\int_0^1dy\,dx$ e interprete.`,
          hint: r`Integrar $1$ dá área.`,
          steps: [r`Área do quadrado unitário.`],
          answer: r`$1$`,
        },
        {
          statement: r`Calcule $\displaystyle\int_0^2\!\!\int_0^1x\,dy\,dx$.`,
          hint: r`Dentro: $x\cdot1$.`,
          steps: [r`$\int_0^2x\,dx$.`],
          answer: r`$2$`,
        },
        {
          statement: r`Calcule $\displaystyle\int_0^1\!\!\int_0^2(x+2y)\,dy\,dx$.`,
          hint: r`Dentro: $2x+4$.`,
          steps: [r`$1+4$.`],
          answer: r`$5$`,
        },
      ],
      [
        {
          statement: r`Calcule $\displaystyle\iint_Rx^2y\,dA$ com $R=[0,1]\times[0,2]$.`,
          hint: r`Separável.`,
          steps: [r`$\int_0^1x^2dx\cdot\int_0^2y\,dy=\frac13\cdot2$.`],
          answer: r`$\dfrac23$`,
        },
        {
          statement: r`Calcule $\displaystyle\iint_Re^{x+y}\,dA$ com $R=[0,1]\times[0,1]$.`,
          hint: r`$e^{x+y}=e^xe^y$.`,
          steps: [r`$(e-1)(e-1)$.`],
          answer: r`$(e-1)^2$`,
        },
        {
          statement: r`Calcule $\displaystyle\iint_R(x^2+y^2)\,dA$ com $R=[0,1]\times[0,1]$.`,
          hint: r`Cada parcela dá $\frac13$.`,
          steps: [r`$\frac13+\frac13$.`],
          answer: r`$\dfrac23$`,
        },
        {
          statement: r`Ache o volume sob $z=4-x-y$ sobre o retângulo $[0,1]\times[0,2]$.`,
          hint: r`Dentro, em $y$: $8-2x-2$.`,
          steps: [r`$\int_0^1(6-2x)\,dx=6-1$.`],
          answer: r`$5$`,
        },
        {
          statement: r`Calcule $\displaystyle\iint_R\sen x\cos y\,dA$ com $R=\left[0,\frac\pi2\right]^2$.`,
          hint: r`Separável.`,
          steps: [r`$1\cdot1$.`],
          answer: r`$1$`,
        },
      ],
      [
        {
          statement: r`Calcule $\displaystyle\iint_Rxe^{xy}\,dA$ com $R=[0,1]\times[0,1]$.`,
          hint: r`Integre primeiro em $y$: $\int xe^{xy}dy=e^{xy}$.`,
          steps: [r`Dentro: $e^x-1$. Fora: $\int_0^1(e^x-1)\,dx$.`],
          answer: r`$e-2$`,
          takeaway: r`A ordem pode transformar uma integral difícil numa imediata: escolha a que faz a de dentro ser fácil.`,
        },
        {
          statement: r`Calcule $\displaystyle\iint_R\frac{y}{1+x^2}\,dA$ com $R=[0,1]\times[0,2]$.`,
          hint: r`Separável.`,
          steps: [r`$\frac\pi4\cdot2$.`],
          answer: r`$\dfrac\pi2$`,
        },
        {
          statement: r`Qual é o valor médio de $f=xy$ no quadrado $[0,2]\times[0,2]$?`,
          hint: r`Integral dividida pela área.`,
          steps: [r`$\iint xy=2\cdot2=4$; área $4$.`],
          answer: r`$1$`,
        },
        {
          statement: r`Calcule $\displaystyle\iint_R\frac{dA}{(x+y)^2}$ com $R=[1,2]\times[0,1]$.`,
          hint: r`Em $y$: $\left[-\frac1{x+y}\right]_0^1=\frac1x-\frac1{x+1}$.`,
          steps: [r`$\int_1^2\left(\frac1x-\frac1{x+1}\right)dx=\ln2-(\ln3-\ln2)$.`],
          answer: r`$\ln\dfrac43$`,
        },
        {
          statement: r`Calcule $\displaystyle\iint_Rx\cos(xy)\,dA$ com $R=[0,1]\times\left[0,\frac\pi2\right]$.`,
          hint: r`Em $y$ primeiro: $\int x\cos(xy)\,dy=\sen(xy)$.`,
          steps: [r`$\int_0^1\sen\frac{\pi x}2\,dx=\left[-\frac2\pi\cos\frac{\pi x}2\right]_0^1$.`],
          answer: r`$\dfrac2\pi$`,
        },
      ],
      [
        {
          statement: r`Calcule $\displaystyle\iint_Rxy\,e^{x^2+y^2}\,dA$ com $R=[0,1]^2$.`,
          hint: r`Separável: $\left(\int_0^1xe^{x^2}dx\right)^2$.`,
          steps: [r`$\int_0^1xe^{x^2}dx=\frac{e-1}2$.`],
          answer: r`$\dfrac{(e-1)^2}{4}$`,
        },
        {
          statement: r`Calcule $\displaystyle\iint_R(x^3+y^2)\,dA$ com $R=[-1,1]^2$.`,
          hint: r`$x^3$ é ímpar.`,
          steps: [r`A parte $x^3$ dá $0$; $\int_{-1}^1\int_{-1}^1y^2=2\cdot\frac23$.`],
          answer: r`$\dfrac43$`,
        },
        {
          statement: r`Calcule $\displaystyle\iint_R\ln(xy)\,dA$ com $R=[1,e]^2$.`,
          hint: r`$\ln(xy)=\ln x+\ln y$ e $\int_1^e\ln x\,dx=1$.`,
          steps: [r`$1\cdot(e-1)+(e-1)\cdot1$.`],
          answer: r`$2(e-1)$`,
        },
        {
          statement: r`Qual é o valor médio de $\sen(x+y)$ no quadrado $[0,\pi]^2$?`,
          hint: r`Em $y$: $\cos x-\cos(x+\pi)=2\cos x$.`,
          steps: [r`$\int_0^\pi2\cos x\,dx=0$.`],
          answer: r`$0$`,
        },
      ],
    ],
  },

  "metodos-de-resolucao-de-integrais-duplas-parte-1": {
    after: [
      {
        id: "tipos-de-regiao",
        title: "Lendo os limites de uma região",
        blocks: [
          {
            type: "text",
            text: r`**Tipo I** (fatias verticais): $a\le x\le b$ e, para cada $x$, $g_1(x)\le y\le g_2(x)$. Integra-se $dy$ por dentro. **Tipo II** (fatias horizontais): $c\le y\le d$ e $h_1(y)\le x\le h_2(y)$, com $dx$ por dentro. Os limites de **fora** são sempre constantes.`,
          },
          {
            type: "list",
            items: [
              r`Desenhe a região e as curvas que a limitam.`,
              r`Para tipo I, passe uma reta vertical: onde ela **entra** é o limite de baixo, onde **sai** é o de cima.`,
              r`Os limites de fora vêm das interseções (os $x$ extremos da região).`,
            ],
          },
          {
            type: "example",
            statement: r`Calcule $\displaystyle\iint_D(x+y)\,dA$ no triângulo de vértices $(0,0)$, $(1,0)$ e $(0,1)$.`,
            steps: [
              r`Tipo I: $0\le x\le1$ e $0\le y\le1-x$.`,
              r`Dentro: $x(1-x)+\frac{(1-x)^2}{2}=\frac12-\frac{x^2}2$.`,
              r`Fora: $\frac12-\frac16$.`,
            ],
            answer: r`$\dfrac13$`,
          },
        ],
      },
      {
        id: "trocar-a-ordem",
        title: "Trocando a ordem de integração",
        blocks: [
          {
            type: "text",
            text: r`Algumas integrais não saem na ordem dada (como $\int e^{y^2}dy$), mas saem na outra. Para trocar: 1) leia os limites e **desenhe** a região; 2) descreva a mesma região no outro tipo; 3) escreva a nova integral.`,
          },
          {
            type: "example",
            statement: r`Calcule $\displaystyle\int_0^1\!\!\int_x^1e^{y^2}\,dy\,dx$.`,
            steps: [
              r`Região: $0\le x\le1$ e $x\le y\le1$, o triângulo acima de $y=x$.`,
              r`No tipo II: $0\le y\le1$ e $0\le x\le y$.`,
              r`$\int_0^1\!\!\int_0^ye^{y^2}dx\,dy=\int_0^1ye^{y^2}dy=\left[\frac{e^{y^2}}2\right]_0^1$.`,
            ],
            answer: r`$\dfrac{e-1}2$`,
          },
          {
            type: "warning",
            text: r`Trocar a ordem **não** é só trocar $dx$ e $dy$: os limites mudam. Sem desenhar a região, o erro é quase certo.`,
          },
        ],
      },
    ],
    exercises: [
      [
        {
          statement: r`Calcule $\displaystyle\int_0^1\!\!\int_0^xx\,dy\,dx$.`,
          hint: r`Dentro: $x\cdot x$.`,
          steps: [r`$\int_0^1x^2dx$.`],
          answer: r`$\dfrac13$`,
        },
        {
          statement: r`Calcule $\displaystyle\int_0^2\!\!\int_0^ydx\,dy$ e interprete.`,
          hint: r`Área de uma região.`,
          steps: [r`$\int_0^2y\,dy=2$: área do triângulo $(0,0),(0,2),(2,2)$.`],
          answer: r`$2$`,
        },
        {
          statement: r`Descreva com limites a região sob $y=x^2$ com $0\le x\le1$.`,
          hint: r`Tipo I.`,
          steps: [r`$y$ vai do eixo até a parábola.`],
          answer: r`$0\le x\le1$, $0\le y\le x^2$`,
        },
        {
          statement: r`Calcule $\displaystyle\int_0^1\!\!\int_{x^2}^xdy\,dx$.`,
          hint: r`Dentro: $x-x^2$.`,
          steps: [r`$\frac12-\frac13$.`],
          answer: r`$\dfrac16$`,
        },
      ],
      [
        {
          statement: r`Calcule $\displaystyle\iint_D(x+y)\,dA$ no triângulo de vértices $(0,0)$, $(1,0)$, $(0,1)$.`,
          hint: r`$0\le y\le1-x$.`,
          steps: [r`$\int_0^1\left(\frac12-\frac{x^2}2\right)dx$.`],
          answer: r`$\dfrac13$`,
        },
        {
          statement: r`Calcule $\displaystyle\iint_Dx\,dA$ com $D$ entre $y=x$ e $y=2x$, $0\le x\le1$.`,
          hint: r`Dentro: $x(2x-x)$.`,
          steps: [r`$\int_0^1x^2dx$.`],
          answer: r`$\dfrac13$`,
        },
        {
          statement: r`Troque a ordem de $\displaystyle\int_0^1\!\!\int_0^xf\,dy\,dx$.`,
          hint: r`Triângulo abaixo de $y=x$.`,
          steps: [r`$0\le y\le1$ e $y\le x\le1$.`],
          answer: r`$\displaystyle\int_0^1\!\!\int_y^1f\,dx\,dy$`,
        },
        {
          statement: r`Troque a ordem de $\displaystyle\int_0^4\!\!\int_{\sqrt x}^2f\,dy\,dx$.`,
          hint: r`$y\ge\sqrt x$ é o mesmo que $x\le y^2$.`,
          steps: [r`$0\le y\le2$ e $0\le x\le y^2$.`],
          answer: r`$\displaystyle\int_0^2\!\!\int_0^{y^2}f\,dx\,dy$`,
        },
      ],
      [
        {
          statement: r`Calcule $\displaystyle\int_0^1\!\!\int_x^1e^{y^2}\,dy\,dx$.`,
          hint: r`Troque a ordem.`,
          steps: [r`$\int_0^1ye^{y^2}dy$.`],
          answer: r`$\dfrac{e-1}2$`,
        },
        {
          statement: r`Calcule $\displaystyle\int_0^1\!\!\int_{\sqrt y}^1\sqrt{1+x^3}\,dx\,dy$.`,
          hint: r`Na outra ordem: $0\le x\le1$, $0\le y\le x^2$.`,
          steps: [r`$\int_0^1x^2\sqrt{1+x^3}\,dx=\left[\frac29(1+x^3)^{3/2}\right]_0^1$.`],
          answer: r`$\dfrac29\left(2\sqrt2-1\right)$`,
        },
        {
          statement: r`Calcule $\displaystyle\int_0^2\!\!\int_{y/2}^1\cos(x^2)\,dx\,dy$.`,
          hint: r`Na outra ordem: $0\le x\le1$, $0\le y\le2x$.`,
          steps: [r`$\int_0^12x\cos(x^2)\,dx=[\sen(x^2)]_0^1$.`],
          answer: r`$\sen1$`,
        },
        {
          statement: r`Use integral dupla para achar a área entre $y=x^2$ e $y=2x-x^2$.`,
          hint: r`Interseções em $0$ e $1$.`,
          steps: [r`$\int_0^1(2x-2x^2)\,dx=1-\frac23$.`],
          answer: r`$\dfrac13$`,
        },
      ],
      [
        {
          statement: r`Calcule $\displaystyle\int_0^1\!\!\int_{\arcsen y}^{\pi/2}\cos x\sqrt{1+\cos^2x}\,dx\,dy$.`,
          hint: r`Na outra ordem: $0\le x\le\frac\pi2$, $0\le y\le\sen x$.`,
          steps: [
            r`$\int_0^{\pi/2}\sen x\cos x\sqrt{1+\cos^2x}\,dx$; com $u=1+\cos^2x$, $du=-2\sen x\cos x\,dx$.`,
            r`$\frac12\int_1^2\sqrt u\,du=\frac13\left(2\sqrt2-1\right)$.`,
          ],
          answer: r`$\dfrac{2\sqrt2-1}{3}$`,
        },
        {
          statement: r`Ache o volume sob $z=xy$ sobre o triângulo de vértices $(0,0)$, $(1,0)$, $(1,1)$.`,
          hint: r`$0\le y\le x$.`,
          steps: [r`$\int_0^1\frac{x^3}2dx$.`],
          answer: r`$\dfrac18$`,
        },
        {
          statement: r`Calcule $\displaystyle\iint_Dx^2\,dA$ no losango $|x|+|y|\le1$.`,
          hint: r`Por simetria, $4$ vezes a parte do 1º quadrante.`,
          steps: [r`$4\int_0^1x^2(1-x)\,dx=4\left(\frac13-\frac14\right)$.`],
          answer: r`$\dfrac13$`,
        },
      ],
    ],
  },

  "metodos-de-resolucao-de-integrais-duplas-parte-2": {
    after: [
      {
        id: "quando-polares",
        title: "Quando usar polares",
        blocks: [
          {
            type: "text",
            text: r`Use polares quando a região é um disco, um anel, um setor ou uma parte deles, ou quando o integrando tem $x^2+y^2$. A troca é $x=r\cos\theta$, $y=r\sen\theta$, e o elemento de área ganha um $r$: o pedacinho de anel tem lados $dr$ e $r\,d\theta$.`,
          },
          {
            type: "formula",
            title: "Integral em polares",
            text: r`$$\iint_Df\,dA=\int_\alpha^\beta\!\!\int_{r_1(\theta)}^{r_2(\theta)}f(r\cos\theta,r\sen\theta)\,r\,dr\,d\theta$$`,
          },
          {
            type: "list",
            items: [
              r`Disco $x^2+y^2\le a^2$: $0\le r\le a$, $0\le\theta\le2\pi$.`,
              r`Anel: $a\le r\le b$. Semidisco superior: $0\le\theta\le\pi$. 1º quadrante: $0\le\theta\le\frac\pi2$.`,
              r`Círculo $(x-a)^2+y^2=a^2$: $r=2a\cos\theta$, com $-\frac\pi2\le\theta\le\frac\pi2$.`,
            ],
          },
          {
            type: "example",
            statement: r`Calcule $\displaystyle\iint_De^{-(x^2+y^2)}\,dA$ no disco de raio $R$.`,
            steps: [r`$\int_0^{2\pi}\!\!\int_0^Re^{-r^2}r\,dr\,d\theta=2\pi\left[-\frac{e^{-r^2}}2\right]_0^R$.`],
            answer: r`$\pi\left(1-e^{-R^2}\right)$`,
          },
          {
            type: "warning",
            text: r`Esquecer o $r$ do $dA=r\,dr\,d\theta$ é o erro mais comum. Confira: a área do disco de raio $a$ tem que dar $\pi a^2$.`,
          },
        ],
      },
    ],
    exercises: [
      [
        {
          statement: r`Use polares para achar a área do disco de raio $3$.`,
          hint: r`$\int_0^{2\pi}\int_0^3r\,dr\,d\theta$.`,
          steps: [r`$2\pi\cdot\frac92$.`],
          answer: r`$9\pi$`,
        },
        {
          statement: r`Calcule $\displaystyle\iint_D\sqrt{x^2+y^2}\,dA$ no disco de raio $1$.`,
          hint: r`$\sqrt{x^2+y^2}=r$.`,
          steps: [r`$\int_0^{2\pi}\int_0^1r^2dr\,d\theta=2\pi\cdot\frac13$.`],
          answer: r`$\dfrac{2\pi}3$`,
        },
        {
          statement: r`Descreva em polares a parte do disco de raio $2$ que fica no 1º quadrante.`,
          hint: r`Um quarto de disco.`,
          steps: [r`$r$ de $0$ a $2$; $\theta$ de $0$ a $\frac\pi2$.`],
          answer: r`$0\le r\le2$, $0\le\theta\le\dfrac\pi2$`,
        },
        {
          statement: r`Use polares para achar a área do anel $1\le x^2+y^2\le4$.`,
          hint: r`$\int_0^{2\pi}\int_1^2r\,dr\,d\theta$.`,
          steps: [r`$2\pi\cdot\frac{4-1}2$.`],
          answer: r`$3\pi$`,
        },
        {
          statement: r`Qual é o $dA$ em coordenadas polares?`,
          hint: r`Pedacinho de anel.`,
          steps: [r`Lados $dr$ e $r\,d\theta$.`],
          answer: r`$dA=r\,dr\,d\theta$`,
        },
      ],
      [
        {
          statement: r`Calcule $\displaystyle\iint_De^{-(x^2+y^2)}\,dA$ no disco de raio $1$.`,
          hint: r`$\int e^{-r^2}r\,dr=-\frac12e^{-r^2}$.`,
          steps: [r`$2\pi\cdot\frac12\left(1-e^{-1}\right)$.`],
          answer: r`$\pi\left(1-\dfrac1e\right)$`,
        },
        {
          statement: r`Calcule $\displaystyle\iint_Dxy\,dA$ na parte do disco de raio $1$ no 1º quadrante.`,
          hint: r`$xy=r^2\cos\theta\sen\theta$.`,
          steps: [r`$\int_0^{\pi/2}\cos\theta\sen\theta\,d\theta\cdot\int_0^1r^3dr=\frac12\cdot\frac14$.`],
          answer: r`$\dfrac18$`,
        },
        {
          statement: r`Calcule $\displaystyle\iint_D\frac{dA}{x^2+y^2}$ no anel $1\le x^2+y^2\le4$.`,
          hint: r`$\frac1{r^2}\cdot r=\frac1r$.`,
          steps: [r`$2\pi\int_1^2\frac{dr}r$.`],
          answer: r`$2\pi\ln2$`,
        },
        {
          statement: r`Calcule $\displaystyle\iint_Dx^2\,dA$ no semidisco superior de raio $2$.`,
          hint: r`$x^2=r^2\cos^2\theta$.`,
          steps: [r`$\int_0^\pi\cos^2\theta\,d\theta\cdot\int_0^2r^3dr=\frac\pi2\cdot4$.`],
          answer: r`$2\pi$`,
        },
      ],
      [
        {
          statement: r`Ache o volume sob $z=4-x^2-y^2$ e acima do plano $z=0$.`,
          hint: r`Base: disco de raio $2$.`,
          steps: [r`$2\pi\int_0^2(4-r^2)r\,dr=2\pi(8-4)$.`],
          answer: r`$8\pi$`,
        },
        {
          statement: r`Ache a área dentro do círculo $r=2\cos\theta$.`,
          hint: r`$\theta$ de $-\frac\pi2$ a $\frac\pi2$.`,
          steps: [r`$\int_{-\pi/2}^{\pi/2}\frac{(2\cos\theta)^2}2d\theta=\int2\cos^2\theta\,d\theta=\pi$.`],
          answer: r`$\pi$ (é o círculo de raio $1$ centrado em $(1,0)$)`,
        },
        {
          statement: r`Calcule $\displaystyle\iint_Dx\,dA$ no disco $(x-1)^2+y^2\le1$.`,
          hint: r`$r\le2\cos\theta$; ou: centróide vezes área.`,
          steps: [r`$\int_{-\pi/2}^{\pi/2}\cos\theta\cdot\frac{8\cos^3\theta}3d\theta=\frac83\cdot\frac{3\pi}8$.`],
          answer: r`$\pi$`,
        },
        {
          statement: r`Passe para polares e calcule $\displaystyle\int_0^1\!\!\int_0^{\sqrt{1-x^2}}(x^2+y^2)\,dy\,dx$.`,
          hint: r`É o quarto de disco do 1º quadrante.`,
          steps: [r`$\int_0^{\pi/2}\int_0^1r^3dr\,d\theta=\frac\pi2\cdot\frac14$.`],
          answer: r`$\dfrac\pi8$`,
        },
      ],
      [
        {
          statement: r`Ache o volume da parte da bola $x^2+y^2+z^2\le4$ que fica dentro do cilindro $x^2+y^2\le1$.`,
          hint: r`$2\iint\sqrt{4-r^2}\,r\,dr\,d\theta$ com $0\le r\le1$.`,
          steps: [r`$4\pi\left[-\frac13(4-r^2)^{3/2}\right]_0^1=\frac{4\pi}3\left(8-3\sqrt3\right)$.`],
          answer: r`$\dfrac{4\pi\left(8-3\sqrt3\right)}{3}$`,
        },
        {
          statement: r`Ache o volume entre os paraboloides $z=x^2+y^2$ e $z=8-x^2-y^2$.`,
          hint: r`Eles se cruzam em $r=2$.`,
          steps: [r`$2\pi\int_0^2(8-2r^2)r\,dr=2\pi(16-8)$.`],
          answer: r`$16\pi$`,
        },
        {
          statement: r`Ache a área de uma pétala da rosácea $r=\cos2\theta$.`,
          hint: r`Uma pétala: $-\frac\pi4\le\theta\le\frac\pi4$.`,
          steps: [r`$\int_{-\pi/4}^{\pi/4}\frac{\cos^22\theta}2d\theta=\frac\pi8$.`],
          answer: r`$\dfrac\pi8$`,
        },
      ],
    ],
  },

  "aplicacoes-de-integrais-duplas": {
    after: [
      {
        id: "formulas-aplicacoes",
        title: "As fórmulas das aplicações",
        blocks: [
          {
            type: "list",
            items: [
              r`**Área**: $A=\iint_D1\,dA$.`,
              r`**Volume** entre $z=g$ (embaixo) e $z=f$ (em cima): $V=\iint_D(f-g)\,dA$.`,
              r`**Massa** de uma placa com densidade $\rho$: $m=\iint_D\rho\,dA$.`,
              r`**Centro de massa**: $\bar x=\frac1m\iint_Dx\rho\,dA$, $\ \bar y=\frac1m\iint_Dy\rho\,dA$. Com $\rho$ constante, é o **centróide**.`,
              r`**Momentos de inércia**: $I_x=\iint y^2\rho\,dA$, $\ I_y=\iint x^2\rho\,dA$, $\ I_0=I_x+I_y$.`,
              r`**Valor médio**: $\bar f=\frac{1}{A}\iint_Df\,dA$.`,
            ],
          },
          {
            type: "example",
            statement: r`Ache o centróide do semidisco superior de raio $R$.`,
            steps: [
              r`Por simetria, $\bar x=0$. A área é $\frac{\pi R^2}2$.`,
              r`$\iint y\,dA=\int_0^\pi\!\!\int_0^Rr\sen\theta\cdot r\,dr\,d\theta=2\cdot\frac{R^3}3$.`,
              r`$\bar y=\dfrac{2R^3/3}{\pi R^2/2}=\dfrac{4R}{3\pi}$.`,
            ],
            answer: r`$\left(0,\dfrac{4R}{3\pi}\right)$`,
          },
          {
            type: "warning",
            text: r`Use simetria sempre que puder: se a região e a densidade são simétricas em relação a um eixo, a coordenada do centro de massa perpendicular a ele já está dada.`,
          },
        ],
      },
    ],
    exercises: [
      [
        {
          statement: r`Use integral dupla para achar a área de $D$: $0\le x\le2$, $0\le y\le x$.`,
          hint: r`$\int_0^2\int_0^xdy\,dx$.`,
          steps: [r`$\int_0^2x\,dx$.`],
          answer: r`$2$`,
        },
        {
          statement: r`Ache a massa da placa $[0,1]\times[0,2]$ com densidade $\rho=1$.`,
          hint: r`Massa = área quando $\rho=1$.`,
          steps: [r`$1\cdot2$.`],
          answer: r`$2$`,
        },
        {
          statement: r`Ache o volume do sólido de altura constante $2$ sobre o disco de raio $1$.`,
          hint: r`$\iint2\,dA$.`,
          steps: [r`$2\cdot\pi$.`],
          answer: r`$2\pi$`,
        },
        {
          statement: r`Qual é o valor médio de $f=x+y$ no quadrado $[0,2]\times[0,2]$?`,
          hint: r`Por simetria, a média de $x$ é $1$ e a de $y$ é $1$.`,
          steps: [r`$1+1$.`],
          answer: r`$2$`,
        },
      ],
      [
        {
          statement: r`Ache a massa da placa triangular de vértices $(0,0)$, $(1,0)$, $(0,1)$ com densidade $\rho=x$.`,
          hint: r`$\int_0^1x(1-x)\,dx$.`,
          steps: [r`$\frac12-\frac13$.`],
          answer: r`$\dfrac16$`,
        },
        {
          statement: r`Ache o centróide do triângulo de vértices $(0,0)$, $(1,0)$, $(0,1)$.`,
          hint: r`Área $\frac12$; $\iint x\,dA=\frac16$.`,
          steps: [r`$\bar x=\frac{1/6}{1/2}$; por simetria $\bar y=\bar x$.`],
          answer: r`$\left(\dfrac13,\dfrac13\right)$`,
        },
        {
          statement: r`Ache o volume sob $z=x^2+y^2$ sobre o quadrado $[0,1]^2$.`,
          hint: r`$\frac13+\frac13$.`,
          steps: [r`Cada parcela dá $\frac13$.`],
          answer: r`$\dfrac23$`,
        },
        {
          statement: r`Ache o momento de inércia $I_0$ de um disco de raio $R$ e densidade $1$ em relação ao centro.`,
          hint: r`$I_0=\iint(x^2+y^2)\,dA$.`,
          steps: [r`$2\pi\int_0^Rr^3dr$.`],
          answer: r`$\dfrac{\pi R^4}2$`,
        },
      ],
      [
        {
          statement: r`Ache o centróide do semidisco superior de raio $R$.`,
          hint: r`$\bar x=0$; $\iint y\,dA=\frac23R^3$.`,
          steps: [r`$\bar y=\frac{2R^3/3}{\pi R^2/2}$.`],
          answer: r`$\left(0,\dfrac{4R}{3\pi}\right)$`,
        },
        {
          statement: r`Ache o volume do tetraedro $\frac xa+\frac yb+\frac zc\le1$ no 1º octante.`,
          hint: r`$z=c\left(1-\frac xa-\frac yb\right)$ sobre o triângulo da base.`,
          steps: [r`Com $x=au$, $y=bv$: $abc\iint(1-u-v)\,du\,dv=abc\cdot\frac16$.`],
          answer: r`$\dfrac{abc}{6}$`,
        },
        {
          statement: r`Ache o centróide da região entre $y=x^2$ e $y=1$.`,
          hint: r`Área $\frac43$; $\bar x=0$ por simetria.`,
          steps: [r`$\iint y\,dA=\int_{-1}^1\frac{1-x^4}2dx=\frac45$; $\bar y=\frac{4/5}{4/3}$.`],
          answer: r`$\left(0,\dfrac35\right)$`,
        },
        {
          statement: r`Ache o momento de inércia $I_x$ do quadrado $[0,1]^2$ com densidade $1$.`,
          hint: r`$\iint y^2\,dA$.`,
          steps: [r`$\int_0^1y^2dy$.`],
          answer: r`$\dfrac13$`,
        },
      ],
      [
        {
          statement: r`Ache o volume dentro do cilindro $x^2+y^2=1$, entre $z=0$ e o plano $z=x+2$.`,
          hint: r`$\iint(x+2)\,dA$; a parte $x$ some por simetria.`,
          steps: [r`$0+2\pi$.`],
          answer: r`$2\pi$`,
        },
        {
          statement: r`Ache o centróide do quarto de disco de raio $R$ no 1º quadrante.`,
          hint: r`$\iint x\,dA=\frac{R^3}3$; área $\frac{\pi R^2}4$.`,
          steps: [r`$\bar x=\bar y=\frac{R^3/3}{\pi R^2/4}$.`],
          answer: r`$\left(\dfrac{4R}{3\pi},\dfrac{4R}{3\pi}\right)$`,
        },
        {
          statement: r`Qual é a distância média dos pontos de um disco de raio $R$ até o centro?`,
          hint: r`Média de $r$: $\frac{1}{\pi R^2}\iint r\,dA$.`,
          steps: [r`$\frac{2\pi R^3/3}{\pi R^2}$.`],
          answer: r`$\dfrac{2R}3$`,
        },
        {
          statement: r`Com densidade de probabilidade $f(x,y)=e^{-x-y}$ para $x,y\ge0$, calcule $P(x+y\le1)$.`,
          hint: r`Integre sobre o triângulo $x+y\le1$.`,
          steps: [r`$\int_0^1e^{-x}\left(1-e^{-(1-x)}\right)dx=\left(1-\frac1e\right)-\frac1e$.`],
          answer: r`$1-\dfrac2e$`,
        },
      ],
    ],
  },

  "introducao-as-integrais-triplas": {
    after: [
      {
        id: "lendo-limites-triplas",
        title: "Montando os limites de uma integral tripla",
        blocks: [
          {
            type: "text",
            text: r`$\iiint_Ef\,dV$ soma $f$ sobre um sólido $E$. Com $f=1$ dá o **volume**; com $f=\rho$, a **massa**. Para montar, use o método da "sombra":`,
          },
          {
            type: "list",
            items: [
              r`Ache a superfície de **baixo** $z=g_1(x,y)$ e a de **cima** $z=g_2(x,y)$: esses são os limites de $z$.`,
              r`Projete o sólido no plano $xy$: a "sombra" $D$.`,
              r`Descreva $D$ como numa integral dupla (tipo I ou II).`,
            ],
          },
          {
            type: "formula",
            title: "Resultado",
            text: r`$$\iiint_Ef\,dV=\iint_D\left(\int_{g_1(x,y)}^{g_2(x,y)}f\,dz\right)dA$$`,
          },
          {
            type: "example",
            statement: r`Ache o volume do sólido no 1º octante sob o plano $x+y+z=2$.`,
            steps: [
              r`$0\le z\le2-x-y$; a sombra é o triângulo $x,y\ge0$, $x+y\le2$.`,
              r`$\iint_D(2-x-y)\,dA=\int_0^2\frac{(2-x)^2}{2}dx=\frac{8}{6}$.`,
            ],
            answer: r`$\dfrac43$`,
          },
        ],
      },
    ],
    exercises: [
      [],
      [
        {
          statement: r`Calcule $\displaystyle\iiint_Bxyz\,dV$ na caixa $[0,1]\times[0,2]\times[0,3]$.`,
          hint: r`Separável.`,
          steps: [r`$\frac12\cdot2\cdot\frac92$.`],
          answer: r`$\dfrac92$`,
        },
        {
          statement: r`Ache o volume do sólido no 1º octante sob o plano $x+y+z=2$.`,
          hint: r`$0\le z\le2-x-y$.`,
          steps: [r`$\int_0^2\frac{(2-x)^2}2dx$.`],
          answer: r`$\dfrac43$`,
        },
        {
          statement: r`Calcule $\displaystyle\iiint_Bx^2\,dV$ no cubo $[0,1]^3$.`,
          hint: r`Separável.`,
          steps: [r`$\frac13\cdot1\cdot1$.`],
          answer: r`$\dfrac13$`,
        },
        {
          statement: r`Calcule $\displaystyle\int_0^1\!\!\int_0^1\!\!\int_0^{x+y}dz\,dy\,dx$.`,
          hint: r`Dentro: $x+y$.`,
          steps: [r`$\int_0^1\int_0^1(x+y)\,dy\,dx=\frac12+\frac12$.`],
          answer: r`$1$`,
        },
      ],
      [
        {
          statement: r`Ache o volume do sólido entre $z=0$ e $z=y$ sobre o triângulo $x,y\ge0$, $x+y\le1$.`,
          hint: r`$\iint y\,dA$.`,
          steps: [r`$\int_0^1\frac{(1-x)^2}2dx$.`],
          answer: r`$\dfrac16$`,
        },
        {
          statement: r`Ache o volume sob $z=4-x^2$ sobre o retângulo $[0,1]\times[0,2]$.`,
          hint: r`$\iint(4-x^2)\,dA$.`,
          steps: [r`$2\left(4-\frac13\right)$.`],
          answer: r`$\dfrac{22}{3}$`,
        },
        {
          statement: r`Calcule $\displaystyle\iiint_Ez\,dV$ no tetraedro $x,y,z\ge0$, $x+y+z\le1$.`,
          hint: r`Por simetria, é igual a $\iiint x\,dV$.`,
          steps: [r`$\int_0^1z\cdot\frac{(1-z)^2}2dz=\frac1{24}$.`],
          answer: r`$\dfrac1{24}$`,
        },
        {
          statement: r`Calcule $\displaystyle\iiint_Ey\,dV$ com $E$: $0\le x\le1$, $0\le y\le1$, $0\le z\le x$.`,
          hint: r`Dentro: $y\cdot x$.`,
          steps: [r`$\int_0^1x\,dx\cdot\int_0^1y\,dy$.`],
          answer: r`$\dfrac14$`,
        },
        {
          statement: r`Ache a massa do cubo $[0,1]^3$ com densidade $\rho=x+y+z$.`,
          hint: r`Cada parcela dá $\frac12$.`,
          steps: [r`$\frac12+\frac12+\frac12$.`],
          answer: r`$\dfrac32$`,
        },
      ],
      [
        {
          statement: r`Ache o volume do sólido limitado por $y=x^2$, $y=1$, $z=0$ e $z=y$.`,
          hint: r`$\iint_Dy\,dA$ com $x^2\le y\le1$.`,
          steps: [r`$\int_{-1}^1\frac{1-x^4}2dx=\frac12\left(2-\frac25\right)$.`],
          answer: r`$\dfrac45$`,
        },
        {
          statement: r`Reescreva $\displaystyle\int_0^1\!\!\int_0^{1-x}\!\!\int_0^{1-x-y}f\,dz\,dy\,dx$ com $dx$ por dentro, depois $dy$, depois $dz$.`,
          hint: r`É o tetraedro $x+y+z\le1$.`,
          steps: [r`$0\le z\le1$, $0\le y\le1-z$, $0\le x\le1-y-z$.`],
          answer: r`$\displaystyle\int_0^1\!\!\int_0^{1-z}\!\!\int_0^{1-y-z}f\,dx\,dy\,dz$`,
        },
        {
          statement: r`Ache $\bar z$ do centróide do tetraedro $x,y,z\ge0$, $x+y+z\le1$.`,
          hint: r`$\iiint z\,dV=\frac1{24}$ e o volume é $\frac16$.`,
          steps: [r`$\frac{1/24}{1/6}$.`],
          answer: r`$\bar z=\dfrac14$`,
        },
      ],
    ],
  },

  "metodos-de-resolucao-de-integrais-triplas": {
    after: [
      {
        id: "escolher-coordenadas",
        title: "Cilíndricas ou esféricas?",
        blocks: [
          {
            type: "formula",
            title: "Os elementos de volume",
            text: r`Cilíndricas $(r,\theta,z)$: $\ dV=r\,dr\,d\theta\,dz$. $\qquad$ Esféricas $(\rho,\varphi,\theta)$: $\ dV=\rho^2\sen\varphi\,d\rho\,d\varphi\,d\theta$.`,
          },
          {
            type: "list",
            items: [
              r`**Cilíndricas**: sólidos com eixo de simetria (cilindros, paraboloides $z=x^2+y^2$, cones vistos "de lado"), ou integrando com $x^2+y^2$.`,
              r`**Esféricas**: bolas, partes de bolas, cones $z=\sqrt{x^2+y^2}$ (que é $\varphi=\frac\pi4$), ou integrando com $x^2+y^2+z^2$.`,
              r`Em esféricas, $\varphi$ é medido a partir do eixo $z$ positivo e vai de $0$ a $\pi$; $\theta$ é o mesmo ângulo das polares.`,
            ],
          },
          {
            type: "warning",
            text: r`Esquecer o $r$ (cilíndricas) ou o $\rho^2\sen\varphi$ (esféricas) é o erro mais comum. Teste rápido: o volume da bola de raio $a$ tem que sair $\frac43\pi a^3$.`,
          },
        ],
      },
    ],
    exercises: [
      [
        {
          statement: r`Escreva o ponto $(1,1,2)$ em coordenadas cilíndricas.`,
          hint: r`$r=\sqrt{x^2+y^2}$, $\tg\theta=\frac yx$.`,
          steps: [r`$r=\sqrt2$ e $\theta=\frac\pi4$.`],
          answer: r`$\left(\sqrt2,\frac\pi4,2\right)$`,
        },
        {
          statement: r`Que ponto tem coordenadas esféricas $\rho=2$, $\varphi=\frac\pi2$, $\theta=0$?`,
          hint: r`$x=\rho\sen\varphi\cos\theta$, $z=\rho\cos\varphi$.`,
          steps: [r`$x=2$, $y=0$, $z=0$.`],
          answer: r`$(2,0,0)$`,
        },
        {
          statement: r`Qual é o $dV$ em coordenadas cilíndricas?`,
          hint: r`É o $dA$ polar vezes $dz$.`,
          steps: [r`$r\,dr\,d\theta\cdot dz$.`],
          answer: r`$dV=r\,dr\,d\theta\,dz$`,
        },
        {
          statement: r`Qual é o $dV$ em coordenadas esféricas?`,
          hint: r`Aparece $\rho^2\sen\varphi$.`,
          steps: [r`Lados $d\rho$, $\rho\,d\varphi$ e $\rho\sen\varphi\,d\theta$.`],
          answer: r`$dV=\rho^2\sen\varphi\,d\rho\,d\varphi\,d\theta$`,
        },
      ],
      [
        {
          statement: r`Use cilíndricas para achar o volume do cilindro de raio $2$ e altura $5$.`,
          hint: r`$\int_0^5\int_0^{2\pi}\int_0^2r\,dr\,d\theta\,dz$.`,
          steps: [r`$5\cdot2\pi\cdot2$.`],
          answer: r`$20\pi$`,
        },
        {
          statement: r`Use esféricas para achar o volume da bola de raio $3$.`,
          hint: r`$\int_0^{2\pi}\int_0^\pi\int_0^3\rho^2\sen\varphi$.`,
          steps: [r`$2\pi\cdot2\cdot9$.`],
          answer: r`$36\pi$`,
        },
        {
          statement: r`Calcule $\displaystyle\iiint_E(x^2+y^2)\,dV$ no cilindro $x^2+y^2\le1$, $0\le z\le2$.`,
          hint: r`$x^2+y^2=r^2$; com o $r$ do $dV$ fica $r^3$.`,
          steps: [r`$2\pi\cdot\frac14\cdot2$.`],
          answer: r`$\pi$`,
        },
      ],
      [
        {
          statement: r`Calcule $\displaystyle\iiint_Bz^2\,dV$ na bola de raio $1$.`,
          hint: r`Por simetria, $\iiint z^2=\frac13\iiint(x^2+y^2+z^2)=\frac13\cdot\frac{4\pi}5$.`,
          steps: [r`Ou direto: $\int_0^{2\pi}\int_0^\pi\int_0^1\rho^4\cos^2\varphi\sen\varphi=2\pi\cdot\frac23\cdot\frac15$.`],
          answer: r`$\dfrac{4\pi}{15}$`,
        },
        {
          statement: r`Ache o volume dentro do cone $z=\sqrt{x^2+y^2}$ e abaixo do plano $z=2$.`,
          hint: r`Cilíndricas: $r\le z\le2$, $0\le r\le2$.`,
          steps: [r`$2\pi\int_0^2(2-r)r\,dr=2\pi\left(4-\frac83\right)$.`],
          answer: r`$\dfrac{8\pi}3$`,
        },
      ],
      [
        {
          statement: r`Ache a massa da bola de raio $a$ com densidade igual à distância ao centro.`,
          hint: r`$\rho_{\text{dens}}=\rho$: integre $\rho\cdot\rho^2\sen\varphi$.`,
          steps: [r`$2\pi\cdot2\cdot\frac{a^4}4$.`],
          answer: r`$\pi a^4$`,
        },
        {
          statement: r`Ache o volume da parte da bola $x^2+y^2+z^2\le4$ dentro do cilindro $x^2+y^2\le1$.`,
          hint: r`Cilíndricas: $|z|\le\sqrt{4-r^2}$, $0\le r\le1$.`,
          steps: [r`$2\pi\int_0^12\sqrt{4-r^2}\,r\,dr=\frac{4\pi}3\left(8-3\sqrt3\right)$.`],
          answer: r`$\dfrac{4\pi\left(8-3\sqrt3\right)}{3}$`,
        },
        {
          statement: r`Ache o momento de inércia em relação ao eixo de um cilindro sólido de raio $a$, altura $h$ e densidade $1$.`,
          hint: r`$I_z=\iiint r^2\,dV$.`,
          steps: [r`$h\cdot2\pi\int_0^ar^3dr$.`],
          answer: r`$\dfrac{\pi a^4h}{2}$`,
        },
      ],
    ],
  },
};
