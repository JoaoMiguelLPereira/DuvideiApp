import type { Lesson } from "../types";

const r = String.raw;

export const gradiente: Lesson = {
  slug: "gradiente-e-otimizacao",
  title: "Gradiente e otimização",
  summary: "Derivada direcional, plano tangente, máximos e mínimos e multiplicadores de Lagrange.",
  goals: [
    "Calcular gradiente e derivada direcional",
    "Achar planos tangentes e aproximações lineares",
    "Classificar pontos críticos",
    "Otimizar com restrição usando Lagrange",
  ],
  sections: [
    {
      id: "gradiente",
      title: "Gradiente e derivada direcional",
      blocks: [
        {
          type: "text",
          text: r`O **gradiente** junta as parciais num vetor: $\nabla f=(f_x,f_y)$. Ele aponta para onde $f$ cresce mais rápido, e seu tamanho é essa taxa máxima. Ele também é perpendicular às curvas de nível.`,
        },
        {
          type: "formula",
          title: "Derivada direcional (u unitário)",
          text: r`$$D_{\mathbf u}f=\nabla f\cdot\mathbf u$$ Se a direção vier num vetor qualquer, divida pelo tamanho antes.`,
        },
        {
          type: "example",
          statement: r`Ache a derivada de $f(x,y)=x^2+3xy$ em $(1,2)$ na direção de $(3,4)$.`,
          steps: [
            r`$\nabla f=(2x+3y,\,3x)=(8,3)$ no ponto.`,
            r`$\mathbf u=\frac15(3,4)$. $D_{\mathbf u}f=\frac{8\cdot3+3\cdot4}{5}$.`,
          ],
          answer: r`$\dfrac{36}{5}$`,
        },
      ],
    },
    {
      id: "plano-tangente",
      title: "Plano tangente e aproximação linear",
      blocks: [
        {
          type: "formula",
          title: "Plano tangente a z = f(x, y) em (a, b)",
          text: r`$$z=f(a,b)+f_x(a,b)(x-a)+f_y(a,b)(y-b)$$ Perto de $(a,b)$, esse plano é uma boa aproximação de $f$.`,
        },
        {
          type: "example",
          statement: r`Ache o plano tangente a $z=x^2+y^2$ em $(1,2,5)$.`,
          steps: [r`$f_x=2x=2$ e $f_y=2y=4$ no ponto.`],
          answer: r`$z=5+2(x-1)+4(y-2)$, ou $z=2x+4y-5$`,
        },
      ],
    },
    {
      id: "maximos-e-minimos",
      title: "Máximos e mínimos",
      blocks: [
        {
          type: "text",
          text: r`Pontos críticos são onde $\nabla f=\mathbf 0$. Para classificar, use as derivadas segundas.`,
        },
        {
          type: "formula",
          title: "Teste da segunda derivada",
          text: r`$D=f_{xx}f_{yy}-f_{xy}^2$ no ponto crítico. $D>0$ e $f_{xx}>0$: mínimo local. $D>0$ e $f_{xx}<0$: máximo local. $D<0$: **ponto de sela**. $D=0$: o teste não decide.`,
        },
        {
          type: "example",
          statement: r`Classifique os pontos críticos de $f(x,y)=x^3-3x+y^2$.`,
          steps: [
            r`$f_x=3x^2-3=0$ e $f_y=2y=0$: pontos $(1,0)$ e $(-1,0)$.`,
            r`$f_{xx}=6x$, $f_{yy}=2$, $f_{xy}=0$. Em $(1,0)$: $D=12>0$ com $f_{xx}>0$. Em $(-1,0)$: $D=-12<0$.`,
          ],
          answer: r`Mínimo local em $(1,0)$ e sela em $(-1,0)$`,
        },
      ],
    },
    {
      id: "lagrange",
      title: "Multiplicadores de Lagrange",
      blocks: [
        {
          type: "text",
          text: r`Para otimizar $f$ presa a uma restrição $g=k$, no ótimo a curva de nível de $f$ encosta na restrição: os gradientes ficam paralelos.`,
        },
        {
          type: "formula",
          title: "Sistema de Lagrange",
          text: r`$$\nabla f=\lambda\nabla g\qquad g(x,y)=k$$ Resolva, calcule $f$ em cada candidato e compare.`,
        },
        {
          type: "example",
          statement: r`Maximize $f=xy$ com $x+y=10$.`,
          steps: [
            r`$(y,x)=\lambda(1,1)$, então $x=y$.`,
            r`Com $x+y=10$: $x=y=5$.`,
          ],
          answer: r`Máximo $25$, em $(5,5)$`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Calcule $\nabla f$ para $f=x^2y+y^3$ no ponto $(1,1)$.`,
        hint: r`$(f_x,f_y)$.`,
        steps: [r`$f_x=2xy$ e $f_y=x^2+3y^2$.`],
        answer: r`$\nabla f(1,1)=(2,4)$`,
      },
      {
        statement: r`Ache a derivada de $f=x^2+y^2$ em $(1,1)$ na direção de $(3,4)$.`,
        hint: r`Normalize a direção.`,
        steps: [r`$\nabla f=(2,2)$, $\mathbf u=\frac15(3,4)$: $\frac{6+8}5$.`],
        answer: r`$\dfrac{14}{5}$`,
      },
      {
        statement: r`Ache o plano tangente a $z=xy$ em $(2,3,6)$.`,
        hint: r`$f_x=y$ e $f_y=x$.`,
        steps: [r`$z=6+3(x-2)+2(y-3)$.`],
        answer: r`$z=3x+2y-6$`,
      },
      {
        statement: r`Ache e classifique o ponto crítico de $f=x^2+y^2-4x+6y$.`,
        hint: r`Complete quadrados ou zere o gradiente.`,
        steps: [
          r`$f_x=2x-4=0$ e $f_y=2y+6=0$: $(2,-3)$.`,
          r`$D=4>0$ e $f_{xx}=2>0$. $f(2,-3)=4+9-8-18$.`,
        ],
        answer: r`Mínimo em $(2,-3)$, com valor $-13$`,
      },
    ],
    [
      {
        statement: r`Em que direção $f=xe^y$ cresce mais rápido a partir de $(2,0)$, e com que taxa?`,
        hint: r`É a direção do gradiente.`,
        steps: [r`$\nabla f=(e^y,xe^y)=(1,2)$. Taxa: $|\nabla f|=\sqrt5$.`],
        answer: r`Na direção de $(1,2)$, com taxa $\sqrt5$`,
      },
      {
        statement: r`Classifique o ponto crítico de $f=x^2-y^2$.`,
        hint: r`Calcule $D$.`,
        steps: [r`Único crítico: $(0,0)$. $D=(2)(-2)-0=-4<0$.`],
        answer: r`Ponto de sela em $(0,0)$`,
      },
      {
        statement: r`Use a aproximação linear de $f=\sqrt{x^2+y^2}$ em $(3,4)$ para estimar $f(3{,}1;\,3{,}9)$.`,
        hint: r`$f_x=\frac xf$ e $f_y=\frac yf$.`,
        steps: [
          r`$f(3,4)=5$, $f_x=\frac35$ e $f_y=\frac45$.`,
          r`$5+0{,}6\cdot0{,}1+0{,}8\cdot(-0{,}1)$.`,
        ],
        answer: r`$\approx4{,}98$ (o valor exato é $4{,}982\ldots$)`,
      },
    ],
    [
      {
        statement: r`Classifique os pontos críticos de $f=x^3+y^3-3xy$.`,
        hint: r`De $f_x=0$, $y=x^2$; substitua em $f_y=0$.`,
        steps: [
          r`$3x^2-3y=0$ e $3y^2-3x=0$: $y=x^2$ e $x^4=x$, então $(0,0)$ e $(1,1)$.`,
          r`$D=36xy-9$. Em $(0,0)$: $-9$. Em $(1,1)$: $27>0$ com $f_{xx}=6>0$, e $f(1,1)=-1$.`,
        ],
        answer: r`Sela em $(0,0)$ e mínimo local $-1$ em $(1,1)$`,
      },
      {
        statement: r`Ache o máximo e o mínimo de $f=x+y$ no círculo $x^2+y^2=2$.`,
        hint: r`Lagrange: $(1,1)=\lambda(2x,2y)$.`,
        steps: [
          r`$x=y$, e $2x^2=2$ dá $x=\pm1$.`,
          r`$f(1,1)=2$ e $f(-1,-1)=-2$.`,
        ],
        answer: r`Máximo $2$ e mínimo $-2$`,
      },
      {
        statement: r`Uma caixa sem tampa deve ter volume $4$. Quais medidas gastam menos material?`,
        hint: r`Área $S=xy+2xz+2yz$ com $z=\frac4{xy}$.`,
        steps: [
          r`$S=xy+\dfrac8y+\dfrac8x$. $S_x=y-\frac8{x^2}=0$ e $S_y=x-\frac8{y^2}=0$.`,
          r`Por simetria $x=y$, e $x^3=8$: $x=y=2$ e $z=1$. $S=4+4+4$.`,
        ],
        answer: r`Base $2\times2$ e altura $1$, com área $12$`,
      },
    ],
    [
      {
        statement: r`Ache o ponto do plano $x+2y+2z=9$ mais próximo da origem.`,
        hint: r`Minimize $x^2+y^2+z^2$; o ponto fica na direção da normal $(1,2,2)$.`,
        steps: [
          r`Lagrange: $(2x,2y,2z)=\lambda(1,2,2)$, então $(x,y,z)=t(1,2,2)$.`,
          r`No plano: $t+4t+4t=9$, logo $t=1$. Distância: $\sqrt{1+4+4}$.`,
        ],
        answer: r`$(1,2,2)$, a uma distância $3$ da origem`,
      },
      {
        statement: r`Maximize $f=xyz$ com $x+y+z=12$ e $x,y,z>0$.`,
        hint: r`$\nabla f=\lambda(1,1,1)$ dá $yz=xz=xy$.`,
        steps: [r`$yz=xz$ dá $x=y$; $xz=xy$ dá $y=z$. Então $x=y=z=4$.`],
        answer: r`Máximo $64$`,
      },
      {
        statement: r`Classifique os pontos críticos de $f=x^4+y^4-4xy+1$.`,
        hint: r`$y=x^3$ e $x=y^3$.`,
        steps: [
          r`$x=x^9$: $x=0$ ou $x=\pm1$. Pontos: $(0,0)$, $(1,1)$ e $(-1,-1)$.`,
          r`$D=144x^2y^2-16$. Em $(0,0)$: $-16$. Em $(\pm1,\pm1)$: $128>0$ com $f_{xx}=12>0$; ali $f=-1$.`,
        ],
        answer: r`Sela em $(0,0)$; mínimos $-1$ em $(1,1)$ e $(-1,-1)$`,
      },
    ],
  ],
  moreTopics: [],
};
