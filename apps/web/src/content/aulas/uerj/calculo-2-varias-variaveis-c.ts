import type { Lesson } from "../types";

const r = String.raw;

/**
 * Aulas escritas para o Cálculo II da UERJ: máximos e mínimos globais,
 * aproximação de funções de várias variáveis e aplicações de integrais triplas.
 */

export const maximoEMinimoGlobais: Lesson = {
  slug: "maximo-e-minimo-globais-de-funcoes-de-varias-variaveis",
  title: "Máximo e Mínimo Globais de Funções de Várias Variáveis",
  summary:
    "O maior e o menor valor de f(x, y) numa região fechada e limitada: pontos críticos dentro, fronteira e comparação.",
  goals: [
    "saber quando o máximo e o mínimo globais existem",
    "seguir o roteiro: pontos críticos, fronteira e comparação",
    "analisar a fronteira parametrizando cada pedaço",
  ],
  sections: [
    {
      id: "existencia",
      title: "Quando existem",
      blocks: [
        {
          type: "formula",
          title: "Teorema de Weierstrass",
          text: r`Se $f$ é **contínua** numa região $D$ **fechada** (contém a fronteira) e **limitada** (cabe num disco), então $f$ atinge um máximo e um mínimo globais em $D$.`,
        },
        {
          type: "warning",
          text: r`Sem essas hipóteses pode não haver: $f=x+y$ em todo o plano não tem máximo (o plano não é limitado), e $f=x$ no disco **aberto** $x^2+y^2<1$ nunca chega a $1$.`,
        },
      ],
    },
    {
      id: "roteiro",
      title: "O roteiro",
      blocks: [
        {
          type: "list",
          items: [
            r`**1. Dentro:** ache os pontos críticos ($f_x=f_y=0$) que estão no interior de $D$ e calcule $f$ neles. Não precisa classificar.`,
            r`**2. Na fronteira:** cada pedaço vira um problema de uma variável (um lado de um retângulo é $x$ fixo; uma circunferência vira $x=R\cos t$, $y=R\sin t$). Ache os candidatos desse problema, incluindo as pontas de cada pedaço.`,
            r`**3. Compare:** o maior valor de todos os candidatos é o máximo global; o menor, o mínimo.`,
          ],
        },
        {
          type: "example",
          statement: r`Ache os extremos globais de $f=x^2+y^2-2x$ no disco $x^2+y^2\le4$.`,
          steps: [
            r`Dentro: $f_x=2x-2=0$, $f_y=2y=0$: $(1,0)$, com $f=-1$.`,
            r`Fronteira: $x^2+y^2=4$, então $f=4-2x$ com $x\in[-2,2]$. Vai de $0$ (em $x=2$) a $8$ (em $x=-2$).`,
            r`Candidatos: $-1$, $0$ e $8$.`,
          ],
          answer: r`Máximo $8$ em $(-2,0)$; mínimo $-1$ em $(1,0)$`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Ache os extremos globais de $f=x+y$ no quadrado $[0,1]\times[0,1]$.`,
        hint: r`Não há pontos críticos; olhe os cantos.`,
        steps: [
          r`$f_x=f_y=1$: nenhum ponto crítico.`,
          r`Na fronteira, $f$ cresce com $x$ e com $y$: mínimo em $(0,0)$ e máximo em $(1,1)$.`,
        ],
        answer: r`Máximo $2$ em $(1,1)$; mínimo $0$ em $(0,0)$`,
      },
      {
        statement: r`Ache os extremos globais de $f=x^2+y^2$ no disco $x^2+y^2\le1$.`,
        hint: r`$f$ é o quadrado da distância à origem.`,
        steps: [r`Crítico: $(0,0)$ com $f=0$. Na fronteira, $f=1$ em todo ponto.`],
        answer: r`Mínimo $0$ na origem; máximo $1$ em toda a circunferência`,
      },
      {
        statement: r`Por que $f=x+y$ não tem máximo global em $\mathbb R^2$?`,
        hint: r`Qual hipótese de Weierstrass falha?`,
        steps: [r`$f(t,t)=2t$ cresce sem limite. O plano é fechado, mas não é limitado.`],
        answer: r`$f$ é ilimitada; o plano não é limitado`,
      },
    ],
    [
      {
        statement: r`Ache os extremos globais de $f=xy$ no quadrado $[-1,1]\times[-1,1]$.`,
        hint: r`Nos lados $x=\pm1$, $f=\pm y$.`,
        steps: [
          r`Crítico: $(0,0)$, com $f=0$.`,
          r`Lados $x=\pm1$: $f=\pm y\in[-1,1]$. Lados $y=\pm1$: $f=\pm x\in[-1,1]$.`,
        ],
        answer: r`Máximo $1$ em $(1,1)$ e $(-1,-1)$; mínimo $-1$ em $(1,-1)$ e $(-1,1)$`,
      },
      {
        statement: r`Ache os extremos globais de $f=x^2-y^2$ no disco $x^2+y^2\le1$.`,
        hint: r`Na fronteira, $x=\cos t$, $y=\sen t$.`,
        steps: [
          r`Crítico: $(0,0)$, com $f=0$.`,
          r`Fronteira: $f=\cos^2t-\sen^2t=\cos2t\in[-1,1]$.`,
        ],
        answer: r`Máximo $1$ em $(\pm1,0)$; mínimo $-1$ em $(0,\pm1)$`,
      },
      {
        statement: r`Ache os extremos globais de $f=3x+4y$ no disco $x^2+y^2\le1$.`,
        hint: r`Sem críticos. Na fronteira, $3\cos t+4\sen t$.`,
        steps: [
          r`$f_x=3$, $f_y=4$: nenhum crítico.`,
          r`$3\cos t+4\sen t$ tem máximo $\sqrt{9+16}=5$, em $(\cos t,\sen t)=\left(\frac35,\frac45\right)$, e mínimo $-5$ no ponto oposto.`,
        ],
        answer: r`Máximo $5$ em $\left(\frac35,\frac45\right)$; mínimo $-5$ em $\left(-\frac35,-\frac45\right)$`,
      },
    ],
    [
      {
        statement: r`Ache os extremos globais de $f=x^2+2y^2-x$ no disco $x^2+y^2\le1$.`,
        hint: r`Na fronteira, troque $y^2=1-x^2$.`,
        steps: [
          r`Dentro: $2x-1=0$, $4y=0$: $\left(\frac12,0\right)$, com $f=-\frac14$.`,
          r`Fronteira: $f=x^2+2(1-x^2)-x=2-x^2-x$, $x\in[-1,1]$. Derivada $-2x-1=0$ em $x=-\frac12$: $f=\frac94$. Pontas: $f(1)=0$, $f(-1)=2$.`,
          r`Candidatos: $-\frac14$, $\frac94$, $0$ e $2$.`,
        ],
        answer: r`Máximo $\frac94$ em $\left(-\frac12,\pm\frac{\sqrt3}2\right)$; mínimo $-\frac14$ em $\left(\frac12,0\right)$`,
      },
      {
        statement: r`Ache os extremos globais de $f=x^2+y^2-2x-4y$ no quadrado $[0,3]\times[0,3]$.`,
        hint: r`Um crítico dentro e quatro lados.`,
        steps: [
          r`Dentro: $(1,2)$, com $f=1+4-2-8=-5$.`,
          r`$x=0$: $y^2-4y$ em $[0,3]$, de $-4$ a $0$. $x=3$: $3+y^2-4y$, de $-1$ a $3$.`,
          r`$y=0$: $x^2-2x$ em $[0,3]$, de $-1$ a $3$. $y=3$: $x^2-2x-3$, de $-4$ a $0$.`,
        ],
        answer: r`Máximo $3$ em $(3,0)$; mínimo $-5$ em $(1,2)$`,
      },
      {
        statement: r`Ache os extremos globais de $f=x-y$ no triângulo de vértices $(0,0)$, $(2,0)$ e $(0,2)$.`,
        hint: r`Função linear: os extremos ficam nos vértices.`,
        steps: [
          r`Sem críticos. Em cada lado $f$ é linear, então os extremos estão nas pontas.`,
          r`$f(0,0)=0$, $f(2,0)=2$, $f(0,2)=-2$.`,
        ],
        answer: r`Máximo $2$ em $(2,0)$; mínimo $-2$ em $(0,2)$`,
      },
    ],
    [
      {
        statement: r`Ache os extremos globais de $f=x^2+y^2$ na região $\dfrac{x^2}4+y^2\le1$.`,
        hint: r`Na elipse, $x=2\cos t$, $y=\sen t$.`,
        steps: [
          r`Crítico: $(0,0)$, com $f=0$.`,
          r`Fronteira: $4\cos^2t+\sen^2t=1+3\cos^2t\in[1,4]$.`,
        ],
        answer: r`Mínimo $0$ na origem; máximo $4$ em $(\pm2,0)$`,
      },
      {
        statement: r`Ache os extremos globais de $f=xy-x-y+3$ no triângulo de vértices $(0,0)$, $(2,0)$ e $(0,2)$.`,
        hint: r`O ponto crítico cai na fronteira. Na hipotenusa, $y=2-x$.`,
        steps: [
          r`$f_x=y-1$, $f_y=x-1$: crítico $(1,1)$, que está na hipotenusa (não no interior).`,
          r`$y=0$: $f=3-x$, de $3$ a $1$. $x=0$: $f=3-y$, de $3$ a $1$.`,
          r`$y=2-x$: $f=x(2-x)-2+3=-x^2+2x+1$, com máximo $2$ em $x=1$ e $1$ nas pontas.`,
        ],
        answer: r`Máximo $3$ em $(0,0)$; mínimo $1$ em $(2,0)$ e $(0,2)$`,
      },
      {
        statement: r`Uma placa ocupa o disco $x^2+y^2\le1$ e a temperatura é $T=2x^2+y^2-y$. Ache o ponto mais quente e o mais frio.`,
        hint: r`Fronteira: $T=2(1-y^2)+y^2-y=2-y^2-y$, $y\in[-1,1]$.`,
        steps: [
          r`Dentro: $4x=0$, $2y-1=0$: $\left(0,\frac12\right)$, com $T=-\frac14$.`,
          r`Fronteira: $2-y^2-y$ tem derivada zero em $y=-\frac12$, com $T=\frac94$; nas pontas, $T(1)=0$ e $T(-1)=2$.`,
        ],
        answer: r`Mais quente: $\frac94$ em $\left(\pm\frac{\sqrt3}2,-\frac12\right)$; mais frio: $-\frac14$ em $\left(0,\frac12\right)$`,
      },
    ],
  ],
  moreTopics: ["Máximos e mínimos", "Pontos críticos", "Teorema de Weierstrass"],
};

export const aproximacaoDeVariasVariaveis: Lesson = {
  slug: "aproximacao-de-funcoes-de-varias-variaveis",
  title: "Aproximação de Funções de Várias Variáveis",
  summary:
    "Linearização pelo plano tangente e o polinômio de Taylor de segunda ordem em duas variáveis.",
  goals: [
    "montar a linearização de f(x, y) num ponto",
    "estimar valores com a linearização",
    "montar o polinômio de Taylor de ordem 2",
  ],
  sections: [
    {
      id: "linear",
      title: "Linearização",
      blocks: [
        {
          type: "formula",
          title: "Plano tangente como aproximação",
          text: r`$$L(x,y)=f(a,b)+f_x(a,b)\,(x-a)+f_y(a,b)\,(y-b)$$ Para $f$ diferenciável, $f(x,y)\approx L(x,y)$ perto de $(a,b)$.`,
        },
        {
          type: "example",
          statement: r`Estime $\sqrt{(3{,}02)^2+(3{,}97)^2}$.`,
          steps: [
            r`$f=\sqrt{x^2+y^2}$ perto de $(3,4)$: $f=5$, $f_x=\frac x f=\frac35$, $f_y=\frac45$.`,
            r`$L=5+0{,}6\cdot0{,}02+0{,}8\cdot(-0{,}03)=5+0{,}012-0{,}024=4{,}988$.`,
            r`O valor exato é $4{,}98812\ldots$`,
          ],
          answer: r`$\approx4{,}988$`,
        },
      ],
    },
    {
      id: "taylor",
      title: "Taylor de ordem 2",
      blocks: [
        {
          type: "formula",
          title: "Polinômio de Taylor de ordem 2 em (a, b)",
          text: r`$$P_2=L(x,y)+\frac12\Big[f_{xx}\,(x-a)^2+2f_{xy}\,(x-a)(y-b)+f_{yy}\,(y-b)^2\Big]$$ com as derivadas calculadas em $(a,b)$. É a mesma ideia de uma variável: acrescenta a curvatura.`,
        },
        {
          type: "example",
          statement: r`Ache o Taylor de ordem 2 de $f=e^x\cos y$ em $(0,0)$.`,
          steps: [
            r`$f=1$, $f_x=e^x\cos y=1$, $f_y=-e^x\sen y=0$.`,
            r`$f_{xx}=1$, $f_{xy}=-e^x\sen y=0$, $f_{yy}=-e^x\cos y=-1$.`,
            r`$P_2=1+x+\frac12(x^2-y^2)$.`,
          ],
          answer: r`$1+x+\dfrac{x^2-y^2}2$`,
        },
        {
          type: "warning",
          text: r`O termo misto leva o fator $2$ dentro do colchete, que se cancela com o $\frac12$: fica $f_{xy}(x-a)(y-b)$, sem $\frac12$.`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Ache a linearização de $f=x^2+y^2$ em $(1,2)$.`,
        hint: r`$f(1,2)=5$, $\nabla f=(2,4)$.`,
        steps: [r`$L=5+2(x-1)+4(y-2)$.`],
        answer: r`$L=5+2(x-1)+4(y-2)$`,
      },
      {
        statement: r`Ache a linearização de $f=xy$ em $(2,3)$ e use-a para estimar $2{,}1\cdot2{,}9$.`,
        hint: r`$f_x=y=3$ e $f_y=x=2$.`,
        steps: [
          r`$L=6+3(x-2)+2(y-3)$.`,
          r`$L(2{,}1;\ 2{,}9)=6+0{,}3-0{,}2=6{,}1$ (exato: $6{,}09$).`,
        ],
        answer: r`$L=6+3(x-2)+2(y-3)$; $\approx6{,}1$`,
      },
      {
        statement: r`Ache a linearização de $f=e^{x+2y}$ em $(0,0)$.`,
        hint: r`$f_x=e^{x+2y}$ e $f_y=2e^{x+2y}$.`,
        steps: [r`$f=1$, $f_x=1$, $f_y=2$.`],
        answer: r`$L=1+x+2y$`,
      },
    ],
    [
      {
        statement: r`Use a linearização de $f=\ln(x+y)$ em $(1,0)$ para estimar $\ln(1{,}02+0{,}01)$.`,
        hint: r`$f_x=f_y=\frac1{x+y}=1$ no ponto.`,
        steps: [
          r`$L=0+(x-1)+y$.`,
          r`$L(1{,}02;\ 0{,}01)=0{,}03$ (exato: $0{,}02956$).`,
        ],
        answer: r`$\approx0{,}03$`,
      },
      {
        statement: r`Estime $1{,}98\cdot\sqrt{4{,}05}$ com a linearização de $f=x\sqrt y$ em $(2,4)$.`,
        hint: r`$f_x=\sqrt y=2$ e $f_y=\frac{x}{2\sqrt y}=\frac12$.`,
        steps: [
          r`$L=4+2(x-2)+\frac12(y-4)$.`,
          r`$L=4-0{,}04+0{,}025=3{,}985$ (exato: $3{,}9847$).`,
        ],
        answer: r`$\approx3{,}985$`,
      },
      {
        statement: r`Ache o Taylor de ordem 2 de $f=x^2y+3y$ em $(1,1)$.`,
        hint: r`$f_{xx}=2y$, $f_{xy}=2x$, $f_{yy}=0$.`,
        steps: [
          r`$f=4$, $f_x=2xy=2$, $f_y=x^2+3=4$.`,
          r`$f_{xx}=2$, $f_{xy}=2$, $f_{yy}=0$.`,
          r`$P_2=4+2(x-1)+4(y-1)+\frac12\big[2(x-1)^2+4(x-1)(y-1)\big]$.`,
        ],
        answer: r`$4+2(x-1)+4(y-1)+(x-1)^2+2(x-1)(y-1)$`,
      },
    ],
    [
      {
        statement: r`Ache o Taylor de ordem 2 de $f=\ln(1+x+y)$ em $(0,0)$.`,
        hint: r`Todas as derivadas segundas são $-\frac1{(1+x+y)^2}$.`,
        steps: [
          r`$f=0$, $f_x=f_y=1$; $f_{xx}=f_{xy}=f_{yy}=-1$.`,
          r`$P_2=x+y+\frac12\big[-x^2-2xy-y^2\big]$.`,
        ],
        answer: r`$x+y-\dfrac{(x+y)^2}2$`,
      },
      {
        statement: r`Ache o Taylor de ordem 2 de $f=\sen x\,\sen y$ em $(0,0)$.`,
        hint: r`Só a derivada mista sobrevive na origem.`,
        steps: [
          r`$f=f_x=f_y=0$ e $f_{xx}=f_{yy}=0$ na origem.`,
          r`$f_{xy}=\cos x\cos y=1$.`,
        ],
        answer: r`$P_2=xy$`,
      },
      {
        statement: r`Compare $f=e^x\cos y$ em $(0{,}1;\ 0{,}2)$ com a linearização e com o Taylor de ordem 2 em $(0,0)$.`,
        hint: r`$L=1+x$ e $P_2=1+x+\frac{x^2-y^2}2$.`,
        steps: [
          r`$L=1{,}1$.`,
          r`$P_2=1{,}1+\frac{0{,}01-0{,}04}2=1{,}085$.`,
          r`Exato: $e^{0{,}1}\cos0{,}2\approx1{,}0832$. O Taylor de ordem 2 chegou bem mais perto.`,
        ],
        answer: r`$L=1{,}1$; $P_2=1{,}085$; exato $\approx1{,}083$`,
      },
    ],
    [
      {
        statement: r`Ache o Taylor de ordem 2 de $f=\dfrac1{1-x-y}$ em $(0,0)$.`,
        hint: r`Com $u=x+y$, $\frac1{1-u}\approx1+u+u^2$.`,
        steps: [
          r`$f_x=f_y=\frac1{(1-x-y)^2}=1$ e $f_{xx}=f_{xy}=f_{yy}=\frac2{(1-x-y)^3}=2$ na origem.`,
          r`$P_2=1+x+y+\frac12\big[2x^2+4xy+2y^2\big]$.`,
        ],
        answer: r`$1+(x+y)+(x+y)^2$`,
      },
      {
        statement: r`Mostre que, num ponto crítico, o Taylor de ordem 2 é $f(a,b)+\frac12\big[f_{xx}h^2+2f_{xy}hk+f_{yy}k^2\big]$ e explique por que isso justifica o teste da segunda derivada.`,
        hint: r`No ponto crítico, $f_x=f_y=0$.`,
        steps: [
          r`A parte linear some, e o que decide se $f$ sobe ou desce em volta é a forma quadrática.`,
          r`Se $f_{xx}f_{yy}-f_{xy}^2>0$ e $f_{xx}>0$, a forma é positiva em toda direção: mínimo local. Com $f_{xx}<0$, máximo. Se o determinante é negativo, ela muda de sinal: sela.`,
        ],
        answer: r`O sinal da forma quadrática decide o tipo do ponto crítico`,
      },
      {
        statement: r`A resistência equivalente de dois resistores em paralelo é $R=\dfrac{R_1R_2}{R_1+R_2}$. Com $R_1=10\ \Omega$ e $R_2=40\ \Omega$, estime $R$ quando $R_1$ sobe $0{,}5$ e $R_2$ desce $1$.`,
        hint: r`$\frac{\partial R}{\partial R_1}=\frac{R_2^2}{(R_1+R_2)^2}$ e $\frac{\partial R}{\partial R_2}=\frac{R_1^2}{(R_1+R_2)^2}$.`,
        steps: [
          r`$R=\frac{400}{50}=8$. As parciais valem $\frac{1600}{2500}=0{,}64$ e $\frac{100}{2500}=0{,}04$.`,
          r`$\Delta R\approx0{,}64\cdot0{,}5+0{,}04\cdot(-1)=0{,}32-0{,}04=0{,}28$.`,
        ],
        answer: r`$R\approx8{,}28\ \Omega$`,
      },
    ],
  ],
  moreTopics: ["Linearização", "Polinômio de Taylor", "Plano tangente"],
};

export const aplicacaoDeIntegraisTriplas: Lesson = {
  slug: "aplicacao-de-integrais-triplas",
  title: "Aplicação de Integrais Triplas",
  summary:
    "Volume, massa, centro de massa, valor médio e momento de inércia de sólidos com integrais triplas.",
  goals: [
    "calcular volumes e massas com integrais triplas",
    "achar o centro de massa de um sólido",
    "calcular valor médio e momento de inércia",
  ],
  sections: [
    {
      id: "formulas",
      title: "O que se calcula",
      blocks: [
        {
          type: "formula",
          title: "Volume, massa e valor médio",
          text: r`$$V=\iiint_E dV\qquad M=\iiint_E \rho(x,y,z)\,dV\qquad \bar f=\frac1V\iiint_E f\,dV$$`,
        },
        {
          type: "formula",
          title: "Centro de massa e momento de inércia",
          text: r`$$\bar x=\frac1M\iiint_E x\,\rho\,dV\quad \bar y=\frac1M\iiint_E y\,\rho\,dV\quad \bar z=\frac1M\iiint_E z\,\rho\,dV$$ $$I_z=\iiint_E (x^2+y^2)\,\rho\,dV$$ $I_z$ mede a resistência a girar em torno do eixo $z$: $x^2+y^2$ é o quadrado da distância ao eixo.`,
        },
        {
          type: "warning",
          text: r`Use **simetria** antes de integrar: num sólido simétrico em relação a um plano, com densidade também simétrica, o centro de massa está nesse plano. Economiza duas integrais.`,
        },
      ],
    },
    {
      id: "exemplos",
      title: "Exemplos",
      blocks: [
        {
          type: "example",
          statement: r`Ache o volume do tetraedro $x,y,z\ge0$, $x+y+z\le1$.`,
          steps: [
            r`$\displaystyle V=\int_0^1\!\int_0^{1-x}\!\int_0^{1-x-y}dz\,dy\,dx=\int_0^1\!\int_0^{1-x}(1-x-y)\,dy\,dx$.`,
            r`A integral em $y$ dá $\frac{(1-x)^2}2$, e $\displaystyle\int_0^1\frac{(1-x)^2}2dx=\frac16$.`,
          ],
          answer: r`$\dfrac16$`,
        },
        {
          type: "example",
          statement: r`Ache a massa da semiesfera sólida $x^2+y^2+z^2\le a^2$, $z\ge0$, com densidade $\rho=z$.`,
          steps: [
            r`Em esféricas, $z=\varrho\cos\varphi$ e $dV=\varrho^2\sin\varphi\,d\varrho\,d\varphi\,d\theta$.`,
            r`$\displaystyle M=\int_0^{2\pi}\!\int_0^{\pi/2}\!\int_0^a\varrho^3\cos\varphi\sin\varphi\,d\varrho\,d\varphi\,d\theta=2\pi\cdot\frac12\cdot\frac{a^4}4$.`,
          ],
          answer: r`$M=\dfrac{\pi a^4}4$`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Calcule o volume da caixa $[0,2]\times[0,3]\times[0,1]$ com uma integral tripla.`,
        hint: r`Integre $1$; os limites são constantes.`,
        steps: [r`$\displaystyle\int_0^2\!\int_0^3\!\int_0^1dz\,dy\,dx=2\cdot3\cdot1$.`],
        answer: r`$6$`,
      },
      {
        statement: r`Qual a massa do cubo $[0,1]^3$ com densidade constante $\rho=2$?`,
        hint: r`Densidade constante: massa $=\rho\cdot V$.`,
        steps: [r`$2\cdot1=2$.`],
        answer: r`$2$`,
      },
      {
        statement: r`Calcule $\displaystyle\iiint_{[0,1]^3}x\,dV$.`,
        hint: r`Separa em três integrais simples.`,
        steps: [r`$\displaystyle\int_0^1x\,dx\cdot\int_0^1dy\cdot\int_0^1dz=\frac12$.`],
        answer: r`$\dfrac12$`,
      },
    ],
    [
      {
        statement: r`Ache a massa do cubo $[0,1]^3$ com densidade $\rho=x+y+z$.`,
        hint: r`Cada parcela dá $\frac12$.`,
        steps: [r`$\iiint x\,dV=\iiint y\,dV=\iiint z\,dV=\frac12$: soma $\frac32$.`],
        answer: r`$\dfrac32$`,
      },
      {
        statement: r`Ache o valor médio de $f=x^2+y^2+z^2$ no cubo $[0,1]^3$.`,
        hint: r`$\iiint x^2\,dV=\frac13$.`,
        steps: [r`$\iiint f\,dV=3\cdot\frac13=1$ e $V=1$.`],
        answer: r`$1$`,
      },
      {
        statement: r`Ache o volume da região entre o paraboloide $z=x^2+y^2$ e o plano $z=4$.`,
        hint: r`Cilíndricas: $r$ de $0$ a $2$ e $z$ de $r^2$ a $4$.`,
        steps: [
          r`$\displaystyle V=\int_0^{2\pi}\!\int_0^2(4-r^2)\,r\,dr\,d\theta$.`,
          r`$=2\pi\left[2r^2-\frac{r^4}4\right]_0^2=2\pi(8-4)$.`,
        ],
        answer: r`$8\pi$`,
      },
    ],
    [
      {
        statement: r`Ache o centro de massa do cubo $[0,1]^3$ com densidade $\rho=x+y+z$.`,
        hint: r`Por simetria, $\bar x=\bar y=\bar z$. Calcule $\iiint x(x+y+z)\,dV$.`,
        steps: [
          r`$\iiint x(x+y+z)\,dV=\frac13+\frac14+\frac14=\frac56$.`,
          r`$\bar x=\dfrac{5/6}{3/2}=\dfrac59$, e o mesmo para $\bar y$ e $\bar z$.`,
        ],
        answer: r`$\left(\frac59,\frac59,\frac59\right)$`,
        pitfalls: [r`Achar que o centro é $(\frac12,\frac12,\frac12)$: a densidade é maior perto de $(1,1,1)$ e puxa o centro para lá.`],
      },
      {
        statement: r`Calcule o volume da bola de raio $a$ em coordenadas esféricas.`,
        hint: r`$dV=\varrho^2\sin\varphi\,d\varrho\,d\varphi\,d\theta$.`,
        steps: [
          r`$\displaystyle\int_0^{2\pi}d\theta\cdot\int_0^{\pi}\sin\varphi\,d\varphi\cdot\int_0^a\varrho^2\,d\varrho=2\pi\cdot2\cdot\frac{a^3}3$.`,
        ],
        answer: r`$\dfrac{4\pi a^3}3$`,
      },
      {
        statement: r`Ache a massa do cilindro $x^2+y^2\le1$, $0\le z\le2$, com densidade $\rho=z$.`,
        hint: r`Cilíndricas.`,
        steps: [r`$\displaystyle\int_0^{2\pi}\!\int_0^1\!\int_0^2 z\,r\,dz\,dr\,d\theta=2\pi\cdot\frac12\cdot2$.`],
        answer: r`$2\pi$`,
      },
    ],
    [
      {
        statement: r`Ache o centroide (densidade constante) da semiesfera sólida $x^2+y^2+z^2\le a^2$, $z\ge0$.`,
        hint: r`Por simetria $\bar x=\bar y=0$. Use $\iiint z\,dV=\frac{\pi a^4}4$ (exemplo da aula).`,
        steps: [
          r`$V=\frac12\cdot\frac{4\pi a^3}3=\frac{2\pi a^3}3$.`,
          r`$\bar z=\dfrac{\pi a^4/4}{2\pi a^3/3}=\dfrac{3a}8$.`,
        ],
        answer: r`$\left(0,0,\frac{3a}8\right)$`,
      },
      {
        statement: r`Calcule o momento de inércia em relação ao eixo $z$ de um cilindro sólido de raio $R$, altura $h$ e densidade $1$. Escreva o resultado em função da massa $M$.`,
        hint: r`$x^2+y^2=r^2$ em cilíndricas.`,
        steps: [
          r`$\displaystyle I_z=\int_0^{2\pi}\!\int_0^R\!\int_0^h r^2\cdot r\,dz\,dr\,d\theta=2\pi\cdot\frac{R^4}4\cdot h=\frac{\pi hR^4}2$.`,
          r`Como $M=\pi R^2h$, $I_z=\dfrac{MR^2}2$.`,
        ],
        answer: r`$I_z=\dfrac{\pi hR^4}2=\dfrac{MR^2}2$`,
      },
      {
        statement: r`Ache o volume do sólido dentro da esfera $x^2+y^2+z^2\le4$ e acima do cone $z=\sqrt{x^2+y^2}$.`,
        hint: r`Em esféricas, o cone é $\varphi=\frac\pi4$.`,
        steps: [
          r`$\displaystyle V=\int_0^{2\pi}\!\int_0^{\pi/4}\!\int_0^2\varrho^2\sin\varphi\,d\varrho\,d\varphi\,d\theta=2\pi\left(1-\frac{\sqrt2}2\right)\frac83$.`,
        ],
        answer: r`$\dfrac{16\pi}3\left(1-\dfrac{\sqrt2}2\right)=\dfrac{8\pi}{3}\left(2-\sqrt2\right)$`,
      },
    ],
  ],
  moreTopics: ["Integrais triplas", "Centro de massa", "Coordenadas esféricas"],
};
