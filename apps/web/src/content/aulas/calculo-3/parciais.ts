import type { Lesson } from "../types";

const r = String.raw;

export const parciais: Lesson = {
  slug: "derivadas-parciais",
  title: "Funções de várias variáveis e derivadas parciais",
  summary: "Domínio, curvas de nível, limites por caminhos, parciais e regra da cadeia.",
  goals: [
    "Achar domínio e curvas de nível",
    "Mostrar que um limite não existe usando caminhos",
    "Calcular derivadas parciais de qualquer ordem",
    "Usar a regra da cadeia e a derivação implícita",
  ],
  sections: [
    {
      id: "funcoes",
      title: "Funções de duas variáveis",
      blocks: [
        {
          type: "text",
          text: r`Em $z=f(x,y)$, cada ponto $(x,y)$ do plano recebe um número, como a temperatura em cada ponto de uma chapa. O gráfico é uma superfície no espaço.`,
        },
        {
          type: "text",
          text: r`Desenhar superfícies é difícil, então usamos **curvas de nível**: as curvas $f(x,y)=c$, como num mapa de relevo. Onde elas ficam juntas, a função muda rápido.`,
        },
        {
          type: "plot",
          plot: {
            alt: "Três retas paralelas x mais 2y igual a 0, 2 e 4, curvas de nível de f igual a x mais 2y.",
            caption: "Curvas de nível de f(x, y) = x + 2y: retas paralelas, igualmente espaçadas.",
            x: [-3, 5],
            y: [-3, 3],
            curves: [
              { f: (x) => -x / 2, label: "c = 0", color: 1 },
              { f: (x) => (2 - x) / 2, label: "c = 2", color: 2 },
              { f: (x) => (4 - x) / 2, label: "c = 4", color: 3 },
            ],
          },
        },
        {
          type: "example",
          statement: r`Qual é o domínio de $f(x,y)=\sqrt{9-x^2-y^2}$?`,
          steps: [r`É preciso $9-x^2-y^2\ge0$, isto é, $x^2+y^2\le9$.`],
          answer: r`O disco fechado de centro na origem e raio $3$`,
        },
      ],
    },
    {
      id: "limites",
      title: "Limites e continuidade",
      blocks: [
        {
          type: "text",
          text: r`No plano, dá para chegar a um ponto por infinitos caminhos. O limite só existe se **todos** os caminhos levarem ao mesmo valor.`,
        },
        {
          type: "formula",
          title: "Teste dos dois caminhos",
          text: r`Se por dois caminhos o valor tende a números diferentes, o limite **não existe**. Para mostrar que existe, não basta testar caminhos: use desigualdades e o confronto.`,
        },
        {
          type: "example",
          statement: r`Existe $\displaystyle\lim_{(x,y)\to(0,0)}\frac{xy}{x^2+y^2}$?`,
          steps: [
            r`Pela reta $y=mx$: $\dfrac{mx^2}{x^2+m^2x^2}=\dfrac{m}{1+m^2}$.`,
            r`Com $m=0$ dá $0$; com $m=1$ dá $\frac12$.`,
          ],
          answer: r`Não existe`,
        },
      ],
    },
    {
      id: "parciais",
      title: "Derivadas parciais",
      blocks: [
        {
          type: "text",
          text: r`A derivada parcial $f_x$ mede quanto $f$ muda quando só o $x$ anda. Na prática: derive em $x$ tratando $y$ como **constante**. Para $f_y$, o contrário.`,
        },
        {
          type: "formula",
          title: "Teorema de Clairaut",
          text: r`Se as derivadas segundas são contínuas, a ordem não importa: $$f_{xy}=f_{yx}$$`,
        },
        {
          type: "example",
          statement: r`Calcule $f_x$ e $f_y$ para $f(x,y)=x^2y+e^{xy}$.`,
          steps: [
            r`Em $x$: $2xy+ye^{xy}$.`,
            r`Em $y$: $x^2+xe^{xy}$.`,
          ],
          answer: r`$f_x=2xy+ye^{xy}$ e $f_y=x^2+xe^{xy}$`,
        },
      ],
    },
    {
      id: "cadeia",
      title: "Regra da cadeia e derivação implícita",
      blocks: [
        {
          type: "formula",
          title: "Regra da cadeia",
          text: r`Se $z=f(x,y)$ com $x=x(t)$ e $y=y(t)$: $$\frac{dz}{dt}=f_x\frac{dx}{dt}+f_y\frac{dy}{dt}$$ Cada caminho de $z$ até $t$ contribui com um produto.`,
        },
        {
          type: "formula",
          title: "Derivação implícita",
          text: r`Se $F(x,y,z)=0$ define $z$ em função de $x$ e $y$: $$\frac{\partial z}{\partial x}=-\frac{F_x}{F_z}\qquad \frac{\partial z}{\partial y}=-\frac{F_y}{F_z}$$`,
        },
        {
          type: "example",
          statement: r`Na esfera $x^2+y^2+z^2=1$, calcule $\dfrac{\partial z}{\partial x}$.`,
          steps: [r`$F=x^2+y^2+z^2-1$: $F_x=2x$ e $F_z=2z$.`],
          answer: r`$\dfrac{\partial z}{\partial x}=-\dfrac xz$`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Calcule $f_x$ e $f_y$ para $f(x,y)=x^3y^2-2xy$.`,
        hint: r`Uma variável de cada vez; a outra é constante.`,
        steps: [r`$f_x=3x^2y^2-2y$ e $f_y=2x^3y-2x$.`],
        answer: r`$f_x=3x^2y^2-2y$ e $f_y=2x^3y-2x$`,
      },
      {
        statement: r`Qual é o domínio de $f(x,y)=\ln(x-y)$?`,
        hint: r`O logaritmo pede argumento positivo.`,
        steps: [r`$x-y>0$.`],
        answer: r`O semiplano $y<x$, abaixo da reta $y=x$`,
      },
      {
        statement: r`Para $f(x,y)=e^x\sen y$, calcule $f_x$ e $f_y$ no ponto $\left(0,\frac\pi2\right)$.`,
        hint: r`Derive e depois substitua.`,
        steps: [r`$f_x=e^x\sen y$ e $f_y=e^x\cos y$. No ponto: $1$ e $0$.`],
        answer: r`$f_x=1$ e $f_y=0$`,
      },
      {
        statement: r`Descreva as curvas de nível de $f(x,y)=x^2+y^2$.`,
        hint: r`Resolva $x^2+y^2=c$ para cada $c$.`,
        steps: [r`Para $c>0$, círculos de raio $\sqrt c$; para $c=0$, só a origem; para $c<0$, nada.`],
        answer: r`Círculos centrados na origem, de raio $\sqrt c$`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\lim_{(x,y)\to(0,0)}\frac{x^2y}{x^2+y^2}$.`,
        hint: r`$\frac{x^2}{x^2+y^2}\le1$.`,
        steps: [
          r`$\left|\dfrac{x^2y}{x^2+y^2}\right|=\dfrac{x^2}{x^2+y^2}|y|\le|y|$.`,
          r`Como $|y|\to0$, pelo confronto o limite é $0$.`,
        ],
        answer: r`$0$`,
      },
      {
        statement: r`Mostre que $f(x,y)=\ln(x^2+y^2)$ satisfaz $f_{xx}+f_{yy}=0$.`,
        hint: r`Calcule $f_{xx}$ e use a simetria para $f_{yy}$.`,
        steps: [
          r`$f_x=\dfrac{2x}{x^2+y^2}$ e $f_{xx}=\dfrac{2(y^2-x^2)}{(x^2+y^2)^2}$.`,
          r`Trocando os papéis, $f_{yy}=\dfrac{2(x^2-y^2)}{(x^2+y^2)^2}$. A soma é $0$.`,
        ],
        answer: r`$f_{xx}+f_{yy}=0$`,
      },
      {
        statement: r`Se $z=xy^2$, com $x=t^2$ e $y=e^t$, calcule $\dfrac{dz}{dt}$ em $t=1$.`,
        hint: r`$z_x\,x'+z_y\,y'$.`,
        steps: [
          r`$\dfrac{dz}{dt}=y^2\cdot2t+2xy\cdot e^t$.`,
          r`Em $t=1$: $x=1$ e $y=e$. Fica $2e^2+2e^2$.`,
        ],
        answer: r`$4e^2$`,
      },
    ],
    [
      {
        statement: r`Mostre que $\displaystyle\lim_{(x,y)\to(0,0)}\frac{x^2-y^2}{x^2+y^2}$ não existe.`,
        hint: r`Compare os eixos.`,
        steps: [r`Pelo eixo $x$ ($y=0$): $1$. Pelo eixo $y$ ($x=0$): $-1$.`],
        answer: r`Não existe`,
      },
      {
        statement: r`Em $x^3+y^3+z^3+6xyz=1$, calcule $\dfrac{\partial z}{\partial x}$.`,
        hint: r`$-\frac{F_x}{F_z}$.`,
        steps: [r`$F_x=3x^2+6yz$ e $F_z=3z^2+6xy$.`],
        answer: r`$\dfrac{\partial z}{\partial x}=-\dfrac{x^2+2yz}{z^2+2xy}$`,
      },
      {
        statement: r`Verifique o teorema de Clairaut para $f(x,y)=x^2y^3+\sen(xy)$.`,
        hint: r`Calcule $f_{xy}$ e $f_{yx}$ separadamente.`,
        steps: [
          r`$f_x=2xy^3+y\cos(xy)$, logo $f_{xy}=6xy^2+\cos(xy)-xy\sen(xy)$.`,
          r`$f_y=3x^2y^2+x\cos(xy)$, logo $f_{yx}=6xy^2+\cos(xy)-xy\sen(xy)$.`,
        ],
        answer: r`$f_{xy}=f_{yx}=6xy^2+\cos(xy)-xy\sen(xy)$`,
      },
    ],
    [
      {
        statement: r`Mostre que $u(x,t)=e^{-t}\sen x$ satisfaz a equação do calor $u_t=u_{xx}$.`,
        hint: r`Derive uma vez em $t$ e duas em $x$.`,
        steps: [r`$u_t=-e^{-t}\sen x$, $u_x=e^{-t}\cos x$ e $u_{xx}=-e^{-t}\sen x$.`],
        answer: r`$u_t=u_{xx}=-e^{-t}\sen x$`,
      },
      {
        statement: r`Se $z=f(x,y)$ com $x=r\cos\theta$ e $y=r\sen\theta$, mostre que $z_r^2+\dfrac{z_\theta^2}{r^2}=f_x^2+f_y^2$.`,
        hint: r`Escreva $z_r$ e $z_\theta$ pela regra da cadeia e some os quadrados.`,
        steps: [
          r`$z_r=f_x\cos\theta+f_y\sen\theta$ e $z_\theta=-f_xr\sen\theta+f_yr\cos\theta$.`,
          r`$z_r^2+\frac{z_\theta^2}{r^2}=f_x^2(\cos^2\theta+\sen^2\theta)+f_y^2(\sen^2\theta+\cos^2\theta)$, pois os termos cruzados se cancelam.`,
        ],
        answer: r`A soma é $f_x^2+f_y^2$`,
      },
      {
        statement: r`Mostre que $\displaystyle\lim_{(x,y)\to(0,0)}\frac{x^2y}{x^4+y^2}$ não existe, embora valha $0$ em toda reta pela origem.`,
        hint: r`Teste a parábola $y=x^2$.`,
        steps: [
          r`Na reta $y=mx$: $\dfrac{mx^3}{x^4+m^2x^2}=\dfrac{mx}{x^2+m^2}\to0$. No eixo $y$ também dá $0$.`,
          r`Na parábola $y=x^2$: $\dfrac{x^4}{2x^4}=\dfrac12$.`,
        ],
        answer: r`Não existe: as retas dão $0$ e a parábola dá $\frac12$`,
      },
    ],
  ],
  moreTopics: [],
};
