import type { Lesson } from "../types";

/** Cálculo 3 (UFRJ): superfícies e integrais de superfície, aulas 12 a 15. */
const r = String.raw;

export const parametrizacaoSuperficies: Lesson = {
  slug: "parametrizacao-de-superficies",
  title: "Parametrização de Superfícies",
  summary:
    "Descrever superfícies por dois parâmetros, achar o vetor normal e calcular áreas.",
  goals: [
    "Parametrizar planos, gráficos, cilindros, cones e esferas",
    "Calcular o vetor normal r_u × r_v",
    "Calcular a área de uma superfície",
  ],
  sections: [
    {
      id: "ideia",
      title: "Dois parâmetros",
      blocks: [
        {
          type: "text",
          text: r`Uma curva precisa de um parâmetro; uma superfície precisa de **dois**. Parametrizar $S$ é dar $\mathbf r(u,v)=(x(u,v),y(u,v),z(u,v))$, com $(u,v)$ numa região $D$ do plano, cobrindo $S$ uma vez.`,
        },
        {
          type: "list",
          items: [
            r`**Gráfico $z=f(x,y)$:** $\mathbf r(x,y)=(x,\ y,\ f(x,y))$.`,
            r`**Cilindro $x^2+y^2=R^2$:** $\mathbf r(\theta,z)=(R\cos\theta,\ R\sen\theta,\ z)$.`,
            r`**Cone $z=\sqrt{x^2+y^2}$:** $\mathbf r(r,\theta)=(r\cos\theta,\ r\sen\theta,\ r)$.`,
            r`**Esfera de raio $a$:** $\mathbf r(\varphi,\theta)=(a\sen\varphi\cos\theta,\ a\sen\varphi\sen\theta,\ a\cos\varphi)$, $0\le\varphi\le\pi$, $0\le\theta\le2\pi$.`,
            r`**Plano $ax+by+cz=d$:** isole uma variável e use as outras duas como parâmetros.`,
          ],
        },
      ],
    },
    {
      id: "normal",
      title: "Vetor normal e elemento de área",
      blocks: [
        {
          type: "text",
          text: r`As derivadas $\mathbf r_u$ e $\mathbf r_v$ são tangentes à superfície. O produto vetorial delas é **normal** à superfície, e o módulo dele mede quanto um retangulinho $du\,dv$ estica ao virar um pedaço da superfície.`,
        },
        {
          type: "formula",
          title: "Elemento de área",
          text: r`$$dS=|\mathbf r_u\times\mathbf r_v|\,du\,dv\qquad\text{Área}(S)=\iint_D|\mathbf r_u\times\mathbf r_v|\,du\,dv$$`,
        },
        {
          type: "formula",
          title: "Para um gráfico z = f(x, y)",
          text: r`$$\mathbf r_x\times\mathbf r_y=(-f_x,\ -f_y,\ 1),\qquad dS=\sqrt{1+f_x^2+f_y^2}\,dA$$`,
        },
        {
          type: "formula",
          title: "Para a esfera de raio a",
          text: r`$$|\mathbf r_\varphi\times\mathbf r_\theta|=a^2\sen\varphi$$`,
        },
        {
          type: "example",
          statement: r`Ache a área do pedaço do plano $z=3x+4y$ que fica acima do disco $x^2+y^2\le1$.`,
          steps: [
            r`$f_x=3$, $f_y=4$, então $dS=\sqrt{1+9+16}\,dA=\sqrt{26}\,dA$.`,
            r`$\displaystyle\iint_D\sqrt{26}\,dA=\sqrt{26}\cdot\pi$.`,
          ],
          answer: r`$\pi\sqrt{26}$`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Parametrize a parte do plano $x+y+z=1$ que está no primeiro octante.`,
        hint: r`Isole $z$.`,
        understand: r`O plano é o gráfico de $z=1-x-y$; os parâmetros são $x$ e $y$, presos à sombra no plano $xy$.`,
        steps: [
          r`$\mathbf r(x,y)=(x,\ y,\ 1-x-y)$.`,
          r`No primeiro octante, $x,y\ge0$ e $z\ge0$, ou seja, $x+y\le1$.`,
        ],
        answer: r`$\mathbf r(x,y)=(x,y,1-x-y)$, com $x\ge0$, $y\ge0$, $x+y\le1$`,
        takeaway: r`**Plano:** isole uma variável; o domínio é a projeção.`,
      },
      {
        statement: r`Parametrize o cilindro $x^2+y^2=9$ entre $z=0$ e $z=5$.`,
        hint: r`Ângulo e altura.`,
        understand: r`Em cada altura o corte é uma circunferência de raio $3$.`,
        steps: [
          r`$\mathbf r(\theta,z)=(3\cos\theta,\ 3\sen\theta,\ z)$, com $0\le\theta\le2\pi$ e $0\le z\le5$.`,
        ],
        answer: r`$\mathbf r(\theta,z)=(3\cos\theta,3\sen\theta,z)$, $0\le\theta\le2\pi$, $0\le z\le5$`,
        takeaway: r`**Cilindro:** $\theta$ dá a volta, $z$ dá a altura.`,
      },
    ],
    [
      {
        statement: r`Para o cone $\mathbf r(r,\theta)=(r\cos\theta,\ r\sen\theta,\ r)$, calcule $\mathbf r_r\times\mathbf r_\theta$ e $|\mathbf r_r\times\mathbf r_\theta|$.`,
        hint: r`Determinante com $\mathbf i,\mathbf j,\mathbf k$ na primeira linha.`,
        understand: r`Normal = produto vetorial das duas derivadas.`,
        steps: [
          r`$\mathbf r_r=(\cos\theta,\sen\theta,1)$ e $\mathbf r_\theta=(-r\sen\theta,\ r\cos\theta,\ 0)$.`,
          r`$\mathbf r_r\times\mathbf r_\theta=(0-r\cos\theta,\ -r\sen\theta-0,\ r\cos^2\theta+r\sen^2\theta)=(-r\cos\theta,\ -r\sen\theta,\ r)$.`,
          r`Módulo: $\sqrt{r^2+r^2}=r\sqrt2$.`,
        ],
        answer: r`$(-r\cos\theta,-r\sen\theta,r)$, de módulo $r\sqrt2$`,
        pitfalls: [r`Errar o sinal do componente do meio no produto vetorial.`],
        takeaway: r`**$dS$ no cone:** $\sqrt2\,r\,dr\,d\theta$.`,
      },
      {
        statement: r`Calcule a área do paraboloide $z=x^2+y^2$ abaixo do plano $z=1$.`,
        hint: r`$dS=\sqrt{1+4x^2+4y^2}\,dA$ e polares.`,
        understand: r`Gráfico sobre o disco $x^2+y^2\le1$.`,
        steps: [
          r`$f_x=2x$, $f_y=2y$: $dS=\sqrt{1+4r^2}\,r\,dr\,d\theta$.`,
          r`$\displaystyle\int_0^{2\pi}\!\!\int_0^1\sqrt{1+4r^2}\,r\,dr\,d\theta=2\pi\cdot\frac1{12}\big[(1+4r^2)^{3/2}\big]_0^1$.`,
          r`$=\dfrac\pi6\big(5\sqrt5-1\big)$.`,
        ],
        answer: r`$\dfrac\pi6\left(5\sqrt5-1\right)$`,
        takeaway: r`**Área de gráfico:** $\iint\sqrt{1+f_x^2+f_y^2}\,dA$.`,
      },
    ],
    [
      {
        statement: r`Mostre que a área da esfera de raio $a$ é $4\pi a^2$.`,
        hint: r`$|\mathbf r_\varphi\times\mathbf r_\theta|=a^2\sen\varphi$.`,
        understand: r`Integre o elemento de área da esfera em todos os ângulos.`,
        steps: [
          r`$\displaystyle\int_0^{2\pi}\!\!\int_0^\pi a^2\sen\varphi\,d\varphi\,d\theta=a^2\cdot2\pi\cdot2=4\pi a^2$.`,
        ],
        answer: r`$4\pi a^2$`,
        takeaway: r`**Esfera:** $dS=a^2\sen\varphi\,d\varphi\,d\theta$.`,
      },
      {
        statement: r`Calcule a área da parte do cilindro $x^2+y^2=1$ entre $z=0$ e $z=x+2$.`,
        hint: r`No cilindro unitário, $dS=d\theta\,dz$.`,
        understand: r`A altura varia com $\theta$: vai de $0$ até $\cos\theta+2$.`,
        steps: [
          r`$\mathbf r=(\cos\theta,\sen\theta,z)$ e $|\mathbf r_\theta\times\mathbf r_z|=1$.`,
          r`$\displaystyle\int_0^{2\pi}\!\!\int_0^{\cos\theta+2}dz\,d\theta=\int_0^{2\pi}(\cos\theta+2)\,d\theta=4\pi$.`,
        ],
        answer: r`$4\pi$`,
        takeaway: r`**Limites variáveis** aparecem em superfícies também: desenhe.`,
      },
    ],
    [
      {
        statement: r`Ache a equação do plano tangente à superfície $\mathbf r(u,v)=(u,\ v,\ u^2+v^2)$ no ponto $(1,1,2)$.`,
        hint: r`O normal é $\mathbf r_u\times\mathbf r_v$ em $u=v=1$.`,
        understand: r`O plano tangente passa pelo ponto e é perpendicular ao normal.`,
        steps: [
          r`$\mathbf r_u=(1,0,2u)$ e $\mathbf r_v=(0,1,2v)$; $\mathbf r_u\times\mathbf r_v=(-2u,-2v,1)$.`,
          r`Em $(1,1)$: $\mathbf n=(-2,-2,1)$.`,
          r`$-2(x-1)-2(y-1)+(z-2)=0$, ou seja, $z=2x+2y-2$.`,
        ],
        answer: r`$z=2x+2y-2$`,
        takeaway: r`**Plano tangente:** normal $=\mathbf r_u\times\mathbf r_v$ no ponto.`,
      },
    ],
  ],
  moreTopics: [],
};

export const integralSuperficie: Lesson = {
  slug: "integral-de-superficie-metodo-direto",
  title: "Integral de Superfície - Método Direto",
  summary:
    "Integrais de funções e fluxos de campos sobre superfícies, pela parametrização.",
  goals: [
    "Calcular ∬_S f dS",
    "Calcular o fluxo ∬_S F·n dS com a orientação certa",
    "Usar simetria para simplificar",
  ],
  sections: [
    {
      id: "escalar",
      title: "Integral de uma função",
      blocks: [
        {
          type: "text",
          text: r`É a versão em superfície da integral de linha escalar: soma $f$ sobre cada pedacinho de área $dS$. Serve para massa de uma chapa curva, média de temperatura numa superfície etc.`,
        },
        {
          type: "formula",
          title: "Integral de superfície de uma função",
          text: r`$$\iint_Sf\,dS=\iint_Df(\mathbf r(u,v))\,|\mathbf r_u\times\mathbf r_v|\,du\,dv$$`,
        },
      ],
    },
    {
      id: "fluxo",
      title: "Fluxo de um campo",
      blocks: [
        {
          type: "text",
          text: r`O **fluxo** mede quanto do campo $F$ atravessa $S$ num sentido escolhido (a orientação, dada pelo normal unitário $\mathbf n$). Pense em água: é a vazão através da superfície.`,
        },
        {
          type: "formula",
          title: "Fluxo pelo método direto",
          text: r`$$\iint_SF\cdot\mathbf n\,dS=\iint_DF(\mathbf r(u,v))\cdot(\mathbf r_u\times\mathbf r_v)\,du\,dv$$`,
        },
        {
          type: "formula",
          title: "Gráfico z = f(x, y) com normal para cima",
          text: r`$$\iint_SF\cdot\mathbf n\,dS=\iint_D\big(-Pf_x-Qf_y+R\big)\,dA$$`,
        },
        {
          type: "warning",
          text: r`Se $\mathbf r_u\times\mathbf r_v$ aponta para o lado contrário do pedido (para baixo em vez de para cima, para dentro em vez de para fora), troque o sinal do resultado.`,
        },
        {
          type: "example",
          statement: r`Calcule o fluxo de $F=(x,y,z)$ para fora da esfera de raio $a$.`,
          steps: [
            r`Na esfera, o normal unitário para fora é $\mathbf n=\frac{(x,y,z)}{a}$.`,
            r`$F\cdot\mathbf n=\frac{x^2+y^2+z^2}{a}=a$.`,
            r`Fluxo $=a\cdot\text{área}=a\cdot4\pi a^2=4\pi a^3$.`,
          ],
          answer: r`$4\pi a^3$`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Calcule $\displaystyle\iint_Sz\,dS$, onde $S$ é a semiesfera $x^2+y^2+z^2=1$, $z\ge0$.`,
        hint: r`$z=\cos\varphi$ e $dS=\sen\varphi\,d\varphi\,d\theta$.`,
        understand: r`Esfera de raio $1$, só a metade de cima: $\varphi$ de $0$ a $\frac\pi2$.`,
        steps: [
          r`$\displaystyle\int_0^{2\pi}\!\!\int_0^{\pi/2}\cos\varphi\sen\varphi\,d\varphi\,d\theta=2\pi\cdot\frac12=\pi$.`,
        ],
        answer: r`$\pi$`,
        takeaway: r`**Esfera:** troque tudo para $\varphi,\theta$ e use $dS=a^2\sen\varphi\,d\varphi\,d\theta$.`,
      },
      {
        statement: r`Calcule o fluxo de $F=(0,0,z)$ para cima através do disco $x^2+y^2\le4$ no plano $z=3$.`,
        hint: r`O normal é $(0,0,1)$.`,
        understand: r`Superfície plana: $\mathbf n$ é constante.`,
        steps: [
          r`$F\cdot\mathbf n=z=3$ em todo o disco.`,
          r`Fluxo $=3\cdot\text{área}=3\cdot4\pi=12\pi$.`,
        ],
        answer: r`$12\pi$`,
        takeaway: r`**$F\cdot\mathbf n$ constante:** fluxo = constante × área.`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\iint_S(x^2+y^2)\,dS$, onde $S$ é a esfera $x^2+y^2+z^2=1$.`,
        hint: r`Por simetria, $x^2$, $y^2$ e $z^2$ têm a mesma integral.`,
        understand: r`Simetria economiza a conta inteira.`,
        steps: [
          r`$\displaystyle\iint_S(x^2+y^2+z^2)\,dS=\iint_S1\,dS=4\pi$.`,
          r`Cada um dos três termos vale $\dfrac{4\pi}{3}$; dois deles: $\dfrac{8\pi}{3}$.`,
        ],
        answer: r`$\dfrac{8\pi}{3}$`,
        takeaway: r`**Esfera:** use $x^2+y^2+z^2=a^2$ e a simetria entre as coordenadas.`,
      },
      {
        statement: r`Calcule o fluxo de $F=(x,y,0)$ para fora através da lateral do cilindro $x^2+y^2=4$, $0\le z\le3$.`,
        hint: r`Na lateral, $\mathbf n=\frac{(x,y,0)}{2}$.`,
        understand: r`O normal do cilindro aponta para longe do eixo $z$.`,
        steps: [
          r`$F\cdot\mathbf n=\dfrac{x^2+y^2}{2}=\dfrac42=2$.`,
          r`Área da lateral: $2\pi\cdot2\cdot3=12\pi$. Fluxo $=2\cdot12\pi=24\pi$.`,
        ],
        answer: r`$24\pi$`,
        takeaway: r`**Cilindro:** $\mathbf n=\frac{(x,y,0)}{R}$ para fora.`,
      },
    ],
    [
      {
        statement: r`Calcule o fluxo de $F=(0,0,z)$ para cima através do paraboloide $z=1-x^2-y^2$, $z\ge0$.`,
        hint: r`Para cima: $(-f_x,-f_y,1)=(2x,2y,1)$.`,
        understand: r`Gráfico sobre o disco unitário; use a fórmula do gráfico.`,
        steps: [
          r`$F\cdot(2x,2y,1)=z=1-r^2$.`,
          r`$\displaystyle\int_0^{2\pi}\!\!\int_0^1(1-r^2)\,r\,dr\,d\theta=2\pi\left(\frac12-\frac14\right)=\frac\pi2$.`,
        ],
        answer: r`$\dfrac\pi2$`,
        pitfalls: [
          r`Normalizar $(2x,2y,1)$: no método direto o $|\mathbf r_u\times\mathbf r_v|$ já se cancela com o $dS$.`,
        ],
        takeaway: r`**Fluxo em gráfico:** $\iint F\cdot(-f_x,-f_y,1)\,dA$ para cima.`,
      },
      {
        statement: r`Calcule $\displaystyle\iint_Sy\,dS$, onde $S$ é a parte do plano $x+y+z=1$ no primeiro octante.`,
        hint: r`$dS=\sqrt3\,dA$.`,
        understand: r`Gráfico de $z=1-x-y$ sobre o triângulo $x,y\ge0$, $x+y\le1$.`,
        steps: [
          r`$f_x=f_y=-1$, então $dS=\sqrt{1+1+1}\,dA=\sqrt3\,dA$.`,
          r`$\displaystyle\int_0^1\!\!\int_0^{1-y}y\,dx\,dy=\int_0^1y(1-y)\,dy=\frac16$.`,
          r`Resultado: $\dfrac{\sqrt3}{6}$.`,
        ],
        answer: r`$\dfrac{\sqrt3}{6}$`,
        takeaway: r`**Plano inclinado:** $dS$ é um fator constante.`,
      },
    ],
    [
      {
        statement: r`Calcule o fluxo de $F=(x,y,z)$ para fora através da superfície **fechada** formada pelo cilindro $x^2+y^2=1$, $0\le z\le2$, e pelas tampas $z=0$ e $z=2$.`,
        hint: r`Três pedaços: lateral, tampa de baixo e tampa de cima.`,
        understand: r`Superfície fechada: some o fluxo de cada parte, cada uma com o normal apontando para fora.`,
        steps: [
          r`**Lateral:** $\mathbf n=(x,y,0)$, $F\cdot\mathbf n=1$; área $2\pi\cdot1\cdot2=4\pi$. Fluxo $4\pi$.`,
          r`**Tampa de cima ($z=2$):** $\mathbf n=(0,0,1)$, $F\cdot\mathbf n=2$; área $\pi$. Fluxo $2\pi$.`,
          r`**Tampa de baixo ($z=0$):** $\mathbf n=(0,0,-1)$, $F\cdot\mathbf n=-z=0$. Fluxo $0$.`,
          r`Total: $6\pi$. (Na aula 15, Gauss dá o mesmo: $\operatorname{div}F=3$ e volume $2\pi$.)`,
        ],
        answer: r`$6\pi$`,
        takeaway: r`**Superfície fechada:** divida em pedaços, normal para fora em cada um.`,
      },
    ],
  ],
  moreTopics: [],
};

export const stokes: Lesson = {
  slug: "teorema-de-stokes",
  title: "Teorema de Stokes",
  summary:
    "Circulação na borda de uma superfície igual ao fluxo do rotacional através dela.",
  goals: [
    "Calcular o rotacional de um campo",
    "Aplicar Stokes com a orientação certa (regra da mão direita)",
    "Trocar uma superfície difícil por uma fácil com a mesma borda",
  ],
  sections: [
    {
      id: "rotacional",
      title: "Rotacional",
      blocks: [
        {
          type: "formula",
          title: "Rotacional de F = (P, Q, R)",
          text: r`$$\nabla\times F=\begin{vmatrix}\mathbf i&\mathbf j&\mathbf k\\ \partial_x&\partial_y&\partial_z\\ P&Q&R\end{vmatrix}=\left(R_y-Q_z,\ P_z-R_x,\ Q_x-P_y\right)$$`,
        },
        {
          type: "text",
          text: r`O rotacional mede o quanto o campo gira em volta de cada ponto. A terceira componente, $Q_x-P_y$, é exatamente o que aparece no Teorema de Green.`,
        },
      ],
    },
    {
      id: "teorema",
      title: "O teorema",
      blocks: [
        {
          type: "formula",
          title: "Teorema de Stokes",
          text: r`$$\oint_{\partial S}F\cdot d\mathbf r=\iint_S(\nabla\times F)\cdot\mathbf n\,dS$$`,
        },
        {
          type: "text",
          text: r`**Orientação (regra da mão direita):** com o polegar apontando no sentido de $\mathbf n$, os outros dedos dão o sentido da borda. Para $\mathbf n$ para cima, a borda é anti-horária vista de cima.`,
        },
        {
          type: "text",
          text: r`Green é o caso particular em que $S$ é uma região plana no plano $xy$ e $\mathbf n=\mathbf k$.`,
        },
        {
          type: "warning",
          text: r`Duas superfícies com a mesma borda (e mesma orientação) dão o mesmo fluxo do rotacional. Então dá para trocar uma superfície complicada por um disco plano.`,
        },
        {
          type: "example",
          statement: r`Use Stokes para calcular $\displaystyle\iint_S(\nabla\times F)\cdot\mathbf n\,dS$, com $F=(-y,x,z)$ e $S$ a semiesfera $z=\sqrt{1-x^2-y^2}$, normal para cima.`,
          steps: [
            r`A borda é a circunferência unitária em $z=0$, anti-horária vista de cima: $\gamma=(\cos t,\sen t,0)$.`,
            r`$F(\gamma)=(-\sen t,\cos t,0)$ e $\gamma'=(-\sen t,\cos t,0)$: $F\cdot\gamma'=1$.`,
            r`$\displaystyle\int_0^{2\pi}1\,dt=2\pi$.`,
          ],
          answer: r`$2\pi$`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Calcule o rotacional de $F=(y,\ z,\ x)$.`,
        hint: r`$(R_y-Q_z,\ P_z-R_x,\ Q_x-P_y)$.`,
        understand: r`Aplicar a fórmula componente a componente.`,
        steps: [
          r`$P=y$, $Q=z$, $R=x$.`,
          r`$R_y-Q_z=0-1=-1$; $P_z-R_x=0-1=-1$; $Q_x-P_y=0-1=-1$.`,
        ],
        answer: r`$\nabla\times F=(-1,-1,-1)$`,
        takeaway: r`**Rotacional:** monte o determinante e confira cada componente.`,
      },
      {
        statement: r`Para $F=(-y,x,0)$ e $S$ o disco $x^2+y^2\le1$ em $z=0$ com $\mathbf n=\mathbf k$, calcule $\displaystyle\iint_S(\nabla\times F)\cdot\mathbf n\,dS$.`,
        hint: r`$\nabla\times F=(0,0,2)$.`,
        understand: r`Fluxo de um rotacional constante num disco.`,
        steps: [
          r`$\nabla\times F=(0,\ 0,\ 1-(-1))=(0,0,2)$, e $(\nabla\times F)\cdot\mathbf k=2$.`,
          r`$2\cdot\pi=2\pi$, igual à circulação de $F$ na borda.`,
        ],
        answer: r`$2\pi$`,
        takeaway: r`**Stokes no plano** é o Green.`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\oint_CF\cdot d\mathbf r$ para $F=(y,z,x)$ e $C$ a circunferência $x^2+y^2=1$, $z=0$, anti-horária vista de cima, usando Stokes.`,
        hint: r`Use o disco como superfície.`,
        understand: r`Escolha a superfície mais simples com essa borda: o disco, com $\mathbf n=\mathbf k$.`,
        steps: [
          r`$\nabla\times F=(-1,-1,-1)$ (exercício anterior) e $(\nabla\times F)\cdot\mathbf k=-1$.`,
          r`$\displaystyle\iint_{\text{disco}}(-1)\,dS=-\pi$.`,
          r`Conferindo direto: $F(\gamma)=(\sen t,0,\cos t)$, $\gamma'=(-\sen t,\cos t,0)$, $F\cdot\gamma'=-\sen^2t$, e a integral dá $-\pi$.`,
        ],
        answer: r`$-\pi$`,
        takeaway: r`**Stokes:** escolha a superfície mais fácil com a borda dada.`,
      },
      {
        statement: r`Seja $F=(y,\ -x,\ e^{xz})$ e $S$ o paraboloide $z=1-x^2-y^2$, $z\ge0$, com normal para cima. Calcule $\displaystyle\iint_S(\nabla\times F)\cdot\mathbf n\,dS$.`,
        hint: r`Pela borda, o $e^{xz}$ some.`,
        understand: r`O rotacional tem termos chatos; pela borda ($z=0$) a conta é simples.`,
        steps: [
          r`A borda é a circunferência unitária em $z=0$, anti-horária: $\gamma=(\cos t,\sen t,0)$.`,
          r`$F(\gamma)=(\sen t,-\cos t,1)$ e $\gamma'=(-\sen t,\cos t,0)$: $F\cdot\gamma'=-\sen^2t-\cos^2t=-1$.`,
          r`$\displaystyle\int_0^{2\pi}(-1)\,dt=-2\pi$.`,
        ],
        answer: r`$-2\pi$`,
        takeaway: r`**Rotacional feio?** Calcule a circulação na borda.`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\oint_CF\cdot d\mathbf r$ para $F=(-y^2,\ x,\ z^2)$, onde $C$ é a interseção do cilindro $x^2+y^2=1$ com o plano $z=2-y$, anti-horária vista de cima.`,
        hint: r`Use o pedaço do plano dentro do cilindro.`,
        understand: r`A curva é a borda do pedaço do plano $z=2-y$ sobre o disco unitário; com normal para cima a orientação bate.`,
        steps: [
          r`$\nabla\times F=(0-0,\ 0-0,\ 1+2y)=(0,0,1+2y)$.`,
          r`Plano como gráfico $z=2-y$: normal para cima $(-f_x,-f_y,1)=(0,1,1)$.`,
          r`$(\nabla\times F)\cdot(0,1,1)=1+2y$, e $\displaystyle\iint_{x^2+y^2\le1}(1+2y)\,dA=\pi+0=\pi$.`,
        ],
        answer: r`$\pi$`,
        pitfalls: [
          r`Usar $\mathbf n=(0,1,1)$ e ainda multiplicar por $\sqrt2$: no método direto não precisa.`,
        ],
        takeaway: r`**Curva fechada no espaço:** ache uma superfície plana com essa borda.`,
      },
      {
        statement: r`Explique por que $\displaystyle\iint_S(\nabla\times F)\cdot\mathbf n\,dS=0$ para qualquer superfície **fechada** $S$ (como uma esfera inteira).`,
        hint: r`Qual é a borda de uma esfera?`,
        understand: r`Stokes relaciona o fluxo do rotacional com a borda.`,
        steps: [
          r`Uma superfície fechada não tem borda: $\partial S$ é vazio.`,
          r`Por Stokes, o fluxo é a circulação na borda, que é $0$.`,
          r`Outra forma (aula 15): $\operatorname{div}(\nabla\times F)=0$ sempre, e Gauss dá $0$.`,
        ],
        answer: r`Porque uma superfície fechada não tem borda, e a circulação numa borda vazia é $0$.`,
        takeaway: r`**Fluxo de rotacional em superfície fechada = 0.**`,
      },
    ],
    [
      {
        statement: r`Verifique Stokes para $F=(z,x,y)$ na semiesfera $x^2+y^2+z^2=1$, $z\ge0$, com normal para fora (para cima).`,
        hint: r`Calcule os dois lados e compare.`,
        understand: r`Conta pela borda e conta pela superfície têm que dar o mesmo.`,
        steps: [
          r`**Borda:** $\gamma=(\cos t,\sen t,0)$; $F(\gamma)=(0,\cos t,\sen t)$; $F\cdot\gamma'=\cos^2t$. Integral: $\pi$.`,
          r`**Superfície:** $\nabla\times F=(1-0,\ 1-0,\ 1-0)=(1,1,1)$ e $\mathbf n=(x,y,z)$.`,
          r`$\displaystyle\iint_S(x+y+z)\,dS$: por simetria as partes em $x$ e $y$ dão $0$, e $\displaystyle\iint_Sz\,dS=\pi$ (aula 13).`,
          r`Os dois lados dão $\pi$.`,
        ],
        answer: r`Os dois lados valem $\pi$.`,
        takeaway: r`**Conferir pelos dois lados** pega erro de orientação.`,
      },
    ],
  ],
  moreTopics: [],
};

export const gauss: Lesson = {
  slug: "teorema-de-gauss",
  title: "Teorema de Gauss",
  summary:
    "Fluxo para fora de uma superfície fechada igual à integral tripla da divergência.",
  goals: [
    "Calcular a divergência de um campo",
    "Aplicar Gauss em superfícies fechadas",
    "Fechar uma superfície aberta para usar Gauss",
  ],
  sections: [
    {
      id: "divergencia",
      title: "Divergência",
      blocks: [
        {
          type: "formula",
          title: "Divergência de F = (P, Q, R)",
          text: r`$$\operatorname{div}F=\nabla\cdot F=P_x+Q_y+R_z$$`,
        },
        {
          type: "text",
          text: r`A divergência mede o quanto o campo "nasce" (positiva) ou "some" (negativa) em cada ponto, como uma fonte ou um ralo.`,
        },
      ],
    },
    {
      id: "teorema",
      title: "O teorema",
      blocks: [
        {
          type: "formula",
          title: "Teorema de Gauss (da divergência)",
          text: r`$$\oiint_{\partial E}F\cdot\mathbf n\,dS=\iiint_E\operatorname{div}F\,dV$$`,
        },
        {
          type: "text",
          text: r`$E$ é um sólido, $\partial E$ é a superfície fechada que o envolve e $\mathbf n$ aponta **para fora**. Um fluxo difícil (várias faces, superfície curva) vira uma integral tripla, em geral bem mais simples.`,
        },
        {
          type: "warning",
          text: r`Gauss só vale para superfície **fechada** e com $F$ bem definido em todo o sólido. Superfície aberta? Feche com uma tampa, aplique Gauss e subtraia o fluxo da tampa.`,
        },
        {
          type: "example",
          statement: r`Calcule o fluxo de $F=(x,2y,3z)$ para fora do cubo $[0,1]^3$.`,
          steps: [
            r`$\operatorname{div}F=1+2+3=6$.`,
            r`$\displaystyle\iiint_E6\,dV=6\cdot1=6$.`,
          ],
          answer: r`$6$`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Use Gauss para calcular o fluxo de $F=(x,y,z)$ para fora da esfera de raio $a$.`,
        hint: r`$\operatorname{div}F=3$.`,
        understand: r`Fluxo = divergência × volume quando a divergência é constante.`,
        steps: [
          r`$\displaystyle\iiint3\,dV=3\cdot\frac43\pi a^3=4\pi a^3$, o mesmo da conta direta da aula 13.`,
        ],
        answer: r`$4\pi a^3$`,
        takeaway: r`**Divergência constante:** fluxo = div × volume.`,
      },
      {
        statement: r`Calcule $\operatorname{div}F$ para $F=(x^2y,\ yz,\ xz^2)$.`,
        hint: r`$P_x+Q_y+R_z$.`,
        understand: r`Cada componente derivada na sua própria variável.`,
        steps: [r`$P_x=2xy$, $Q_y=z$, $R_z=2xz$.`],
        answer: r`$\operatorname{div}F=2xy+z+2xz$`,
        takeaway: r`**Divergência é um número em cada ponto**, não um vetor.`,
      },
    ],
    [
      {
        statement: r`Calcule o fluxo de $F=(x^3,y^3,z^3)$ para fora da esfera $x^2+y^2+z^2=1$.`,
        hint: r`Gauss e esféricas.`,
        understand: r`$\operatorname{div}F=3(x^2+y^2+z^2)=3\rho^2$.`,
        steps: [
          r`$\displaystyle\iiint3\rho^2\,dV=\int_0^{2\pi}\!\!\int_0^\pi\!\!\int_0^13\rho^2\cdot\rho^2\sen\varphi\,d\rho\,d\varphi\,d\theta$.`,
          r`$=3\cdot\frac15\cdot2\cdot2\pi=\dfrac{12\pi}{5}$.`,
        ],
        answer: r`$\dfrac{12\pi}{5}$`,
        takeaway: r`**Bola:** depois de Gauss, esféricas.`,
      },
      {
        statement: r`Calcule o fluxo de $F=(xy,\ yz,\ xz)$ para fora do cubo $[0,1]^3$.`,
        hint: r`$\operatorname{div}F=y+z+x$.`,
        understand: r`Seis faces pela conta direta; uma integral tripla por Gauss.`,
        steps: [
          r`$\operatorname{div}F=y+z+x$.`,
          r`Cada termo integra $\frac12$ no cubo: total $\dfrac32$.`,
        ],
        answer: r`$\dfrac32$`,
        takeaway: r`**Caixa com 6 faces?** Gauss.`,
      },
    ],
    [
      {
        statement: r`Calcule o fluxo de $F=(x,y,z)$ para cima através do paraboloide $z=1-x^2-y^2$, $z\ge0$ (superfície aberta).`,
        hint: r`Feche com o disco $z=0$.`,
        understand: r`Gauss pede superfície fechada: acrescente a tampa, aplique e tire a tampa.`,
        steps: [
          r`Sólido $E$: debaixo do paraboloide e acima de $z=0$. Volume $=\displaystyle\int_0^{2\pi}\!\!\int_0^1(1-r^2)\,r\,dr\,d\theta=\frac\pi2$.`,
          r`$\operatorname{div}F=3$: fluxo total para fora $=\dfrac{3\pi}{2}$.`,
          r`Tampa $z=0$, normal para baixo: $F\cdot\mathbf n=-z=0$, fluxo $0$.`,
          r`Paraboloide: $\dfrac{3\pi}{2}-0=\dfrac{3\pi}{2}$.`,
        ],
        answer: r`$\dfrac{3\pi}{2}$`,
        pitfalls: [r`Aplicar Gauss direto numa superfície aberta.`],
        takeaway: r`**Superfície aberta:** feche, use Gauss e subtraia a tampa.`,
      },
      {
        statement: r`Calcule o fluxo de $F=(x,y,0)$ para fora do cilindro sólido $x^2+y^2\le4$, $0\le z\le3$ (com as tampas).`,
        hint: r`$\operatorname{div}F=2$.`,
        understand: r`Compare com a conta direta da aula 13 (só a lateral deu $24\pi$).`,
        steps: [
          r`$\displaystyle\iiint2\,dV=2\cdot\pi\cdot4\cdot3=24\pi$.`,
          r`Nas tampas $F\cdot\mathbf k=0$: todo o fluxo sai pela lateral, como na aula 13.`,
        ],
        answer: r`$24\pi$`,
        takeaway: r`**Duas contas, mesmo resultado:** boa forma de conferir.`,
      },
    ],
    [
      {
        statement: r`Seja $F=\dfrac{(x,y,z)}{(x^2+y^2+z^2)^{3/2}}$ (campo de uma carga na origem). Mostre que $\operatorname{div}F=0$ fora da origem, mas que o fluxo para fora da esfera de raio $a$ vale $4\pi$. Por que Gauss não dá $0$?`,
        hint: r`Na esfera, $F\cdot\mathbf n=\frac1{a^2}$.`,
        understand: r`Gauss exige $F$ definido em todo o sólido; aqui ele explode na origem.`,
        steps: [
          r`Com $\rho=\sqrt{x^2+y^2+z^2}$: $P_x=\dfrac{\rho^2-3x^2}{\rho^5}$, e somando as três: $\dfrac{3\rho^2-3\rho^2}{\rho^5}=0$.`,
          r`Na esfera, $\mathbf n=\frac{(x,y,z)}{a}$ e $F\cdot\mathbf n=\dfrac{a^2}{a^3\cdot a}=\dfrac1{a^2}$.`,
          r`Fluxo $=\dfrac1{a^2}\cdot4\pi a^2=4\pi$.`,
          r`A origem está dentro da bola e $F$ não é definido lá: Gauss não se aplica.`,
        ],
        answer: r`O fluxo é $4\pi$ para qualquer $a$; Gauss não vale porque $F$ não existe na origem.`,
        takeaway: r`**Singularidade dentro do sólido:** não use Gauss direto (é a Lei de Gauss da Física).`,
      },
    ],
  ],
  moreTopics: [],
};
