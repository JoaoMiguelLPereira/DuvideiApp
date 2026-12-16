import { q } from "./q";
import type { Reforco } from "./types";

const r = String.raw;

/** Mais exercícios para as aulas de várias variáveis que tinham 3 por nível. */
export const VARIAS_VARIAVEIS_2: Record<string, Reforco> = {
  "continuidade-de-funcoes-de-varias-variaveis": {
    exercises: [
      [
        q(r`Onde $f(x,y)=\sqrt{1-x^2-y^2}$ é contínua?`, r`Raiz contínua no domínio.`, r`$1-x^2-y^2\ge0$.`, r`No disco fechado $x^2+y^2\le1$`),
        q(r`Onde $f(x,y)=\dfrac{e^x}{y-1}$ é contínua?`, r`Denominador não zera.`, r`$y\neq1$.`, r`Fora da reta $y=1$`),
      ],
      [
        q(r`$f(x,y)=\dfrac{xy}{\sqrt{x^2+y^2}}$ fora da origem e $f(0,0)=0$. $f$ é contínua na origem?`, r`Polares: $|f|\le r$.`, r`$r\cos\theta\sen\theta\to0=f(0,0)$.`, r`Sim`),
        q(r`Onde $f(x,y)=\dfrac{x+y}{x-y}$ é contínua?`, r`Denominador.`, r`$x\neq y$.`, r`Fora da reta $y=x$`),
      ],
      [
        q(r`$f(x,y)=\dfrac{x^2y^2}{x^2+y^2}$ fora da origem e $f(0,0)=0$. $f$ é contínua?`, r`Polares: $r^2\cos^2\theta\sen^2\theta$.`, r`Tende a $0=f(0,0)$.`, r`Sim, em todo o plano`),
        q(r`Que valor $k=f(0,0)$ torna contínua $f(x,y)=\dfrac{1-\cos(x^2+y^2)}{(x^2+y^2)^2}$?`, r`$u=x^2+y^2$ e $\frac{1-\cos u}{u^2}\to\frac12$.`, r`Limite de uma variável.`, r`$k=\dfrac12$`),
      ],
      [
        q(r`$f(x,y)=\dfrac{xy}{x^2+y^2}$ fora da origem e $f(0,0)=0$. As funções $f(x,0)$ e $f(0,y)$ são contínuas em $0$? E $f$ é contínua na origem?`, r`Nos eixos $f=0$; na reta $y=x$, $f=\frac12$.`, r`Contínua em cada variável separadamente, mas o limite em $(0,0)$ não existe.`, r`Sim e sim; mas $f$ não é contínua na origem`),
        q(r`$f(x,y)=\dfrac{x^3-y^3}{x-y}$ para $x\neq y$ e $f(x,x)=3x^2$. $f$ é contínua em $\mathbb R^2$?`, r`$\frac{x^3-y^3}{x-y}=x^2+xy+y^2$.`, r`Na diagonal, $x^2+xy+y^2=3x^2$.`, r`Sim: $f=x^2+xy+y^2$ em todo o plano`),
      ],
    ],
  },

  "funcoes-de-tres-variaveis": {
    exercises: [
      [
        q(r`Ache o domínio de $f(x,y,z)=\sqrt{1-x^2-y^2-z^2}$.`, r`Radicando $\ge0$.`, r`$x^2+y^2+z^2\le1$.`, r`A bola fechada de raio $1$`),
        q(r`Descreva as superfícies de nível de $f(x,y,z)=x+y+z$.`, r`$x+y+z=k$.`, r`Planos paralelos.`, r`Planos $x+y+z=k$`),
      ],
      [
        q(r`Descreva as superfícies de nível de $f=x^2+y^2-z^2$.`, r`Separe $k>0$, $k=0$, $k<0$.`, r`$k>0$: hiperboloide de uma folha; $k=0$: cone; $k<0$: duas folhas.`, r`Hiperboloides (de uma ou duas folhas) e o cone para $k=0$`),
        q(r`Ache o domínio de $f(x,y,z)=\dfrac1{x+y+z}$.`, r`Denominador.`, r`$x+y+z\neq0$.`, r`O espaço sem o plano $x+y+z=0$`),
      ],
      [
        q(r`Descreva as superfícies de nível de $f=z-x^2-y^2$.`, r`$z=x^2+y^2+k$.`, r`Paraboloides deslocados verticalmente.`, r`Paraboloides $z=x^2+y^2+k$`),
        q(r`Ache o domínio de $f(x,y,z)=\ln(xyz)$.`, r`$xyz>0$.`, r`Nenhuma ou duas coordenadas negativas.`, r`Os quatro octantes com $xyz>0$`),
      ],
      [
        q(r`Descreva as superfícies de nível de $f=x^2+4y^2+9z^2$.`, r`$k>0$.`, r`$\frac{x^2}k+\frac{y^2}{k/4}+\frac{z^2}{k/9}=1$.`, r`Elipsoides centrados na origem`),
        q(r`O potencial de uma carga é $V=\dfrac1{\sqrt{x^2+y^2+z^2}}$. Descreva as equipotenciais e ache a de $V=2$.`, r`$V=k$ dá $|\mathbf r|=\frac1k$.`, r`Esferas centradas na carga.`, r`Esferas; $V=2$ é a esfera de raio $\frac12$`),
      ],
    ],
  },

  "limites-tecnicas-de-resolucao": {
    exercises: [
      [
        q(r`Calcule $\displaystyle\lim_{(x,y)\to(0,0)}\frac{x^2+y^2}{x^2+y^2+1}$.`, r`Contínua na origem.`, r`$\frac01$.`, r`$0$`),
        q(r`Calcule $\displaystyle\lim_{(x,y)\to(1,1)}\ln(x+y)$.`, r`Substitua.`, r`$\ln2$.`, r`$\ln2$`),
      ],
      [
        q(r`Calcule $\displaystyle\lim_{(x,y)\to(0,0)}\frac{xy}{\sqrt{x^2+y^2}}$.`, r`Polares.`, r`$r\cos\theta\sen\theta\to0$.`, r`$0$`),
        q(r`Calcule $\displaystyle\lim_{(x,y)\to(0,0)}\frac{x^2\sen y}{x^2+y^2}$.`, r`$\frac{x^2}{x^2+y^2}\le1$.`, r`$|f|\le|\sen y|\to0$.`, r`$0$`),
      ],
      [
        q(r`Mostre, com retas $y=mx$, que $\displaystyle\lim_{(x,y)\to(0,0)}\frac{x^2-y^2}{x^2+y^2}$ não existe.`, r`Depende de $m$.`, r`$\frac{1-m^2}{1+m^2}$.`, r`Não existe`),
        q(r`Calcule $\displaystyle\lim_{(x,y)\to(0,0)}\frac{e^{x^2+y^2}-1}{x^2+y^2}$.`, r`$u=x^2+y^2$.`, r`$\frac{e^u-1}u\to1$.`, r`$1$`),
      ],
      [
        q(r`Calcule $\displaystyle\lim_{(x,y)\to(0,0)}\frac{xy^2}{x^2+y^2}$.`, r`Polares.`, r`$r\cos\theta\sen^2\theta\to0$.`, r`$0$`),
        q(r`Existe $\displaystyle\lim_{(x,y,z)\to(0,0,0)}\frac{xy+yz+zx}{x^2+y^2+z^2}$?`, r`Compare o eixo $x$ com a reta $x=y=z$.`, r`Eixo: $0$. Reta $x=y=z$: $\frac{3t^2}{3t^2}=1$.`, r`Não existe`),
      ],
    ],
  },

  "maximo-e-minimo-globais-de-funcoes-de-varias-variaveis": {
    exercises: [
      [
        q(r`Ache os extremos globais de $f=2x-y$ no quadrado $[0,1]^2$.`, r`Função linear: extremos nos vértices.`, r`Vértices: $0$, $2$, $-1$, $1$.`, r`Máximo $2$ em $(1,0)$; mínimo $-1$ em $(0,1)$`),
        q(r`Por que $f=x^2+y^2$ tem máximo global no disco fechado de raio $2$? Quanto vale?`, r`Contínua num conjunto fechado e limitado.`, r`Teorema de Weierstrass; o máximo é na borda.`, r`Existe e vale $4$`),
      ],
      [
        q(r`Ache os extremos globais de $f=x^2+y^2$ no retângulo $[-1,2]\times[-1,1]$.`, r`O mínimo é no crítico; o máximo, no canto mais distante.`, r`Mínimo $f(0,0)=0$; máximo $f(2,\pm1)=5$.`, r`Mínimo $0$; máximo $5$ em $(2,\pm1)$`),
        q(r`Ache os extremos globais de $f=xy$ no disco $x^2+y^2\le2$.`, r`Na borda, $x=\sqrt2\cos t$, $y=\sqrt2\sen t$: $f=\sen2t$.`, r`Interior: $f(0,0)=0$. Borda: entre $-1$ e $1$.`, r`Máximo $1$ em $\pm(1,1)$; mínimo $-1$ em $\pm(1,-1)$`),
      ],
      [
        q(r`Ache os extremos globais de $f=x^2-2x+y^2-4y+5$ no quadrado $[0,3]^2$.`, r`Crítico em $(1,2)$; teste os cantos.`, r`$f(1,2)=0$; cantos: $5$, $8$, $2$, $5$.`, r`Mínimo $0$ em $(1,2)$; máximo $8$ em $(3,0)$`),
        q(r`Ache os extremos globais de $f=x+y$ no triângulo de vértices $(0,0)$, $(1,0)$, $(0,1)$.`, r`Linear: olhe os vértices.`, r`Valores $0$, $1$, $1$.`, r`Mínimo $0$ na origem; máximo $1$ em todo o lado $x+y=1$`),
      ],
      [
        q(r`Ache os extremos globais de $f=x^2+y^2-2x$ no disco $x^2+y^2\le4$.`, r`Crítico $(1,0)$; na borda, $f=4-2x$.`, r`Interior: $-1$. Borda: de $0$ (em $x=2$) a $8$ (em $x=-2$).`, r`Mínimo $-1$ em $(1,0)$; máximo $8$ em $(-2,0)$`),
        q(r`Quais são a menor e a maior distância do ponto $(2,1)$ aos pontos do disco $x^2+y^2\le1$?`, r`O centro está a $\sqrt5$ de $(2,1)$.`, r`Os extremos ficam na reta que liga o ponto ao centro.`, r`Mínima $\sqrt5-1$; máxima $\sqrt5+1$`),
      ],
    ],
  },

  diferenciabilidade: {
    exercises: [
      [
        q(r`Calcule a diferencial de $z=\ln(x^2+y^2)$.`, r`$dz=f_xdx+f_ydy$.`, r`$f_x=\frac{2x}{x^2+y^2}$.`, r`$dz=\dfrac{2x\,dx+2y\,dy}{x^2+y^2}$`),
        q(r`Se $f$ tem derivadas parciais contínuas num aberto, $f$ é diferenciável lá?`, r`Critério de diferenciabilidade.`, r`Parciais contínuas bastam.`, r`Sim`),
      ],
      [
        q(r`$f(x,y)=|x|+|y|$ é diferenciável na origem?`, r`$f_x(0,0)$ existe?`, r`$\frac{|h|}h$ não tem limite.`, r`Não`),
        q(r`Use a diferencial de $f=\sqrt x\,\sqrt[3]y$ em $(4,8)$ para estimar $\sqrt{4{,}1}\cdot\sqrt[3]{7{,}9}$.`, r`$f=4$, $f_x=\frac12$, $f_y=\frac16$.`, r`$4+\frac12(0{,}1)+\frac16(-0{,}1)$.`, r`$\approx4{,}033$`),
      ],
      [
        q(r`$f(x,y)=\dfrac{x^2y}{x^2+y^2}$, $f(0,0)=0$. As parciais existem na origem? $f$ é diferenciável lá?`, r`Teste $\frac{f(h,k)}{\sqrt{h^2+k^2}}\to0$ na reta $h=k$.`, r`$f_x=f_y=0$; na reta $h=k$ o quociente vale $\frac{1}{2\sqrt2}$.`, r`As parciais existem (valem $0$), mas $f$ não é diferenciável`),
        q(r`Em $V=\pi r^2h$, $r$ tem erro de $1\%$ e $h$ de $2\%$. Estime o erro relativo de $V$.`, r`$\frac{dV}V=2\frac{dr}r+\frac{dh}h$.`, r`$2\cdot1\%+2\%$.`, r`$\approx4\%$`),
      ],
      [
        q(r`$f(x,y)=\dfrac{xy}{\sqrt{x^2+y^2}}$, $f(0,0)=0$, é diferenciável na origem?`, r`Parciais nulas; olhe $\frac{f}{r}=\frac{xy}{x^2+y^2}$.`, r`Esse quociente não tem limite.`, r`Não (embora seja contínua)`),
        q(r`$f$ é diferenciável em $P$ com $\nabla f(P)=(2,-1)$. Estime $f(P+(0{,}1;\ 0{,}2))-f(P)$.`, r`$\nabla f\cdot\Delta$.`, r`$0{,}2-0{,}2$.`, r`$\approx0$`),
      ],
    ],
  },

  "reta-tangente-varias-variaveis": {
    exercises: [
      [
        q(r`Ache a reta tangente à circunferência $x^2+y^2=25$ em $(3,4)$.`, r`$\nabla=(6,8)$ é normal.`, r`$6(x-3)+8(y-4)=0$.`, r`$3x+4y=25$`),
        q(r`Ache o vetor tangente a $r(t)=(t,t^2,t^3)$ em $t=2$.`, r`$r'(t)$.`, r`$(1,2t,3t^2)$.`, r`$(1,4,12)$`),
      ],
      [
        q(r`Ache a reta tangente a $x^2-xy+y^2=7$ em $(3,1)$.`, r`$\nabla=(2x-y,\ 2y-x)=(5,-1)$.`, r`$5(x-3)-(y-1)=0$.`, r`$5x-y=14$`),
        q(r`Ache a reta tangente a $r(t)=(e^t,\cos t,\sen t)$ em $t=0$.`, r`Ponto $(1,1,0)$, $r'(0)=(1,0,1)$.`, r`Reta pelo ponto na direção de $r'$.`, r`$(x,y,z)=(1,1,0)+s(1,0,1)$`),
      ],
      [
        q(r`Ache a reta tangente à interseção de $x^2+y^2+z^2=6$ com $x+y+z=0$ em $(1,1,-2)$.`, r`Produto vetorial das normais $(2,2,-4)$ e $(1,1,1)$.`, r`$(6,-6,0)$.`, r`$(x,y,z)=(1,1,-2)+t(1,-1,0)$`),
        q(r`Em que pontos da curva $x^2+xy+y^2=3$ a tangente é horizontal?`, r`$F_x=2x+y=0$.`, r`$y=-2x$: $3x^2=3$.`, r`$(1,-2)$ e $(-1,2)$`),
      ],
      [
        q(r`Ache o ângulo entre $r_1(t)=(t,t^2)$ e $r_2(t)=(t^2,t)$ no ponto $(1,1)$.`, r`Tangentes $(1,2)$ e $(2,1)$.`, r`$\cos\theta=\frac{4}{5}$.`, r`$\theta=\arccos\frac45\approx36{,}9^\circ$`),
        q(r`Ache a reta tangente à hélice $(\cos t,\sen t,2t)$ em $t=\pi$.`, r`$r'(\pi)=(0,-1,2)$.`, r`Ponto $(-1,0,2\pi)$.`, r`$(x,y,z)=(-1,0,2\pi)+s(0,-1,2)$`),
      ],
    ],
  },

  "reta-normal": {
    exercises: [
      [
        q(r`Ache a reta normal ao plano $x+y+z=3$ em $(1,1,1)$.`, r`A normal do plano é $(1,1,1)$.`, r`Reta pelo ponto nessa direção.`, r`$(x,y,z)=(1,1,1)+t(1,1,1)$`),
        q(r`Ache a reta normal à esfera $x^2+y^2+z^2=4$ em $(0,0,2)$.`, r`$\nabla=(0,0,4)$.`, r`Direção do eixo $z$.`, r`O eixo $z$: $(0,0,2)+t(0,0,1)$`),
      ],
      [
        q(r`Ache a reta normal a $z=x^2-y^2$ em $(1,1,0)$.`, r`$N=(f_x,f_y,-1)=(2,-2,-1)$.`, r`Reta pelo ponto.`, r`$(x,y,z)=(1,1,0)+t(2,-2,-1)$`),
        q(r`Ache a reta normal a $x^2+y^2-z=0$ em $(1,2,5)$.`, r`$\nabla=(2x,2y,-1)$.`, r`$(2,4,-1)$.`, r`$(x,y,z)=(1,2,5)+t(2,4,-1)$`),
      ],
      [
        q(r`Em que ponto de $z=x^2+y^2$ a reta normal é paralela a $(1,1,-1)$?`, r`$(2x,2y,-1)\parallel(1,1,-1)$.`, r`$2x=2y=1$.`, r`$\left(\frac12,\frac12,\frac12\right)$`),
        q(r`A reta normal à esfera $x^2+y^2+z^2=9$ em $(1,2,2)$ corta o plano $z=0$ em que ponto?`, r`$(1,2,2)+t(1,2,2)$.`, r`$z=0$ em $t=-1$.`, r`Na origem`),
      ],
      [
        q(r`A esfera $x^2+y^2+z^2=2$ e o paraboloide $z=x^2+y^2$ se cruzam em $(1,0,1)$. Qual é o ângulo entre elas nesse ponto?`, r`Ângulo entre as normais $(2,0,2)$ e $(2,0,-1)$.`, r`$\cos\theta=\frac{2}{\sqrt8\sqrt5}=\frac1{\sqrt{10}}$.`, r`$\theta=\arccos\frac1{\sqrt{10}}\approx71{,}6^\circ$`),
        q(r`Em que pontos do elipsoide $\frac{x^2}4+y^2+z^2=1$ a reta normal é paralela ao eixo $x$?`, r`$\nabla=\left(\frac x2,2y,2z\right)$ com $y=z=0$.`, r`$x=\pm2$.`, r`$(2,0,0)$ e $(-2,0,0)$`),
      ],
    ],
  },

  "aproximacao-de-funcoes-de-varias-variaveis": {
    after: [
      {
        id: "quando-linear-quando-taylor",
        title: "Linear ou ordem 2?",
        blocks: [
          {
            type: "formula",
            title: "Taylor de ordem 2 em (a, b), com h = x − a e k = y − b",
            text: r`$$f\approx f+f_xh+f_yk+\tfrac12\left(f_{xx}h^2+2f_{xy}hk+f_{yy}k^2\right)$$ (todas as derivadas calculadas em $(a,b)$).`,
          },
          {
            type: "text",
            text: r`A linearização erra da ordem de $h^2+k^2$; a de ordem 2, da ordem de $|h|^3$. Quando o ponto é crítico, a parte linear some e é a de ordem 2 que mostra se ali há máximo, mínimo ou sela.`,
          },
          {
            type: "example",
            statement: r`Ache o Taylor de ordem 2 de $f=e^x\cos y$ na origem.`,
            steps: [r`$f=1$, $f_x=1$, $f_y=0$, $f_{xx}=1$, $f_{xy}=0$, $f_{yy}=-1$.`],
            answer: r`$1+x+\dfrac{x^2-y^2}2$`,
          },
        ],
      },
    ],
    exercises: [
      [
        q(r`Ache a linearização de $f=\sqrt{x+y}$ em $(2,2)$.`, r`$f=2$, $f_x=f_y=\frac14$.`, r`$L=f+f_x(x-2)+f_y(y-2)$.`, r`$L=2+\dfrac{x-2}4+\dfrac{y-2}4$`),
        q(r`Ache a linearização de $f=\sen(x+y)$ na origem.`, r`$f=0$, $f_x=f_y=1$.`, r`$L=x+y$.`, r`$L=x+y$`),
      ],
      [
        q(r`Estime $e^{0{,}1}\cos0{,}1$ com a linearização de $e^x\cos y$ na origem.`, r`$L=1+x$.`, r`$1+0{,}1$.`, r`$\approx1{,}1$`),
        q(r`Ache o Taylor de ordem 2 de $f=e^x\cos y$ na origem.`, r`$f_{xx}=1$, $f_{yy}=-1$.`, r`$1+x+\frac12(x^2-y^2)$.`, r`$1+x+\dfrac{x^2-y^2}2$`),
      ],
      [
        q(r`Ache o Taylor de ordem 2 de $f=xe^y$ na origem.`, r`$f_x=1$, $f_{xy}=1$, o resto zera.`, r`$x+\frac12\cdot2xy$.`, r`$x+xy$`),
        q(r`Ache o Taylor de ordem 2 de $f=\sqrt{1+x+y}$ na origem.`, r`Use $\sqrt{1+u}\approx1+\frac u2-\frac{u^2}8$ com $u=x+y$.`, r`Substitua $u$.`, r`$1+\dfrac{x+y}2-\dfrac{(x+y)^2}8$`),
      ],
      [
        q(r`Ache o Taylor de ordem 2 de $f=e^{xy}$ na origem.`, r`$e^u\approx1+u$ com $u=xy$ (de ordem 2).`, r`Os termos seguintes são de ordem $4$.`, r`$1+xy$`),
        q(r`Qual é o Taylor de ordem 2 de $f=x^2+3xy-y+2$ em $(1,1)$?`, r`Polinômio de grau $2$.`, r`As derivadas terceiras são zero.`, r`É a própria $f$ (reescrita em potências de $x-1$ e $y-1$)`),
      ],
    ],
  },

  "teorema-da-funcao-implicita": {
    exercises: [
      [
        q(r`Calcule $\dfrac{dy}{dx}$ em $x^2+xy+y^2=3$ no ponto $(1,1)$.`, r`$-\frac{F_x}{F_y}$.`, r`$F_x=3$, $F_y=3$.`, r`$-1$`),
        q(r`Calcule $\dfrac{dy}{dx}$ em $x^3+y^3=2$ no ponto $(1,1)$.`, r`$-\frac{3x^2}{3y^2}$.`, r`$-\frac33$.`, r`$-1$`),
      ],
      [
        q(r`Em $x^2+y^2+z^2=14$, calcule $\dfrac{\partial z}{\partial y}$ em $(1,2,3)$.`, r`$-\frac{F_y}{F_z}=-\frac yz$.`, r`$-\frac23$.`, r`$-\dfrac23$`),
        q(r`Em $e^{xy}+y=1$, calcule $\dfrac{dy}{dx}$ na origem.`, r`$F_x=ye^{xy}$, $F_y=xe^{xy}+1$.`, r`Em $(0,0)$: $F_x=0$, $F_y=1$.`, r`$0$`),
      ],
      [
        q(r`$x^2-y^2=0$ define $y$ como função de $x$ perto de $(0,0)$?`, r`$F_y=-2y$ no ponto.`, r`$F_y=0$: o teorema não se aplica; a curva são duas retas que se cruzam.`, r`Não`),
        q(r`$xy+\sen y=0$ define $y=g(x)$ perto de $(0,0)$? Quanto vale $g'(0)$?`, r`$F_y=x+\cos y$.`, r`$F_y(0,0)=1\neq0$; $F_x=y=0$.`, r`Sim; $g'(0)=0$`),
      ],
      [
        q(r`Em $x^2+y^2=1$, calcule $\dfrac{d^2y}{dx^2}$.`, r`Derive $y'=-\frac xy$ de novo.`, r`$y''=-\frac{y-xy'}{y^2}=-\frac{y^2+x^2}{y^3}$.`, r`$y''=-\dfrac1{y^3}$`),
        q(r`O sistema $x^2+y^2+z^2=3$, $x+y+z=3$ define $y$ e $z$ como funções de $x$ perto de $(1,1,1)$?`, r`Jacobiano em $(y,z)$: $\det\begin{pmatrix}2y&2z\\1&1\end{pmatrix}$.`, r`Vale $2y-2z=0$ no ponto: o plano é tangente à esfera e a interseção é só o ponto.`, r`Não`),
      ],
    ],
  },

  "teorema-da-funcao-inversa": {
    exercises: [
      [
        q(r`Onde $F(x,y)=(2x,3y)$ é localmente invertível?`, r`Jacobiano.`, r`$\det=6\neq0$.`, r`Em todo ponto`),
        q(r`Ache a inversa de $F(x,y)=(e^x,e^y)$.`, r`Inverta cada coordenada.`, r`$x=\ln u$, $y=\ln v$.`, r`$F^{-1}(u,v)=(\ln u,\ \ln v)$, com $u,v>0$`),
      ],
      [
        q(r`Onde $F(x,y)=(x^2,y)$ deixa de ser localmente invertível?`, r`$\det DF=2x$.`, r`Zera em $x=0$.`, r`No eixo $y$`),
        q(r`Para $F(x,y)=(x+2y,\ 3x+4y)$, ache $D(F^{-1})$.`, r`Inversa da matriz.`, r`$\det=-2$.`, r`$\begin{pmatrix}-2&1\\\frac32&-\frac12\end{pmatrix}$`),
      ],
      [
        q(r`Ache a inversa de $F(x,y)=(x+y^3,\ y)$.`, r`$v=y$ e $u=x+v^3$.`, r`$x=u-v^3$.`, r`$F^{-1}(u,v)=(u-v^3,\ v)$`),
        q(r`As polares $T(r,\theta)=(r\cos\theta,r\sen\theta)$ são localmente invertíveis onde? E globalmente?`, r`$\det DT=r$.`, r`Fora de $r=0$; mas $\theta$ e $\theta+2\pi$ dão o mesmo ponto.`, r`Localmente para $r\neq0$; globalmente não`),
      ],
      [
        q(r`$F(x,y)=(x^2-y^2,\ 2xy)$. Ache $D(F^{-1})$ em $F(1,1)=(0,2)$.`, r`$DF(1,1)=\begin{pmatrix}2&-2\\2&2\end{pmatrix}$, $\det=8$.`, r`Inverta a matriz.`, r`$\dfrac18\begin{pmatrix}2&2\\-2&2\end{pmatrix}=\begin{pmatrix}\frac14&\frac14\\-\frac14&\frac14\end{pmatrix}$`),
        q(r`$F(x,y)=(x+y,\ x+y+1)$ é localmente invertível em algum ponto?`, r`$\det DF$.`, r`$\det\begin{pmatrix}1&1\\1&1\end{pmatrix}=0$ sempre; a imagem é uma reta.`, r`Não, em nenhum ponto`),
      ],
    ],
  },

  "polinomio-de-taylor-de-tres-variaveis": {
    exercises: [
      [
        q(r`Calcule $\nabla f(1,0,2)$ para $f=x^2+y^2+z^2$.`, r`$(2x,2y,2z)$.`, r`Substitua.`, r`$(2,0,4)$`),
        q(r`Calcule a hessiana de $f=x^2+y^2+z^2$.`, r`Derivadas segundas.`, r`$f_{xx}=f_{yy}=f_{zz}=2$, cruzadas $0$.`, r`$2I$ (diagonal com $2$)`),
      ],
      [
        q(r`Ache a linearização de $f=x+y^2+z^3$ em $(1,1,1)$.`, r`$f=3$, $\nabla f=(1,2,3)$.`, r`$L=3+(x-1)+2(y-1)+3(z-1)$.`, r`$L=3+(x-1)+2(y-1)+3(z-1)$`),
        q(r`Ache o Taylor de ordem 2 de $f=e^{x+y+z}$ na origem.`, r`$e^u\approx1+u+\frac{u^2}2$ com $u=x+y+z$.`, r`Substitua.`, r`$1+(x+y+z)+\dfrac{(x+y+z)^2}2$`),
      ],
      [
        q(r`Classifique a origem para $f=x^2+y^2+z^2+xy$.`, r`Hessiana $\begin{pmatrix}2&1&0\\1&2&0\\0&0&2\end{pmatrix}$.`, r`Autovalores $3$, $1$, $2$, todos positivos.`, r`Mínimo local`),
        q(r`Ache e classifique o ponto crítico de $f=x^2+y^2+z^2-2x-4z$.`, r`$\nabla f=(2x-2,2y,2z-4)$.`, r`$(1,0,2)$; hessiana $2I$.`, r`Mínimo $-5$ em $(1,0,2)$`),
      ],
      [
        q(r`Classifique a origem para $f=xy+z^2$.`, r`Hessiana com autovalores $1$, $-1$, $2$.`, r`Sinais misturados.`, r`Ponto de sela`),
        q(r`Ache e classifique os pontos críticos de $f=x^3-3x+y^2+z^2$.`, r`$x=\pm1$, $y=z=0$; hessiana $\operatorname{diag}(6x,2,2)$.`, r`Em $x=1$ todos positivos; em $x=-1$ sinais misturados.`, r`Mínimo $-2$ em $(1,0,0)$; sela em $(-1,0,0)$`),
      ],
    ],
  },

  "aplicacao-de-integrais-triplas": {
    exercises: [
      [
        q(r`Calcule o volume da bola de raio $2$ por integral tripla.`, r`$\frac43\pi a^3$.`, r`$\frac43\pi\cdot8$.`, r`$\dfrac{32\pi}3$`),
        q(r`Ache a massa do cubo $[0,2]^3$ com densidade $3$.`, r`Densidade vezes volume.`, r`$3\cdot8$.`, r`$24$`),
      ],
      [
        q(r`Qual é o valor médio de $f=z$ no cilindro $x^2+y^2\le1$, $0\le z\le4$?`, r`Por simetria, a média de $z$ é o meio.`, r`$\frac{0+4}2$.`, r`$2$`),
        q(r`Ache a massa do tetraedro $x,y,z\ge0$, $x+y+z\le1$, com densidade $1$.`, r`É o volume.`, r`$\frac16$.`, r`$\dfrac16$`),
      ],
      [
        q(r`Ache $\bar z$ do cone sólido $\sqrt{x^2+y^2}\le z\le1$ (densidade $1$).`, r`Volume $\frac\pi3$; $\iiint z\,dV=\int_0^1z\cdot\pi z^2dz$.`, r`$\frac{\pi/4}{\pi/3}$.`, r`$\bar z=\dfrac34$`),
        q(r`Calcule o momento de inércia em relação ao eixo $z$ da bola de raio $a$ (densidade $1$).`, r`$\iiint(x^2+y^2)=\frac23\iiint\rho^2\,dV$.`, r`$\frac23\cdot\frac{4\pi a^5}5$.`, r`$\dfrac{8\pi a^5}{15}$`),
      ],
      [
        q(r`Ache a massa da bola de raio $1$ com densidade $1+z^2$.`, r`$\iiint z^2\,dV=\frac{4\pi}{15}$.`, r`$\frac{4\pi}3+\frac{4\pi}{15}$.`, r`$\dfrac{8\pi}5$`),
        q(r`Ache o centróide do tetraedro $x,y,z\ge0$, $x+y+z\le1$.`, r`$\iiint x\,dV=\frac1{24}$ e o volume é $\frac16$.`, r`Por simetria, as três coordenadas são iguais.`, r`$\left(\frac14,\frac14,\frac14\right)$`),
      ],
    ],
  },

  "aplicacao-de-integrais-de-superficie": {
    exercises: [
      [
        q(r`Qual é a área da esfera de raio $3$?`, r`$4\pi a^2$.`, r`$4\pi\cdot9$.`, r`$36\pi$`),
        q(r`Calcule o fluxo de $F=(0,0,2)$ para cima pelo disco de raio $1$ no plano $z=0$.`, r`$F\cdot\mathbf n=2$.`, r`$2\cdot\pi$.`, r`$2\pi$`),
      ],
      [
        q(r`Ache a massa da casca hemisférica $x^2+y^2+z^2=1$, $z\ge0$, com densidade $z$.`, r`$\iint z\,dS$ na semiesfera.`, r`Em esféricas: $\int_0^{2\pi}\int_0^{\pi/2}\cos\varphi\sen\varphi\,d\varphi\,d\theta=\pi$.`, r`$\pi$`),
        q(r`Ache a área da parte do plano $z=1-x-y$ no 1º octante.`, r`$dS=\sqrt3\,dA$ sobre o triângulo de área $\frac12$.`, r`$\frac{\sqrt3}2$.`, r`$\dfrac{\sqrt3}2$`),
      ],
      [
        q(r`Calcule o fluxo para fora de $F=(x,y,0)$ pela esfera unitária.`, r`$F\cdot\mathbf n=x^2+y^2$.`, r`$\iint(x^2+y^2)\,dS=\frac23\cdot4\pi$.`, r`$\dfrac{8\pi}3$`),
        q(r`Ache o centro de massa da superfície lateral do cilindro $x^2+y^2=1$, $0\le z\le2$ (densidade constante).`, r`Simetria.`, r`No eixo, na metade da altura.`, r`$(0,0,1)$`),
      ],
      [
        q(r`Calcule o fluxo para fora de $F=\dfrac{\mathbf r}{|\mathbf r|^3}$ pela esfera de raio $5$.`, r`Na esfera, $F\cdot\mathbf n=\frac1{25}$.`, r`$\frac1{25}\cdot4\pi\cdot25$.`, r`$4\pi$ (independe do raio)`),
        q(r`Ache o momento de inércia em relação ao eixo $z$ de uma casca esférica de raio $a$ e densidade $1$.`, r`$\iint(x^2+y^2)\,dS=\frac23a^2\cdot4\pi a^2$.`, r`Simetria entre $x^2$, $y^2$, $z^2$.`, r`$\dfrac{8\pi a^4}3$`),
      ],
    ],
  },
};
