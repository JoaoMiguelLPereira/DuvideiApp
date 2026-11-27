import type { Lesson } from "../types";

const r = String.raw;

export const edo: Lesson = {
  slug: "equacoes-diferenciais",
  title: "Equações diferenciais",
  summary: "Equações em que a incógnita é uma função: crescimento, resfriamento, oscilações.",
  goals: [
    "Resolver equações separáveis",
    "Resolver lineares de 1ª ordem com fator integrante",
    "Resolver equações de 2ª ordem com coeficientes constantes",
    "Montar a equação de um problema real",
  ],
  sections: [
    {
      id: "o-que-e",
      title: "O que é uma equação diferencial",
      blocks: [
        {
          type: "text",
          text: r`Uma equação diferencial liga uma função à sua derivada. $y'=ky$ diz: "a taxa de variação é proporcional ao tamanho", que é a lei de populações, juros contínuos e decaimento radioativo. Resolver é achar **todas** as funções que satisfazem a equação.`,
        },
        {
          type: "plot",
          plot: {
            alt: "Três soluções de y linha igual a menos y: curvas C vezes e elevado a menos x, para C igual a 2, 1 e menos 1.",
            caption: "y' = −y tem infinitas soluções, y = Ce^(−x). A condição inicial escolhe uma.",
            x: [-1, 4],
            y: [-2, 3],
            curves: [
              { f: (x) => 2 * Math.exp(-x), label: "C = 2", color: 1 },
              { f: (x) => Math.exp(-x), label: "C = 1", color: 2 },
              { f: (x) => -Math.exp(-x), label: "C = −1", color: 3 },
            ],
          },
        },
        {
          type: "text",
          text: r`A solução geral tem constantes. Uma **condição inicial**, como $y(0)=2$, fixa cada uma delas.`,
        },
      ],
    },
    {
      id: "separaveis",
      title: "Equações separáveis",
      blocks: [
        {
          type: "text",
          text: r`Se dá para escrever $\frac{dy}{dx}=g(x)\,h(y)$, separe: tudo com $y$ de um lado, tudo com $x$ do outro, e integre os dois lados.`,
        },
        {
          type: "example",
          statement: r`Resolva $y'=xy$ com $y(0)=1$.`,
          steps: [
            r`$\dfrac{dy}{y}=x\,dx$. Integrando: $\ln|y|=\dfrac{x^2}{2}+C$, logo $y=Ae^{x^2/2}$.`,
            r`$y(0)=A=1$.`,
          ],
          answer: r`$y=e^{x^2/2}$`,
        },
      ],
    },
    {
      id: "lineares",
      title: "Lineares de 1ª ordem",
      blocks: [
        {
          type: "formula",
          title: "Fator integrante",
          text: r`Para $y'+p(x)\,y=q(x)$, multiplique tudo por $\mu=e^{\int p(x)\,dx}$. O lado esquerdo vira $(\mu y)'$, e basta integrar: $$\mu\,y=\int\mu\,q\,dx+C$$`,
        },
        {
          type: "example",
          statement: r`Resolva $y'+y=e^x$.`,
          steps: [
            r`$p=1$, então $\mu=e^x$: $(e^xy)'=e^{2x}$.`,
            r`$e^xy=\dfrac{e^{2x}}2+C$.`,
          ],
          answer: r`$y=\dfrac{e^x}{2}+Ce^{-x}$`,
        },
      ],
    },
    {
      id: "segunda-ordem",
      title: "2ª ordem com coeficientes constantes",
      blocks: [
        {
          type: "text",
          text: r`Em $ay''+by'+cy=0$, teste $y=e^{rx}$: aparece a **equação característica** $ar^2+br+c=0$. Cada tipo de raiz dá um formato de solução.`,
        },
        {
          type: "formula",
          title: "Solução conforme as raízes",
          text: r`Duas reais $r_1\ne r_2$: $y=C_1e^{r_1x}+C_2e^{r_2x}$. Uma dupla $r$: $y=(C_1+C_2x)e^{rx}$. Complexas $\alpha\pm\beta i$: $y=e^{\alpha x}(C_1\cos\beta x+C_2\sen\beta x)$.`,
        },
        {
          type: "text",
          text: r`Se o lado direito não é zero, some à solução geral uma **solução particular** com o mesmo formato do lado direito (polinômio, exponencial ou seno e cosseno), com coeficientes a descobrir.`,
        },
        {
          type: "example",
          statement: r`Resolva $y''-5y'+6y=0$.`,
          steps: [r`$r^2-5r+6=0$ dá $r=2$ e $r=3$.`],
          answer: r`$y=C_1e^{2x}+C_2e^{3x}$`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Resolva $y'=3y$ com $y(0)=2$.`,
        hint: r`É crescimento exponencial.`,
        steps: [r`$y=Ce^{3x}$, e $y(0)=C=2$.`],
        answer: r`$y=2e^{3x}$`,
      },
      {
        statement: r`Resolva $y'=x^2$ com $y(0)=1$.`,
        hint: r`Basta integrar.`,
        steps: [r`$y=\dfrac{x^3}3+C$, e $y(0)=C=1$.`],
        answer: r`$y=\dfrac{x^3}{3}+1$`,
      },
      {
        statement: r`Verifique que $y=e^{2x}$ é solução de $y''-4y=0$.`,
        hint: r`Derive duas vezes e substitua.`,
        steps: [r`$y''=4e^{2x}$, e $4e^{2x}-4e^{2x}=0$.`],
        answer: r`É solução`,
      },
      {
        statement: r`Ache a solução geral de $y''+y=0$.`,
        hint: r`Equação característica $r^2+1=0$.`,
        steps: [r`$r=\pm i$: $\alpha=0$ e $\beta=1$.`],
        answer: r`$y=C_1\cos x+C_2\sen x$`,
      },
    ],
    [
      {
        statement: r`Resolva $y'=\dfrac{x}{y}$ com $y(0)=3$.`,
        hint: r`Separe: $y\,dy=x\,dx$.`,
        steps: [
          r`$\dfrac{y^2}2=\dfrac{x^2}2+C$, ou seja, $y^2=x^2+K$.`,
          r`$y(0)=3$ dá $K=9$, e o sinal positivo da raiz.`,
        ],
        answer: r`$y=\sqrt{x^2+9}$`,
      },
      {
        statement: r`Resolva $y'-2y=4$ com $y(0)=1$.`,
        hint: r`Fator integrante $e^{-2x}$.`,
        steps: [
          r`$(e^{-2x}y)'=4e^{-2x}$, logo $e^{-2x}y=-2e^{-2x}+C$ e $y=-2+Ce^{2x}$.`,
          r`$y(0)=-2+C=1$ dá $C=3$.`,
        ],
        answer: r`$y=3e^{2x}-2$`,
      },
      {
        statement: r`Ache a solução geral de $y''+2y'-3y=0$.`,
        hint: r`$r^2+2r-3=0$.`,
        steps: [r`$(r+3)(r-1)=0$.`],
        answer: r`$y=C_1e^{x}+C_2e^{-3x}$`,
      },
    ],
    [
      {
        statement: r`Resolva $y'=y^2$ com $y(0)=1$ e diga até onde a solução existe.`,
        hint: r`Separe: $y^{-2}dy=dx$.`,
        steps: [
          r`$-\dfrac1y=x+C$, e $y(0)=1$ dá $C=-1$.`,
          r`$y=\dfrac1{1-x}$, que explode em $x=1$.`,
        ],
        answer: r`$y=\dfrac{1}{1-x}$, para $x<1$`,
      },
      {
        statement: r`Resolva $y''+4y'+4y=0$ com $y(0)=1$ e $y'(0)=0$.`,
        hint: r`A raiz é dupla.`,
        steps: [
          r`$(r+2)^2=0$: $y=(C_1+C_2x)e^{-2x}$.`,
          r`$y(0)=C_1=1$. $y'=(C_2-2C_1-2C_2x)e^{-2x}$, então $y'(0)=C_2-2=0$.`,
        ],
        answer: r`$y=(1+2x)e^{-2x}$`,
      },
      {
        statement: r`Um café a $90\,^\circ$C esfria numa sala a $20\,^\circ$C seguindo $T'=-k(T-20)$. Depois de $10$ min ele está a $55\,^\circ$C. Qual é a temperatura aos $20$ min?`,
        hint: r`A diferença $T-20$ cai exponencialmente.`,
        steps: [
          r`$T=20+70e^{-kt}$. Em $t=10$: $70e^{-10k}=35$, logo $e^{-10k}=\frac12$.`,
          r`Em $t=20$: $70\left(e^{-10k}\right)^2=70\cdot\frac14=17{,}5$.`,
        ],
        answer: r`$37{,}5\,^\circ$C`,
      },
    ],
    [
      {
        statement: r`Ache a solução geral de $y''+y=x$.`,
        hint: r`Tente uma particular da forma $y_p=Ax+B$.`,
        steps: [
          r`$y_p''=0$, então $Ax+B=x$: $A=1$ e $B=0$.`,
          r`Some com a homogênea, $C_1\cos x+C_2\sen x$.`,
        ],
        answer: r`$y=C_1\cos x+C_2\sen x+x$`,
      },
      {
        statement: r`Ache a solução geral de $y''-2y'+5y=0$.`,
        hint: r`As raízes são complexas.`,
        steps: [r`$r=\dfrac{2\pm\sqrt{4-20}}{2}=1\pm2i$.`],
        answer: r`$y=e^{x}(C_1\cos 2x+C_2\sen 2x)$`,
      },
      {
        statement: r`Resolva $xy'+2y=x^2$ com $y(1)=1$, para $x>0$.`,
        hint: r`Divida por $x$ e use o fator integrante $x^2$.`,
        steps: [
          r`$y'+\dfrac2xy=x$. $\mu=e^{2\ln x}=x^2$: $(x^2y)'=x^3$.`,
          r`$x^2y=\dfrac{x^4}4+C$, e $y(1)=\frac14+C=1$ dá $C=\frac34$.`,
        ],
        answer: r`$y=\dfrac{x^2}{4}+\dfrac{3}{4x^2}$`,
      },
    ],
  ],
  moreTopics: [],
};
