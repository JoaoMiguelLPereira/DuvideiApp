import type { Reforco } from "./types";

const r = String.raw;

/** EDOs de 1ª ordem: introdução, clássicas, modelagem, outras e aplicações. */
export const EDO_PRIMEIRA_ORDEM: Record<string, Reforco> = {
  "introducao-as-edos-de-1a-ordem": {
    after: [
      {
        id: "ordem-linearidade",
        title: "Ordem, linearidade e o que é solução",
        blocks: [
          {
            type: "text",
            text: r`A **ordem** de uma EDO é a maior derivada que aparece nela. Em $y'+xy=0$ a ordem é $1$; em $y''+y=\cos x$ é $2$. A EDO é **linear** quando $y$ e suas derivadas aparecem só no primeiro grau, sem multiplicar umas às outras e sem estar dentro de funções como $\sen y$ ou $e^y$. Os coeficientes podem depender de $x$ à vontade.`,
          },
          {
            type: "list",
            items: [
              r`$y'+x^2y=e^x$: 1ª ordem, linear (o $x^2$ multiplica $y$, mas é função só de $x$).`,
              r`$y'=y^2$: 1ª ordem, **não** linear ($y$ ao quadrado).`,
              r`$y''+\sen y=0$: 2ª ordem, **não** linear ($\sen y$).`,
              r`$y\,y'=x$: 1ª ordem, **não** linear ($y$ multiplica $y'$).`,
            ],
          },
          {
            type: "text",
            text: r`Uma **solução** é uma função que, posta na equação, a transforma numa identidade verdadeira num intervalo. Para conferir, não é preciso resolver nada: derive o candidato e substitua.`,
          },
          {
            type: "example",
            statement: r`Verifique que $y=Ce^{-3x}$ resolve $y'+3y=0$ para qualquer constante $C$.`,
            steps: [
              r`Derivando: $y'=-3Ce^{-3x}$.`,
              r`Substituindo: $y'+3y=-3Ce^{-3x}+3Ce^{-3x}=0$. Vale para todo $x$ e todo $C$.`,
            ],
            answer: r`É solução: uma família inteira, uma curva para cada $C$`,
          },
        ],
      },
      {
        id: "geral-pvi",
        title: "Solução geral, solução particular e PVI",
        blocks: [
          {
            type: "text",
            text: r`Resolver uma EDO de 1ª ordem costuma dar uma **família** de funções com uma constante livre: é a **solução geral**. Uma **condição inicial** $y(x_0)=y_0$ escolhe uma curva dessa família, a **solução particular**. A EDO junto com a condição é o **problema de valor inicial (PVI)**.`,
          },
          {
            type: "formula",
            title: "Quantas constantes?",
            text: r`Uma EDO de ordem $n$ tem solução geral com $n$ constantes, e um PVI de ordem $n$ precisa de $n$ condições: $y(x_0),\,y'(x_0),\,\dots,\,y^{(n-1)}(x_0)$.`,
          },
          {
            type: "example",
            statement: r`Resolva o PVI $y'=2x$, $y(1)=3$.`,
            steps: [
              r`Integrando os dois lados: $y=x^2+C$ (solução geral).`,
              r`A condição: $3=1^2+C$, então $C=2$.`,
            ],
            answer: r`$y=x^2+2$`,
          },
          {
            type: "warning",
            text: r`Use a condição inicial **depois** de achar a solução geral com a constante. Pôr números antes de integrar faz perder a constante.`,
          },
        ],
      },
      {
        id: "campo-equilibrio",
        title: "Campo de direções e soluções de equilíbrio",
        blocks: [
          {
            type: "text",
            text: r`A EDO $y'=f(x,y)$ diz a **inclinação** da solução em cada ponto do plano. Desenhando um tracinho com essa inclinação em vários pontos, obtemos o **campo de direções**: as soluções são curvas que seguem os tracinhos. As curvas onde a inclinação é constante, $f(x,y)=c$, são as **isóclinas**.`,
          },
          {
            type: "text",
            text: r`Quando a EDO é **autônoma**, $y'=f(y)$, as raízes de $f$ dão soluções constantes, as **soluções de equilíbrio**. Entre dois equilíbrios a solução só sobe (onde $f>0$) ou só desce (onde $f<0$). Um equilíbrio é **estável** quando as soluções vizinhas se aproximam dele.`,
          },
          {
            type: "example",
            statement: r`Ache e classifique os equilíbrios de $y'=y(2-y)$.`,
            steps: [
              r`$f(y)=y(2-y)=0$ em $y=0$ e $y=2$.`,
              r`Entre $0$ e $2$, $f>0$: as soluções sobem em direção a $2$. Acima de $2$, $f<0$: descem para $2$. Abaixo de $0$, $f<0$: descem, afastando-se de $0$.`,
            ],
            answer: r`$y=2$ é estável; $y=0$ é instável`,
          },
          {
            type: "plot",
            plot: {
              alt: "Soluções de y' = y(2 - y): começando entre 0 e 2 ou acima de 2, todas se aproximam da reta y = 2.",
              caption: r`Soluções de $y'=y(2-y)$ convergindo para o equilíbrio estável $y=2$.`,
              x: [0, 5],
              y: [-0.5, 3.5],
              curves: [
                { f: (x) => 2 / (1 + 9 * Math.exp(-2 * x)), label: "y(0) = 0,2", color: 1 },
                { f: (x) => 2 / (1 + Math.exp(-2 * x)), label: "y(0) = 1", color: 2 },
                { f: (x) => 2 / (1 - (1 / 3) * Math.exp(-2 * x)), label: "y(0) = 3", color: 3 },
              ],
              guides: [{ y: 2 }, { y: 0 }],
            },
          },
        ],
      },
      {
        id: "existencia-unicidade",
        title: "Existência e unicidade",
        blocks: [
          {
            type: "formula",
            title: "Teorema de existência e unicidade",
            text: r`Se $f$ e $\dfrac{\partial f}{\partial y}$ são contínuas num retângulo em volta de $(x_0,y_0)$, o PVI $y'=f(x,y)$, $y(x_0)=y_0$ tem **uma única** solução num intervalo em volta de $x_0$.`,
          },
          {
            type: "text",
            text: r`Na prática: duas soluções de uma EDO "boa" nunca se cruzam. Quando a hipótese falha, pode haver mais de uma solução passando pelo mesmo ponto.`,
          },
          {
            type: "example",
            statement: r`O PVI $y'=3y^{2/3}$, $y(0)=0$ tem solução única?`,
            steps: [
              r`$\dfrac{\partial f}{\partial y}=2y^{-1/3}$ não é contínua em $y=0$: o teorema não se aplica.`,
              r`De fato, $y=0$ resolve, e $y=x^3$ também: $y'=3x^2=3(x^3)^{2/3}$.`,
            ],
            answer: r`Não: $y=0$ e $y=x^3$ são duas soluções diferentes`,
          },
        ],
      },
    ],
    exercises: [
      [
        {
          statement: r`Qual é a ordem da EDO $y'''+x\,y'=\cos x$? Ela é linear?`,
          hint: r`A ordem é a maior derivada que aparece.`,
          steps: [r`A maior derivada é $y'''$: ordem $3$.`, r`$y'''$ e $y'$ aparecem no 1º grau, com coeficientes que só dependem de $x$: é linear.`],
          answer: r`Ordem $3$, linear`,
        },
        {
          statement: r`Verifique que $y=Ce^{-3x}$ resolve $y'+3y=0$.`,
          hint: r`Derive e substitua.`,
          steps: [r`$y'=-3Ce^{-3x}$.`, r`$y'+3y=-3Ce^{-3x}+3Ce^{-3x}=0$.`],
          answer: r`É solução para todo $C$`,
        },
        {
          statement: r`Resolva o PVI $y'=\cos x$, $y(0)=2$.`,
          hint: r`Integre e depois use a condição.`,
          steps: [r`$y=\sen x+C$.`, r`$y(0)=0+C=2$.`],
          answer: r`$y=\sen x+2$`,
        },
        {
          statement: r`Classifique a EDO $y\,y'=x$ quanto à ordem e à linearidade.`,
          hint: r`Olhe se $y$ multiplica uma derivada.`,
          steps: [r`Maior derivada: $y'$, ordem $1$.`, r`O produto $y\,y'$ não é do 1º grau: não linear.`],
          answer: r`1ª ordem, não linear`,
        },
      ],
      [
        {
          statement: r`Ache os valores de $k$ para que $y=e^{kx}$ resolva $y''-y'-6y=0$.`,
          hint: r`Substitua: tudo fica $e^{kx}$ vezes um polinômio em $k$.`,
          steps: [r`$y'=ke^{kx}$, $y''=k^2e^{kx}$.`, r`$(k^2-k-6)e^{kx}=0$, e $e^{kx}\neq0$: $k^2-k-6=(k-3)(k+2)=0$.`],
          answer: r`$k=3$ ou $k=-2$`,
          takeaway: r`Testar $e^{kx}$ numa EDO linear de coeficientes constantes sempre gera uma equação algébrica em $k$.`,
        },
        {
          statement: r`Verifique que $y=\dfrac{1}{x+C}$ resolve $y'=-y^2$ e ache a solução com $y(0)=\frac12$.`,
          hint: r`$\left(\frac1{x+C}\right)'=-\frac1{(x+C)^2}$.`,
          steps: [r`$y'=-\dfrac{1}{(x+C)^2}=-y^2$. ✔`, r`$y(0)=\dfrac1C=\dfrac12$: $C=2$.`],
          answer: r`$y=\dfrac{1}{x+2}$`,
        },
        {
          statement: r`Ache as soluções de equilíbrio de $y'=y^2-4$ e diga quais são estáveis.`,
          hint: r`Estude o sinal de $y^2-4$ em volta de cada raiz.`,
          steps: [
            r`$y^2-4=0$: $y=-2$ e $y=2$.`,
            r`Entre $-2$ e $2$, $y'<0$; fora, $y'>0$. Perto de $-2$, as soluções vão para $-2$; perto de $2$, fogem de $2$.`,
          ],
          answer: r`$y=-2$ estável; $y=2$ instável`,
        },
        {
          statement: r`Resolva $y'=6x^2-4x$ com $y(1)=0$.`,
          hint: r`É só integrar.`,
          steps: [r`$y=2x^3-2x^2+C$.`, r`$y(1)=2-2+C=0$: $C=0$.`],
          answer: r`$y=2x^3-2x^2$`,
        },
        {
          statement: r`Classifique a EDO $y''+\sen y=0$ (o pêndulo) quanto à ordem e à linearidade.`,
          hint: r`$y$ aparece dentro do seno.`,
          steps: [r`Maior derivada $y''$: ordem $2$.`, r`$\sen y$ não é do 1º grau em $y$: não linear.`],
          answer: r`2ª ordem, não linear`,
        },
      ],
      [
        {
          statement: r`Para $y'=y(2-y)$ com $y(0)=1$, sem resolver: a solução cresce ou decresce? Para onde ela vai quando $x\to\infty$?`,
          hint: r`$y=1$ está entre os equilíbrios $0$ e $2$.`,
          steps: [r`Em $y=1$: $y'=1\cdot1=1>0$, então cresce.`, r`Não pode cruzar o equilíbrio $y=2$ (unicidade); sobe e se aproxima dele.`],
          answer: r`Cresce e tende a $2$`,
        },
        {
          statement: r`O PVI $y'=\sqrt y$, $y(0)=0$ tem solução única? Ache duas soluções.`,
          hint: r`Teste $y=\frac{x^2}4$ para $x\ge0$.`,
          steps: [
            r`$\dfrac{\partial f}{\partial y}=\dfrac{1}{2\sqrt y}$ não é contínua em $y=0$: o teorema não garante unicidade.`,
            r`$y=0$ resolve. $y=\frac{x^2}{4}$ também: $y'=\frac x2=\sqrt{\frac{x^2}4}$ para $x\ge0$.`,
          ],
          answer: r`Não é única: $y=0$ e $y=\frac{x^2}4$ ($x\ge0$)`,
        },
        {
          statement: r`Para quais pontos $(x_0,y_0)$ o teorema de existência e unicidade garante solução única de $y'=\dfrac yx$?`,
          hint: r`Onde $f=\frac yx$ e $f_y=\frac1x$ são contínuas?`,
          steps: [r`$f$ e $f_y=\frac1x$ são contínuas sempre que $x\neq0$.`],
          answer: r`Todos os pontos com $x_0\neq0$`,
        },
        {
          statement: r`Ache a EDO de 1ª ordem cujas soluções são as parábolas $y=Cx^2$.`,
          hint: r`Derive e elimine $C$.`,
          steps: [r`$y'=2Cx$ e $C=\dfrac{y}{x^2}$.`, r`$y'=2x\cdot\dfrac{y}{x^2}=\dfrac{2y}{x}$.`],
          answer: r`$y'=\dfrac{2y}{x}$`,
          takeaway: r`Para achar a EDO de uma família: derive e use a equação da família para eliminar a constante.`,
        },
        {
          statement: r`Sabendo que $y=\sen x$ e $y=\cos x$ resolvem $y''+y=0$, a função $y=2\sen x-3\cos x$ também resolve?`,
          hint: r`A equação é linear e homogênea.`,
          steps: [r`$y''=-2\sen x+3\cos x=-y$, então $y''+y=0$.`, r`Em EDOs lineares homogêneas, combinações de soluções são soluções.`],
          answer: r`Sim (princípio da superposição)`,
        },
      ],
      [
        {
          statement: r`Descreva as isóclinas de $y'=x^2+y^2$ onde a inclinação vale $1$ e onde vale $4$.`,
          hint: r`$x^2+y^2=c$ é uma circunferência.`,
          steps: [r`Inclinação $1$: $x^2+y^2=1$, circunferência de raio $1$.`, r`Inclinação $4$: $x^2+y^2=4$, raio $2$.`],
          answer: r`Circunferências centradas na origem de raios $1$ e $2$`,
        },
        {
          statement: r`A solução de $y'=y^2-4$ com $y(0)=3$ existe para todo $x>0$?`,
          understand: r`Acima do equilíbrio instável $y=2$ a solução cresce, e cresce cada vez mais rápido. A pergunta é se ela explode em tempo finito.`,
          hint: r`Separe: $\dfrac{dy}{y^2-4}=dx$ e use frações parciais.`,
          steps: [
            r`$\dfrac{1}{y^2-4}=\dfrac14\left(\dfrac1{y-2}-\dfrac1{y+2}\right)$, então $\dfrac14\ln\left|\dfrac{y-2}{y+2}\right|=x+C$.`,
            r`Em $x=0$, $y=3$: $C=\frac14\ln\frac15$.`,
            r`$y\to\infty$ quando $\frac{y-2}{y+2}\to1$, ou seja, quando o logaritmo vai a $0$: $x=-C=\frac14\ln5$.`,
          ],
          answer: r`Não: ela explode em $x=\frac14\ln5\approx0{,}40$`,
          pitfalls: [r`Achar que a solução existe sempre porque a EDO é "simples": EDOs não lineares podem explodir em tempo finito.`],
        },
        {
          statement: r`Ache as soluções de $y'=\dfrac yx$. Por que nenhuma delas passa por $(0,1)$?`,
          hint: r`É separável.`,
          steps: [r`$\dfrac{dy}y=\dfrac{dx}x$: $\ln|y|=\ln|x|+c$, ou seja, $y=Cx$.`, r`Todas as retas $y=Cx$ passam por $(0,0)$; em $x=0$ a EDO nem está definida.`],
          answer: r`$y=Cx$; todas passam pela origem, nenhuma por $(0,1)$`,
        },
        {
          statement: r`Resolva $y'=e^{-y}$ com $y(0)=0$ e diga para quais $x$ a solução existe.`,
          hint: r`$e^y\,dy=dx$.`,
          steps: [r`$e^y=x+C$, e $y(0)=0$ dá $C=1$.`, r`$y=\ln(x+1)$, que existe para $x+1>0$.`],
          answer: r`$y=\ln(x+1)$, para $x>-1$`,
        },
      ],
    ],
  },

  "edos-de-1a-ordem-classicas": {
    after: [
      {
        id: "separaveis-passo",
        title: "Separáveis, passo a passo",
        blocks: [
          {
            type: "formula",
            title: "Roteiro",
            text: r`$$\frac{dy}{dx}=g(x)\,h(y)\ \Longrightarrow\ \int\frac{dy}{h(y)}=\int g(x)\,dx+C$$ 1) Ponha tudo com $y$ de um lado e tudo com $x$ do outro. 2) Integre os dois lados (uma constante só). 3) Isole $y$ se der. 4) Use a condição inicial.`,
          },
          {
            type: "example",
            statement: r`Resolva $y'=x\,y^2$ com $y(0)=1$.`,
            steps: [
              r`$\dfrac{dy}{y^2}=x\,dx$, então $-\dfrac1y=\dfrac{x^2}2+C$.`,
              r`$y(0)=1$: $-1=C$. Logo $\dfrac1y=1-\dfrac{x^2}2$.`,
            ],
            answer: r`$y=\dfrac{2}{2-x^2}$, que existe para $|x|<\sqrt2$`,
          },
          {
            type: "warning",
            text: r`Ao dividir por $h(y)$ você pode perder soluções: as raízes de $h$ são soluções constantes. Em $y'=xy^2$, $y=0$ também é solução e não aparece na fórmula.`,
          },
        ],
      },
      {
        id: "fator-integrante",
        title: "Por que o fator integrante funciona",
        blocks: [
          {
            type: "text",
            text: r`Na linear $y'+p(x)\,y=q(x)$, a ideia é multiplicar tudo por uma função $\mu(x)$ que transforma o lado esquerdo na derivada de um produto: $\mu y'+\mu p\,y=(\mu y)'$. Isso exige $\mu'=\mu p$, ou seja, $\mu=e^{\int p\,dx}$.`,
          },
          {
            type: "formula",
            title: "Linear de 1ª ordem",
            text: r`$$\mu=e^{\int p(x)\,dx},\qquad (\mu\,y)'=\mu\,q\qquad\Longrightarrow\qquad y=\frac{1}{\mu}\left(\int\mu\,q\,dx+C\right)$$`,
          },
          {
            type: "example",
            statement: r`Resolva $y'+2xy=x$ com $y(0)=1$.`,
            steps: [
              r`$p=2x$: $\mu=e^{x^2}$.`,
              r`$(e^{x^2}y)'=xe^{x^2}$, então $e^{x^2}y=\frac12e^{x^2}+C$ e $y=\frac12+Ce^{-x^2}$.`,
              r`$y(0)=\frac12+C=1$: $C=\frac12$.`,
            ],
            answer: r`$y=\dfrac12+\dfrac12e^{-x^2}$`,
          },
          {
            type: "warning",
            text: r`Antes de achar $\mu$, deixe o coeficiente de $y'$ igual a $1$. Em $xy'+2y=x^2$, divida por $x$ primeiro: $p=\frac2x$, não $2$.`,
          },
        ],
      },
    ],
    exercises: [
      [
        {
          statement: r`Resolva $y'=2xy$.`,
          hint: r`Separe: $\frac{dy}y=2x\,dx$.`,
          steps: [r`$\ln|y|=x^2+c$.`],
          answer: r`$y=Ce^{x^2}$`,
        },
        {
          statement: r`Resolva $y'+y=0$ com $y(0)=5$.`,
          hint: r`$y'=-y$.`,
          steps: [r`$y=Ce^{-x}$ e $C=5$.`],
          answer: r`$y=5e^{-x}$`,
        },
        {
          statement: r`Resolva $y'=\dfrac1y$ com $y(0)=2$.`,
          hint: r`$y\,dy=dx$.`,
          steps: [r`$\dfrac{y^2}2=x+C$ e $C=2$.`, r`$y^2=2x+4$; como $y(0)>0$, a raiz é positiva.`],
          answer: r`$y=\sqrt{2x+4}$`,
        },
        {
          statement: r`Qual é o fator integrante de $y'+\dfrac3x\,y=x$ ($x>0$)?`,
          hint: r`$\mu=e^{\int p\,dx}$.`,
          steps: [r`$\int\frac3x\,dx=3\ln x$, e $e^{3\ln x}=x^3$.`],
          answer: r`$\mu=x^3$`,
        },
      ],
      [
        {
          statement: r`Resolva $y'=e^{x-y}$ com $y(0)=0$.`,
          hint: r`$e^{x-y}=e^x\,e^{-y}$.`,
          steps: [r`$e^y\,dy=e^x\,dx$: $e^y=e^x+C$.`, r`$y(0)=0$: $1=1+C$, $C=0$.`],
          answer: r`$y=x$`,
        },
        {
          statement: r`Resolva $y'+\dfrac yx=3x$ com $y(1)=2$ ($x>0$).`,
          hint: r`$\mu=x$.`,
          steps: [r`$(xy)'=3x^2$: $xy=x^3+C$.`, r`$y(1)=1+C=2$: $C=1$.`],
          answer: r`$y=x^2+\dfrac1x$`,
        },
        {
          statement: r`Resolva $y'+y=e^{-x}$.`,
          hint: r`$\mu=e^x$.`,
          steps: [r`$(e^xy)'=1$: $e^xy=x+C$.`],
          answer: r`$y=(x+C)e^{-x}$`,
          takeaway: r`Quando o lado direito é solução da homogênea, aparece o fator $x$.`,
        },
      ],
      [
        {
          statement: r`Resolva $y'=xy^2$ com $y(0)=1$ e diga até onde a solução existe.`,
          hint: r`$\frac{dy}{y^2}=x\,dx$.`,
          steps: [r`$-\frac1y=\frac{x^2}2-1$.`, r`$y=\dfrac2{2-x^2}$, que explode em $x=\pm\sqrt2$.`],
          answer: r`$y=\dfrac2{2-x^2}$, para $|x|<\sqrt2$`,
        },
        {
          statement: r`Resolva $y'+2xy=x$ com $y(0)=1$.`,
          hint: r`$\mu=e^{x^2}$.`,
          steps: [r`$e^{x^2}y=\frac12e^{x^2}+C$.`, r`$y=\frac12+Ce^{-x^2}$ e $C=\frac12$.`],
          answer: r`$y=\dfrac{1+e^{-x^2}}2$`,
        },
        {
          statement: r`Resolva $(1+x^2)\,y'=1+y^2$ com $y(0)=1$.`,
          hint: r`$\dfrac{dy}{1+y^2}=\dfrac{dx}{1+x^2}$.`,
          steps: [
            r`$\arctg y=\arctg x+C$, e $y(0)=1$ dá $C=\frac\pi4$.`,
            r`$y=\tg\left(\arctg x+\frac\pi4\right)=\dfrac{x+1}{1-x}$ (tangente da soma).`,
          ],
          answer: r`$y=\dfrac{1+x}{1-x}$, para $x<1$`,
        },
      ],
      [
        {
          statement: r`Resolva $y'-y\tg x=\sec x$ com $y(0)=1$, para $|x|<\frac\pi2$.`,
          hint: r`$\mu=e^{-\int\tg x\,dx}=\cos x$.`,
          steps: [r`$(y\cos x)'=\sec x\cos x=1$: $y\cos x=x+C$.`, r`$y(0)=1$: $C=1$.`],
          answer: r`$y=(x+1)\sec x$`,
        },
        {
          statement: r`Resolva $y'=\dfrac{2x+1}{2y}$ com $y(0)=-1$.`,
          hint: r`$2y\,dy=(2x+1)\,dx$. Cuidado com o sinal da raiz.`,
          steps: [r`$y^2=x^2+x+C$ e $C=1$.`, r`Como $y(0)=-1<0$, fica a raiz negativa.`],
          answer: r`$y=-\sqrt{x^2+x+1}$`,
          pitfalls: [r`Escolher a raiz positiva por hábito: a condição inicial decide o sinal.`],
        },
        {
          statement: r`Resolva $xy'-y=x^2\cos x$ para $x>0$.`,
          hint: r`Divida por $x$; depois $\mu=\frac1x$.`,
          steps: [r`$y'-\frac yx=x\cos x$ e $\mu=\frac1x$.`, r`$\left(\frac yx\right)'=\cos x$: $\frac yx=\sen x+C$.`],
          answer: r`$y=x(\sen x+C)$`,
        },
        {
          statement: r`Resolva $y'+ay=b$ ($a\neq0$ e $b$ constantes). Para onde vai $y$ quando $x\to\infty$, se $a>0$?`,
          hint: r`O equilíbrio é $y=\frac ba$.`,
          steps: [r`$(e^{ax}y)'=be^{ax}$: $y=\dfrac ba+Ce^{-ax}$.`, r`Com $a>0$, $e^{-ax}\to0$.`],
          answer: r`$y=\dfrac ba+Ce^{-ax}$, tendendo a $\dfrac ba$`,
          takeaway: r`Em $y'+ay=b$ a resposta é sempre equilíbrio mais exponencial; basta achar o equilíbrio e a constante.`,
        },
      ],
    ],
  },

  "modelagens-de-edo-de-1a-ordem": {
    after: [
      {
        id: "roteiro-modelagem",
        title: "Um roteiro para modelar",
        blocks: [
          {
            type: "list",
            items: [
              r`**Nomeie** a quantidade que muda e a variável de tempo: $Q(t)$, $T(t)$, $P(t)$.`,
              r`**Escreva a taxa**: $\frac{dQ}{dt}=(\text{o que entra})-(\text{o que sai})$. "Proporcional a" vira $k\times$.`,
              r`**Confira as unidades**: os dois lados da EDO precisam ter a mesma unidade (kg/min, °C/min...).`,
              r`**Resolva** e use os dados (condição inicial e uma medida extra) para achar as constantes.`,
              r`**Interprete**: equilíbrio, para onde a solução vai, quando ela atinge um valor.`,
            ],
          },
          {
            type: "example",
            statement: r`Um lago tem $300$ peixes, que se reproduzem à taxa de $50\%$ ao ano, mas $100$ peixes por ano são pescados. Ache $P(t)$ e diga o que muda se começar com $150$ peixes.`,
            steps: [
              r`$P'=0{,}5P-100$. O equilíbrio é $P=200$, e $P=200+Ce^{0{,}5t}$.`,
              r`Com $P(0)=300$: $C=100$, e a população cresce sem parar.`,
              r`Com $P(0)=150$: $C=-50$, e $P=0$ quando $e^{0{,}5t}=4$, ou seja, $t=2\ln4\approx2{,}8$ anos.`,
            ],
            answer: r`$P=200+100e^{0{,}5t}$; começando com $150$, a população se extingue em $\approx2{,}8$ anos`,
          },
          {
            type: "warning",
            text: r`O equilíbrio $P=200$ é **instável**: acima dele a população dispara, abaixo ela some. Sempre olhe o sinal de $P'$ dos dois lados do equilíbrio.`,
          },
        ],
      },
    ],
    exercises: [
      [
        {
          statement: r`Uma substância decai à taxa de $5\%$ da quantidade por ano. Escreva a EDO.`,
          hint: r`"Decai" dá sinal negativo.`,
          steps: [r`A taxa é $-0{,}05$ vezes a quantidade.`],
          answer: r`$Q'=-0{,}05\,Q$`,
        },
        {
          statement: r`Na logística $P'=0{,}3P\left(1-\frac{P}{500}\right)$, qual é a capacidade de suporte e qual é a taxa de crescimento para $P$ pequeno?`,
          hint: r`Compare com $P'=kP\left(1-\frac PK\right)$.`,
          steps: [r`$K=500$ e $k=0{,}3$; com $P$ pequeno, $P'\approx0{,}3P$.`],
          answer: r`$K=500$; taxa $0{,}3$ ($30\%$)`,
        },
      ],
      [
        {
          statement: r`Um isótopo perde $20\%$ da massa em $10$ dias. Qual é a meia-vida?`,
          hint: r`$e^{-10k}=0{,}8$ e a meia-vida é $\frac{\ln2}k$.`,
          steps: [r`$k=\dfrac{\ln1{,}25}{10}\approx0{,}0223$ por dia.`, r`$T=\dfrac{\ln2}{k}\approx\dfrac{0{,}693}{0{,}0223}$.`],
          answer: r`$\approx31$ dias`,
        },
        {
          statement: r`Um tanque de $200$ L começa com água pura. Entra salmoura com $0{,}5$ kg/L a $4$ L/min e sai mistura a $4$ L/min. Ache $Q(t)$.`,
          hint: r`$Q'=0{,}5\cdot4-\frac{Q}{200}\cdot4$.`,
          steps: [r`$Q'=2-\frac Q{50}$, equilíbrio $100$.`, r`$Q=100+Ce^{-t/50}$ e $Q(0)=0$: $C=-100$.`],
          answer: r`$Q=100\left(1-e^{-t/50}\right)$ kg`,
        },
      ],
      [
        {
          statement: r`Uma população obedece $P'=0{,}5P-100$ com $P(0)=300$. Ache $P(t)$. O que acontece se $P(0)=150$?`,
          hint: r`O equilíbrio é $200$.`,
          steps: [r`$P=200+Ce^{0{,}5t}$; $P(0)=300$ dá $C=100$.`, r`Com $150$: $P=200-50e^{0{,}5t}$, que zera em $t=2\ln4$.`],
          answer: r`$P=200+100e^{0{,}5t}$; com $150$, extinção em $t=4\ln2\approx2{,}8$`,
        },
        {
          statement: r`Uma peça a $100^\circ$C vai para um freezer a $-10^\circ$C e está a $50^\circ$C após $5$ min. Quando chega a $0^\circ$C?`,
          hint: r`$T=-10+110e^{-kt}$.`,
          steps: [r`$50=-10+110e^{-5k}$: $e^{-5k}=\frac6{11}$.`, r`$0=-10+110e^{-kt}$: $e^{-kt}=\frac1{11}$, então $t=\dfrac{5\ln11}{\ln(11/6)}$.`],
          answer: r`$\approx19{,}8$ min`,
        },
      ],
      [
        {
          statement: r`Uma população de peixes segue $P'=P\left(1-\frac P{100}\right)-21$ (logística com pesca constante). Ache os equilíbrios e diga quais são estáveis.`,
          hint: r`$P-\frac{P^2}{100}-21=0$ e estude o sinal da derivada de $f(P)$.`,
          steps: [
            r`$P^2-100P+2100=0$: $P=30$ ou $P=70$.`,
            r`$f'(P)=1-\frac P{50}$: $f'(70)<0$ (estável) e $f'(30)>0$ (instável).`,
          ],
          answer: r`$P=70$ estável e $P=30$ instável; abaixo de $30$ a população se extingue`,
        },
        {
          statement: r`Um paraquedista de $80$ kg cai com resistência do ar $0{,}32\,v^2$ (N). Com $g=10$ m/s², qual é a velocidade terminal?`,
          hint: r`Terminal: $v'=0$, peso igual à resistência.`,
          steps: [r`$80v'=800-0{,}32v^2$; terminal quando $0{,}32v^2=800$.`, r`$v^2=2500$.`],
          answer: r`$50$ m/s`,
        },
      ],
    ],
  },

  "outras-edos-de-1a-ordem": {
    after: [
      {
        id: "fator-integrante-exatas",
        title: "Quando não é exata: fator integrante",
        blocks: [
          {
            type: "text",
            text: r`Se $M\,dx+N\,dy=0$ não é exata ($M_y\neq N_x$), às vezes dá para torná-la exata multiplicando por um fator $\mu$ que depende só de $x$ ou só de $y$.`,
          },
          {
            type: "formula",
            title: "Fator integrante",
            text: r`Se $\dfrac{M_y-N_x}{N}$ depende só de $x$: $\mu(x)=e^{\int\frac{M_y-N_x}{N}dx}$. Se $\dfrac{N_x-M_y}{M}$ depende só de $y$: $\mu(y)=e^{\int\frac{N_x-M_y}{M}dy}$.`,
          },
          {
            type: "example",
            statement: r`Resolva $(3xy+y^2)\,dx+(x^2+xy)\,dy=0$.`,
            steps: [
              r`$M_y=3x+2y$ e $N_x=2x+y$: não é exata.`,
              r`$\dfrac{M_y-N_x}{N}=\dfrac{x+y}{x(x+y)}=\dfrac1x$: $\mu=x$.`,
              r`Multiplicando: $(3x^2y+xy^2)\,dx+(x^3+x^2y)\,dy=0$, agora exata, com $F=x^3y+\frac{x^2y^2}2$.`,
            ],
            answer: r`$x^3y+\dfrac{x^2y^2}2=C$`,
          },
        ],
      },
      {
        id: "qual-metodo",
        title: "Qual método usar?",
        blocks: [
          {
            type: "list",
            items: [
              r`Dá para separar $x$ e $y$? **Separável.**`,
              r`É $y'+p(x)y=q(x)$? **Linear**, fator integrante.`,
              r`É $y'+p(x)y=q(x)\,y^n$? **Bernoulli**: $v=y^{1-n}$ vira linear.`,
              r`$y'$ depende só de $\frac yx$? **Homogênea**: $y=vx$ vira separável.`,
              r`Na forma $M\,dx+N\,dy=0$ com $M_y=N_x$? **Exata**: ache $F$ com $F_x=M$, $F_y=N$.`,
              r`$y'=f(ax+by+c)$? Substitua $u=ax+by+c$.`,
            ],
          },
        ],
      },
    ],
    exercises: [
      [
        {
          statement: r`$(2xy)\,dx+(x^2+1)\,dy=0$ é exata? Resolva.`,
          hint: r`$M_y=2x$, $N_x=2x$.`,
          steps: [r`É exata. $F=x^2y+g(y)$ e $F_y=x^2+g'=x^2+1$: $g=y$.`, r`$x^2y+y=C$.`],
          answer: r`$y=\dfrac{C}{x^2+1}$`,
        },
        {
          statement: r`Que substituição transforma a Bernoulli $y'+P(x)\,y=Q(x)\,y^n$ numa EDO linear?`,
          hint: r`Uma potência de $y$.`,
          steps: [r`Com $v=y^{1-n}$, $v'=(1-n)y^{-n}y'$ e a equação vira $v'+(1-n)Pv=(1-n)Q$.`],
          answer: r`$v=y^{1-n}$`,
        },
      ],
      [
        {
          statement: r`Resolva $(2x+y)\,dx+(x+2y)\,dy=0$.`,
          hint: r`$M_y=1=N_x$.`,
          steps: [r`$F=x^2+xy+g(y)$ e $F_y=x+g'=x+2y$: $g=y^2$.`],
          answer: r`$x^2+xy+y^2=C$`,
        },
        {
          statement: r`Resolva a homogênea $y'=\dfrac{y^2+xy}{x^2}$.`,
          hint: r`$y=vx$, $y'=v+xv'$.`,
          steps: [r`$v+xv'=v^2+v$: $xv'=v^2$.`, r`$-\frac1v=\ln|x|+C$, então $v=-\dfrac1{\ln|x|+C}$.`],
          answer: r`$y=-\dfrac{x}{\ln|x|+C}$`,
        },
      ],
      [
        {
          statement: r`Ache um fator integrante e resolva $(3xy+y^2)\,dx+(x^2+xy)\,dy=0$.`,
          hint: r`$\frac{M_y-N_x}{N}=\frac1x$.`,
          steps: [r`$\mu=x$ e a equação fica exata.`, r`$F=x^3y+\frac{x^2y^2}2$.`],
          answer: r`$x^3y+\dfrac{x^2y^2}{2}=C$`,
        },
        {
          statement: r`Resolva a Bernoulli $y'-y=e^x\,y^2$.`,
          hint: r`$v=y^{-1}$.`,
          steps: [
            r`Dividindo por $y^2$: $y^{-2}y'-y^{-1}=e^x$. Com $v=y^{-1}$, $v'=-y^{-2}y'$: $-v'-v=e^x$.`,
            r`$v'+v=-e^x$: $(e^xv)'=-e^{2x}$, então $v=-\frac{e^x}2+Ce^{-x}$.`,
          ],
          answer: r`$y=\dfrac{1}{Ce^{-x}-\frac{e^x}2}$`,
        },
      ],
      [
        {
          statement: r`Resolva $y'=(x+y+1)^2$.`,
          hint: r`$u=x+y+1$ dá $u'=1+y'$.`,
          steps: [r`$u'=1+u^2$: $\arctg u=x+C$.`, r`$u=\tg(x+C)$.`],
          answer: r`$y=\tg(x+C)-x-1$`,
        },
        {
          statement: r`Resolva $y'=\dfrac{x-y+1}{x-y+3}$.`,
          hint: r`$u=x-y$, então $y'=1-u'$.`,
          steps: [r`$1-u'=\dfrac{u+1}{u+3}$: $u'=\dfrac{2}{u+3}$.`, r`$(u+3)\,du=2\,dx$: $\frac{u^2}2+3u=2x+C$.`],
          answer: r`$\dfrac{(x-y)^2}2+3(x-y)=2x+C$`,
        },
      ],
    ],
  },

  "aplicacao-de-edos-de-1a-ordem": {
    after: [
      {
        id: "mais-aplicacoes",
        title: "Queda com resistência e esvaziamento de tanques",
        blocks: [
          {
            type: "formula",
            title: "Queda com resistência proporcional à velocidade",
            text: r`$$m\,v'=mg-c\,v\quad\Longrightarrow\quad v=\frac{mg}{c}\left(1-e^{-ct/m}\right)$$ A velocidade terminal é $v_T=\frac{mg}{c}$.`,
          },
          {
            type: "formula",
            title: "Lei de Torricelli",
            text: r`Um tanque que esvazia por um furo no fundo obedece $h'=-k\sqrt h$. Separando: $2\sqrt h=-kt+2\sqrt{h_0}$, e ele esvazia em $t=\frac{2\sqrt{h_0}}k$.`,
          },
          {
            type: "example",
            statement: r`Um corpo de $10$ kg cai do repouso com resistência $2v$ (N), com $g=10$ m/s². Ache $v(t)$.`,
            steps: [r`$10v'=100-2v$: $v'=10-0{,}2v$, equilíbrio $50$.`, r`$v=50+Ce^{-0{,}2t}$ e $v(0)=0$: $C=-50$.`],
            answer: r`$v=50\left(1-e^{-0{,}2t}\right)$ m/s; terminal $50$ m/s`,
          },
        ],
      },
    ],
    exercises: [
      [
        {
          statement: r`Um circuito RC sem fonte tem $R=2\ \Omega$, $C=0{,}5$ F e $q(0)=4$ C. Ache $q(t)$.`,
          hint: r`$Rq'+\frac qC=0$.`,
          steps: [r`$2q'+2q=0$: $q'=-q$.`],
          answer: r`$q=4e^{-t}$ C`,
        },
        {
          statement: r`Ache as trajetórias ortogonais das parábolas $y=cx^2$.`,
          hint: r`A família satisfaz $y'=\frac{2y}x$; troque por $-\frac{x}{2y}$.`,
          steps: [r`$y'=-\dfrac{x}{2y}$: $2y\,dy=-x\,dx$.`, r`$y^2=-\frac{x^2}2+K$.`],
          answer: r`Elipses $\dfrac{x^2}2+y^2=K$`,
        },
      ],
      [
        {
          statement: r`Num circuito RL com $E=10$ V, $R=5\ \Omega$, $L=1$ H e $i(0)=0$, em quanto tempo a corrente atinge $90\%$ do valor de regime?`,
          hint: r`$i=2\left(1-e^{-5t}\right)$.`,
          steps: [r`$1-e^{-5t}=0{,}9$: $e^{-5t}=0{,}1$.`],
          answer: r`$t=\dfrac{\ln10}5\approx0{,}46$ s`,
        },
        {
          statement: r`Em quanto tempo um capital dobra a $8\%$ ao ano com juros contínuos?`,
          hint: r`$e^{0{,}08t}=2$.`,
          steps: [r`$t=\dfrac{\ln2}{0{,}08}$.`],
          answer: r`$\approx8{,}7$ anos`,
        },
      ],
      [
        {
          statement: r`Um corpo de $10$ kg cai do repouso com resistência $2v$ (N), $g=10$ m/s². Ache $v(t)$ e a velocidade terminal.`,
          hint: r`$v'=10-0{,}2v$.`,
          steps: [r`$v=50+Ce^{-0{,}2t}$ e $C=-50$.`],
          answer: r`$v=50(1-e^{-0{,}2t})$; terminal $50$ m/s`,
        },
        {
          statement: r`Ache as trajetórias ortogonais das curvas $y=ce^x$.`,
          hint: r`A família satisfaz $y'=y$.`,
          steps: [r`Ortogonais: $y'=-\frac1y$, então $y\,dy=-dx$.`],
          answer: r`Parábolas $y^2=-2x+K$`,
        },
      ],
      [
        {
          statement: r`Um tanque esvazia segundo $h'=-0{,}1\sqrt h$ (h em metros, t em minutos), com $h(0)=9$. Quando ele esvazia?`,
          hint: r`$\frac{dh}{\sqrt h}=-0{,}1\,dt$.`,
          steps: [r`$2\sqrt h=-0{,}1t+6$.`, r`$h=0$ quando $0{,}1t=6$.`],
          answer: r`$t=60$ min`,
        },
        {
          statement: r`Um lago de $10^6$ m³, inicialmente limpo, recebe $1000$ m³/dia de água com $0{,}01$ kg/m³ de poluente, e sai a mesma vazão. Em quanto tempo a quantidade de poluente chega à metade do valor de equilíbrio?`,
          hint: r`$Q'=10-\frac{Q}{1000}$, equilíbrio $10\,000$ kg.`,
          steps: [r`$Q=10\,000\left(1-e^{-t/1000}\right)$.`, r`Metade: $e^{-t/1000}=\frac12$.`],
          answer: r`$t=1000\ln2\approx693$ dias`,
        },
      ],
    ],
  },
};
