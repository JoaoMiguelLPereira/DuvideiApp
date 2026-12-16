import type { Reforco } from "./types";

const r = String.raw;

/** Cálculo vetorial: integrais de linha e de superfície, Green, Stokes e Gauss. */
export const CALCULO_VETORIAL: Record<string, Reforco> = {
  "integral-de-linha-caso-escalar": {
    exercises: [
      [
        {
          statement: r`Calcule $\displaystyle\int_Cds$ no segmento de $(0,0)$ a $(3,4)$.`,
          hint: r`$\int ds$ é o comprimento.`,
          steps: [r`$\sqrt{9+16}$.`],
          answer: r`$5$`,
        },
        {
          statement: r`Calcule $\displaystyle\int_Cx\,ds$ no segmento de $(0,0)$ a $(1,0)$.`,
          hint: r`$\gamma(t)=(t,0)$, $|\gamma'|=1$.`,
          steps: [r`$\int_0^1t\,dt$.`],
          answer: r`$\dfrac12$`,
        },
        {
          statement: r`Calcule $\displaystyle\int_C(x+y)\,ds$ no segmento de $(0,0)$ a $(1,1)$.`,
          hint: r`$\gamma(t)=(t,t)$, $|\gamma'|=\sqrt2$.`,
          steps: [r`$\int_0^12t\sqrt2\,dt$.`],
          answer: r`$\sqrt2$`,
        },
      ],
      [
        {
          statement: r`Calcule $\displaystyle\int_Cxy\,ds$ no quarto de circunferência unitária do 1º quadrante.`,
          hint: r`$\gamma=(\cos t,\sen t)$, $0\le t\le\frac\pi2$, $|\gamma'|=1$.`,
          steps: [r`$\int_0^{\pi/2}\cos t\sen t\,dt$.`],
          answer: r`$\dfrac12$`,
        },
        {
          statement: r`Calcule $\displaystyle\int_C(x^2+y^2+z^2)\,ds$ na hélice $(\cos t,\sen t,t)$, $0\le t\le2\pi$.`,
          hint: r`Integrando $1+t^2$, $|\gamma'|=\sqrt2$.`,
          steps: [r`$\sqrt2\int_0^{2\pi}(1+t^2)\,dt$.`],
          answer: r`$\sqrt2\left(2\pi+\dfrac{8\pi^3}{3}\right)$`,
        },
        {
          statement: r`Ache a massa de um anel com a forma de $x^2+y^2=1$ e densidade $\delta=y^2$.`,
          hint: r`$\int_0^{2\pi}\sen^2t\,dt$.`,
          steps: [r`A média de $\sen^2$ é $\frac12$.`],
          answer: r`$\pi$`,
        },
      ],
      [
        {
          statement: r`Calcule $\displaystyle\int_Cx^2\,ds$ na circunferência de raio $2$.`,
          hint: r`$x=2\cos t$, $ds=2\,dt$.`,
          steps: [r`$\int_0^{2\pi}4\cos^2t\cdot2\,dt=8\pi$.`],
          answer: r`$8\pi$`,
        },
        {
          statement: r`Calcule $\displaystyle\int_Cz\,ds$ no segmento de $(0,0,0)$ a $(1,2,2)$.`,
          hint: r`$\gamma=(t,2t,2t)$, $|\gamma'|=3$.`,
          steps: [r`$\int_0^12t\cdot3\,dt$.`],
          answer: r`$3$`,
        },
        {
          statement: r`Ache o centro de massa de um fio homogêneo com a forma do quarto de circunferência de raio $R$ no 1º quadrante.`,
          hint: r`Comprimento $\frac{\pi R}2$; $\int x\,ds=R^2$.`,
          steps: [r`$\bar x=\frac{R^2}{\pi R/2}$; $\bar y$ igual por simetria.`],
          answer: r`$\left(\dfrac{2R}\pi,\dfrac{2R}\pi\right)$`,
        },
      ],
      [
        {
          statement: r`Calcule $\displaystyle\int_C(x^2+y^2)\,ds$ no segmento de $(1,0)$ a $(0,1)$.`,
          hint: r`$\gamma=(1-t,t)$, $|\gamma'|=\sqrt2$.`,
          steps: [r`$\sqrt2\int_0^1\left[(1-t)^2+t^2\right]dt=\sqrt2\cdot\frac23$.`],
          answer: r`$\dfrac{2\sqrt2}3$`,
        },
        {
          statement: r`Ache o momento de inércia, em relação ao centro, de um anel de raio $R$ e densidade $1$.`,
          hint: r`$\int_C(x^2+y^2)\,ds=\int R^2\,ds$.`,
          steps: [r`$R^2\cdot2\pi R$.`],
          answer: r`$2\pi R^3$`,
        },
        {
          statement: r`Calcule $\displaystyle\int_Cxyz\,ds$ no segmento $\gamma(t)=(t,t,t)$, $0\le t\le1$.`,
          hint: r`$|\gamma'|=\sqrt3$.`,
          steps: [r`$\sqrt3\int_0^1t^3dt$.`],
          answer: r`$\dfrac{\sqrt3}4$`,
        },
        {
          statement: r`Ache o centro de massa do fio semicircular $x^2+y^2=1$, $y\ge0$, com densidade $\delta=y$.`,
          hint: r`$m=\int_0^\pi\sen t\,dt=2$.`,
          steps: [r`$\int y\delta\,ds=\int_0^\pi\sen^2t\,dt=\frac\pi2$; $\int x\delta\,ds=0$.`],
          answer: r`$\left(0,\dfrac\pi4\right)$`,
        },
      ],
    ],
  },

  "integral-de-linha-caso-vetorial": {
    exercises: [
      [
        {
          statement: r`Calcule $\displaystyle\int_CF\cdot d\mathbf r$ com $F=(1,0)$ no segmento de $(0,0)$ a $(3,4)$.`,
          hint: r`Campo constante: $F\cdot\Delta\mathbf r$.`,
          steps: [r`$(1,0)\cdot(3,4)$.`],
          answer: r`$3$`,
        },
        {
          statement: r`Qual é o trabalho do campo constante $F=(0,-10)$ ao levar uma partícula de $(0,5)$ a $(3,0)$, por qualquer caminho?`,
          hint: r`$F\cdot\Delta\mathbf r$.`,
          steps: [r`$(0,-10)\cdot(3,-5)$.`],
          answer: r`$50$`,
        },
        {
          statement: r`Calcule $\displaystyle\int_Cx\,dx+y\,dy$ no segmento de $(0,0)$ a $(1,2)$.`,
          hint: r`$\gamma=(t,2t)$.`,
          steps: [r`$\int_0^1(t+2t\cdot2)\,dt$.`],
          answer: r`$\dfrac52$`,
        },
      ],
      [
        {
          statement: r`Calcule $\displaystyle\oint_Cy\,dx-x\,dy$ na circunferência de raio $2$ (anti-horário).`,
          hint: r`$x=2\cos t$, $y=2\sen t$.`,
          steps: [r`O integrando fica $-4\sen^2t-4\cos^2t=-4$.`],
          answer: r`$-8\pi$`,
        },
        {
          statement: r`Calcule $\displaystyle\int_Cx^2\,dx+xy\,dy$ ao longo de $y=x$, de $(0,0)$ a $(1,1)$.`,
          hint: r`$\gamma=(t,t)$.`,
          steps: [r`$\int_0^1(t^2+t^2)\,dt$.`],
          answer: r`$\dfrac23$`,
        },
        {
          statement: r`Calcule o trabalho de $F=(y,x)$ ao longo de $\gamma(t)=(t,t^2)$, $0\le t\le1$.`,
          hint: r`$F\cdot\gamma'=t^2\cdot1+t\cdot2t$.`,
          steps: [r`$\int_0^13t^2dt$.`],
          answer: r`$1$`,
        },
      ],
      [
        {
          statement: r`Calcule $\displaystyle\oint_Cx^2\,dx+y^2\,dy$ na circunferência unitária.`,
          hint: r`O campo é um gradiente.`,
          steps: [r`$F=\nabla\left(\frac{x^3+y^3}3\right)$: em curva fechada dá $0$.`],
          answer: r`$0$`,
        },
        {
          statement: r`Calcule $\displaystyle\oint_Cx\,dy-y\,dx$ na borda do triângulo $(0,0)\to(1,0)\to(0,1)\to(0,0)$.`,
          hint: r`É o dobro da área.`,
          steps: [r`Área $\frac12$.`],
          answer: r`$1$`,
        },
        {
          statement: r`Calcule $\displaystyle\int_CF\cdot d\mathbf r$ com $F=(y,z,x)$ e $\gamma(t)=(t,t^2,t^3)$, $0\le t\le1$.`,
          hint: r`$F\cdot\gamma'=t^2+t^3\cdot2t+t\cdot3t^2$.`,
          steps: [r`$\frac13+\frac25+\frac34$.`],
          answer: r`$\dfrac{89}{60}$`,
        },
      ],
      [
        {
          statement: r`Se trocamos o sentido da curva, o que acontece com $\int_CF\cdot d\mathbf r$? E com $\int_Cf\,ds$?`,
          hint: r`$d\mathbf r$ troca de sinal; $ds$ não.`,
          steps: [r`O trabalho depende da orientação; o comprimento, não.`],
          answer: r`A primeira troca de sinal; a segunda não muda`,
        },
        {
          statement: r`Calcule $\displaystyle\int_Cy^2\,dx+2xy\,dy$ de $(0,0)$ a $(2,1)$ por qualquer caminho.`,
          hint: r`Potencial $xy^2$.`,
          steps: [r`$2\cdot1^2-0$.`],
          answer: r`$2$`,
        },
        {
          statement: r`Calcule o trabalho de $F=(-y,x)$ ao longo de uma volta da elipse $x=2\cos t$, $y=\sen t$.`,
          hint: r`$F\cdot\gamma'=2\sen^2t+2\cos^2t$.`,
          steps: [r`$\int_0^{2\pi}2\,dt$.`],
          answer: r`$4\pi$`,
        },
        {
          statement: r`Calcule $\displaystyle\oint_C(x+y)\,dx+(y-x)\,dy$ na circunferência unitária (anti-horário).`,
          hint: r`Parametrize e simplifique.`,
          steps: [r`O integrando dá $-\sen^2t-\cos^2t=-1$.`],
          answer: r`$-2\pi$`,
        },
      ],
    ],
  },

  "teorema-de-green": {
    exercises: [
      [
        {
          statement: r`Use $\displaystyle\oint_Cx\,dy$ para achar a área do disco de raio $3$.`,
          hint: r`Pela fórmula de Green, $\oint x\,dy$ é a área.`,
          steps: [r`$\pi\cdot9$.`],
          answer: r`$9\pi$`,
        },
        {
          statement: r`Calcule $\dfrac12\displaystyle\oint_C-y\,dx+x\,dy$ na circunferência unitária.`,
          hint: r`É a área do disco.`,
          steps: [r`$\pi\cdot1^2$.`],
          answer: r`$\pi$`,
        },
        {
          statement: r`Use Green para calcular $\displaystyle\oint_Cy\,dx-x\,dy$ na borda do quadrado $[0,1]^2$.`,
          hint: r`$Q_x-P_y=-1-1$.`,
          steps: [r`$-2\cdot$ área.`],
          answer: r`$-2$`,
        },
      ],
      [
        {
          statement: r`Calcule $\displaystyle\oint_Cx^2y\,dx+xy^2\,dy$ na borda do quadrado $[0,1]^2$.`,
          hint: r`$Q_x-P_y=y^2-x^2$.`,
          steps: [r`$\iint(y^2-x^2)\,dA=\frac13-\frac13$.`],
          answer: r`$0$`,
        },
        {
          statement: r`Calcule $\displaystyle\oint_C2y\,dx+3x\,dy$ na circunferência de raio $2$.`,
          hint: r`$Q_x-P_y=1$.`,
          steps: [r`Área $4\pi$.`],
          answer: r`$4\pi$`,
        },
        {
          statement: r`Use $\displaystyle\oint_Cx\,dy$ para achar a área do triângulo de vértices $(0,0)$, $(2,0)$, $(0,3)$.`,
          hint: r`Só o lado inclinado contribui.`,
          steps: [r`$x=2-2t$, $y=3t$: $\int_0^1(2-2t)\cdot3\,dt$.`],
          answer: r`$3$`,
        },
      ],
      [
        {
          statement: r`Calcule $\displaystyle\oint_C(e^x-y^3)\,dx+(\cos y+x^3)\,dy$ na circunferência unitária.`,
          hint: r`$Q_x-P_y=3x^2+3y^2$.`,
          steps: [r`$\int_0^{2\pi}\int_0^13r^3dr\,d\theta$.`],
          answer: r`$\dfrac{3\pi}2$`,
        },
        {
          statement: r`Calcule $\displaystyle\oint_Cxy\,dx+(x+y)\,dy$ na borda do triângulo $(0,0)$, $(1,0)$, $(0,1)$.`,
          hint: r`$Q_x-P_y=1-x$.`,
          steps: [r`$\iint(1-x)\,dA=\frac12-\frac16$.`],
          answer: r`$\dfrac13$`,
        },
        {
          statement: r`Calcule $\displaystyle\oint_C(y+\sen x)\,dx+(3x+e^y)\,dy$ na elipse $\dfrac{x^2}4+y^2=1$.`,
          hint: r`$Q_x-P_y=2$; área da elipse $2\pi$.`,
          steps: [r`$2\cdot2\pi$.`],
          answer: r`$4\pi$`,
        },
      ],
      [
        {
          statement: r`Use Green para achar a área sob um arco da cicloide $x=t-\sen t$, $y=1-\cos t$ ($0\le t\le2\pi$).`,
          hint: r`Feche a curva pelo eixo $x$ e use $-\oint y\,dx$.`,
          steps: [r`No eixo, $y=0$. No arco, percorrido no sentido horário: $\int_0^{2\pi}(1-\cos t)^2dt=3\pi$.`],
          answer: r`$3\pi$`,
        },
        {
          statement: r`Calcule $\displaystyle\oint_C\frac{-y\,dx+x\,dy}{x^2+y^2}$ na borda do quadrado $[-1,1]^2$ (anti-horário).`,
          hint: r`O campo não está definido na origem; a integral é a mesma que num círculo em volta dela.`,
          steps: [r`Pelo Green com buraco, vale o mesmo que na circunferência unitária.`],
          answer: r`$2\pi$`,
        },
        {
          statement: r`Pela forma de fluxo do teorema de Green, calcule o fluxo para fora de $F=(x,y)$ pela borda do quadrado $[0,1]^2$.`,
          hint: r`$\oint F\cdot\mathbf n\,ds=\iint\operatorname{div}F\,dA$.`,
          steps: [r`$\operatorname{div}F=2$ e a área é $1$.`],
          answer: r`$2$`,
        },
        {
          statement: r`Calcule $\displaystyle\oint_C2xy\,dx+x^2\,dy$ numa curva fechada qualquer.`,
          hint: r`$Q_x-P_y=2x-2x$.`,
          steps: [r`O campo é $\nabla(x^2y)$.`],
          answer: r`$0$`,
        },
      ],
    ],
  },

  "campo-conservativo": {
    exercises: [
      [
        {
          statement: r`Ache um potencial para $F=(2x,2y)$.`,
          hint: r`$\varphi_x=2x$, $\varphi_y=2y$.`,
          steps: [r`$\varphi=x^2+y^2$.`],
          answer: r`$\varphi=x^2+y^2$`,
        },
        {
          statement: r`$F=(y,-x)$ é conservativo?`,
          hint: r`Compare $P_y$ e $Q_x$.`,
          steps: [r`$P_y=1$ e $Q_x=-1$.`],
          answer: r`Não`,
        },
        {
          statement: r`Calcule $\nabla(xy^2)$.`,
          hint: r`Parciais.`,
          steps: [r`$(y^2,\ 2xy)$.`],
          answer: r`$(y^2,\ 2xy)$`,
        },
      ],
      [
        {
          statement: r`Mostre que $F=(2xy,\ x^2+3y^2)$ é conservativo e calcule a integral de $(0,0)$ a $(1,2)$.`,
          hint: r`$\varphi=x^2y+y^3$.`,
          steps: [r`$P_y=2x=Q_x$. $\varphi(1,2)-\varphi(0,0)=2+8$.`],
          answer: r`$10$`,
        },
        {
          statement: r`Calcule $\displaystyle\int_CF\cdot d\mathbf r$ para $F=(\cos y,\ -x\sen y)$ de $(1,0)$ a $(2,\pi)$.`,
          hint: r`$\varphi=x\cos y$.`,
          steps: [r`$2\cos\pi-1\cdot\cos0$.`],
          answer: r`$-3$`,
        },
        {
          statement: r`$F=(3x^2,\ 2yz,\ y^2)$ é conservativo? Se for, ache o potencial.`,
          hint: r`Calcule o rotacional.`,
          steps: [r`$\nabla\times F=(2y-2y,\ 0,\ 0)=\mathbf 0$.`],
          answer: r`Sim; $\varphi=x^3+y^2z$`,
        },
      ],
      [
        {
          statement: r`Calcule $\displaystyle\int_CF\cdot d\mathbf r$ para $F=(ye^{xy},\ xe^{xy})$ de $(0,0)$ a $(1,2)$.`,
          hint: r`$\varphi=e^{xy}$.`,
          steps: [r`$e^2-e^0$.`],
          answer: r`$e^2-1$`,
        },
        {
          statement: r`Para que $b$ o campo $F=(x^2+by,\ 3x+y^2)$ é conservativo?`,
          hint: r`$P_y=Q_x$.`,
          steps: [r`$b=3$.`],
          answer: r`$b=3$`,
        },
        {
          statement: r`Ache o potencial de $F=(2x+y,\ x+2y)$ e o trabalho de $(0,0)$ a $(1,1)$.`,
          hint: r`$\varphi=x^2+xy+y^2$.`,
          steps: [r`$\varphi(1,1)=3$.`],
          answer: r`$\varphi=x^2+xy+y^2$; trabalho $3$`,
        },
      ],
      [
        {
          statement: r`Calcule $\displaystyle\oint_Cyz\,dx+xz\,dy+xy\,dz$ numa curva fechada qualquer.`,
          hint: r`$\varphi=xyz$.`,
          steps: [r`Campo gradiente em curva fechada.`],
          answer: r`$0$`,
        },
        {
          statement: r`O campo gravitacional $F=-k\dfrac{\mathbf r}{|\mathbf r|^3}$ tem potencial $\varphi=\dfrac{k}{|\mathbf r|}$. Qual é o trabalho para ir de $|\mathbf r|=a$ a $|\mathbf r|=b$?`,
          hint: r`$\varphi(B)-\varphi(A)$.`,
          steps: [r`$\frac kb-\frac ka$.`],
          answer: r`$k\left(\dfrac1b-\dfrac1a\right)$`,
        },
        {
          statement: r`Calcule $\displaystyle\int_CF\cdot d\mathbf r$ para $F=(2x\cos y,\ -x^2\sen y+1)$ de $(0,0)$ a $\left(1,\frac\pi2\right)$.`,
          hint: r`$\varphi=x^2\cos y+y$.`,
          steps: [r`$1\cdot0+\frac\pi2-0$.`],
          answer: r`$\dfrac\pi2$`,
        },
        {
          statement: r`Ache $f(y)$, com $f(0)=0$, para que $F=(y^2,\ f(y)\,x)$ seja conservativo.`,
          hint: r`$P_y=Q_x$.`,
          steps: [r`$2y=f(y)$.`],
          answer: r`$f(y)=2y$`,
        },
      ],
    ],
  },

  "aplicacao-da-integral-de-linha": {
    after: [
      {
        id: "circulacao-fluxo",
        title: "Circulação e fluxo de um campo plano",
        blocks: [
          {
            type: "formula",
            title: "As duas integrais de um campo F = (P, Q) numa curva fechada",
            text: r`**Circulação** (quanto o campo "gira" ao longo da curva): $\oint_CF\cdot\mathbf T\,ds=\oint_CP\,dx+Q\,dy$. **Fluxo para fora** (quanto o campo atravessa a curva): $\oint_CF\cdot\mathbf n\,ds=\oint_CP\,dy-Q\,dx$.`,
          },
          {
            type: "text",
            text: r`Pelo teorema de Green, a circulação é $\iint(Q_x-P_y)\,dA$ (o rotacional somado) e o fluxo é $\iint(P_x+Q_y)\,dA$ (a divergência somada). Um campo que só gira, como $(-y,x)$, tem circulação mas fluxo zero; um que só se espalha, como $(x,y)$, o contrário.`,
          },
          {
            type: "example",
            statement: r`Calcule a circulação e o fluxo para fora de $F=(x,y)$ na circunferência unitária.`,
            steps: [r`Circulação: $Q_x-P_y=0$, então $0$.`, r`Fluxo: $\operatorname{div}F=2$, então $2\pi$.`],
            answer: r`Circulação $0$; fluxo $2\pi$`,
          },
        ],
      },
    ],
    exercises: [
      [
        {
          statement: r`Ache a massa de um fio no segmento de $(0,0)$ a $(2,0)$ com densidade $\delta=x$.`,
          hint: r`$\int_0^2x\,dx$.`,
          steps: [r`$2$.`],
          answer: r`$2$`,
        },
        {
          statement: r`Qual é o trabalho do campo constante $F=(1,1)$ de $(0,0)$ a $(2,3)$?`,
          hint: r`$F\cdot\Delta\mathbf r$.`,
          steps: [r`$2+3$.`],
          answer: r`$5$`,
        },
        {
          statement: r`Use $\int ds$ para achar o comprimento de uma volta da hélice $(\cos t,\sen t,t)$.`,
          hint: r`$|\gamma'|=\sqrt2$.`,
          steps: [r`$\sqrt2\cdot2\pi$.`],
          answer: r`$2\sqrt2\,\pi$`,
        },
      ],
      [
        {
          statement: r`Calcule a circulação de $F=(y,-x)$ na circunferência unitária (anti-horário).`,
          hint: r`$Q_x-P_y=-2$.`,
          steps: [r`$-2\cdot\pi$.`],
          answer: r`$-2\pi$`,
        },
        {
          statement: r`Calcule o fluxo para fora de $F=(y,-x)$ através da circunferência unitária.`,
          hint: r`$\operatorname{div}F=0$.`,
          steps: [r`O campo só gira.`],
          answer: r`$0$`,
        },
        {
          statement: r`Ache a massa do fio semicircular $x^2+y^2=4$, $y\ge0$, com densidade $\delta=y$.`,
          hint: r`$\gamma=(2\cos t,2\sen t)$, $ds=2\,dt$.`,
          steps: [r`$\int_0^\pi2\sen t\cdot2\,dt=4\cdot2$.`],
          answer: r`$8$`,
        },
      ],
      [
        {
          statement: r`Calcule o trabalho de $F=(x,y,z)$ no segmento de $(1,0,0)$ a $(1,1,1)$.`,
          hint: r`Potencial $\frac{x^2+y^2+z^2}2$.`,
          steps: [r`$\frac32-\frac12$.`],
          answer: r`$1$`,
        },
        {
          statement: r`Ache o centro de massa de um fio homogêneo com a forma do quarto de circunferência unitária no 1º quadrante.`,
          hint: r`$\int x\,ds=1$, comprimento $\frac\pi2$.`,
          steps: [r`$\bar x=\bar y=\frac{1}{\pi/2}$.`],
          answer: r`$\left(\dfrac2\pi,\dfrac2\pi\right)$`,
        },
        {
          statement: r`Use $\dfrac12\displaystyle\oint_Cx\,dy-y\,dx$ para achar a área do triângulo $(0,0)$, $(1,0)$, $(0,1)$.`,
          hint: r`A integral é o dobro da área.`,
          steps: [r`$\frac12\cdot1$.`],
          answer: r`$\dfrac12$`,
        },
      ],
      [
        {
          statement: r`Calcule o fluxo para fora de $F=\dfrac{(x,y)}{x^2+y^2}$ através da elipse $\dfrac{x^2}4+y^2=1$.`,
          hint: r`$\operatorname{div}F=0$ fora da origem: o fluxo é o mesmo que num círculo em volta dela.`,
          steps: [r`No círculo unitário, $F\cdot\mathbf n=1$ e o comprimento é $2\pi$.`],
          answer: r`$2\pi$`,
        },
        {
          statement: r`Qual é o momento de inércia, em relação ao centro, de um anel de raio $R$ e massa $M$?`,
          hint: r`Toda a massa está à distância $R$.`,
          steps: [r`$\int R^2\,dm$.`],
          answer: r`$MR^2$`,
        },
        {
          statement: r`Calcule o trabalho de $F=(-y,x)$ ao longo da borda do quadrado $[0,1]^2$ (anti-horário).`,
          hint: r`Green: $Q_x-P_y=2$.`,
          steps: [r`$2\cdot1$.`],
          answer: r`$2$`,
        },
        {
          statement: r`Qual é o trabalho do peso $F=(0,0,-mg)$ quando uma partícula desce de $z=4$ até $z=0$, por qualquer caminho?`,
          hint: r`Potencial $-mgz$.`,
          steps: [r`$-mg\cdot0-(-mg\cdot4)$.`],
          answer: r`$4mg$`,
        },
      ],
    ],
  },

  "parametrizacao-de-superficies": {
    exercises: [
      [
        {
          statement: r`Parametrize a esfera de raio $2$ centrada na origem.`,
          hint: r`Coordenadas esféricas com $\rho=2$.`,
          steps: [r`$\varphi\in[0,\pi]$, $\theta\in[0,2\pi]$.`],
          answer: r`$\mathbf r(\varphi,\theta)=(2\sen\varphi\cos\theta,\ 2\sen\varphi\sen\theta,\ 2\cos\varphi)$`,
        },
        {
          statement: r`Parametrize o paraboloide $z=x^2+y^2$ sobre o disco de raio $1$.`,
          hint: r`Use polares.`,
          steps: [r`$0\le r\le1$, $0\le\theta\le2\pi$.`],
          answer: r`$\mathbf r(r,\theta)=(r\cos\theta,\ r\sen\theta,\ r^2)$`,
        },
        {
          statement: r`Que superfície é $\mathbf r(u,v)=(u,\ v,\ 2u+3v)$?`,
          hint: r`$z$ em função de $x=u$ e $y=v$.`,
          steps: [r`$z=2x+3y$.`],
          answer: r`O plano $z=2x+3y$`,
        },
      ],
      [
        {
          statement: r`Para o gráfico $\mathbf r(x,y)=(x,y,f(x,y))$, calcule $\mathbf r_x\times\mathbf r_y$.`,
          hint: r`$\mathbf r_x=(1,0,f_x)$, $\mathbf r_y=(0,1,f_y)$.`,
          steps: [r`O produto vetorial dá $(-f_x,-f_y,1)$.`],
          answer: r`$(-f_x,\ -f_y,\ 1)$`,
        },
        {
          statement: r`Ache a área da parte do plano $z=x+y$ acima do disco de raio $1$.`,
          hint: r`$dS=\sqrt{1+1+1}\,dA$.`,
          steps: [r`$\sqrt3\cdot\pi$.`],
          answer: r`$\sqrt3\,\pi$`,
        },
        {
          statement: r`Ache a área da parte do cilindro $x^2+y^2=4$ com $0\le z\le3$.`,
          hint: r`$\mathbf r(\theta,z)=(2\cos\theta,2\sen\theta,z)$, $|\mathbf r_\theta\times\mathbf r_z|=2$.`,
          steps: [r`$2\cdot2\pi\cdot3$.`],
          answer: r`$12\pi$`,
        },
      ],
      [
        {
          statement: r`Ache a área do cone $z=\sqrt{x^2+y^2}$ entre $z=0$ e $z=1$.`,
          hint: r`$dS=\sqrt2\,dA$ sobre o disco de raio $1$.`,
          steps: [r`$\sqrt2\cdot\pi$.`],
          answer: r`$\sqrt2\,\pi$`,
        },
        {
          statement: r`Ache a área da calota da esfera de raio $a$ acima do plano $z=\frac a2$.`,
          hint: r`Área da calota: $2\pi a\,h$, com $h$ a altura.`,
          steps: [r`$h=\frac a2$.`],
          answer: r`$\pi a^2$`,
        },
        {
          statement: r`Parametrize o toro obtido girando a circunferência de raio $b$ e centro a distância $a$ do eixo $z$ ($a>b$).`,
          hint: r`Um ângulo $u$ em volta do eixo e outro $v$ em volta do tubo.`,
          steps: [r`O centro do tubo está a distância $a$; o ponto se afasta $b\cos v$ dele.`],
          answer: r`$\mathbf r(u,v)=\big((a+b\cos v)\cos u,\ (a+b\cos v)\sen u,\ b\sen v\big)$`,
        },
      ],
      [
        {
          statement: r`Ache a área do toro do exercício anterior.`,
          hint: r`$|\mathbf r_u\times\mathbf r_v|=b(a+b\cos v)$.`,
          steps: [r`$\int_0^{2\pi}\int_0^{2\pi}b(a+b\cos v)\,dv\,du=4\pi^2ab$.`],
          answer: r`$4\pi^2ab$`,
        },
        {
          statement: r`Ache a área do paraboloide $z=x^2+y^2$ abaixo de $z=4$.`,
          hint: r`$dS=\sqrt{1+4r^2}\,r\,dr\,d\theta$, $0\le r\le2$.`,
          steps: [r`$2\pi\cdot\frac1{12}\left[(1+4r^2)^{3/2}\right]_0^2$.`],
          answer: r`$\dfrac\pi6\left(17\sqrt{17}-1\right)$`,
        },
        {
          statement: r`Ache a área da parte do plano $x+2y+z=4$ no 1º octante.`,
          hint: r`$z=4-x-2y$: $dS=\sqrt6\,dA$; a sombra é o triângulo $x+2y\le4$.`,
          steps: [r`A sombra tem área $\frac{4\cdot2}2=4$.`],
          answer: r`$4\sqrt6$`,
        },
        {
          statement: r`Ache a área da sela $z=xy$ acima do disco de raio $1$.`,
          hint: r`$dS=\sqrt{1+x^2+y^2}\,dA$.`,
          steps: [r`$2\pi\int_0^1r\sqrt{1+r^2}\,dr=\frac{2\pi}3\left(2\sqrt2-1\right)$.`],
          answer: r`$\dfrac{2\pi}3\left(2\sqrt2-1\right)$`,
        },
      ],
    ],
  },

  "integral-de-superficie-metodo-direto": {
    exercises: [
      [
        {
          statement: r`Calcule $\displaystyle\iint_S1\,dS$ na esfera unitária.`,
          hint: r`É a área.`,
          steps: [r`$4\pi\cdot1^2$.`],
          answer: r`$4\pi$`,
        },
        {
          statement: r`Calcule $\displaystyle\iint_Sz\,dS$, com $S$ o quadrado $[0,1]^2$ no plano $z=2$.`,
          hint: r`$z=2$ constante.`,
          steps: [r`$2\cdot1$.`],
          answer: r`$2$`,
        },
        {
          statement: r`Calcule o fluxo de $F=(0,0,1)$ para cima através do disco de raio $2$ no plano $z=0$.`,
          hint: r`$F\cdot\mathbf n=1$.`,
          steps: [r`Área $4\pi$.`],
          answer: r`$4\pi$`,
        },
      ],
      [
        {
          statement: r`Calcule $\displaystyle\iint_Sx^2\,dS$ na esfera unitária.`,
          hint: r`Por simetria, $\iint x^2=\iint y^2=\iint z^2$ e a soma é $\iint1$.`,
          steps: [r`$\frac{4\pi}3$.`],
          answer: r`$\dfrac{4\pi}3$`,
        },
        {
          statement: r`Calcule o fluxo para fora de $F=(x,y,z)$ através da esfera de raio $2$.`,
          hint: r`Na esfera, $F\cdot\mathbf n=|\mathbf r|=2$.`,
          steps: [r`$2\cdot16\pi$.`],
          answer: r`$32\pi$`,
        },
        {
          statement: r`Calcule $\displaystyle\iint_S(x+y+z)\,dS$ na parte do plano $x+y+z=1$ no 1º octante.`,
          hint: r`O integrando vale $1$ na superfície.`,
          steps: [r`É a área: $\frac{\sqrt3}2$.`],
          answer: r`$\dfrac{\sqrt3}2$`,
        },
      ],
      [
        {
          statement: r`Calcule o fluxo de $F=(0,0,z)$ para cima através da semiesfera $z=\sqrt{1-x^2-y^2}$.`,
          hint: r`$F\cdot N=z$ com $N=(-z_x,-z_y,1)$; integre $\sqrt{1-r^2}$.`,
          steps: [r`$2\pi\int_0^1\sqrt{1-r^2}\,r\,dr=\frac{2\pi}3$.`],
          answer: r`$\dfrac{2\pi}3$`,
        },
        {
          statement: r`Calcule $\displaystyle\iint_Sz\,dS$ no cone $z=\sqrt{x^2+y^2}$, $0\le z\le1$.`,
          hint: r`$dS=\sqrt2\,dA$ e $z=r$.`,
          steps: [r`$\sqrt2\int_0^{2\pi}\int_0^1r^2\,dr\,d\theta$.`],
          answer: r`$\dfrac{2\sqrt2\,\pi}{3}$`,
        },
        {
          statement: r`Calcule o fluxo para fora de $F=(y,-x,0)$ através da lateral do cilindro $x^2+y^2=1$.`,
          hint: r`$\mathbf n=(x,y,0)$.`,
          steps: [r`$F\cdot\mathbf n=xy-xy=0$.`],
          answer: r`$0$`,
        },
      ],
      [
        {
          statement: r`Calcule o fluxo de $F=(x,y,z)$ através da parte do plano $x+y+z=1$ no 1º octante, com normal para cima.`,
          hint: r`$\mathbf n=\frac{(1,1,1)}{\sqrt3}$ e $F\cdot\mathbf n=\frac{1}{\sqrt3}$ no plano.`,
          steps: [r`$\frac1{\sqrt3}\cdot\frac{\sqrt3}2$.`],
          answer: r`$\dfrac12$`,
        },
        {
          statement: r`Calcule $\displaystyle\iint_S(x^2+y^2)\,dS$ no cone $z=\sqrt{x^2+y^2}$, $0\le z\le1$.`,
          hint: r`$\sqrt2\iint r^2\,r\,dr\,d\theta$.`,
          steps: [r`$\sqrt2\cdot2\pi\cdot\frac14$.`],
          answer: r`$\dfrac{\sqrt2\,\pi}{2}$`,
        },
        {
          statement: r`Calcule o fluxo de $F=(0,0,z^2)$ através do paraboloide $z=x^2+y^2$, $z\le1$, com normal de componente $z$ positiva.`,
          hint: r`$F\cdot N=z^2=r^4$.`,
          steps: [r`$\int_0^{2\pi}\int_0^1r^4\,r\,dr\,d\theta=\frac{2\pi}6$.`],
          answer: r`$\dfrac\pi3$`,
        },
        {
          statement: r`Calcule o fluxo para fora de $F=(x,0,0)$ através da esfera unitária.`,
          hint: r`$F\cdot\mathbf n=x^2$ na esfera.`,
          steps: [r`$\iint x^2\,dS=\frac{4\pi}3$.`],
          answer: r`$\dfrac{4\pi}3$`,
        },
      ],
    ],
  },

  "teorema-de-stokes": {
    exercises: [
      [
        {
          statement: r`Calcule o rotacional de $F=(x^2,y^2,z^2)$.`,
          hint: r`Cada componente só depende da própria variável.`,
          steps: [r`Todas as derivadas cruzadas são zero.`],
          answer: r`$\mathbf 0$`,
        },
        {
          statement: r`Calcule o rotacional de $F=(-y,x,0)$.`,
          hint: r`Só a componente $z$ sobra.`,
          steps: [r`$Q_x-P_y=1+1$.`],
          answer: r`$(0,0,2)$`,
        },
        {
          statement: r`Calcule o rotacional de $F=(yz,xz,xy)$.`,
          hint: r`$F=\nabla(xyz)$.`,
          steps: [r`O rotacional de um gradiente é zero.`],
          answer: r`$\mathbf 0$`,
        },
      ],
      [
        {
          statement: r`Use Stokes para calcular $\displaystyle\oint_CF\cdot d\mathbf r$ com $F=(-y,x,z)$ e $C$ a circunferência $x^2+y^2=4$, $z=0$ (anti-horário).`,
          hint: r`$\nabla\times F=(0,0,2)$; disco de raio $2$.`,
          steps: [r`$2\cdot4\pi$.`],
          answer: r`$8\pi$`,
        },
        {
          statement: r`Com $F=(z,x,y)$, calcule $\displaystyle\oint_CF\cdot d\mathbf r$ na circunferência unitária do plano $z=0$ (anti-horário).`,
          hint: r`$\nabla\times F=(1,1,1)$; normal $\mathbf k$.`,
          steps: [r`$1\cdot\pi$.`],
          answer: r`$\pi$`,
        },
        {
          statement: r`Quanto vale $\displaystyle\oint_Cyz\,dx+xz\,dy+xy\,dz$ numa curva fechada qualquer?`,
          hint: r`Rotacional nulo.`,
          steps: [r`Pelo Stokes, a integral é o fluxo de $\mathbf 0$.`],
          answer: r`$0$`,
        },
      ],
      [
        {
          statement: r`Calcule $\displaystyle\oint_Cy\,dx+z\,dy+x\,dz$ na borda do triângulo de vértices $(1,0,0)$, $(0,1,0)$, $(0,0,1)$, percorrida no sentido anti-horário visto de cima.`,
          hint: r`$\nabla\times F=(-1,-1,-1)$; $\mathbf n=\frac{(1,1,1)}{\sqrt3}$; área $\frac{\sqrt3}2$.`,
          steps: [r`$-\sqrt3\cdot\frac{\sqrt3}2$.`],
          answer: r`$-\dfrac32$`,
        },
        {
          statement: r`$C$ é a interseção do cilindro $x^2+y^2=1$ com o plano $z=y$, anti-horária vista de cima. Calcule $\displaystyle\oint_Cx\,dy$.`,
          hint: r`$F=(0,x,0)$: $\nabla\times F=(0,0,1)$; no plano $z=y$, $N=(0,-1,1)$.`,
          steps: [r`$(\nabla\times F)\cdot N=1$ sobre o disco de raio $1$.`],
          answer: r`$\pi$`,
        },
        {
          statement: r`Calcule o fluxo do rotacional de $F=(y,-x,z)$ através da semiesfera $x^2+y^2+z^2=1$, $z\ge0$, com normal para cima.`,
          hint: r`Pelo Stokes, troque pelo disco de mesma borda.`,
          steps: [r`$\nabla\times F=(0,0,-2)$; no disco: $-2\cdot\pi$.`],
          answer: r`$-2\pi$`,
        },
      ],
      [
        {
          statement: r`Calcule o fluxo do rotacional de $F=(xz,yz,xy)$ através da semiesfera $x^2+y^2+z^2=4$, $z\ge0$.`,
          hint: r`Use a borda: $x^2+y^2=4$, $z=0$.`,
          steps: [r`Na borda, $F=(0,0,xy)$ e $d\mathbf r$ não tem componente $z$: $F\cdot d\mathbf r=0$.`],
          answer: r`$0$`,
        },
        {
          statement: r`Calcule o rotacional do campo de velocidades de uma rotação rígida $\mathbf v=(-\omega y,\ \omega x,\ 0)$.`,
          hint: r`Só a componente $z$.`,
          steps: [r`$\omega+\omega$.`],
          answer: r`$(0,0,2\omega)$: o dobro da velocidade angular`,
        },
        {
          statement: r`Quanto vale $\displaystyle\oint_Cx^2\,dx+y^2\,dy+z^2\,dz$ numa curva fechada qualquer?`,
          hint: r`Rotacional nulo.`,
          steps: [r`Campo gradiente.`],
          answer: r`$0$`,
        },
        {
          statement: r`Calcule $\displaystyle\oint_Cz\,dx+x\,dy+y\,dz$ na circunferência $x^2+y^2=1$, $z=1$ (anti-horário vista de cima).`,
          hint: r`$\nabla\times F=(1,1,1)$; normal $\mathbf k$.`,
          steps: [r`$1\cdot\pi$.`],
          answer: r`$\pi$`,
        },
      ],
    ],
  },

  "teorema-de-gauss": {
    after: [
      {
        id: "divergencia-intuicao",
        title: "O que a divergência mede e quando fechar a superfície",
        blocks: [
          {
            type: "text",
            text: r`A divergência $\operatorname{div}F=P_x+Q_y+R_z$ mede quanto o campo "nasce" (fonte, $\operatorname{div}>0$) ou "some" (sorvedouro, $\operatorname{div}<0$) em cada ponto. O teorema de Gauss diz que o fluxo total que sai de uma superfície **fechada** é a soma de tudo o que nasce lá dentro.`,
          },
          {
            type: "formula",
            title: "Teorema da divergência",
            text: r`$$\oiint_{\partial E}F\cdot\mathbf n\,dS=\iiint_E\operatorname{div}F\,dV\qquad(\mathbf n\text{ apontando para fora})$$`,
          },
          {
            type: "text",
            text: r`**Truque de fechar a superfície**: se pedem o fluxo por uma superfície aberta $S$ (como uma semiesfera), feche-a com uma tampa simples $T$ (um disco). Então $\iint_S=\iiint\operatorname{div}F-\iint_T$, e o fluxo pela tampa costuma ser fácil.`,
          },
          {
            type: "example",
            statement: r`Calcule o fluxo de $F=(x,y,z)$ para cima pela semiesfera $x^2+y^2+z^2=1$, $z\ge0$.`,
            steps: [
              r`Feche com o disco $z=0$ (normal para baixo). $\operatorname{div}F=3$: $\iiint3\,dV=3\cdot\frac{2\pi}3=2\pi$.`,
              r`No disco, $F\cdot(-\mathbf k)=-z=0$.`,
            ],
            answer: r`$2\pi$`,
          },
        ],
      },
    ],
    exercises: [
      [
        {
          statement: r`Calcule $\operatorname{div}F$ para $F=(x,y,z)$.`,
          hint: r`$1+1+1$.`,
          steps: [r`Soma das derivadas.`],
          answer: r`$3$`,
        },
        {
          statement: r`Calcule $\operatorname{div}F$ para $F=(yz,xz,xy)$.`,
          hint: r`Cada componente não depende da própria variável.`,
          steps: [r`$0+0+0$.`],
          answer: r`$0$`,
        },
        {
          statement: r`Use Gauss para o fluxo de $F=(x,y,z)$ para fora do cubo $[0,1]^3$.`,
          hint: r`$\operatorname{div}F=3$, volume $1$.`,
          steps: [r`$3\cdot1$.`],
          answer: r`$3$`,
        },
      ],
      [
        {
          statement: r`Calcule o fluxo de $F=(2x,3y,4z)$ para fora da esfera unitária.`,
          hint: r`$\operatorname{div}F=9$.`,
          steps: [r`$9\cdot\frac{4\pi}3$.`],
          answer: r`$12\pi$`,
        },
        {
          statement: r`Calcule o fluxo de $F=(x^2,y^2,z^2)$ para fora do cubo $[0,1]^3$.`,
          hint: r`$\operatorname{div}F=2(x+y+z)$.`,
          steps: [r`$2\cdot\left(\frac12+\frac12+\frac12\right)$.`],
          answer: r`$3$`,
        },
        {
          statement: r`Calcule o fluxo de $F=(y,z,x)$ para fora de qualquer esfera.`,
          hint: r`$\operatorname{div}F=0$.`,
          steps: [r`Gauss.`],
          answer: r`$0$`,
        },
      ],
      [
        {
          statement: r`Calcule o fluxo de $F=(x,y,z)$ para fora do cilindro sólido $x^2+y^2\le1$, $0\le z\le2$.`,
          hint: r`$\operatorname{div}F=3$, volume $2\pi$.`,
          steps: [r`$3\cdot2\pi$.`],
          answer: r`$6\pi$`,
        },
        {
          statement: r`Calcule o fluxo de $F=(z,y,x)$ para fora da bola de raio $3$.`,
          hint: r`$\operatorname{div}F=1$.`,
          steps: [r`Volume $36\pi$.`],
          answer: r`$36\pi$`,
        },
        {
          statement: r`Calcule o fluxo de $F=(x,y,z)$ para fora do tetraedro $x,y,z\ge0$, $x+y+z\le1$.`,
          hint: r`Volume $\frac16$.`,
          steps: [r`$3\cdot\frac16$.`],
          answer: r`$\dfrac12$`,
        },
      ],
      [
        {
          statement: r`Calcule o fluxo de $F=(x^3,y^3,z^3)$ para fora da bola de raio $a$.`,
          hint: r`$\operatorname{div}F=3\rho^2$ em esféricas.`,
          steps: [r`$3\cdot4\pi\int_0^a\rho^4\,d\rho=\frac{12\pi a^5}5$.`],
          answer: r`$\dfrac{12\pi a^5}{5}$`,
        },
        {
          statement: r`Qual é o fluxo do campo de uma carga, $F=\dfrac{\mathbf r}{|\mathbf r|^3}$, para fora do cubo $[-1,1]^3$?`,
          hint: r`$\operatorname{div}F=0$ fora da origem: troque o cubo por uma esfera pequena em volta da carga.`,
          steps: [r`Numa esfera de raio $a$: $F\cdot\mathbf n=\frac1{a^2}$, área $4\pi a^2$.`],
          answer: r`$4\pi$`,
        },
        {
          statement: r`Use Gauss (fechando com um disco) para o fluxo de $F=(0,0,z)$ para cima pela semiesfera $z=\sqrt{1-x^2-y^2}$.`,
          hint: r`$\operatorname{div}F=1$; no disco $z=0$ o fluxo é $0$.`,
          steps: [r`Volume da meia bola: $\frac{2\pi}3$.`],
          answer: r`$\dfrac{2\pi}3$`,
        },
        {
          statement: r`Qual é o fluxo de $F=(x,\ y,\ 2-2z)$ para fora de qualquer superfície fechada?`,
          hint: r`$\operatorname{div}F=1+1-2$.`,
          steps: [r`Gauss com divergência nula.`],
          answer: r`$0$`,
        },
      ],
    ],
  },
};
