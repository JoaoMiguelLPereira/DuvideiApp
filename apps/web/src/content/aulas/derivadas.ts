import type { Lesson } from "./types";

const r = String.raw;

export const derivadas: Lesson = {
  slug: "derivadas",
  title: "Derivadas",
  summary: "A velocidade com que uma função muda, e tudo o que isso resolve.",
  goals: [
    "Ver a derivada como inclinação e como velocidade",
    "Derivar com as regras da soma, produto, quociente e cadeia",
    "Derivar implicitamente e resolver taxas relacionadas",
    "Achar máximos e mínimos e usar L'Hôpital",
  ],
  sections: [
    {
      id: "definicao",
      title: "O que é a derivada",
      blocks: [
        {
          type: "text",
          text: r`A inclinação de uma reta é fácil: variação em $y$ dividida pela variação em $x$. Mas qual é a inclinação de uma **curva** em um ponto? A saída é traçar a reta que passa por esse ponto e por outro vizinho (a secante) e aproximar o vizinho até os dois quase coincidirem. A reta que sobra é a **tangente**.`,
        },
        {
          type: "plot",
          plot: {
            alt: "Parábola x ao quadrado com a reta secante pelos pontos (1, 1) e (2, 4) e a reta tangente no ponto (1, 1).",
            caption: "Quando o segundo ponto se aproxima de (1, 1), a secante vira a tangente.",
            x: [-1, 3],
            y: [-2, 6],
            curves: [
              { f: (x) => x * x, label: "y = x²", color: 1 },
              { f: (x) => 3 * x - 2, label: "secante", color: 2, dashed: true },
              { f: (x) => 2 * x - 1, label: "tangente", color: 3 },
            ],
            points: [
              { x: 1, y: 1 },
              { x: 2, y: 4 },
            ],
          },
        },
        {
          type: "formula",
          title: "Definição",
          text: r`$$f'(x)=\lim_{h\to 0}\frac{f(x+h)-f(x)}{h}$$`,
        },
        {
          type: "text",
          text: r`Se $f$ é a posição de um carro, $f'$ é a velocidade. Em geral, $f'(a)$ diz quanto $f$ muda, por unidade de $x$, quando $x$ está em $a$.`,
        },
        {
          type: "example",
          statement: r`Use a definição para derivar $f(x)=\dfrac1x$.`,
          steps: [
            r`Monte o quociente e junte as frações: $$\frac{\frac{1}{x+h}-\frac1x}{h}=\frac{x-(x+h)}{h\,x(x+h)}=\frac{-1}{x(x+h)}.$$`,
            r`Faça $h\to 0$.`,
          ],
          answer: r`$f'(x)=-\dfrac{1}{x^2}$`,
        },
      ],
    },
    {
      id: "regras",
      title: "Regras de derivação",
      blocks: [
        {
          type: "text",
          text: r`Ninguém usa a definição toda hora. Com a tabela e três regras, você deriva quase tudo.`,
        },
        {
          type: "formula",
          title: "Tabela básica",
          text: r`$$(x^n)'=nx^{n-1}\qquad (e^x)'=e^x\qquad (\ln x)'=\frac1x$$ $$(\sen x)'=\cos x\qquad (\cos x)'=-\sen x\qquad (\tg x)'=\sec^2x$$`,
        },
        {
          type: "formula",
          title: "Soma, produto e quociente",
          text: r`$$(f+g)'=f'+g'\qquad (fg)'=f'g+fg'\qquad \left(\frac fg\right)'=\frac{f'g-fg'}{g^2}$$`,
        },
        {
          type: "warning",
          text: r`A derivada do produto **não** é o produto das derivadas. E no quociente a ordem importa, por causa do sinal de menos: comece derivando o de cima.`,
        },
        {
          type: "example",
          statement: r`Derive $f(x)=\dfrac{x^2+1}{x-2}$.`,
          steps: [
            r`Em cima: $(x^2+1)'=2x$. Embaixo: $(x-2)'=1$.`,
            r`$$f'(x)=\frac{2x(x-2)-(x^2+1)\cdot 1}{(x-2)^2}$$`,
            r`Simplifique o numerador: $2x^2-4x-x^2-1$.`,
          ],
          answer: r`$f'(x)=\dfrac{x^2-4x-1}{(x-2)^2}$`,
        },
      ],
    },
    {
      id: "cadeia",
      title: "Regra da cadeia",
      blocks: [
        {
          type: "text",
          text: r`Para derivar uma função dentro de outra, derive a de fora mantendo a de dentro intacta, e **multiplique** pela derivada da de dentro.`,
        },
        {
          type: "formula",
          title: "Regra da cadeia",
          text: r`$$\big(f(g(x))\big)'=f'(g(x))\cdot g'(x)$$`,
        },
        {
          type: "example",
          statement: r`Derive $y=(3x^2+1)^5$.`,
          steps: [
            r`De fora: $(\ )^5$ vira $5(\ )^4$.`,
            r`De dentro: $(3x^2+1)'=6x$.`,
            r`Multiplique: $5(3x^2+1)^4\cdot 6x$.`,
          ],
          answer: r`$y'=30x(3x^2+1)^4$`,
        },
        {
          type: "example",
          statement: r`Derive $y=e^{\sen 2x}$.`,
          steps: [
            r`São três camadas: exponencial, seno e $2x$.`,
            r`Derive uma por vez, de fora para dentro: $e^{\sen 2x}\cdot\cos 2x\cdot 2$.`,
          ],
          answer: r`$y'=2\cos(2x)\,e^{\sen 2x}$`,
        },
      ],
    },
    {
      id: "implicita",
      title: "Derivação implícita e taxas relacionadas",
      blocks: [
        {
          type: "text",
          text: r`Nem sempre dá para isolar $y$. Nesse caso, derive os dois lados em relação a $x$, lembrando que $y$ depende de $x$: cada $y$ derivado ganha um fator $y'$, pela regra da cadeia.`,
        },
        {
          type: "example",
          statement: r`Ache a inclinação da curva $x^2+xy+y^2=7$ no ponto $(1,2)$.`,
          steps: [
            r`Derive termo a termo: $2x+(y+xy')+2yy'=0$.`,
            r`Isole: $y'=-\dfrac{2x+y}{x+2y}$.`,
            r`Em $(1,2)$: $-\dfrac{2+2}{1+4}$.`,
          ],
          answer: r`$-\dfrac45$`,
        },
        {
          type: "formula",
          title: "Receita para taxas relacionadas",
          text: r`1) Desenhe e dê nome ao que varia. 2) Escreva uma equação que ligue as variáveis. 3) Derive em relação ao **tempo**. 4) Só então substitua os números do instante pedido.`,
        },
        {
          type: "warning",
          text: r`Substituir os números antes de derivar é o erro mais comum: a variável vira constante e a derivada dela vira zero.`,
        },
      ],
    },
    {
      id: "graficos",
      title: "Máximos, mínimos e concavidade",
      blocks: [
        {
          type: "list",
          items: [
            r`$f'>0$: a função cresce. $f'<0$: decresce.`,
            r`$f'(c)=0$ ou $f'(c)$ não existe: $c$ é um **ponto crítico**, candidato a máximo ou mínimo.`,
            r`$f'$ passa de $+$ para $-$: máximo local. De $-$ para $+$: mínimo local. Não troca de sinal: nenhum dos dois.`,
            r`$f''>0$: concavidade para cima. $f''<0$: para baixo. Onde ela troca há um **ponto de inflexão**.`,
          ],
        },
        {
          type: "plot",
          plot: {
            alt: "Gráfico de x ao cubo menos 3x, com máximo local em (-1, 2), mínimo local em (1, -2) e inflexão na origem.",
            caption: "Máximo em (−1, 2), mínimo em (1, −2) e inflexão na origem.",
            x: [-2.5, 2.5],
            y: [-4, 4],
            curves: [{ f: (x) => x ** 3 - 3 * x, label: "y = x³ − 3x", color: 1 }],
            points: [
              { x: -1, y: 2, label: "máximo" },
              { x: 1, y: -2, label: "mínimo" },
              { x: 0, y: 0, label: "inflexão" },
            ],
          },
        },
        {
          type: "example",
          statement: r`Estude $f(x)=x^3-3x$.`,
          steps: [
            r`$f'(x)=3x^2-3=3(x-1)(x+1)$. Pontos críticos: $x=-1$ e $x=1$.`,
            r`$f'$ é positiva antes de $-1$, negativa entre $-1$ e $1$ e positiva depois. Logo há máximo em $-1$ e mínimo em $1$.`,
            r`$f''(x)=6x$ troca de sinal em $0$: inflexão.`,
          ],
          answer: r`Máximo local $f(-1)=2$, mínimo local $f(1)=-2$, inflexão em $(0,0)$`,
        },
      ],
    },
    {
      id: "otimizacao",
      title: "Otimização e L'Hôpital",
      blocks: [
        {
          type: "text",
          text: r`Em problemas de otimização, o trabalho é montar a função de **uma** variável. Depois, derive, iguale a zero e confira se é mesmo o máximo (ou mínimo) no intervalo permitido.`,
        },
        {
          type: "example",
          statement: r`Com $60$ m de cerca, quero fechar três lados de um terreno retangular encostado em um muro. Qual é a maior área?`,
          steps: [
            r`Sejam $x$ os dois lados perpendiculares ao muro. O lado paralelo mede $60-2x$.`,
            r`$A(x)=x(60-2x)=60x-2x^2$, com $0<x<30$.`,
            r`$A'(x)=60-4x=0$ dá $x=15$. Como $A''=-4<0$, é máximo.`,
          ],
          answer: r`$450\text{ m}^2$, com lados de $15$ m e $30$ m`,
        },
        {
          type: "formula",
          title: "Regra de L'Hôpital",
          text: r`Se o limite dá $\frac00$ ou $\frac\infty\infty$, $$\lim\frac{f(x)}{g(x)}=\lim\frac{f'(x)}{g'(x)},$$ desde que o limite da direita exista (ou seja infinito). Derive em cima e embaixo **separadamente**: não é a regra do quociente.`,
        },
        {
          type: "example",
          statement: r`Calcule $\displaystyle\lim_{x\to 0}\frac{e^x-1-x}{x^2}$.`,
          steps: [
            r`Dá $\frac00$. Derive: $\dfrac{e^x-1}{2x}$, que ainda é $\frac00$.`,
            r`Derive de novo: $\dfrac{e^x}{2}\to\dfrac12$.`,
          ],
          answer: r`$\dfrac12$`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Derive $f(x)=4x^3-5x+\dfrac7x$.`,
        hint: r`Escreva $\frac7x$ como $7x^{-1}$.`,
        steps: [
          r`$(4x^3)'=12x^2$ e $(-5x)'=-5$.`,
          r`$(7x^{-1})'=-7x^{-2}$.`,
        ],
        answer: r`$f'(x)=12x^2-5-\dfrac{7}{x^2}$`,
      },
      {
        statement: r`Ache a reta tangente a $y=x^2-4x$ no ponto de abscissa $3$.`,
        hint: r`Você precisa de um ponto e de uma inclinação.`,
        steps: [
          r`Ponto: $y(3)=9-12=-3$.`,
          r`Inclinação: $y'=2x-4$, e $y'(3)=2$.`,
          r`Reta: $y+3=2(x-3)$.`,
        ],
        answer: r`$y=2x-9$`,
      },
      {
        statement: r`Derive $g(x)=x^2e^x$.`,
        hint: r`Regra do produto.`,
        steps: [r`$g'(x)=2x\cdot e^x+x^2\cdot e^x$. Coloque $e^x$ em evidência.`],
        answer: r`$g'(x)=(x^2+2x)e^x$`,
      },
    ],
    [
      {
        statement: r`Derive $f(x)=\dfrac{\ln(x^2+1)}{x}$.`,
        hint: r`Quociente por fora e cadeia no logaritmo.`,
        steps: [
          r`$\big(\ln(x^2+1)\big)'=\dfrac{2x}{x^2+1}$.`,
          r`$$f'(x)=\frac{\frac{2x}{x^2+1}\cdot x-\ln(x^2+1)}{x^2}$$`,
        ],
        answer: r`$f'(x)=\dfrac{2}{x^2+1}-\dfrac{\ln(x^2+1)}{x^2}$`,
      },
      {
        statement: r`Derive $y=\cos^3(2x)$.`,
        hint: r`Três camadas: cubo, cosseno e $2x$.`,
        steps: [
          r`Cubo: $3\cos^2(2x)$. Cosseno: $-\sen(2x)$. Dentro: $2$.`,
          r`Multiplique tudo.`,
        ],
        answer: r`$y'=-6\cos^2(2x)\sen(2x)$`,
      },
      {
        statement: r`Classifique os pontos críticos de $f(x)=x^4-4x^3$ e ache as inflexões.`,
        hint: r`Nem todo ponto crítico é máximo ou mínimo.`,
        steps: [
          r`$f'(x)=4x^3-12x^2=4x^2(x-3)$. Críticos: $0$ e $3$.`,
          r`Como $4x^2\ge 0$, o sinal de $f'$ é o de $x-3$: negativo antes de $3$ (dos dois lados do $0$) e positivo depois.`,
          r`Logo $x=0$ não é extremo, e $x=3$ é mínimo, com $f(3)=81-108=-27$.`,
          r`$f''(x)=12x^2-24x=12x(x-2)$ troca de sinal em $0$ e em $2$, e $f(2)=16-32=-16$.`,
        ],
        answer: r`Mínimo em $(3,-27)$; $x=0$ não é extremo; inflexões em $(0,0)$ e $(2,-16)$`,
      },
      {
        statement: r`Derive $f(x)=\dfrac{x}{\sqrt{x^2+1}}$ e simplifique.`,
        hint: r`Quociente, com a cadeia na raiz; depois junte tudo sobre $(x^2+1)^{3/2}$.`,
        steps: [
          r`$\left(\sqrt{x^2+1}\right)'=\dfrac{x}{\sqrt{x^2+1}}$.`,
          r`$f'(x)=\dfrac{\sqrt{x^2+1}-x\cdot\frac{x}{\sqrt{x^2+1}}}{x^2+1}$.`,
          r`Multiplique em cima e embaixo por $\sqrt{x^2+1}$: o numerador vira $x^2+1-x^2=1$.`,
        ],
        answer: r`$f'(x)=\dfrac{1}{(x^2+1)^{3/2}}$`,
      },
    ],
    [
      {
        statement: r`Derive $y=(1+x^2)^{x}$.`,
        hint: r`A variável está na base e no expoente: aplique o logaritmo dos dois lados.`,
        steps: [
          r`$\ln y=x\ln(1+x^2)$.`,
          r`Derive os dois lados: $\dfrac{y'}{y}=\ln(1+x^2)+x\cdot\dfrac{2x}{1+x^2}$.`,
          r`Multiplique por $y$.`,
        ],
        answer: r`$y'=(1+x^2)^{x}\left[\ln(1+x^2)+\dfrac{2x^2}{1+x^2}\right]$`,
      },
      {
        statement: r`Um tanque tem forma de cone com a ponta para baixo, $6$ m de altura e $2$ m de raio no topo. Entra água a $3\text{ m}^3/\text{min}$. Com que velocidade o nível sobe quando a água tem $3$ m de altura?`,
        hint: r`Por semelhança de triângulos, escreva o raio em função da altura da água.`,
        steps: [
          r`Semelhança: $\dfrac rh=\dfrac26$, logo $r=\dfrac h3$.`,
          r`Volume: $V=\dfrac{\pi}{3}r^2h=\dfrac{\pi h^3}{27}$.`,
          r`Derive no tempo: $\dfrac{dV}{dt}=\dfrac{\pi h^2}{9}\cdot\dfrac{dh}{dt}$.`,
          r`Com $\dfrac{dV}{dt}=3$ e $h=3$: $3=\pi\cdot\dfrac{dh}{dt}$.`,
        ],
        answer: r`$\dfrac{dh}{dt}=\dfrac3\pi\approx 0{,}95$ m/min`,
      },
      {
        statement: r`Um retângulo tem a base no eixo $x$ e os vértices de cima na parábola $y=12-x^2$. Qual é a maior área possível?`,
        hint: r`É a função do exercício da aula de Funções: $A(x)=2x(12-x^2)$.`,
        steps: [
          r`$A(x)=24x-2x^3$, com $0<x<2\sqrt3$.`,
          r`$A'(x)=24-6x^2=0$ dá $x=2$ (o $-2$ está fora).`,
          r`$A''(x)=-12x<0$: é máximo. E $A(2)=48-16=32$.`,
        ],
        answer: r`$32$ unidades de área, com base $4$ e altura $8$`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\lim_{x\to 0}(\cos x)^{1/x^2}$.`,
        hint: r`É da forma $1^\infty$. Calcule primeiro o limite do logaritmo.`,
        steps: [
          r`Seja $y=(\cos x)^{1/x^2}$. Então $\ln y=\dfrac{\ln(\cos x)}{x^2}$, que é $\frac00$.`,
          r`L'Hôpital: $\dfrac{-\tg x}{2x}=-\dfrac12\cdot\dfrac{\tg x}{x}\to-\dfrac12$.`,
          r`Se $\ln y\to-\frac12$, então $y\to e^{-1/2}$.`,
        ],
        answer: r`$e^{-1/2}=\dfrac{1}{\sqrt e}$`,
      },
      {
        statement: r`Qual é a menor distância do ponto $(0,3)$ à parábola $y=x^2$?`,
        hint: r`Minimize o quadrado da distância, usando $u=x^2$.`,
        steps: [
          r`Um ponto da parábola é $(x,x^2)$. O quadrado da distância é $D=x^2+(x^2-3)^2$.`,
          r`Com $u=x^2\ge 0$: $D(u)=u+(u-3)^2$ e $D'(u)=1+2(u-3)$.`,
          r`$D'(u)=0$ dá $u=\frac52$. Como $D''=2>0$, é mínimo.`,
          r`$D=\frac52+\frac14=\frac{11}{4}$. (Na ponta $u=0$, $D=9$, que é maior.)`,
        ],
        answer: r`$\dfrac{\sqrt{11}}{2}$`,
      },
      {
        statement: r`Prove que $e^x\ge 1+x$ para todo $x$ e use isso para decidir qual é maior: $e^{\pi}$ ou $\pi^{e}$.`,
        hint: r`Na segunda parte, aplique a desigualdade em $x=\frac{\pi}{e}-1$.`,
        steps: [
          r`Seja $f(x)=e^x-1-x$. Então $f'(x)=e^x-1$ é negativa para $x<0$ e positiva para $x>0$.`,
          r`Logo $f$ tem mínimo em $x=0$, com $f(0)=0$. Portanto $f(x)\ge 0$, com igualdade só em $0$.`,
          r`Tome $x=\frac{\pi}{e}-1$, que não é zero: $e^{\pi/e-1}>\frac{\pi}{e}$.`,
          r`Multiplique por $e$: $e^{\pi/e}>\pi$. Eleve os dois lados a $e$: $e^{\pi}>\pi^{e}$.`,
        ],
        answer: r`$e^{\pi}$ é maior`,
      },
    ],
  ],
  moreTopics: ["derivadas", "aplicacoes-da-derivada"],
};
