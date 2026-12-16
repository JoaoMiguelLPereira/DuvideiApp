import type { Reforco } from "./types";

const r = String.raw;

/** Cálculo 1: derivadas, aplicações de derivadas e primitivas. */
export const CALCULO_1_DERIVADAS: Record<string, Reforco> = {
  "introducao-as-derivadas": {
    after: [
      {
        id: "interpretacoes",
        title: "O que a derivada mede",
        blocks: [
          {
            type: "text",
            text: r`A mesma conta, $f'(a)=\lim_{h\to0}\frac{f(a+h)-f(a)}{h}$, tem várias leituras. No gráfico, é a **inclinação da reta tangente** em $x=a$. Em física, se $s(t)$ é posição, $s'(t)$ é a **velocidade instantânea**. Em geral, é a **taxa de variação** de $f$ em relação a $x$: quanto $f$ muda por unidade de $x$, naquele instante.`,
          },
          {
            type: "list",
            items: [
              r`Notações: $f'(x)$, $\dfrac{dy}{dx}$, $\dfrac{df}{dx}$, $Df(x)$, $\dot y$ (derivada no tempo).`,
              r`$f'(a)>0$: $f$ está crescendo em $a$. $f'(a)<0$: decrescendo. $f'(a)=0$: tangente horizontal.`,
              r`Aproximação: perto de $a$, $f(a+h)\approx f(a)+f'(a)\,h$.`,
            ],
          },
          {
            type: "example",
            statement: r`Use a definição para derivar $f(x)=x^3$.`,
            steps: [
              r`$(x+h)^3-x^3=3x^2h+3xh^2+h^3$.`,
              r`Dividindo por $h$: $3x^2+3xh+h^2\to3x^2$.`,
            ],
            answer: r`$f'(x)=3x^2$`,
          },
        ],
      },
      {
        id: "derivavel-continua",
        title: "Derivável implica contínua",
        blocks: [
          {
            type: "text",
            text: r`Se $f$ é derivável em $a$, então é contínua em $a$. A volta é falsa: $|x|$ é contínua em $0$, mas tem uma quina lá e não é derivável. Também não é derivável onde a tangente fica vertical, como $\sqrt[3]x$ em $0$.`,
          },
          {
            type: "warning",
            text: r`Pela definição, sempre aparece $\frac00$ quando $h\to0$. O trabalho é simplificar a fração (expandir, fatorar ou racionalizar) até poder cortar o $h$.`,
          },
        ],
      },
    ],
    exercises: [
      [
        {
          statement: r`Use a definição para derivar $f(x)=3x+2$.`,
          hint: r`$f(x+h)-f(x)=3h$.`,
          steps: [r`$\dfrac{3h}{h}=3$.`],
          answer: r`$f'(x)=3$`,
        },
        {
          statement: r`Use a definição para calcular $f'(3)$ com $f(x)=x^2$.`,
          hint: r`$\frac{(3+h)^2-9}{h}$.`,
          steps: [r`$\dfrac{6h+h^2}{h}=6+h\to6$.`],
          answer: r`$f'(3)=6$`,
        },
        {
          statement: r`Uma partícula tem posição $s(t)=t^2$ (m). Qual é a velocidade em $t=2$ s?`,
          hint: r`Velocidade é a derivada da posição.`,
          steps: [r`$s'(t)=2t$.`],
          answer: r`$4$ m/s`,
        },
        {
          statement: r`Se $f(2)=5$ e $f'(2)=3$, estime $f(2{,}1)$.`,
          hint: r`$f(a+h)\approx f(a)+f'(a)h$.`,
          steps: [r`$5+3\cdot0{,}1$.`],
          answer: r`$\approx5{,}3$`,
        },
      ],
      [
        {
          statement: r`Use a definição para derivar $f(x)=\dfrac1x$.`,
          hint: r`$\frac1{x+h}-\frac1x=\frac{-h}{x(x+h)}$.`,
          steps: [r`$\dfrac{-1}{x(x+h)}\to-\dfrac1{x^2}$.`],
          answer: r`$f'(x)=-\dfrac1{x^2}$`,
        },
        {
          statement: r`Use a definição para derivar $f(x)=x^3$.`,
          hint: r`Expanda $(x+h)^3$.`,
          steps: [r`$\dfrac{3x^2h+3xh^2+h^3}{h}\to3x^2$.`],
          answer: r`$f'(x)=3x^2$`,
        },
        {
          statement: r`Use a definição para derivar $f(x)=\sqrt{x+1}$.`,
          hint: r`Multiplique pelo conjugado.`,
          steps: [r`$\dfrac{(x+h+1)-(x+1)}{h\left(\sqrt{x+h+1}+\sqrt{x+1}\right)}\to\dfrac{1}{2\sqrt{x+1}}$.`],
          answer: r`$f'(x)=\dfrac1{2\sqrt{x+1}}$`,
        },
        {
          statement: r`Para $f(x)=x^2-4x$, calcule $f'(1)$ e diga se $f$ cresce ou decresce em $x=1$.`,
          hint: r`$f'(x)=2x-4$.`,
          steps: [r`$f'(1)=-2<0$.`],
          answer: r`$f'(1)=-2$: decresce`,
        },
      ],
      [
        {
          statement: r`Use a definição para derivar $f(x)=\dfrac1{x+1}$.`,
          hint: r`Junte as frações.`,
          steps: [r`$\dfrac{\frac1{x+h+1}-\frac1{x+1}}{h}=\dfrac{-1}{(x+h+1)(x+1)}$.`],
          answer: r`$f'(x)=-\dfrac{1}{(x+1)^2}$`,
        },
        {
          statement: r`Ache a reta tangente a $f(x)=x^2+1$ em $x=1$, calculando $f'(1)$ pela definição.`,
          hint: r`$f'(1)=\lim\frac{(1+h)^2-1}{h}$.`,
          steps: [r`$f'(1)=2$ e $f(1)=2$: $y-2=2(x-1)$.`],
          answer: r`$y=2x$`,
        },
        {
          statement: r`O limite $\displaystyle\lim_{h\to0}\frac{(3+h)^2-9}{h}$ é a derivada de que função, em que ponto? Quanto vale?`,
          hint: r`Compare com $\frac{f(a+h)-f(a)}h$.`,
          steps: [r`$f(x)=x^2$ e $a=3$; $f'(3)=6$.`],
          answer: r`$f(x)=x^2$ em $a=3$; vale $6$`,
        },
        {
          statement: r`O limite $\displaystyle\lim_{h\to0}\frac{e^h-1}{h}$ é a derivada de que função, em que ponto?`,
          hint: r`$e^0=1$.`,
          steps: [r`$f(x)=e^x$, $a=0$; $f'(0)=e^0=1$.`],
          answer: r`De $e^x$ em $0$; vale $1$`,
        },
      ],
      [
        {
          statement: r`$f(x)=\sqrt x$ é derivável em $x=0$?`,
          hint: r`Só há o lado direito: $\frac{\sqrt h}{h}=\frac1{\sqrt h}$.`,
          steps: [r`$\frac1{\sqrt h}\to+\infty$: tangente vertical.`],
          answer: r`Não`,
        },
        {
          statement: r`Calcule $\displaystyle\lim_{h\to0}\frac{\sen\left(\frac\pi2+h\right)-1}{h}$ reconhecendo uma derivada.`,
          hint: r`É $(\sen x)'$ em $\frac\pi2$.`,
          steps: [r`$\cos\frac\pi2=0$.`],
          answer: r`$0$`,
        },
        {
          statement: r`Use a definição para derivar $f(x)=ax^2+bx+c$.`,
          hint: r`$f(x+h)-f(x)=2axh+ah^2+bh$.`,
          steps: [r`Dividindo por $h$: $2ax+ah+b\to2ax+b$.`],
          answer: r`$f'(x)=2ax+b$`,
        },
        {
          statement: r`$f(x)=\sqrt[3]{x}$ é derivável em $x=0$?`,
          hint: r`$\frac{\sqrt[3]h}{h}=h^{-2/3}$.`,
          steps: [r`$h^{-2/3}\to+\infty$.`],
          answer: r`Não: tangente vertical em $0$`,
        },
      ],
    ],
  },

  "derivadas-de-funcoes": {
    after: [
      {
        id: "produto-quociente-exemplos",
        title: "Produto e quociente, com exemplos",
        blocks: [
          {
            type: "formula",
            title: "As duas regras",
            text: r`$$(fg)'=f'g+fg',\qquad\left(\frac fg\right)'=\frac{f'g-fg'}{g^2}$$ No quociente, a ordem importa: "derivada de cima vezes a de baixo, **menos** a de cima vezes a derivada de baixo".`,
          },
          {
            type: "example",
            statement: r`Derive $f(x)=\dfrac{x^2+1}{x-1}$.`,
            steps: [
              r`$f'=\dfrac{2x(x-1)-(x^2+1)\cdot1}{(x-1)^2}$.`,
              r`Numerador: $2x^2-2x-x^2-1=x^2-2x-1$.`,
            ],
            answer: r`$f'(x)=\dfrac{x^2-2x-1}{(x-1)^2}$`,
          },
          {
            type: "warning",
            text: r`$(fg)'\neq f'g'$. E antes de aplicar o quociente, veja se dá para simplificar: $\frac{x^3+x}{x}=x^2+1$ deriva muito mais fácil.`,
          },
        ],
      },
      {
        id: "derivadas-superiores",
        title: "Derivadas de ordem superior",
        blocks: [
          {
            type: "text",
            text: r`Derivando $f'$ obtemos $f''$, e assim por diante: $f'''$, $f^{(4)}$, ..., $f^{(n)}$. Se $s(t)$ é posição, $s''(t)$ é a aceleração. Às vezes aparece um padrão que dá a fórmula da derivada $n$-ésima.`,
          },
          {
            type: "example",
            statement: r`Ache $f^{(n)}(x)$ para $f(x)=\dfrac1x$.`,
            steps: [r`$f'=-x^{-2}$, $f''=2x^{-3}$, $f'''=-6x^{-4}$, $f^{(4)}=24x^{-5}$.`, r`O sinal alterna e os coeficientes são fatoriais.`],
            answer: r`$f^{(n)}(x)=\dfrac{(-1)^n\,n!}{x^{n+1}}$`,
          },
        ],
      },
    ],
    exercises: [
      [],
      [
        {
          statement: r`Derive $f(x)=x^3\ln x$.`,
          hint: r`Regra do produto.`,
          steps: [r`$3x^2\ln x+x^3\cdot\frac1x$.`],
          answer: r`$f'(x)=3x^2\ln x+x^2$`,
        },
        {
          statement: r`Derive $f(x)=\dfrac{x^2+1}{x-1}$.`,
          hint: r`Regra do quociente.`,
          steps: [r`$\dfrac{2x(x-1)-(x^2+1)}{(x-1)^2}$.`],
          answer: r`$f'(x)=\dfrac{x^2-2x-1}{(x-1)^2}$`,
        },
        {
          statement: r`Derive $f(x)=e^x\sen x$.`,
          hint: r`Produto.`,
          steps: [r`$e^x\sen x+e^x\cos x$.`],
          answer: r`$f'(x)=e^x(\sen x+\cos x)$`,
        },
        {
          statement: r`Derive $\tg x=\dfrac{\sen x}{\cos x}$ pela regra do quociente.`,
          hint: r`Use $\sen^2x+\cos^2x=1$.`,
          steps: [r`$\dfrac{\cos x\cos x-\sen x(-\sen x)}{\cos^2x}=\dfrac{1}{\cos^2x}$.`],
          answer: r`$(\tg x)'=\sec^2x$`,
        },
      ],
      [
        {
          statement: r`Calcule $f''(x)$ para $f(x)=x^4-2x^3$.`,
          hint: r`Derive duas vezes.`,
          steps: [r`$f'=4x^3-6x^2$.`],
          answer: r`$f''(x)=12x^2-12x$`,
        },
        {
          statement: r`Derive $f(x)=\sec x$.`,
          hint: r`$\sec x=\frac1{\cos x}$.`,
          steps: [r`$\dfrac{0\cdot\cos x-1\cdot(-\sen x)}{\cos^2x}=\dfrac{\sen x}{\cos^2x}$.`],
          answer: r`$(\sec x)'=\sec x\,\tg x$`,
        },
        {
          statement: r`Derive $f(x)=\dfrac{xe^x}{x+1}$.`,
          hint: r`Quociente, com produto em cima.`,
          steps: [r`$\dfrac{(e^x+xe^x)(x+1)-xe^x}{(x+1)^2}=\dfrac{e^x(x^2+x+1)}{(x+1)^2}$.`],
          answer: r`$f'(x)=\dfrac{e^x(x^2+x+1)}{(x+1)^2}$`,
        },
        {
          statement: r`Derive $f(x)=\sqrt x\,(x^2+1)$.`,
          hint: r`Distribua: $x^{5/2}+x^{1/2}$.`,
          steps: [r`$\frac52x^{3/2}+\frac12x^{-1/2}$.`],
          answer: r`$f'(x)=\dfrac52x\sqrt x+\dfrac{1}{2\sqrt x}$`,
        },
        {
          statement: r`Derive $f(x)=\dfrac{\ln x}{x^2}$.`,
          hint: r`Quociente.`,
          steps: [r`$\dfrac{\frac1x\cdot x^2-\ln x\cdot2x}{x^4}=\dfrac{x-2x\ln x}{x^4}$.`],
          answer: r`$f'(x)=\dfrac{1-2\ln x}{x^3}$`,
        },
      ],
      [
        {
          statement: r`Ache a derivada $n$-ésima de $f(x)=e^{2x}$.`,
          hint: r`Cada derivada multiplica por $2$.`,
          steps: [r`$f'=2e^{2x}$, $f''=4e^{2x}$, ...`],
          answer: r`$f^{(n)}(x)=2^ne^{2x}$`,
        },
        {
          statement: r`Ache a derivada $n$-ésima de $f(x)=\dfrac1x$.`,
          hint: r`Calcule as quatro primeiras e veja o padrão.`,
          steps: [r`$-x^{-2}$, $2x^{-3}$, $-6x^{-4}$, $24x^{-5}$.`],
          answer: r`$f^{(n)}(x)=\dfrac{(-1)^nn!}{x^{n+1}}$`,
        },
        {
          statement: r`Quanto vale a derivada de ordem $100$ de $\sen x$?`,
          hint: r`As derivadas de $\sen x$ se repetem a cada $4$.`,
          steps: [r`$\sen\to\cos\to-\sen\to-\cos\to\sen$; $100$ é múltiplo de $4$.`],
          answer: r`$\sen x$`,
        },
        {
          statement: r`Ache $a$ e $b$ para que $f(x)=ax^2+bx$ tenha $f(1)=5$ e $f'(1)=8$.`,
          hint: r`$f'(x)=2ax+b$.`,
          steps: [r`$a+b=5$ e $2a+b=8$.`],
          answer: r`$a=3$ e $b=2$`,
        },
        {
          statement: r`Em que pontos a tangente a $y=x^3-3x^2$ é horizontal?`,
          hint: r`$y'=0$.`,
          steps: [r`$3x^2-6x=3x(x-2)=0$.`],
          answer: r`Em $x=0$ e $x=2$, nos pontos $(0,0)$ e $(2,-4)$`,
        },
      ],
    ],
  },

  "tecnicas-de-derivacao": {
    after: [
      {
        id: "cadeia-em-camadas",
        title: "A regra da cadeia em camadas",
        blocks: [
          {
            type: "formula",
            title: "Regra da cadeia",
            text: r`$$\big(f(g(x))\big)'=f'(g(x))\cdot g'(x)\qquad\text{ou}\qquad\frac{dy}{dx}=\frac{dy}{du}\cdot\frac{du}{dx}$$`,
          },
          {
            type: "text",
            text: r`Pense na função como cebola: derive a camada de fora mantendo o miolo intacto, multiplique pela derivada da camada seguinte, e assim até o centro.`,
          },
          {
            type: "example",
            statement: r`Derive $y=\sen^3(2x+1)$.`,
            steps: [
              r`Camadas: cubo → seno → $2x+1$.`,
              r`Cubo: $3\sen^2(2x+1)$. Seno: $\cos(2x+1)$. Miolo: $2$.`,
            ],
            answer: r`$y'=6\sen^2(2x+1)\cos(2x+1)$`,
          },
        ],
      },
      {
        id: "implicita-log-passo",
        title: "Implícita e logarítmica, passo a passo",
        blocks: [
          {
            type: "text",
            text: r`**Implícita**: derive os dois lados em $x$, lembrando que $y$ é função de $x$. Toda vez que derivar algo com $y$, aparece um fator $y'$ (regra da cadeia). No fim, isole $y'$.`,
          },
          {
            type: "example",
            statement: r`Ache $y'$ em $x^2+y^2=25$.`,
            steps: [r`$2x+2y\,y'=0$.`],
            answer: r`$y'=-\dfrac xy$`,
          },
          {
            type: "text",
            text: r`**Logarítmica**: para $y=f(x)^{g(x)}$, com variável na base e no expoente, aplique $\ln$ dos dois lados: $\ln y=g\ln f$. Derivando, $\frac{y'}y=g'\ln f+g\frac{f'}f$.`,
          },
          {
            type: "example",
            statement: r`Derive $y=x^x$ ($x>0$).`,
            steps: [r`$\ln y=x\ln x$.`, r`$\frac{y'}{y}=\ln x+1$.`],
            answer: r`$y'=x^x(\ln x+1)$`,
          },
          {
            type: "warning",
            text: r`$(x^x)'$ não é $x\cdot x^{x-1}$ (regra da potência) nem $x^x\ln x$ (regra da exponencial): as duas exigem que base ou expoente seja constante.`,
          },
        ],
      },
    ],
  },

  "derivadas-laterais-e-diferenciabilidade": {
    before: [
      {
        id: "laterais",
        title: "Derivadas laterais",
        blocks: [
          {
            type: "formula",
            title: "Definição",
            text: r`$$f'_-(a)=\lim_{h\to0^-}\frac{f(a+h)-f(a)}{h},\qquad f'_+(a)=\lim_{h\to0^+}\frac{f(a+h)-f(a)}{h}$$ $f$ é derivável em $a$ quando as duas existem e são **iguais**.`,
          },
          {
            type: "text",
            text: r`Em funções definidas por partes, o roteiro é: 1) confira se $f$ é **contínua** em $a$ (se não for, já não é derivável); 2) derive cada parte e calcule os laterais da derivada em $a$; 3) compare.`,
          },
          {
            type: "example",
            statement: r`$f(x)=x^2$ para $x\le1$ e $f(x)=2x-1$ para $x>1$ é derivável em $1$?`,
            steps: [
              r`Contínua: as duas partes valem $1$ em $x=1$.`,
              r`À esquerda, $(x^2)'=2x\to2$. À direita, $(2x-1)'=2$.`,
            ],
            answer: r`Sim, e $f'(1)=2$`,
          },
          {
            type: "plot",
            plot: {
              alt: "A função módulo de x forma um V com quina na origem: inclinação -1 à esquerda e +1 à direita.",
              caption: r`$|x|$: laterais $-1$ e $1$ em $0$. Contínua, mas não derivável.`,
              x: [-2, 2],
              y: [-0.5, 2],
              curves: [{ f: (x) => Math.abs(x), label: "|x|", color: 1 }],
            },
          },
        ],
      },
    ],
    after: [
      {
        id: "onde-falha",
        title: "Onde a derivada falha",
        blocks: [
          {
            type: "list",
            items: [
              r`**Quina**: laterais finitos e diferentes ($|x|$ em $0$).`,
              r`**Cúspide**: laterais $+\infty$ e $-\infty$ ($x^{2/3}$ em $0$).`,
              r`**Tangente vertical**: derivada infinita ($\sqrt[3]x$ em $0$).`,
              r`**Descontinuidade**: se $f$ não é contínua em $a$, não é derivável em $a$.`,
            ],
          },
          {
            type: "warning",
            text: r`Derivável implica contínua, mas contínua não implica derivável. Para provar que não é derivável basta um lateral diferente do outro; para provar que é, os dois precisam bater.`,
          },
        ],
      },
    ],
    exercises: [
      [
        {
          statement: r`Calcule as derivadas laterais de $f(x)=|x|$ em $x=0$.`,
          hint: r`$\frac{|h|}{h}$.`,
          steps: [r`Para $h>0$: $1$. Para $h<0$: $-1$.`],
          answer: r`$f'_+(0)=1$ e $f'_-(0)=-1$`,
        },
        {
          statement: r`$f(x)=|x|$ é contínua em $0$? É derivável?`,
          hint: r`Use as laterais do exercício anterior.`,
          steps: [r`$\lim|x|=0=f(0)$: contínua. Laterais diferentes: não derivável.`],
          answer: r`Contínua, mas não derivável`,
        },
        {
          statement: r`Uma função descontínua em $a$ pode ser derivável em $a$?`,
          hint: r`Derivável implica contínua.`,
          steps: [r`Pela contrapositiva, descontínua implica não derivável.`],
          answer: r`Não`,
        },
        {
          statement: r`$f(x)=x^2$ é derivável em $0$? Quanto vale $f'(0)$?`,
          hint: r`$\frac{h^2}h=h$.`,
          steps: [r`Os dois laterais valem $0$.`],
          answer: r`Sim, $f'(0)=0$`,
        },
        {
          statement: r`Que tipo de ponto $f(x)=x^{2/3}$ tem em $x=0$?`,
          hint: r`$\frac{h^{2/3}}h=h^{-1/3}$.`,
          steps: [r`$h^{-1/3}\to+\infty$ pela direita e $-\infty$ pela esquerda.`],
          answer: r`Cúspide: não é derivável`,
        },
      ],
      [
        {
          statement: r`$f(x)=x^2$ ($x\le1$) e $f(x)=2x-1$ ($x>1$) é derivável em $1$?`,
          hint: r`Contínua? Depois compare $2x$ e $2$.`,
          steps: [r`Contínua (ambas valem $1$); laterais $2$ e $2$.`],
          answer: r`Sim, $f'(1)=2$`,
        },
        {
          statement: r`$f(x)=x^2$ ($x\le1$) e $f(x)=x$ ($x>1$) é derivável em $1$?`,
          hint: r`Laterais das derivadas.`,
          steps: [r`Contínua; laterais $2$ e $1$.`],
          answer: r`Não: quina em $x=1$`,
        },
        {
          statement: r`$f(x)=|x^2-4|$ é derivável em $x=2$?`,
          hint: r`Perto de $2$, à esquerda $f=4-x^2$; à direita $f=x^2-4$.`,
          steps: [r`Laterais: $-2x\to-4$ e $2x\to4$.`],
          answer: r`Não (laterais $-4$ e $4$)`,
        },
        {
          statement: r`$f(x)=3x+1$ ($x<0$) e $f(x)=x^2+3x+1$ ($x\ge0$) é derivável em $0$?`,
          hint: r`Confira continuidade e laterais.`,
          steps: [r`Ambas valem $1$ em $0$; laterais $3$ e $2\cdot0+3=3$.`],
          answer: r`Sim, $f'(0)=3$`,
        },
      ],
      [
        {
          statement: r`Ache $a$ e $b$ para que $f(x)=ax+b$ ($x<2$) e $f(x)=x^2$ ($x\ge2$) seja derivável em $2$.`,
          hint: r`Continuidade e laterais iguais.`,
          steps: [r`Laterais: $a=2\cdot2=4$. Continuidade: $2a+b=4$, $b=-4$.`],
          answer: r`$a=4$ e $b=-4$`,
        },
        {
          statement: r`$f(x)=|\sen x|$ é derivável em $x=\pi$?`,
          hint: r`À esquerda de $\pi$, $\sen x>0$; à direita, $\sen x<0$.`,
          steps: [r`Esquerda: $(\sen x)'=\cos\pi=-1$. Direita: $(-\sen x)'=-\cos\pi=1$.`],
          answer: r`Não`,
        },
        {
          statement: r`$f(x)=x\,|x-2|$ é derivável em $x=2$?`,
          hint: r`Para $x\ge2$, $f=x^2-2x$; para $x<2$, $f=-x^2+2x$.`,
          steps: [r`Laterais: $2x-2\to2$ e $-2x+2\to-2$.`],
          answer: r`Não`,
        },
      ],
      [
        {
          statement: r`Ache $a$ e $b$ para que $f(x)=e^x$ ($x<0$) e $f(x)=a+bx$ ($x\ge0$) seja derivável em $0$.`,
          hint: r`Continuidade: $a=e^0$. Laterais: $b=e^0$.`,
          steps: [r`$a=1$ e $b=1$: a reta é a tangente a $e^x$ em $0$.`],
          answer: r`$a=1$ e $b=1$`,
        },
        {
          statement: r`Para quais inteiros $n\ge1$ a função $f(x)=x^n\sen\frac1x$ ($x\neq0$), $f(0)=0$, é derivável em $0$?`,
          hint: r`$\frac{f(h)}h=h^{n-1}\sen\frac1h$.`,
          steps: [r`Para $n\ge2$, $|h^{n-1}\sen\frac1h|\le|h|^{n-1}\to0$. Para $n=1$, sobra $\sen\frac1h$, que oscila.`],
          answer: r`Para $n\ge2$`,
        },
      ],
    ],
  },

  "reta-tangente": {
    after: [
      {
        id: "tangente-normal",
        title: "Tangente, normal e tangente por um ponto de fora",
        blocks: [
          {
            type: "formula",
            title: "Retas tangente e normal em x = a",
            text: r`$$\text{tangente: }y-f(a)=f'(a)(x-a)\qquad\text{normal: }y-f(a)=-\frac{1}{f'(a)}(x-a)$$ A normal é perpendicular à tangente: o produto das inclinações é $-1$.`,
          },
          {
            type: "text",
            text: r`Quando o ponto dado **não está** na curva, o ponto de tangência é desconhecido. Chame-o de $(a,f(a))$, escreva a tangente em $a$ e imponha que ela passe pelo ponto dado: sai uma equação em $a$.`,
          },
          {
            type: "example",
            statement: r`Ache as retas tangentes a $y=x^2$ que passam por $(1,-3)$.`,
            steps: [
              r`Tangente em $a$: $y=a^2+2a(x-a)=2ax-a^2$.`,
              r`Passa por $(1,-3)$: $-3=2a-a^2$, ou seja, $a^2-2a-3=0$: $a=3$ ou $a=-1$.`,
            ],
            answer: r`$y=6x-9$ e $y=-2x-1$`,
          },
        ],
      },
    ],
    exercises: [
      [
        {
          statement: r`Ache a reta tangente a $y=x^3$ em $x=1$.`,
          hint: r`$y'(1)=3$.`,
          steps: [r`$y-1=3(x-1)$.`],
          answer: r`$y=3x-2$`,
        },
        {
          statement: r`Ache a reta tangente a $y=\sqrt x$ em $x=4$.`,
          hint: r`$y'=\frac{1}{2\sqrt x}$.`,
          steps: [r`$y'(4)=\frac14$ e $y(4)=2$.`],
          answer: r`$y=\dfrac x4+1$`,
        },
        {
          statement: r`Qual é a inclinação da tangente a $y=\sen x$ na origem?`,
          hint: r`$\cos0$.`,
          steps: [r`$y'(0)=1$.`],
          answer: r`$1$ (a tangente é $y=x$)`,
        },
      ],
      [
        {
          statement: r`Ache a reta normal a $y=x^2$ no ponto $(1,1)$.`,
          hint: r`A tangente tem inclinação $2$.`,
          steps: [r`Normal: inclinação $-\frac12$; $y-1=-\frac12(x-1)$.`],
          answer: r`$y=-\dfrac x2+\dfrac32$`,
        },
      ],
      [
        {
          statement: r`Ache a reta tangente a $y=\ln x$ que é paralela a $y=2x$.`,
          hint: r`$\frac1x=2$.`,
          steps: [r`$x=\frac12$, $y=-\ln2$: $y+\ln2=2\left(x-\frac12\right)$.`],
          answer: r`$y=2x-1-\ln2$`,
        },
        {
          statement: r`Ache as retas tangentes a $y=x^2$ que passam por $(1,-3)$.`,
          hint: r`Tangente em $a$: $y=2ax-a^2$.`,
          steps: [r`$-3=2a-a^2$: $a=3$ ou $a=-1$.`],
          answer: r`$y=6x-9$ e $y=-2x-1$`,
        },
        {
          statement: r`Qual é o ângulo entre as curvas $y=x^2$ e $y=\sqrt x$ no ponto $(1,1)$?`,
          hint: r`É o ângulo entre as tangentes: $\tg\theta=\left|\frac{m_1-m_2}{1+m_1m_2}\right|$.`,
          steps: [r`$m_1=2$ e $m_2=\frac12$: $\tg\theta=\dfrac{3/2}{2}=\dfrac34$.`],
          answer: r`$\theta=\arctg\frac34\approx36{,}9^\circ$`,
        },
      ],
      [
        {
          statement: r`Ache as retas tangentes a $y=x^3$ paralelas a $y=12x+1$.`,
          hint: r`$3x^2=12$.`,
          steps: [r`$x=\pm2$: pontos $(2,8)$ e $(-2,-8)$.`],
          answer: r`$y=12x-16$ e $y=12x+16$`,
        },
        {
          statement: r`Para que valor de $c$ a reta $y=2x+c$ é tangente a $y=x^2$?`,
          hint: r`Inclinação $2$: $x=1$.`,
          steps: [r`O ponto é $(1,1)$: $1=2+c$.`],
          answer: r`$c=-1$`,
        },
      ],
    ],
  },

  "regra-de-lhopital": {
    after: [
      {
        id: "quando-usar",
        title: "Quando pode usar e como transformar",
        blocks: [
          {
            type: "list",
            items: [
              r`Só vale para $\frac00$ e $\frac\infty\infty$. Antes de derivar, **confira** a forma: aplicar em $\frac{1}{0}$ ou $\frac{2}{3}$ dá resposta errada.`,
              r`Derive numerador e denominador **separadamente**: não é a regra do quociente.`,
              r`Se continuar indeterminado, pode aplicar de novo; simplifique entre uma aplicação e outra.`,
            ],
          },
          {
            type: "formula",
            title: "Transformando as outras formas",
            text: r`$0\cdot\infty$: escreva $fg=\dfrac{f}{1/g}$. $\quad\infty-\infty$: junte numa fração só. $\quad1^\infty$, $0^0$, $\infty^0$: tome $\ln$: $L=\lim f^g$ tem $\ln L=\lim g\ln f$.`,
          },
          {
            type: "example",
            statement: r`Calcule $\displaystyle\lim_{x\to0^+}(1+2x)^{1/x}$.`,
            steps: [
              r`Forma $1^\infty$. $\ln L=\lim\dfrac{\ln(1+2x)}{x}$, que é $\frac00$.`,
              r`L'Hôpital: $\lim\dfrac{\frac{2}{1+2x}}{1}=2$.`,
            ],
            answer: r`$L=e^2$`,
          },
          {
            type: "warning",
            text: r`Depois de achar $\ln L$, não esqueça de voltar: a resposta é $L=e^{\ln L}$.`,
          },
        ],
      },
    ],
  },

  "taxa-de-variacao-e-taxas-relacionadas": {
    after: [
      {
        id: "roteiro-taxas",
        title: "Roteiro das taxas relacionadas",
        blocks: [
          {
            type: "list",
            items: [
              r`Faça um desenho e dê nome a **tudo que varia** com o tempo.`,
              r`Anote as taxas dadas e a pedida, como derivadas em $t$ (com sinal: diminuir é negativo).`,
              r`Ache uma equação que ligue as variáveis (Pitágoras, semelhança, volume...).`,
              r`Derive essa equação em relação a $t$ (regra da cadeia em cada variável).`,
              r`**Só agora** substitua os valores do instante pedido e isole a taxa.`,
            ],
          },
          {
            type: "warning",
            text: r`Substituir os valores do instante **antes** de derivar transforma variáveis em constantes, e as derivadas delas viram zero. Derive primeiro, substitua depois.`,
          },
          {
            type: "example",
            statement: r`Um tanque cônico (ponta para baixo) tem raio do topo $2$ m e altura $4$ m. Entra água a $2$ m³/min. Com que rapidez o nível sobe quando $h=2$ m?`,
            steps: [
              r`Semelhança: $\frac rh=\frac24$, então $r=\frac h2$ e $V=\frac13\pi r^2h=\frac{\pi h^3}{12}$.`,
              r`Derivando: $V'=\frac{\pi h^2}{4}h'$.`,
              r`Em $h=2$: $2=\pi h'$.`,
            ],
            answer: r`$h'=\dfrac2\pi\approx0{,}64$ m/min`,
          },
        ],
      },
    ],
  },

  "crescimento-e-decrescimento": {
    after: [
      {
        id: "testes",
        title: "Os testes da 1ª e da 2ª derivada",
        blocks: [
          {
            type: "formula",
            title: "Teste da 1ª derivada",
            text: r`Ache os **pontos críticos** ($f'=0$ ou $f'$ não existe). Num crítico $c$: se $f'$ passa de $+$ para $-$, é **máximo local**; de $-$ para $+$, **mínimo local**; se não troca de sinal, não é extremo.`,
          },
          {
            type: "formula",
            title: "Teste da 2ª derivada",
            text: r`Se $f'(c)=0$ e $f''(c)>0$, mínimo local; se $f''(c)<0$, máximo local; se $f''(c)=0$, o teste não decide (volte ao da 1ª).`,
          },
          {
            type: "text",
            text: r`**Concavidade**: $f''>0$ é côncava para cima (forma de U); $f''<0$, para baixo. Um **ponto de inflexão** é onde a concavidade troca, e por isso $f''$ troca de sinal.`,
          },
          {
            type: "example",
            statement: r`Estude $f(x)=x^3-3x^2$.`,
            steps: [
              r`$f'=3x(x-2)$: positiva em $(-\infty,0)$, negativa em $(0,2)$, positiva em $(2,\infty)$.`,
              r`Máximo local em $(0,0)$ e mínimo local em $(2,-4)$.`,
              r`$f''=6x-6$ troca de sinal em $x=1$: inflexão em $(1,-2)$.`,
            ],
            answer: r`Máx. $(0,0)$, mín. $(2,-4)$, inflexão $(1,-2)$`,
          },
          {
            type: "warning",
            text: r`$f''(c)=0$ não basta para inflexão: $x^4$ tem $f''(0)=0$ e é côncava para cima dos dois lados.`,
          },
        ],
      },
    ],
    exercises: [
      [
        {
          statement: r`Onde $f(x)=x^3$ é crescente?`,
          hint: r`$f'=3x^2\ge0$.`,
          steps: [r`$f'$ só zera em $0$ e não troca de sinal.`],
          answer: r`Em toda a reta`,
        },
        {
          statement: r`Ache os pontos críticos de $f(x)=x^3-3x^2$.`,
          hint: r`$f'=3x^2-6x$.`,
          steps: [r`$3x(x-2)=0$.`],
          answer: r`$x=0$ e $x=2$`,
        },
      ],
      [
        {
          statement: r`Classifique os pontos críticos de $f(x)=x^3-3x^2$.`,
          hint: r`Sinal de $f'=3x(x-2)$.`,
          steps: [r`$+,-,+$: máximo em $0$ e mínimo em $2$.`],
          answer: r`Máximo local $(0,0)$ e mínimo local $(2,-4)$`,
        },
        {
          statement: r`Onde $f(x)=e^{-x^2}$ cresce e onde decresce?`,
          hint: r`$f'=-2xe^{-x^2}$.`,
          steps: [r`O sinal é o de $-x$.`],
          answer: r`Cresce em $(-\infty,0)$ e decresce em $(0,\infty)$`,
        },
        {
          statement: r`Onde $f(x)=xe^{-x}$ é crescente?`,
          hint: r`$f'=(1-x)e^{-x}$.`,
          steps: [r`$f'>0$ quando $x<1$.`],
          answer: r`Em $(-\infty,1)$`,
        },
        {
          statement: r`Estude a concavidade de $f(x)=\ln x$.`,
          hint: r`$f''=-\frac1{x^2}$.`,
          steps: [r`$f''<0$ em todo o domínio.`],
          answer: r`Côncava para baixo em $(0,\infty)$`,
        },
      ],
      [
        {
          statement: r`Ache e classifique os extremos locais de $f(x)=x^4-8x^2$.`,
          hint: r`$f'=4x(x^2-4)$.`,
          steps: [r`Críticos $0$, $\pm2$. Sinais de $f'$: $-,+,-,+$.`],
          answer: r`Máx. local $0$ em $x=0$; mín. locais $-16$ em $x=\pm2$`,
        },
        {
          statement: r`Ache o mínimo de $f(x)=x-\ln x$ ($x>0$).`,
          hint: r`$f'=1-\frac1x$.`,
          steps: [r`$f'=0$ em $x=1$; $f''=\frac1{x^2}>0$.`],
          answer: r`Mínimo $1$ em $x=1$`,
        },
        {
          statement: r`Ache o ponto de inflexão de $f(x)=x^3-6x^2+9x$.`,
          hint: r`$f''=6x-12$.`,
          steps: [r`$f''$ troca de sinal em $x=2$; $f(2)=8-24+18$.`],
          answer: r`$(2,2)$`,
        },
        {
          statement: r`Use o teste da 2ª derivada nos pontos críticos de $f(x)=x^3-3x$.`,
          hint: r`Críticos $\pm1$; $f''=6x$.`,
          steps: [r`$f''(1)=6>0$; $f''(-1)=-6<0$.`],
          answer: r`Mínimo $-2$ em $x=1$; máximo $2$ em $x=-1$`,
        },
        {
          statement: r`Em $[0,2\pi]$, onde $f(x)=\sen x+\cos x$ é crescente?`,
          hint: r`$f'=\cos x-\sen x>0$.`,
          steps: [r`$\cos x>\sen x$ em $\left[0,\frac\pi4\right)$ e em $\left(\frac{5\pi}4,2\pi\right]$.`],
          answer: r`Em $\left[0,\frac\pi4\right)$ e $\left(\frac{5\pi}4,2\pi\right]$`,
        },
      ],
      [
        {
          statement: r`Para quais $a$ a função $f(x)=x^3+ax^2+3x$ é crescente em toda a reta?`,
          hint: r`$f'=3x^2+2ax+3\ge0$ sempre: $\Delta\le0$.`,
          steps: [r`$4a^2-36\le0$.`],
          answer: r`$-3\le a\le3$`,
        },
        {
          statement: r`Ache os extremos locais de $f(x)=x^2e^{-x}$.`,
          hint: r`$f'=e^{-x}(2x-x^2)$.`,
          steps: [r`Críticos $0$ e $2$; sinais $-,+,-$.`],
          answer: r`Mínimo $0$ em $x=0$; máximo $\frac4{e^2}$ em $x=2$`,
        },
        {
          statement: r`Quantos pontos de inflexão tem $f(x)=e^{-x^2}$?`,
          hint: r`$f''=(4x^2-2)e^{-x^2}$.`,
          steps: [r`$f''$ troca de sinal em $x=\pm\frac1{\sqrt2}$.`],
          answer: r`Dois, em $x=\pm\dfrac{1}{\sqrt2}$`,
        },
        {
          statement: r`Ache $a$ e $b$ para que $f(x)=x^3+ax^2+b$ tenha um extremo local no ponto $(2,3)$.`,
          hint: r`$f'(2)=0$ e $f(2)=3$.`,
          steps: [r`$12+4a=0$: $a=-3$. $8-12+b=3$: $b=7$.`],
          answer: r`$a=-3$ e $b=7$`,
        },
      ],
    ],
  },

  "esboco-de-grafico": {
    after: [
      {
        id: "segundo-exemplo",
        title: "Outro exemplo completo: uma função racional",
        blocks: [
          {
            type: "example",
            statement: r`Esboce $f(x)=\dfrac{x^2}{x^2-4}$.`,
            steps: [
              r`**Domínio**: $x\neq\pm2$. **Simetria**: par (gráfico simétrico em relação ao eixo $y$). **Interceptos**: só $(0,0)$.`,
              r`**Assíntotas**: verticais $x=\pm2$; horizontal $y=1$ (mesmo grau, líderes $1$ e $1$).`,
              r`**Crescimento**: $f'=\dfrac{-8x}{(x^2-4)^2}$: cresce para $x<0$ e decresce para $x>0$ (fora de $\pm2$). Máximo local em $(0,0)$.`,
              r`**Concavidade**: $f''=\dfrac{8(3x^2+4)}{(x^2-4)^3}$: para cima em $|x|>2$, para baixo em $|x|<2$. Sem inflexão (a troca é nas assíntotas).`,
            ],
            answer: r`Três ramos: dois externos acima de $y=1$ e um central em forma de "∩" com topo em $(0,0)$`,
          },
          {
            type: "plot",
            plot: {
              alt: "Gráfico de x² sobre x² menos 4: ramos externos acima da assíntota y = 1 e um ramo central em forma de arco para baixo, com máximo na origem, entre as assíntotas verticais x = -2 e x = 2.",
              caption: r`$f(x)=\frac{x^2}{x^2-4}$ com as assíntotas $x=\pm2$ e $y=1$.`,
              x: [-6, 6],
              y: [-4, 5],
              curves: [{ f: (x) => (x * x) / (x * x - 4), label: "f(x)", color: 1 }],
              guides: [{ x: -2 }, { x: 2 }, { y: 1 }],
            },
          },
        ],
      },
    ],
    exercises: [
      [
        {
          statement: r`Ache o domínio e os interceptos de $f(x)=\dfrac{x-1}{x+2}$.`,
          hint: r`Zero do numerador e $f(0)$.`,
          steps: [r`Domínio $x\neq-2$; $f=0$ em $x=1$; $f(0)=-\frac12$.`],
          answer: r`Domínio $x\neq-2$; interceptos $(1,0)$ e $\left(0,-\frac12\right)$`,
        },
        {
          statement: r`$f(x)=x^3-x$ é par, ímpar ou nenhuma das duas?`,
          hint: r`Calcule $f(-x)$.`,
          steps: [r`$f(-x)=-x^3+x=-f(x)$.`],
          answer: r`Ímpar (simétrica em relação à origem)`,
        },
        {
          statement: r`Onde $f(x)=x^2-4$ corta os eixos?`,
          hint: r`$f=0$ e $f(0)$.`,
          steps: [r`$x=\pm2$ e $f(0)=-4$.`],
          answer: r`$(-2,0)$, $(2,0)$ e $(0,-4)$`,
        },
      ],
      [
        {
          statement: r`Estude $f(x)=x^3-3x^2$: extremos e inflexão.`,
          hint: r`$f'=3x(x-2)$, $f''=6x-6$.`,
          steps: [r`Máximo em $0$, mínimo em $2$, inflexão em $1$.`],
          answer: r`Máx. $(0,0)$, mín. $(2,-4)$, inflexão $(1,-2)$`,
        },
      ],
      [
        {
          statement: r`Estude $f(x)=\dfrac{x^2}{x^2-4}$: assíntotas e extremos.`,
          hint: r`$f'=\frac{-8x}{(x^2-4)^2}$.`,
          steps: [r`Verticais $\pm2$, horizontal $y=1$; $f'$ troca de $+$ para $-$ em $0$.`],
          answer: r`Assíntotas $x=\pm2$ e $y=1$; máximo local $(0,0)$`,
        },
        {
          statement: r`Estude $f(x)=\dfrac{e^x}{x}$: assíntotas e extremos.`,
          hint: r`$f'=\frac{e^x(x-1)}{x^2}$.`,
          steps: [r`$x\to0^\pm$: $\pm\infty$; $x\to-\infty$: $0$. Crítico em $1$, com $f'$ indo de $-$ para $+$.`],
          answer: r`Assíntotas $x=0$ e $y=0$ (à esquerda); mínimo local $(1,e)$`,
        },
      ],
      [
        {
          statement: r`Estude $f(x)=x\sqrt{4-x^2}$: domínio e extremos.`,
          hint: r`$f'=\frac{4-2x^2}{\sqrt{4-x^2}}$.`,
          steps: [r`Domínio $[-2,2]$; críticos $\pm\sqrt2$; $f(\sqrt2)=\sqrt2\cdot\sqrt2=2$.`],
          answer: r`Máximo $2$ em $x=\sqrt2$ e mínimo $-2$ em $x=-\sqrt2$`,
        },
      ],
    ],
  },

  otimizacao: {
    after: [
      {
        id: "roteiro-otimizacao",
        title: "Roteiro da otimização",
        blocks: [
          {
            type: "list",
            items: [
              r`Desenhe e dê nome às variáveis.`,
              r`Escreva a **função objetivo** (o que maximizar ou minimizar).`,
              r`Use a **restrição** para deixá-la com uma variável só.`,
              r`Ache o **intervalo** em que a variável faz sentido.`,
              r`Derive, ache os críticos e compare com os extremos do intervalo (ou use o teste da 2ª derivada).`,
            ],
          },
          {
            type: "formula",
            title: "Extremos absolutos num intervalo fechado",
            text: r`Se $f$ é contínua em $[a,b]$, o máximo e o mínimo absolutos existem e estão entre os **pontos críticos** e os **extremos** $a$ e $b$. Calcule $f$ em todos eles e compare.`,
          },
          {
            type: "example",
            statement: r`De uma chapa quadrada de $12$ cm de lado, cortam-se quadrados de lado $x$ nos cantos e dobram-se as abas para formar uma caixa sem tampa. Que $x$ dá volume máximo?`,
            steps: [
              r`$V(x)=x(12-2x)^2$, com $0<x<6$.`,
              r`$V'=(12-2x)^2-4x(12-2x)=(12-2x)(12-6x)$: crítico em $x=2$ (o $x=6$ está fora).`,
              r`$V(2)=2\cdot8^2=128$; nos extremos, $V\to0$.`,
            ],
            answer: r`$x=2$ cm, com volume $128$ cm³`,
          },
        ],
      },
    ],
    exercises: [
      [
        {
          statement: r`Dois números somam $20$. Qual é o maior produto possível?`,
          hint: r`$P=x(20-x)$.`,
          steps: [r`$P'=20-2x=0$: $x=10$.`],
          answer: r`$100$ (com $10$ e $10$)`,
        },
        {
          statement: r`Entre os retângulos de perímetro $24$, qual tem área máxima?`,
          hint: r`$A=x(12-x)$.`,
          steps: [r`$x=6$.`],
          answer: r`O quadrado de lado $6$, com área $36$`,
        },
        {
          statement: r`Ache o máximo e o mínimo absolutos de $f(x)=x^2$ em $[-1,2]$.`,
          hint: r`Crítico $0$ e extremos $-1$, $2$.`,
          steps: [r`$f(-1)=1$, $f(0)=0$, $f(2)=4$.`],
          answer: r`Máximo $4$ em $x=2$; mínimo $0$ em $x=0$`,
        },
        {
          statement: r`Qual é o valor máximo de $f(x)=4x-x^2$?`,
          hint: r`$f'=4-2x$.`,
          steps: [r`$x=2$: $f(2)=4$.`],
          answer: r`$4$`,
        },
        {
          statement: r`Que número positivo $x$ minimiza $x+\dfrac1x$?`,
          hint: r`$1-\frac1{x^2}=0$.`,
          steps: [r`$x=1$, com valor $2$.`],
          answer: r`$x=1$ (mínimo $2$)`,
        },
      ],
      [
        {
          statement: r`Ache os extremos absolutos de $f(x)=x^3-3x^2+1$ em $[-1,3]$.`,
          hint: r`Críticos $0$ e $2$.`,
          steps: [r`$f(-1)=-3$, $f(0)=1$, $f(2)=-3$, $f(3)=1$.`],
          answer: r`Máximo $1$ (em $0$ e $3$); mínimo $-3$ (em $-1$ e $2$)`,
        },
        {
          statement: r`De uma chapa de $12\times12$ cm, cortando quadrados de lado $x$ nos cantos, faz-se uma caixa sem tampa. Qual é o volume máximo?`,
          hint: r`$V=x(12-2x)^2$.`,
          steps: [r`$V'=(12-2x)(12-6x)$: $x=2$.`],
          answer: r`$128$ cm³, com $x=2$ cm`,
        },
        {
          statement: r`Com $100$ m de cerca, quer-se cercar um terreno retangular junto a um rio (o lado do rio não precisa de cerca). Qual é a maior área?`,
          hint: r`$A=x(100-2x)$, com $x$ os lados perpendiculares ao rio.`,
          steps: [r`$A'=100-4x$: $x=25$, e o lado paralelo é $50$.`],
          answer: r`$1250$ m²`,
        },
        {
          statement: r`Numa lata cilíndrica fechada de volume fixo, que relação entre a altura $h$ e o raio $r$ minimiza a área de chapa?`,
          hint: r`$A=2\pi r^2+2\pi rh$ com $h=\frac{V}{\pi r^2}$.`,
          steps: [r`$A=2\pi r^2+\frac{2V}r$; $A'=4\pi r-\frac{2V}{r^2}=0$ dá $V=2\pi r^3$.`, r`Então $\pi r^2h=2\pi r^3$.`],
          answer: r`$h=2r$ (altura igual ao diâmetro)`,
        },
      ],
      [
        {
          statement: r`Qual é o ponto da curva $y=\sqrt x$ mais próximo de $(3,0)$?`,
          hint: r`Minimize $d^2=(x-3)^2+x$.`,
          steps: [r`$2(x-3)+1=0$: $x=\frac52$.`],
          answer: r`$\left(\frac52,\sqrt{\frac52}\right)$, a distância $\frac{\sqrt{11}}2$`,
        },
        {
          statement: r`Qual é o retângulo de maior área inscrito num círculo de raio $R$?`,
          hint: r`Com lados $2x$ e $2y$ e $x^2+y^2=R^2$, maximize $4xy$.`,
          steps: [r`$A=4x\sqrt{R^2-x^2}$; $A'=0$ dá $x^2=\frac{R^2}2$, e então $y=x$.`],
          answer: r`O quadrado de lado $R\sqrt2$, com área $2R^2$`,
        },
      ],
      [
        {
          statement: r`Uma pessoa está num barco a $3$ km da costa (reta) e quer chegar a um ponto da costa $4$ km adiante do ponto mais próximo. Ela rema a $3$ km/h e anda a $5$ km/h. Onde deve desembarcar?`,
          hint: r`Desembarcando a $x$ km do ponto mais próximo: $T=\frac{\sqrt{9+x^2}}3+\frac{4-x}5$.`,
          steps: [r`$T'=\dfrac{x}{3\sqrt{9+x^2}}-\dfrac15=0$: $5x=3\sqrt{9+x^2}$.`, r`$25x^2=81+9x^2$: $x=\frac94$.`],
          answer: r`A $2{,}25$ km do ponto da costa mais próximo do barco`,
        },
        {
          statement: r`A receita é $R(x)=100x-x^2$ e o custo é $C(x)=20x+300$. Que quantidade maximiza o lucro, e qual é ele?`,
          hint: r`$L=R-C$.`,
          steps: [r`$L=80x-x^2-300$; $L'=80-2x=0$: $x=40$.`],
          answer: r`$x=40$, com lucro $1300$`,
        },
      ],
    ],
  },

  primitivas: {
    after: [
      {
        id: "tabela-primitivas",
        title: "A tabela de primitivas",
        blocks: [
          {
            type: "text",
            text: r`Uma primitiva de $f$ é uma função $F$ com $F'=f$. Toda tabela de primitivas é uma tabela de derivadas lida de trás para frente, e a constante $C$ aparece porque derivadas de constantes somem.`,
          },
          {
            type: "list",
            items: [
              r`$\int x^n\,dx=\dfrac{x^{n+1}}{n+1}+C$ ($n\neq-1$) $\qquad\int\dfrac1x\,dx=\ln|x|+C$`,
              r`$\int e^x\,dx=e^x+C$ $\qquad\int a^x\,dx=\dfrac{a^x}{\ln a}+C$`,
              r`$\int\sen x\,dx=-\cos x+C$ $\qquad\int\cos x\,dx=\sen x+C$ $\qquad\int\sec^2x\,dx=\tg x+C$`,
              r`$\int\dfrac{dx}{1+x^2}=\arctg x+C$ $\qquad\int\dfrac{dx}{\sqrt{1-x^2}}=\arcsen x+C$`,
              r`$\int f(ax+b)\,dx=\dfrac1aF(ax+b)+C$, se $F$ é primitiva de $f$.`,
            ],
          },
          {
            type: "warning",
            text: r`Sempre dá para conferir: derive a resposta. Se não voltar ao integrando, tem erro. E não existe "regra do produto" para integrar: $\int fg\neq\int f\cdot\int g$.`,
          },
        ],
      },
      {
        id: "condicao-inicial",
        title: "Achando a constante",
        blocks: [
          {
            type: "example",
            statement: r`Uma pedra é lançada para cima a $15$ m/s de uma altura de $20$ m, com aceleração $-10$ m/s². Ache $s(t)$ e a altura máxima.`,
            steps: [
              r`$v=\int-10\,dt=-10t+C_1$ e $v(0)=15$: $v=15-10t$.`,
              r`$s=\int v\,dt=15t-5t^2+C_2$ e $s(0)=20$: $s=20+15t-5t^2$.`,
              r`Altura máxima quando $v=0$: $t=1{,}5$ e $s=20+22{,}5-11{,}25$.`,
            ],
            answer: r`$s(t)=20+15t-5t^2$; altura máxima $31{,}25$ m`,
          },
        ],
      },
    ],
    exercises: [
      [
        {
          statement: r`Calcule $\displaystyle\int x^5\,dx$.`,
          hint: r`Regra da potência.`,
          steps: [r`$\frac{x^6}6$.`],
          answer: r`$\dfrac{x^6}{6}+C$`,
        },
        {
          statement: r`Calcule $\displaystyle\int\frac3x\,dx$.`,
          hint: r`$\int\frac1x=\ln|x|$.`,
          steps: [r`$3\ln|x|$.`],
          answer: r`$3\ln|x|+C$`,
        },
        {
          statement: r`Calcule $\displaystyle\int\cos x\,dx$.`,
          hint: r`$(\sen x)'=\cos x$.`,
          steps: [r`Direto da tabela.`],
          answer: r`$\sen x+C$`,
        },
      ],
      [
        {
          statement: r`Calcule $\displaystyle\int\left(\sqrt x+\frac1{x^2}\right)dx$.`,
          hint: r`$x^{1/2}$ e $x^{-2}$.`,
          steps: [r`$\frac{x^{3/2}}{3/2}+\frac{x^{-1}}{-1}$.`],
          answer: r`$\dfrac23x^{3/2}-\dfrac1x+C$`,
        },
        {
          statement: r`Calcule $\displaystyle\int e^{2x}\,dx$.`,
          hint: r`$\int f(ax)\,dx=\frac1aF(ax)$.`,
          steps: [r`$\frac12e^{2x}$.`],
          answer: r`$\dfrac{e^{2x}}2+C$`,
        },
        {
          statement: r`Calcule $\displaystyle\int\frac{x^2+1}{x}\,dx$.`,
          hint: r`Divida: $x+\frac1x$.`,
          steps: [r`$\frac{x^2}2+\ln|x|$.`],
          answer: r`$\dfrac{x^2}{2}+\ln|x|+C$`,
        },
        {
          statement: r`Calcule $\displaystyle\int\sec^2x\,dx$.`,
          hint: r`$(\tg x)'=\sec^2x$.`,
          steps: [r`Direto da tabela.`],
          answer: r`$\tg x+C$`,
        },
        {
          statement: r`Ache $f$ com $f'(x)=\cos x$ e $f(0)=3$.`,
          hint: r`$f=\sen x+C$.`,
          steps: [r`$f(0)=C=3$.`],
          answer: r`$f(x)=\sen x+3$`,
        },
      ],
      [
        {
          statement: r`Calcule $\displaystyle\int(x+1)^2\,dx$.`,
          hint: r`$\int u^2$ com $u=x+1$.`,
          steps: [r`$\frac{(x+1)^3}3$.`],
          answer: r`$\dfrac{(x+1)^3}{3}+C$`,
        },
        {
          statement: r`Calcule $\displaystyle\int\frac{dx}{1+x^2}$.`,
          hint: r`Tabela.`,
          steps: [r`$(\arctg x)'=\frac1{1+x^2}$.`],
          answer: r`$\arctg x+C$`,
        },
        {
          statement: r`Calcule $\displaystyle\int\sen3x\,dx$.`,
          hint: r`$\frac13$ na frente.`,
          steps: [r`$-\frac13\cos3x$.`],
          answer: r`$-\dfrac{\cos3x}{3}+C$`,
        },
        {
          statement: r`Ache $f$ com $f''(x)=6x$, $f'(0)=1$ e $f(0)=2$.`,
          hint: r`Integre duas vezes.`,
          steps: [r`$f'=3x^2+1$ e $f=x^3+x+2$.`],
          answer: r`$f(x)=x^3+x+2$`,
        },
        {
          statement: r`Uma partícula tem $a(t)=2$, $v(0)=3$ e $s(0)=0$. Ache $s(t)$.`,
          hint: r`$v=2t+3$.`,
          steps: [r`$s=t^2+3t$.`],
          answer: r`$s(t)=t^2+3t$`,
        },
      ],
      [
        {
          statement: r`Calcule $\displaystyle\int2^x\,dx$.`,
          hint: r`$(a^x)'=a^x\ln a$.`,
          steps: [r`$\frac{2^x}{\ln2}$.`],
          answer: r`$\dfrac{2^x}{\ln2}+C$`,
        },
        {
          statement: r`Calcule $\displaystyle\int\tg^2x\,dx$.`,
          hint: r`$\tg^2x=\sec^2x-1$.`,
          steps: [r`$\tg x-x$.`],
          answer: r`$\tg x-x+C$`,
        },
        {
          statement: r`Calcule $\displaystyle\int\frac{dx}{\sqrt{1-x^2}}$.`,
          hint: r`Tabela.`,
          steps: [r`$(\arcsen x)'=\frac1{\sqrt{1-x^2}}$.`],
          answer: r`$\arcsen x+C$`,
        },
        {
          statement: r`Uma pedra é lançada para cima a $15$ m/s de $20$ m de altura, com $a=-10$ m/s². Qual é a altura máxima?`,
          hint: r`$s=20+15t-5t^2$; máximo quando $v=0$.`,
          steps: [r`$t=1{,}5$: $s=20+22{,}5-11{,}25$.`],
          answer: r`$31{,}25$ m`,
        },
      ],
    ],
  },
};
