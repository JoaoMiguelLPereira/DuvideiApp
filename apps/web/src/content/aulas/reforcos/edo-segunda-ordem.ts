import type { Reforco } from "./types";

const r = String.raw;

/** EDOs de 2ª ordem e de ordem superior. */
export const EDO_SEGUNDA_ORDEM: Record<string, Reforco> = {
  "edo-de-2a-ordem-homogenea": {
    after: [
      {
        id: "por-que-exponencial",
        title: "Por que tentar $e^{rx}$",
        blocks: [
          {
            type: "text",
            text: r`Em $ay''+by'+cy=0$, procuramos uma função cujas derivadas sejam múltiplos dela mesma, para que tudo se cancele. A exponencial é exatamente isso: com $y=e^{rx}$, temos $y'=re^{rx}$ e $y''=r^2e^{rx}$, e a EDO vira $(ar^2+br+c)\,e^{rx}=0$. Como $e^{rx}$ nunca zera, sobra a **equação característica** $ar^2+br+c=0$.`,
          },
          {
            type: "text",
            text: r`A EDO é linear e homogênea, então vale a **superposição**: se $y_1$ e $y_2$ são soluções, $c_1y_1+c_2y_2$ também é. Com duas soluções independentes (uma não é múltiplo da outra), essa combinação já é a **solução geral**.`,
          },
          {
            type: "formula",
            title: "Os três casos (Δ = b² − 4ac)",
            text: r`$\Delta>0$, raízes $r_1\neq r_2$: $\ y=c_1e^{r_1x}+c_2e^{r_2x}$. $\quad\Delta=0$, raiz dupla $r$: $\ y=(c_1+c_2x)\,e^{rx}$. $\quad\Delta<0$, raízes $\alpha\pm i\beta$: $\ y=e^{\alpha x}\left(c_1\cos\beta x+c_2\sen\beta x\right)$.`,
          },
          {
            type: "example",
            statement: r`Resolva $y''-6y'+9y=0$ com $y(0)=2$ e $y'(0)=1$.`,
            steps: [
              r`$r^2-6r+9=(r-3)^2$: raiz dupla $r=3$, então $y=(c_1+c_2x)e^{3x}$.`,
              r`$y(0)=c_1=2$.`,
              r`$y'=(c_2+3c_1+3c_2x)e^{3x}$, e $y'(0)=c_2+3c_1=1$: $c_2=-5$.`,
            ],
            answer: r`$y=(2-5x)\,e^{3x}$`,
          },
        ],
      },
      {
        id: "comportamento",
        title: "O que as raízes dizem sobre a solução",
        blocks: [
          {
            type: "list",
            items: [
              r`Raízes reais negativas: a solução decai sem oscilar.`,
              r`Alguma raiz real positiva: a solução cresce (em geral) sem limite.`,
              r`Complexas com $\alpha<0$: oscila com amplitude que decai ($e^{\alpha x}$).`,
              r`Complexas com $\alpha=0$: oscila com amplitude constante, período $\frac{2\pi}\beta$.`,
              r`Complexas com $\alpha>0$: oscila com amplitude que cresce.`,
            ],
          },
          {
            type: "plot",
            plot: {
              alt: "Três soluções: e elevado a menos x vezes cosseno de 3x oscila e decai; cosseno de 3x oscila com amplitude constante; e elevado a menos x decai sem oscilar.",
              caption: r`Raízes complexas com $\alpha<0$, com $\alpha=0$ e raiz real negativa.`,
              x: [0, 6],
              y: [-1.2, 1.2],
              curves: [
                { f: (x) => Math.exp(-0.5 * x) * Math.cos(3 * x), label: "α < 0: amortecida", color: 1 },
                { f: (x) => Math.cos(3 * x), label: "α = 0: oscila sempre", color: 2, dashed: true },
                { f: (x) => Math.exp(-x), label: "real negativa", color: 3 },
              ],
            },
          },
          {
            type: "warning",
            text: r`Com raízes complexas, a parte imaginária $\beta$ entra no seno e no cosseno **sem** o $i$: $r=-1\pm2i$ dá $e^{-x}(c_1\cos2x+c_2\sen2x)$.`,
          },
        ],
      },
    ],
    exercises: [
      [
        {
          statement: r`Resolva $y''-9y=0$.`,
          hint: r`$r^2-9=0$.`,
          steps: [r`$r=\pm3$.`],
          answer: r`$y=c_1e^{3x}+c_2e^{-3x}$`,
        },
      ],
      [
        {
          statement: r`Resolva $y''+16y=0$ com $y(0)=0$ e $y'(0)=8$.`,
          hint: r`$r=\pm4i$.`,
          steps: [r`$y=c_1\cos4x+c_2\sen4x$; $y(0)=c_1=0$.`, r`$y'(0)=4c_2=8$: $c_2=2$.`],
          answer: r`$y=2\sen4x$`,
        },
      ],
      [
        {
          statement: r`Resolva $y''-y'-2y=0$ com $y(0)=1$ e $y'(0)=5$.`,
          hint: r`$r=2$ e $r=-1$.`,
          steps: [r`$y=c_1e^{2x}+c_2e^{-x}$.`, r`$c_1+c_2=1$ e $2c_1-c_2=5$: $c_1=2$, $c_2=-1$.`],
          answer: r`$y=2e^{2x}-e^{-x}$`,
        },
        {
          statement: r`Resolva $y''+2y'+10y=0$ com $y(0)=1$ e $y'(0)=-1$.`,
          hint: r`$r=-1\pm3i$.`,
          steps: [r`$y=e^{-x}(c_1\cos3x+c_2\sen3x)$ e $c_1=1$.`, r`$y'(0)=-c_1+3c_2=-1$: $c_2=0$.`],
          answer: r`$y=e^{-x}\cos3x$`,
        },
      ],
      [
        {
          statement: r`Ache uma EDO $y''+by'+cy=0$ cuja solução geral seja $e^{-2x}(c_1\cos x+c_2\sen x)$.`,
          hint: r`As raízes são $-2\pm i$.`,
          steps: [r`$(r+2)^2+1=r^2+4r+5$.`],
          answer: r`$y''+4y'+5y=0$`,
          takeaway: r`Raízes $\alpha\pm i\beta$ vêm de $(r-\alpha)^2+\beta^2=0$.`,
        },
        {
          statement: r`Para quais valores de $b$ as soluções de $y''+by'+9y=0$ oscilam?`,
          hint: r`Oscilam quando $\Delta<0$.`,
          steps: [r`$b^2-36<0$.`],
          answer: r`$-6<b<6$`,
        },
      ],
    ],
  },

  "edo-de-2a-ordem-nao-homogenea": {
    before: [
      {
        id: "estrutura",
        title: "A estrutura da solução",
        blocks: [
          {
            type: "formula",
            title: "Homogênea mais particular",
            text: r`$$y=y_h+y_p$$ $y_h$ é a solução geral de $ay''+by'+cy=0$ (com as duas constantes) e $y_p$ é **uma** solução qualquer da equação completa $ay''+by'+cy=g(x)$.`,
          },
          {
            type: "text",
            text: r`Por quê? Se $y$ e $y_p$ resolvem a equação completa, a diferença $y-y_p$ resolve a homogênea (o $g$ se cancela). Então toda solução é $y_p$ mais alguma solução da homogênea. As condições iniciais entram **só no fim**, na soma $y_h+y_p$.`,
          },
        ],
      },
    ],
    after: [
      {
        id: "coeficientes-a-determinar",
        title: "Coeficientes a determinar: o chute certo",
        blocks: [
          {
            type: "list",
            items: [
              r`$g$ constante ou polinômio de grau $n$ → $y_p$ polinômio de grau $n$: $A$, $Ax+B$, $Ax^2+Bx+C$...`,
              r`$g=e^{kx}$ → $y_p=Ae^{kx}$.`,
              r`$g=\cos\omega x$ ou $\sen\omega x$ → $y_p=A\cos\omega x+B\sen\omega x$ (sempre os dois).`,
              r`$g=$ produto (ex.: $xe^{kx}$, $e^{kx}\cos\omega x$) → o produto dos chutes.`,
            ],
          },
          {
            type: "warning",
            text: r`**Regra da multiplicação por $x$**: se algum termo do chute já é solução da homogênea, multiplique o chute por $x$ (e por $x^2$ se ainda assim colidir). É o caso da **ressonância**.`,
          },
          {
            type: "example",
            statement: r`Resolva $y''-y'-2y=4x$.`,
            steps: [
              r`Homogênea: $r^2-r-2=0$, $r=2,-1$: $y_h=c_1e^{2x}+c_2e^{-x}$.`,
              r`Chute $y_p=Ax+B$: $y_p'=A$, $y_p''=0$. Substituindo: $-A-2Ax-2B=4x$.`,
              r`$-2A=4$ dá $A=-2$; $-A-2B=0$ dá $B=1$.`,
            ],
            answer: r`$y=c_1e^{2x}+c_2e^{-x}-2x+1$`,
          },
          {
            type: "example",
            statement: r`Ache $y_p$ de $y''-3y'+2y=e^x$.`,
            steps: [
              r`As raízes são $1$ e $2$: $e^x$ já é solução da homogênea, então o chute é $y_p=Axe^x$.`,
              r`$y_p'=A(1+x)e^x$, $y_p''=A(2+x)e^x$. Substituindo: $A(2+x-3-3x+2x)e^x=-Ae^x=e^x$.`,
            ],
            answer: r`$y_p=-xe^x$`,
          },
        ],
      },
      {
        id: "variacao-parametros",
        title: "Variação dos parâmetros",
        blocks: [
          {
            type: "text",
            text: r`Quando $g$ não é do tipo da tabela (como $\sec x$, $\tg x$, $\frac1x$), use variação dos parâmetros. Com $y_1,y_2$ soluções da homogênea de $y''+p\,y'+q\,y=g$ (coeficiente de $y''$ igual a $1$!) e o wronskiano $W=y_1y_2'-y_1'y_2$:`,
          },
          {
            type: "formula",
            title: "Fórmula",
            text: r`$$y_p=-y_1\int\frac{y_2\,g}{W}\,dx+y_2\int\frac{y_1\,g}{W}\,dx$$`,
          },
          {
            type: "example",
            statement: r`Ache $y_p$ de $y''+y=\tg x$.`,
            steps: [
              r`$y_1=\cos x$, $y_2=\sen x$ e $W=\cos^2x+\sen^2x=1$.`,
              r`$\int\sen x\tg x\,dx=\int\frac{1-\cos^2x}{\cos x}dx=\ln|\sec x+\tg x|-\sen x$ e $\int\cos x\tg x\,dx=-\cos x$.`,
              r`$y_p=-\cos x\left(\ln|\sec x+\tg x|-\sen x\right)+\sen x(-\cos x)$.`,
            ],
            answer: r`$y_p=-\cos x\,\ln|\sec x+\tg x|$`,
          },
        ],
      },
    ],
    exercises: [
      [
        {
          statement: r`Ache uma solução particular de $y''+3y'+2y=6$.`,
          hint: r`Chute constante $A$.`,
          steps: [r`$2A=6$.`],
          answer: r`$y_p=3$`,
        },
        {
          statement: r`Ache uma solução particular de $y''-4y=8$.`,
          hint: r`Chute constante.`,
          steps: [r`$-4A=8$.`],
          answer: r`$y_p=-2$`,
        },
        {
          statement: r`Ache uma solução particular de $y''+y=e^{3x}$.`,
          hint: r`$y_p=Ae^{3x}$.`,
          steps: [r`$9A+A=1$.`],
          answer: r`$y_p=\dfrac{e^{3x}}{10}$`,
        },
        {
          statement: r`Qual é a forma do chute de $y_p$ para $y''-3y'+2y=e^x$? Por quê?`,
          hint: r`Olhe as raízes da homogênea.`,
          steps: [r`As raízes são $1$ e $2$; $e^x$ é solução da homogênea, então multiplica por $x$.`],
          answer: r`$y_p=Axe^x$`,
        },
        {
          statement: r`Ache a solução geral de $y''-y=2$.`,
          hint: r`$y_h=c_1e^x+c_2e^{-x}$ e $y_p$ constante.`,
          steps: [r`$-A=2$: $y_p=-2$.`],
          answer: r`$y=c_1e^x+c_2e^{-x}-2$`,
        },
      ],
      [
        {
          statement: r`Ache uma solução particular de $y''-y'-2y=4x$.`,
          hint: r`$y_p=Ax+B$.`,
          steps: [r`$-A-2Ax-2B=4x$: $A=-2$ e $B=1$.`],
          answer: r`$y_p=-2x+1$`,
        },
        {
          statement: r`Ache uma solução particular de $y''+2y'+y=e^{-x}$.`,
          hint: r`$-1$ é raiz dupla: chute $Ax^2e^{-x}$.`,
          steps: [r`Substituindo, sobra $2Ae^{-x}=e^{-x}$.`],
          answer: r`$y_p=\dfrac{x^2e^{-x}}{2}$`,
          pitfalls: [r`Chutar só $Axe^{-x}$: como a raiz é dupla, $xe^{-x}$ também resolve a homogênea.`],
        },
      ],
      [
        {
          statement: r`Ache a solução geral de $y''+9y=\cos3x$.`,
          hint: r`Ressonância: $y_p=x(A\cos3x+B\sen3x)$.`,
          steps: [r`Substituindo: $-6A\sen3x+6B\cos3x=\cos3x$, então $A=0$ e $B=\frac16$.`],
          answer: r`$y=c_1\cos3x+c_2\sen3x+\dfrac{x\sen3x}{6}$`,
        },
        {
          statement: r`Ache uma solução particular de $y''-2y'+y=x^2$.`,
          hint: r`$y_p=Ax^2+Bx+C$.`,
          steps: [r`$2A-2(2Ax+B)+Ax^2+Bx+C=x^2$.`, r`$A=1$; $B-4A=0$, $B=4$; $2A-2B+C=0$, $C=6$.`],
          answer: r`$y_p=x^2+4x+6$`,
        },
      ],
      [
        {
          statement: r`Use variação dos parâmetros para achar $y_p$ de $y''+y=\tg x$.`,
          hint: r`$W=1$.`,
          steps: [
            r`$y_p=-\cos x\int\sen x\tg x\,dx+\sen x\int\cos x\tg x\,dx$.`,
            r`As integrais são $\ln|\sec x+\tg x|-\sen x$ e $-\cos x$; os termos $\sen x\cos x$ se cancelam.`,
          ],
          answer: r`$y_p=-\cos x\,\ln|\sec x+\tg x|$`,
        },
        {
          statement: r`Resolva $y''+4y=8$ com $y(0)=0$ e $y'(0)=4$.`,
          hint: r`$y_p=2$; aplique as condições na solução completa.`,
          steps: [r`$y=c_1\cos2x+c_2\sen2x+2$; $y(0)=c_1+2=0$.`, r`$y'(0)=2c_2=4$: $c_2=2$.`],
          answer: r`$y=2-2\cos2x+2\sen2x$`,
          pitfalls: [r`Aplicar as condições iniciais só em $y_h$, antes de somar $y_p$.`],
        },
      ],
    ],
  },

  "edo-de-2a-ordem-conceitos-adicionais": {
    before: [
      {
        id: "independencia",
        title: "Independência linear e wronskiano",
        blocks: [
          {
            type: "text",
            text: r`Para escrever a solução geral $c_1y_1+c_2y_2$ precisamos de duas soluções **linearmente independentes**: nenhuma pode ser múltiplo constante da outra. O teste prático é o **wronskiano**.`,
          },
          {
            type: "formula",
            title: "Wronskiano",
            text: r`$$W(y_1,y_2)=\begin{vmatrix}y_1&y_2\\y_1'&y_2'\end{vmatrix}=y_1y_2'-y_1'y_2$$ Para soluções de uma EDO linear homogênea, ou $W\neq0$ em todo o intervalo (independentes), ou $W\equiv0$ (dependentes).`,
          },
          {
            type: "example",
            statement: r`$e^{2x}$ e $e^{3x}$ são independentes?`,
            steps: [r`$W=e^{2x}\cdot3e^{3x}-2e^{2x}\cdot e^{3x}=e^{5x}$.`, r`$e^{5x}$ nunca zera.`],
            answer: r`Sim: $W=e^{5x}\neq0$`,
          },
        ],
      },
      {
        id: "existencia-2a-ordem",
        title: "Existência e unicidade",
        blocks: [
          {
            type: "formula",
            title: "Teorema",
            text: r`Se $p$, $q$ e $g$ são contínuas num intervalo $I$ que contém $x_0$, o PVI $y''+p(x)y'+q(x)y=g(x)$, $y(x_0)=y_0$, $y'(x_0)=y_1$ tem **uma única** solução, definida em todo $I$.`,
          },
          {
            type: "warning",
            text: r`Divida pelo coeficiente de $y''$ antes de olhar a continuidade. Em $(x-2)y''+y=0$, $p=0$ e $q=\frac1{x-2}$: um PVI em $x_0=0$ tem solução garantida só em $(-\infty,2)$.`,
          },
        ],
      },
    ],
    after: [
      {
        id: "abel-reducao",
        title: "Fórmula de Abel e redução de ordem",
        blocks: [
          {
            type: "formula",
            title: "Fórmula de Abel",
            text: r`Para soluções de $y''+p(x)y'+q(x)y=0$: $$W(x)=C\,e^{-\int p(x)\,dx}$$ Dá para achar o wronskiano sem conhecer as soluções.`,
          },
          {
            type: "text",
            text: r`**Redução de ordem**: conhecendo uma solução $y_1$, a segunda vem de $y_2=v\,y_1$. Substituindo, a EDO vira uma equação de 1ª ordem em $v'$, cuja solução dá a fórmula abaixo.`,
          },
          {
            type: "formula",
            title: "Segunda solução",
            text: r`$$y_2=y_1\int\frac{e^{-\int p\,dx}}{y_1^2}\,dx$$`,
          },
          {
            type: "example",
            statement: r`Sabendo que $y_1=e^{2x}$ resolve $y''-4y'+4y=0$, ache a segunda solução.`,
            steps: [r`$p=-4$: $e^{-\int p}=e^{4x}$.`, r`$\int\dfrac{e^{4x}}{e^{4x}}dx=x$, então $y_2=xe^{2x}$.`],
            answer: r`$y_2=xe^{2x}$: daí vem o $(c_1+c_2x)e^{rx}$ da raiz dupla`,
          },
        ],
      },
    ],
    exercises: [
      [
        {
          statement: r`Calcule o wronskiano de $\sen x$ e $\cos x$.`,
          hint: r`$W=y_1y_2'-y_1'y_2$.`,
          steps: [r`$\sen x(-\sen x)-\cos x\cos x$.`],
          answer: r`$W=-1$`,
        },
        {
          statement: r`Calcule o wronskiano de $1$ e $x$.`,
          hint: r`$y_1'=0$, $y_2'=1$.`,
          steps: [r`$1\cdot1-0\cdot x$.`],
          answer: r`$W=1$`,
        },
        {
          statement: r`$e^x$ e $2e^x$ são linearmente independentes?`,
          hint: r`Uma é múltiplo da outra?`,
          steps: [r`$W=e^x\cdot2e^x-e^x\cdot2e^x=0$.`],
          answer: r`Não: $W=0$`,
        },
        {
          statement: r`Calcule o wronskiano de $e^x$ e $xe^x$.`,
          hint: r`$(xe^x)'=(1+x)e^x$.`,
          steps: [r`$e^x(1+x)e^x-e^x\cdot xe^x$.`],
          answer: r`$W=e^{2x}$`,
        },
        {
          statement: r`Em que intervalo o PVI $y''+\dfrac{1}{x-2}\,y=0$, $y(0)=1$, $y'(0)=0$ tem solução única garantida?`,
          hint: r`$q=\frac1{x-2}$ é contínua onde?`,
          steps: [r`$q$ é contínua fora de $x=2$, e o intervalo precisa conter $x_0=0$.`],
          answer: r`$(-\infty,2)$`,
        },
      ],
      [
        {
          statement: r`Pela fórmula de Abel, ache o wronskiano de duas soluções de $y''+\dfrac2x\,y'+y=0$ ($x>0$).`,
          hint: r`$W=Ce^{-\int p}$.`,
          steps: [r`$-\int\frac2x\,dx=-2\ln x$.`],
          answer: r`$W=\dfrac{C}{x^2}$`,
        },
        {
          statement: r`Sabendo que $y_1=e^{2x}$ resolve $y''-4y'+4y=0$, ache a segunda solução por redução de ordem.`,
          hint: r`$e^{-\int p}=e^{4x}$.`,
          steps: [r`$y_2=e^{2x}\int\frac{e^{4x}}{e^{4x}}dx=e^{2x}\cdot x$.`],
          answer: r`$y_2=xe^{2x}$`,
        },
        {
          statement: r`Calcule o wronskiano de $e^{ax}\cos bx$ e $e^{ax}\sen bx$.`,
          hint: r`Os termos com $a$ se cancelam.`,
          steps: [r`$W=e^{2ax}\left[\cos bx\,(a\sen bx+b\cos bx)-\sen bx\,(a\cos bx-b\sen bx)\right]$.`, r`Sobra $e^{2ax}\,b(\cos^2bx+\sen^2bx)$.`],
          answer: r`$W=b\,e^{2ax}$`,
        },
      ],
      [
        {
          statement: r`Ache a EDO de coeficientes constantes que tem as soluções $e^{3x}$ e $xe^{3x}$.`,
          hint: r`Raiz dupla $r=3$.`,
          steps: [r`$(r-3)^2=r^2-6r+9$.`],
          answer: r`$y''-6y'+9y=0$`,
        },
        {
          statement: r`Ache uma EDO $y''+p(x)y'+q(x)y=0$ que tenha as soluções $x$ e $x^2$ ($x>0$).`,
          hint: r`Tente Euler: $x^2y''+axy'+by=0$ com $r=1$ e $r=2$.`,
          steps: [r`Indicial $r(r-1)+ar+b=(r-1)(r-2)=r^2-3r+2$: $a=-2$, $b=2$.`, r`Dividindo por $x^2$.`],
          answer: r`$y''-\dfrac2x\,y'+\dfrac2{x^2}\,y=0$`,
        },
        {
          statement: r`Sabendo que $y_1=x^2$ resolve $x^2y''-3xy'+4y=0$ ($x>0$), ache a segunda solução.`,
          hint: r`Na forma padrão, $p=-\frac3x$.`,
          steps: [r`$e^{-\int p}=x^3$.`, r`$y_2=x^2\int\dfrac{x^3}{x^4}dx=x^2\ln x$.`],
          answer: r`$y_2=x^2\ln x$`,
        },
      ],
      [
        {
          statement: r`Se $y_1$ e $y_2$ resolvem $y''+py'+qy=0$ num intervalo e $W(x_0)=0$ em um ponto, o que se pode dizer de $W$ e de $y_1,y_2$?`,
          hint: r`Fórmula de Abel.`,
          steps: [r`$W=Ce^{-\int p}$ e a exponencial não zera: $W(x_0)=0$ força $C=0$.`],
          answer: r`$W\equiv0$: as soluções são linearmente dependentes`,
        },
        {
          statement: r`Sabendo que $y_1=e^x$ resolve $xy''-(x+1)y'+y=0$ ($x>0$), ache a segunda solução.`,
          hint: r`$p=-\frac{x+1}x$, então $e^{-\int p}=xe^x$.`,
          steps: [
            r`$\int\dfrac{xe^x}{e^{2x}}dx=\int xe^{-x}dx=-(x+1)e^{-x}$.`,
            r`$y_2=e^x\cdot\left(-(x+1)e^{-x}\right)=-(x+1)$; a constante não importa.`,
          ],
          answer: r`$y_2=x+1$`,
        },
        {
          statement: r`$\sen x$ e $\sen(x+1)$ resolvem $y''+y=0$. Elas são independentes?`,
          hint: r`Wronskiano e seno da diferença.`,
          steps: [r`$W=\sen x\cos(x+1)-\cos x\sen(x+1)=\sen(x-(x+1))=-\sen1$.`],
          answer: r`Sim: $W=-\sen1\neq0$`,
        },
      ],
    ],
  },

  "edo-de-ordem-superior": {
    before: [
      {
        id: "caracteristica-n",
        title: "Ordem n com coeficientes constantes",
        blocks: [
          {
            type: "text",
            text: r`Tudo o que vale para a 2ª ordem se estende: em $a_ny^{(n)}+\dots+a_1y'+a_0y=0$, $y=e^{rx}$ leva à equação característica $a_nr^n+\dots+a_1r+a_0=0$, de grau $n$, com $n$ raízes (contando repetições). Cada raiz dá uma parte da solução geral, e no total aparecem $n$ constantes.`,
          },
          {
            type: "formula",
            title: "Raízes repetidas",
            text: r`Uma raiz real $r$ de multiplicidade $m$ dá $\left(c_1+c_2x+\dots+c_mx^{m-1}\right)e^{rx}$. Um par complexo $\alpha\pm i\beta$ de multiplicidade $m$ dá $\left(c_1+\dots+c_mx^{m-1}\right)e^{\alpha x}\cos\beta x+\left(d_1+\dots+d_mx^{m-1}\right)e^{\alpha x}\sen\beta x$.`,
          },
          {
            type: "example",
            statement: r`Resolva $y'''-3y''+3y'-y=0$.`,
            steps: [r`$r^3-3r^2+3r-1=(r-1)^3$: raiz $1$ tripla.`],
            answer: r`$y=(c_1+c_2x+c_3x^2)\,e^x$`,
          },
          {
            type: "example",
            statement: r`Resolva $y''''+2y''+y=0$.`,
            steps: [r`$r^4+2r^2+1=(r^2+1)^2$: $\pm i$, cada uma dupla.`],
            answer: r`$y=(c_1+c_2x)\cos x+(c_3+c_4x)\sen x$`,
          },
          {
            type: "warning",
            text: r`Para achar as raízes de um polinômio de grau $3$ ou mais, teste os divisores do termo independente ($\pm1,\pm2,\dots$) e use Briot-Ruffini para baixar o grau.`,
          },
        ],
      },
    ],
    after: [
      {
        id: "euler-cauchy",
        title: "Equação de Euler-Cauchy",
        blocks: [
          {
            type: "text",
            text: r`Em $x^2y''+a\,xy'+b\,y=0$ ($x>0$) os coeficientes não são constantes, mas cada termo tem $x$ elevado à mesma ordem da derivada. Aqui a tentativa certa é $y=x^r$: $x^2\cdot r(r-1)x^{r-2}+a\,x\cdot rx^{r-1}+b\,x^r=0$.`,
          },
          {
            type: "formula",
            title: "Equação indicial e os três casos",
            text: r`$r(r-1)+ar+b=0$. Raízes reais distintas: $y=c_1x^{r_1}+c_2x^{r_2}$. Raiz dupla: $y=(c_1+c_2\ln x)\,x^{r}$. Complexas $\alpha\pm i\beta$: $y=x^{\alpha}\left[c_1\cos(\beta\ln x)+c_2\sen(\beta\ln x)\right]$.`,
          },
          {
            type: "example",
            statement: r`Resolva $x^2y''+xy'+4y=0$ ($x>0$).`,
            steps: [r`$r(r-1)+r+4=r^2+4=0$: $r=\pm2i$.`],
            answer: r`$y=c_1\cos(2\ln x)+c_2\sen(2\ln x)$`,
          },
          {
            type: "text",
            text: r`Para equações **não homogêneas** de ordem $n$ com coeficientes constantes, o método dos coeficientes a determinar funciona igual ao da 2ª ordem, inclusive a regra de multiplicar por $x$ (tantas vezes quanto a multiplicidade da raiz que colide).`,
          },
        ],
      },
    ],
    exercises: [
      [
        {
          statement: r`Resolva $y'''=0$.`,
          hint: r`Integre três vezes.`,
          steps: [r`Ou: $r^3=0$, raiz $0$ tripla.`],
          answer: r`$y=c_1+c_2x+c_3x^2$`,
        },
        {
          statement: r`Resolva $y'''-y''=0$.`,
          hint: r`$r^2(r-1)=0$.`,
          steps: [r`$r=0$ dupla e $r=1$.`],
          answer: r`$y=c_1+c_2x+c_3e^x$`,
        },
        {
          statement: r`Resolva $y'''+y'=0$.`,
          hint: r`$r(r^2+1)=0$.`,
          steps: [r`$r=0$ e $r=\pm i$.`],
          answer: r`$y=c_1+c_2\cos x+c_3\sen x$`,
        },
        {
          statement: r`Resolva $y'''-2y''+y'=0$.`,
          hint: r`$r(r-1)^2=0$.`,
          steps: [r`$r=0$ e $r=1$ dupla.`],
          answer: r`$y=c_1+(c_2+c_3x)\,e^x$`,
        },
        {
          statement: r`Resolva a Euler $x^2y''-2xy'+2y=0$ ($x>0$).`,
          hint: r`$r(r-1)-2r+2=0$.`,
          steps: [r`$r^2-3r+2=0$: $r=1$ e $r=2$.`],
          answer: r`$y=c_1x+c_2x^2$`,
        },
      ],
      [
        {
          statement: r`Resolva $y'''-3y''+3y'-y=0$.`,
          hint: r`É um cubo perfeito.`,
          steps: [r`$(r-1)^3=0$.`],
          answer: r`$y=(c_1+c_2x+c_3x^2)\,e^x$`,
        },
        {
          statement: r`Resolva $y'''-6y''+11y'-6y=0$.`,
          hint: r`$r=1$ é raiz; divida por $r-1$.`,
          steps: [r`$r^3-6r^2+11r-6=(r-1)(r^2-5r+6)=(r-1)(r-2)(r-3)$.`],
          answer: r`$y=c_1e^x+c_2e^{2x}+c_3e^{3x}$`,
        },
        {
          statement: r`Resolva $x^2y''+xy'-y=0$ ($x>0$).`,
          hint: r`Indicial $r^2-1=0$.`,
          steps: [r`$r=\pm1$.`],
          answer: r`$y=c_1x+\dfrac{c_2}{x}$`,
        },
        {
          statement: r`Resolva $x^2y''-xy'+y=0$ ($x>0$).`,
          hint: r`Indicial $(r-1)^2=0$.`,
          steps: [r`Raiz dupla $r=1$: aparece o $\ln x$.`],
          answer: r`$y=(c_1+c_2\ln x)\,x$`,
        },
        {
          statement: r`Resolva $y^{(4)}-16y=0$.`,
          hint: r`$r^4-16=(r^2-4)(r^2+4)$.`,
          steps: [r`$r=\pm2$ e $r=\pm2i$.`],
          answer: r`$y=c_1e^{2x}+c_2e^{-2x}+c_3\cos2x+c_4\sen2x$`,
        },
      ],
      [
        {
          statement: r`Resolva $y''''+2y''+y=0$.`,
          hint: r`$(r^2+1)^2$.`,
          steps: [r`$\pm i$ duplas.`],
          answer: r`$y=(c_1+c_2x)\cos x+(c_3+c_4x)\sen x$`,
        },
        {
          statement: r`Resolva $x^2y''+xy'+4y=0$ ($x>0$).`,
          hint: r`Indicial $r^2+4=0$.`,
          steps: [r`$r=\pm2i$: $\alpha=0$, $\beta=2$.`],
          answer: r`$y=c_1\cos(2\ln x)+c_2\sen(2\ln x)$`,
        },
        {
          statement: r`Resolva $y'''-y'=0$ com $y(0)=0$, $y'(0)=1$ e $y''(0)=0$.`,
          hint: r`$y=c_1+c_2e^x+c_3e^{-x}$.`,
          steps: [r`$c_1+c_2+c_3=0$, $c_2-c_3=1$, $c_2+c_3=0$.`, r`$c_2=\frac12$, $c_3=-\frac12$, $c_1=0$.`],
          answer: r`$y=\dfrac{e^x-e^{-x}}2=\senh x$`,
        },
      ],
      [
        {
          statement: r`Resolva $y'''+8y=0$.`,
          hint: r`$r^3+8=(r+2)(r^2-2r+4)$.`,
          steps: [r`$r=-2$ e $r=1\pm i\sqrt3$.`],
          answer: r`$y=c_1e^{-2x}+e^{x}\left(c_2\cos\sqrt3x+c_3\sen\sqrt3x\right)$`,
        },
        {
          statement: r`Resolva $x^3y'''+xy'-y=0$ ($x>0$).`,
          hint: r`Com $y=x^r$: $r(r-1)(r-2)+r-1=0$.`,
          steps: [r`Pondo $(r-1)$ em evidência: $(r-1)(r^2-2r+1)=(r-1)^3$.`],
          answer: r`$y=x\left(c_1+c_2\ln x+c_3\ln^2x\right)$`,
        },
        {
          statement: r`Ache uma solução particular de $y'''-y'=2x$.`,
          hint: r`$r=0$ é raiz da característica: multiplique o chute $Ax+B$ por $x$.`,
          steps: [r`$y_p=Ax^2+Bx$: $y_p'''=0$ e $y_p'=2Ax+B$.`, r`$-(2Ax+B)=2x$: $A=-1$, $B=0$.`],
          answer: r`$y_p=-x^2$`,
        },
      ],
    ],
  },

  "aplicacao-de-edo-de-segunda-ordem": {
    after: [
      {
        id: "regimes-ressonancia",
        title: "Amortecimento e ressonância",
        blocks: [
          {
            type: "formula",
            title: "Massa-mola amortecido",
            text: r`$$m\,x''+c\,x'+k\,x=F(t)$$ Sem força: $c^2>4mk$ superamortecido (volta sem oscilar), $c^2=4mk$ criticamente amortecido (volta o mais rápido possível sem oscilar), $c^2<4mk$ subamortecido (oscila com amplitude decaindo).`,
          },
          {
            type: "text",
            text: r`Com força $F=F_0\cos\omega t$ e sem amortecimento, a frequência natural é $\omega_0=\sqrt{k/m}$. Se $\omega\neq\omega_0$, a resposta permanente tem amplitude $\dfrac{F_0/m}{|\omega_0^2-\omega^2|}$, que fica enorme quando $\omega$ se aproxima de $\omega_0$. Se $\omega=\omega_0$, há **ressonância**: o chute ganha um fator $t$ e a amplitude cresce sem limite.`,
          },
          {
            type: "example",
            statement: r`Resolva $x''+4x=\cos2t$ com $x(0)=x'(0)=0$.`,
            steps: [
              r`$\omega=\omega_0=2$: ressonância, chute $t(A\cos2t+B\sen2t)$, que dá $x_p=\frac t4\sen2t$.`,
              r`$x=c_1\cos2t+c_2\sen2t+\frac t4\sen2t$; as condições dão $c_1=c_2=0$.`,
            ],
            answer: r`$x=\dfrac{t}{4}\sen2t$: oscila com amplitude crescendo linearmente`,
          },
          {
            type: "plot",
            plot: {
              alt: "A curva t/4 vezes seno de 2t oscila entre duas retas que se abrem, t/4 e -t/4.",
              caption: r`Ressonância: $x=\frac t4\sen2t$ entre as retas $\pm\frac t4$.`,
              x: [0, 20],
              y: [-5.5, 5.5],
              curves: [
                { f: (t) => (t / 4) * Math.sin(2 * t), label: "x(t)", color: 1 },
                { f: (t) => t / 4, label: "t/4", color: 2, dashed: true },
                { f: (t) => -t / 4, label: "−t/4", color: 3, dashed: true },
              ],
            },
          },
        ],
      },
    ],
  },
};
