import type { Lesson } from "../types";

const r = String.raw;

export const somaDeRiemann: Lesson = {
  slug: "soma-de-riemann",
  title: "Soma de Riemann",
  summary:
    "Aproximar a área debaixo de uma curva com retângulos e chegar à integral definida pelo limite.",
  goals: [
    "montar somas pela esquerda, pela direita e pelo ponto médio",
    "dizer se a soma passa ou fica abaixo da área",
    "calcular integrais simples como limite de somas",
    "reconhecer uma integral escondida num limite de somatório",
  ],
  sections: [
    {
      id: "ideia",
      title: "Retângulos debaixo da curva",
      blocks: [
        {
          type: "text",
          text: r`Para achar a área entre o gráfico de $f\ge0$ e o eixo $x$, de $a$ até $b$, dividimos $[a,b]$ em $n$ pedaços iguais e, em cada pedaço, pomos um retângulo. A soma das áreas dos retângulos aproxima a área; quanto mais retângulos, melhor.`,
        },
        {
          type: "formula",
          title: "Soma de Riemann",
          text: r`$$\Delta x=\frac{b-a}{n}\qquad x_i=a+i\,\Delta x\qquad S_n=\sum_{i=1}^{n} f(x_i^*)\,\Delta x$$ $x_i^*$ é o ponto do $i$-ésimo pedaço $[x_{i-1},x_i]$ onde se mede a altura: a ponta **esquerda** ($x_{i-1}$), a **direita** ($x_i$) ou o **ponto médio**.`,
        },
        {
          type: "plot",
          plot: {
            alt: "Parábola y igual a x ao quadrado de 0 a 2, com quatro retângulos cujas alturas são medidas no ponto médio de cada pedaço.",
            caption: r`$f(x)=x^2$ em $[0,2]$ com $n=4$ retângulos (altura no ponto médio).`,
            x: [-0.2, 2.3],
            y: [-0.3, 4.5],
            curves: [{ f: (x) => x * x, label: "f(x) = x²", color: 1 }],
            rectangles: { f: (x) => x * x, from: 0, to: 2, count: 4 },
          },
        },
        {
          type: "warning",
          text: r`Se $f$ é **crescente**, a soma pela esquerda fica **abaixo** da área e a soma pela direita fica **acima**. Se $f$ é decrescente, é o contrário.`,
        },
      ],
    },
    {
      id: "exemplo",
      title: "Um exemplo com as três somas",
      blocks: [
        {
          type: "example",
          statement: r`Aproxime a área sob $f(x)=x^2$ em $[0,2]$ com $n=4$, pela direita, pela esquerda e pelo ponto médio.`,
          steps: [
            r`$\Delta x=\dfrac{2-0}{4}=0{,}5$, e os pontos da divisão são $0;\ 0{,}5;\ 1;\ 1{,}5;\ 2$.`,
            r`Direita (alturas em $0{,}5;\ 1;\ 1{,}5;\ 2$): $(0{,}25+1+2{,}25+4)\cdot0{,}5=3{,}75$.`,
            r`Esquerda (alturas em $0;\ 0{,}5;\ 1;\ 1{,}5$): $(0+0{,}25+1+2{,}25)\cdot0{,}5=1{,}75$.`,
            r`Ponto médio (alturas em $0{,}25;\ 0{,}75;\ 1{,}25;\ 1{,}75$): $(0{,}0625+0{,}5625+1{,}5625+3{,}0625)\cdot0{,}5=2{,}625$.`,
            r`A área exata é $\frac83\approx2{,}667$: a da esquerda ficou abaixo, a da direita acima e o ponto médio chegou bem perto.`,
          ],
          answer: r`$3{,}75$, $1{,}75$ e $2{,}625$ (exata: $\frac83$)`,
        },
      ],
    },
    {
      id: "limite",
      title: "Do somatório à integral",
      blocks: [
        {
          type: "formula",
          title: "Integral definida",
          text: r`$$\int_a^b f(x)\,dx=\lim_{n\to\infty}\sum_{i=1}^{n} f(x_i)\,\Delta x$$ Quando $f$ é contínua, o limite existe e não depende do ponto escolhido em cada pedaço.`,
        },
        {
          type: "formula",
          title: "Somas que aparecem nas contas",
          text: r`$$\sum_{i=1}^{n}1=n\qquad\sum_{i=1}^{n}i=\frac{n(n+1)}{2}\qquad\sum_{i=1}^{n}i^2=\frac{n(n+1)(2n+1)}{6}$$`,
        },
        {
          type: "example",
          statement: r`Calcule $\displaystyle\int_0^2 x^2\,dx$ pelo limite das somas pela direita.`,
          steps: [
            r`$\Delta x=\dfrac2n$ e $x_i=\dfrac{2i}{n}$, então $f(x_i)\,\Delta x=\dfrac{4i^2}{n^2}\cdot\dfrac2n=\dfrac{8i^2}{n^3}$.`,
            r`$\displaystyle\sum_{i=1}^{n}\frac{8i^2}{n^3}=\frac{8}{n^3}\cdot\frac{n(n+1)(2n+1)}{6}$.`,
            r`Quando $n\to\infty$, $\dfrac{(n+1)(2n+1)}{n^2}\to2$, e o limite fica $\dfrac{8\cdot2}{6}=\dfrac83$.`,
          ],
          answer: r`$\dfrac83$`,
        },
        {
          type: "text",
          text: r`Na prática, a integral se calcula pelo Teorema Fundamental do Cálculo. A soma de Riemann é o que dá sentido a ela, e aparece nas provas como "calcule pela definição" ou "escreva este limite como uma integral": em $\sum f\!\left(a+\tfrac{(b-a)i}{n}\right)\tfrac{b-a}{n}$, o $\tfrac{b-a}{n}$ vira $dx$.`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Dividindo $[1,3]$ em $n=4$ pedaços iguais, quanto vale $\Delta x$ e quais são as pontas direitas dos pedaços?`,
        hint: r`$\Delta x=\frac{b-a}{n}$.`,
        steps: [r`$\Delta x=\dfrac{3-1}{4}=0{,}5$; pontas direitas: $1{,}5;\ 2;\ 2{,}5;\ 3$.`],
        answer: r`$\Delta x=0{,}5$; pontos $1{,}5;\ 2;\ 2{,}5;\ 3$`,
      },
      {
        statement: r`Calcule a soma pela direita de $f(x)=2x$ em $[0,2]$ com $n=2$.`,
        hint: r`$\Delta x=1$, alturas em $x=1$ e $x=2$.`,
        steps: [r`$(f(1)+f(2))\cdot1=2+4=6$.`],
        answer: r`$6$ (a área exata é $4$)`,
      },
      {
        statement: r`Calcule a soma pela esquerda de $f(x)=2x$ em $[0,2]$ com $n=2$.`,
        hint: r`Alturas em $x=0$ e $x=1$.`,
        steps: [r`$(f(0)+f(1))\cdot1=0+2=2$.`],
        answer: r`$2$`,
      },
      {
        statement: r`Calcule $\displaystyle\sum_{i=1}^{4} i^2$.`,
        hint: r`Some direto ou use $\frac{n(n+1)(2n+1)}6$.`,
        steps: [r`$1+4+9+16=30$, e a fórmula dá $\frac{4\cdot5\cdot9}{6}=30$.`],
        answer: r`$30$`,
      },
    ],
    [
      {
        statement: r`Aproxime $\displaystyle\int_0^2 x^2\,dx$ pelo ponto médio com $n=2$.`,
        hint: r`Os pontos médios são $0{,}5$ e $1{,}5$.`,
        steps: [r`$\Delta x=1$: $(0{,}25+2{,}25)\cdot1=2{,}5$.`],
        answer: r`$2{,}5$`,
      },
      {
        statement: r`Aproxime $\displaystyle\int_1^3 \frac1x\,dx$ pela direita com $n=2$. A aproximação fica acima ou abaixo do valor exato?`,
        hint: r`$\frac1x$ é decrescente.`,
        steps: [
          r`$\Delta x=1$, alturas em $2$ e $3$: $\frac12+\frac13=\frac56\approx0{,}83$.`,
          r`Função decrescente medida pela direita: os retângulos ficam por baixo da curva. O valor exato é $\ln3\approx1{,}10$.`,
        ],
        answer: r`$\frac56$, abaixo do valor exato`,
      },
      {
        statement: r`Calcule $\displaystyle\sum_{i=1}^{n}(2i+1)$ em função de $n$.`,
        hint: r`Separe: $2\sum i+\sum1$.`,
        steps: [r`$2\cdot\dfrac{n(n+1)}{2}+n=n^2+n+n=n^2+2n$.`],
        answer: r`$n^2+2n$`,
      },
      {
        statement: r`Calcule a soma pela direita de $f(x)=x^3$ em $[0,1]$ com $n=2$.`,
        hint: r`$\Delta x=0{,}5$, alturas em $0{,}5$ e $1$.`,
        steps: [r`$(0{,}125+1)\cdot0{,}5=0{,}5625$.`],
        answer: r`$0{,}5625$ (a área exata é $0{,}25$)`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\int_0^3 2x\,dx$ pelo limite das somas pela direita.`,
        hint: r`$\Delta x=\frac3n$ e $x_i=\frac{3i}n$.`,
        steps: [
          r`$f(x_i)\,\Delta x=\dfrac{6i}{n}\cdot\dfrac3n=\dfrac{18i}{n^2}$.`,
          r`$\displaystyle\sum_{i=1}^n\frac{18i}{n^2}=\frac{18}{n^2}\cdot\frac{n(n+1)}2=\frac{9(n+1)}{n}$.`,
          r`Quando $n\to\infty$, isso tende a $9$.`,
        ],
        answer: r`$9$`,
      },
      {
        statement: r`Calcule $\displaystyle\int_0^1 x^2\,dx$ pela definição.`,
        hint: r`$\Delta x=\frac1n$ e $x_i=\frac in$.`,
        steps: [
          r`$\displaystyle\sum_{i=1}^n\frac{i^2}{n^2}\cdot\frac1n=\frac1{n^3}\cdot\frac{n(n+1)(2n+1)}6=\frac{(n+1)(2n+1)}{6n^2}$.`,
          r`O limite é $\dfrac26=\dfrac13$.`,
        ],
        answer: r`$\dfrac13$`,
      },
      {
        statement: r`Escreva como integral e calcule: $\displaystyle\lim_{n\to\infty}\sum_{i=1}^{n}\frac1n\sqrt{\frac in}$.`,
        understand: r`Procure o $\Delta x$ e o $x_i$ escondidos no somatório.`,
        hint: r`$\Delta x=\frac1n$ e $x_i=\frac in$ em $[0,1]$.`,
        steps: [
          r`É a soma pela direita de $f(x)=\sqrt x$ em $[0,1]$.`,
          r`$\displaystyle\int_0^1\sqrt x\,dx=\frac23x^{3/2}\Big|_0^1=\frac23$.`,
        ],
        answer: r`$\displaystyle\int_0^1\sqrt x\,dx=\frac23$`,
      },
      {
        statement: r`Aproxime $\displaystyle\int_0^2(4-x^2)\,dx$ pela esquerda com $n=4$ e diga se passou ou ficou abaixo do valor exato.`,
        hint: r`Em $[0,2]$, $4-x^2$ é decrescente.`,
        steps: [
          r`$\Delta x=0{,}5$, alturas em $0;\ 0{,}5;\ 1;\ 1{,}5$: $4+3{,}75+3+1{,}75=12{,}5$.`,
          r`$12{,}5\cdot0{,}5=6{,}25$.`,
          r`Decrescente medida pela esquerda: os retângulos passam da curva. O exato é $8-\frac83=\frac{16}3\approx5{,}33$.`,
        ],
        answer: r`$6{,}25$, acima do valor exato $\frac{16}3$`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\int_1^2 x^2\,dx$ pela definição.`,
        hint: r`$\Delta x=\frac1n$ e $x_i=1+\frac in$. Expanda $x_i^2$.`,
        steps: [
          r`$x_i^2=1+\dfrac{2i}n+\dfrac{i^2}{n^2}$.`,
          r`$\displaystyle\sum_{i=1}^n x_i^2\cdot\frac1n=\frac1n\left[n+\frac2n\cdot\frac{n(n+1)}2+\frac1{n^2}\cdot\frac{n(n+1)(2n+1)}6\right]$.`,
          r`$=1+\dfrac{n+1}{n}+\dfrac{(n+1)(2n+1)}{6n^2}\ \to\ 1+1+\dfrac13=\dfrac73$.`,
        ],
        answer: r`$\dfrac73$`,
        pitfalls: [r`Usar $x_i=\frac in$ quando o intervalo não começa em $0$: o ponto é $a+i\Delta x$.`],
      },
      {
        statement: r`Calcule $\displaystyle\lim_{n\to\infty}\sum_{i=1}^{n}\frac{n}{n^2+i^2}$.`,
        hint: r`Divida em cima e embaixo por $n^2$ para aparecer $\frac in$.`,
        steps: [
          r`$\dfrac{n}{n^2+i^2}=\dfrac1n\cdot\dfrac{1}{1+(i/n)^2}$.`,
          r`É a soma de Riemann de $\frac1{1+x^2}$ em $[0,1]$.`,
          r`$\displaystyle\int_0^1\frac{dx}{1+x^2}=\arctg1-\arctg0=\frac\pi4$.`,
        ],
        answer: r`$\dfrac\pi4$`,
      },
      {
        statement: r`Para $f(x)=x^2$ em $[0,1]$, mostre que a diferença entre a soma pela direita e a pela esquerda é $\frac1n$. Quantos retângulos garantem erro de no máximo $0{,}01$?`,
        hint: r`Na diferença, quase tudo se cancela: sobra $f(b)\Delta x-f(a)\Delta x$.`,
        steps: [
          r`$R_n-L_n=\big(f(x_n)-f(x_0)\big)\Delta x=(1-0)\cdot\dfrac1n=\dfrac1n$.`,
          r`Como $f$ é crescente, a integral está entre $L_n$ e $R_n$: o erro de qualquer uma delas é no máximo $\frac1n$.`,
          r`$\dfrac1n\le0{,}01$ pede $n\ge100$.`,
        ],
        answer: r`$R_n-L_n=\frac1n$; $n\ge100$`,
      },
      {
        statement: r`Mostre pela definição que $\displaystyle\int_0^b x\,dx=\frac{b^2}2$ para $b>0$.`,
        hint: r`$\Delta x=\frac bn$ e $x_i=\frac{bi}n$.`,
        steps: [
          r`$\displaystyle\sum_{i=1}^n\frac{bi}{n}\cdot\frac bn=\frac{b^2}{n^2}\cdot\frac{n(n+1)}2$.`,
          r`O limite é $\dfrac{b^2}2$: a área do triângulo de base $b$ e altura $b$.`,
        ],
        answer: r`$\dfrac{b^2}2$`,
      },
    ],
  ],
  moreTopics: ["Soma de Riemann", "Integral definida"],
};
