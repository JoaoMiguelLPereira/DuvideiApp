import type { Reforco } from "./types";

const r = String.raw;

/** Cálculo 1 e 2: integral definida, TFC, métodos, impróprias e aplicações. */
export const CALCULO_1_INTEGRAIS: Record<string, Reforco> = {
  "introducao-a-integral": {
    after: [
      {
        id: "somas-de-riemann-ideia",
        title: "De onde vem a integral: somar retângulos",
        blocks: [
          {
            type: "text",
            text: r`Para achar a área sob $y=f(x)$ entre $a$ e $b$, cortamos $[a,b]$ em $n$ pedaços de largura $\Delta x=\frac{b-a}n$ e, em cada pedaço, erguemos um retângulo com a altura da função num ponto $x_i^*$. A soma das áreas é a **soma de Riemann**. Com retângulos cada vez mais finos, ela se aproxima da área exata.`,
          },
          {
            type: "formula",
            title: "Integral definida",
            text: r`$$\int_a^bf(x)\,dx=\lim_{n\to\infty}\sum_{i=1}^nf(x_i^*)\,\Delta x$$`,
          },
          {
            type: "plot",
            plot: {
              alt: "Parábola y = x² entre 0 e 2 com quatro retângulos de Riemann, com altura tomada no ponto do meio de cada intervalo.",
              caption: r`Quatro retângulos (ponto do meio) aproximando $\int_0^2x^2\,dx=\frac83$.`,
              x: [0, 2.2],
              y: [0, 4.5],
              curves: [{ f: (x) => x * x, label: "y = x²", color: 1 }],
              rectangles: { f: (x) => x * x, from: 0, to: 2, count: 4 },
            },
          },
          {
            type: "example",
            statement: r`Aproxime $\int_0^2x^2\,dx$ com $4$ retângulos de altura tomada na ponta direita.`,
            steps: [
              r`$\Delta x=0{,}5$; pontas direitas $0{,}5;\ 1;\ 1{,}5;\ 2$.`,
              r`$(0{,}25+1+2{,}25+4)\cdot0{,}5=3{,}75$.`,
            ],
            answer: r`$\approx3{,}75$ (o valor exato é $\frac83\approx2{,}67$; a ponta direita superestima porque $x^2$ cresce)`,
          },
        ],
      },
      {
        id: "propriedades-integral",
        title: "Propriedades e área com sinal",
        blocks: [
          {
            type: "list",
            items: [
              r`$\int_a^b(\alpha f+\beta g)=\alpha\int_a^bf+\beta\int_a^bg$.`,
              r`$\int_a^bf=\int_a^cf+\int_c^bf$ (dá para quebrar o intervalo).`,
              r`$\int_b^af=-\int_a^bf$ e $\int_a^af=0$.`,
              r`Se $f$ é ímpar, $\int_{-a}^af=0$; se é par, $\int_{-a}^af=2\int_0^af$.`,
            ],
          },
          {
            type: "warning",
            text: r`A integral conta com **sinal**: o que fica abaixo do eixo $x$ entra negativo. $\int_0^{2\pi}\sen x\,dx=0$, mas a área entre a curva e o eixo é $4$. Para área geométrica, integre $|f|$ (quebrando onde $f$ troca de sinal).`,
          },
          {
            type: "example",
            statement: r`Calcule $\int_0^2\sqrt{4-x^2}\,dx$ sem achar primitiva.`,
            steps: [r`$y=\sqrt{4-x^2}$ é a metade de cima do círculo de raio $2$.`, r`De $0$ a $2$ temos um quarto do círculo: $\frac14\pi\cdot2^2$.`],
            answer: r`$\pi$`,
          },
        ],
      },
    ],
    exercises: [
      [
        {
          statement: r`Calcule $\displaystyle\int_0^2x\,dx$ pela área.`,
          hint: r`É um triângulo.`,
          steps: [r`Base $2$, altura $2$: $\frac{2\cdot2}2$.`],
          answer: r`$2$`,
        },
        {
          statement: r`Calcule $\displaystyle\int_0^35\,dx$.`,
          hint: r`Retângulo.`,
          steps: [r`$5\cdot3$.`],
          answer: r`$15$`,
        },
        {
          statement: r`Calcule $\displaystyle\int_{-1}^1x^3\,dx$.`,
          hint: r`$x^3$ é ímpar.`,
          steps: [r`As áreas dos dois lados se cancelam.`],
          answer: r`$0$`,
        },
        {
          statement: r`Calcule $\displaystyle\int_0^1x^2\,dx$.`,
          hint: r`Primitiva $\frac{x^3}3$.`,
          steps: [r`$\frac13-0$.`],
          answer: r`$\dfrac13$`,
        },
      ],
      [
        {
          statement: r`Calcule $\displaystyle\int_1^2(x^2+1)\,dx$.`,
          hint: r`$\left[\frac{x^3}3+x\right]_1^2$.`,
          steps: [r`$\left(\frac83+2\right)-\left(\frac13+1\right)$.`],
          answer: r`$\dfrac{10}3$`,
        },
        {
          statement: r`Calcule $\displaystyle\int_0^\pi\sen x\,dx$.`,
          hint: r`$[-\cos x]_0^\pi$.`,
          steps: [r`$-\cos\pi+\cos0=1+1$.`],
          answer: r`$2$`,
        },
        {
          statement: r`Calcule $\displaystyle\int_0^2\sqrt{4-x^2}\,dx$ pela geometria.`,
          hint: r`Quarto de círculo de raio $2$.`,
          steps: [r`$\frac14\pi\cdot4$.`],
          answer: r`$\pi$`,
        },
        {
          statement: r`Se $\displaystyle\int_0^3f=5$ e $\displaystyle\int_0^1f=2$, quanto vale $\displaystyle\int_1^3f$?`,
          hint: r`$\int_0^3=\int_0^1+\int_1^3$.`,
          steps: [r`$5-2$.`],
          answer: r`$3$`,
        },
        {
          statement: r`Calcule $\displaystyle\int_0^1e^x\,dx$.`,
          hint: r`$[e^x]_0^1$.`,
          steps: [r`$e-1$.`],
          answer: r`$e-1$`,
        },
      ],
      [
        {
          statement: r`Calcule $\displaystyle\int_{-2}^2|x|\,dx$.`,
          hint: r`Dois triângulos.`,
          steps: [r`$2\cdot\frac{2\cdot2}2$.`],
          answer: r`$4$`,
        },
        {
          statement: r`Calcule $\displaystyle\int_0^{2\pi}\sen x\,dx$ e a área entre $y=\sen x$ e o eixo $x$ em $[0,2\pi]$.`,
          hint: r`A segunda metade fica abaixo do eixo.`,
          steps: [r`Integral: $2+(-2)=0$. Área: $2+2$.`],
          answer: r`Integral $0$; área $4$`,
        },
        {
          statement: r`Calcule $\displaystyle\int_1^4\frac{dx}{\sqrt x}$.`,
          hint: r`Primitiva $2\sqrt x$.`,
          steps: [r`$2\cdot2-2\cdot1$.`],
          answer: r`$2$`,
        },
        {
          statement: r`Aproxime $\displaystyle\int_0^2x^2\,dx$ com $4$ retângulos de altura na ponta direita.`,
          hint: r`$\Delta x=0{,}5$.`,
          steps: [r`$0{,}5\,(0{,}25+1+2{,}25+4)$.`],
          answer: r`$3{,}75$ (exato: $\frac83$)`,
        },
        {
          statement: r`Calcule $\displaystyle\int_2^0x\,dx$.`,
          hint: r`Trocar os limites troca o sinal.`,
          steps: [r`$-\int_0^2x\,dx=-2$.`],
          answer: r`$-2$`,
        },
      ],
      [
        {
          statement: r`Calcule $\displaystyle\lim_{n\to\infty}\frac1n\sum_{i=1}^n\left(\frac in\right)^2$ reconhecendo uma integral.`,
          hint: r`Soma de Riemann de $x^2$ em $[0,1]$ com $\Delta x=\frac1n$.`,
          steps: [r`$\int_0^1x^2\,dx$.`],
          answer: r`$\dfrac13$`,
        },
        {
          statement: r`Calcule $\displaystyle\int_{-3}^3\sqrt{9-x^2}\,dx$.`,
          hint: r`Meio círculo de raio $3$.`,
          steps: [r`$\frac12\pi\cdot9$.`],
          answer: r`$\dfrac{9\pi}2$`,
        },
        {
          statement: r`Calcule $\displaystyle\int_{-1}^1(x^3+2)\,dx$.`,
          hint: r`A parte ímpar some.`,
          steps: [r`$0+2\cdot2$.`],
          answer: r`$4$`,
        },
        {
          statement: r`Calcule $\displaystyle\int_0^2f(x)\,dx$, com $f(x)=1$ para $x<1$ e $f(x)=3$ para $x\ge1$.`,
          hint: r`Quebre em $x=1$.`,
          steps: [r`$1\cdot1+3\cdot1$.`],
          answer: r`$4$`,
        },
      ],
    ],
  },

  "teorema-fundamental-do-calculo": {
    after: [
      {
        id: "duas-partes",
        title: "As duas partes do teorema",
        blocks: [
          {
            type: "text",
            text: r`**Parte 1**: se $f$ é contínua, a função "área acumulada" $F(x)=\int_a^xf(t)\,dt$ é derivável e $F'(x)=f(x)$. Integrar e derivar se desfazem. **Parte 2**: para calcular $\int_a^bf$, basta uma primitiva qualquer $G$: $\int_a^bf=G(b)-G(a)$.`,
          },
          {
            type: "formula",
            title: "Limites variáveis (com a regra da cadeia)",
            text: r`$$\frac{d}{dx}\int_{u(x)}^{v(x)}f(t)\,dt=f\big(v(x)\big)\,v'(x)-f\big(u(x)\big)\,u'(x)$$`,
          },
          {
            type: "example",
            statement: r`Derive $F(x)=\displaystyle\int_x^{x^2}e^t\,dt$.`,
            steps: [r`$v=x^2$, $v'=2x$; $u=x$, $u'=1$.`],
            answer: r`$F'(x)=2xe^{x^2}-e^x$`,
          },
          {
            type: "warning",
            text: r`A parte 2 exige $f$ **contínua** em todo $[a,b]$. Em $\int_{-1}^1\frac{dx}{x^2}$, a conta $\left[-\frac1x\right]_{-1}^1=-2$ está errada: $\frac1{x^2}$ explode em $0$ e a integral (imprópria) diverge.`,
          },
        ],
      },
    ],
  },

  "metodos-de-integracao-parte-1": {
    after: [
      {
        id: "como-escolher",
        title: "Como escolher o método",
        blocks: [
          {
            type: "text",
            text: r`**Substituição**: procure uma função "de dentro" cuja derivada também apareça (a menos de constante). Faça $u=$ essa função, troque $dx$ por $\frac{du}{u'}$ e veja se todo $x$ some.`,
          },
          {
            type: "example",
            statement: r`Calcule $\displaystyle\int x\cos(x^2)\,dx$.`,
            steps: [r`$u=x^2$, $du=2x\,dx$: $x\,dx=\frac{du}2$.`, r`$\frac12\int\cos u\,du=\frac12\sen u$.`],
            answer: r`$\dfrac{\sen(x^2)}2+C$`,
          },
          {
            type: "text",
            text: r`**Por partes**, $\int u\,dv=uv-\int v\,du$: serve para produtos de tipos diferentes. Para escolher $u$, use a ordem **LIATE**: Logaritmo, Inversa trigonométrica, Algébrica (polinômio), Trigonométrica, Exponencial. O que vem primeiro é o $u$ (vai ser derivado); o resto é $dv$.`,
          },
          {
            type: "example",
            statement: r`Calcule $\displaystyle\int xe^{2x}\,dx$.`,
            steps: [
              r`$u=x$ (algébrica), $dv=e^{2x}dx$: $du=dx$, $v=\frac{e^{2x}}2$.`,
              r`$\frac{xe^{2x}}2-\int\frac{e^{2x}}2dx=\frac{xe^{2x}}2-\frac{e^{2x}}4$.`,
            ],
            answer: r`$\dfrac{e^{2x}(2x-1)}{4}+C$`,
          },
          {
            type: "warning",
            text: r`Numa integral definida com substituição, troque também os limites ($x=a\Rightarrow u=u(a)$) ou volte para $x$ antes de substituir os números. Misturar os dois dá erro.`,
          },
        ],
      },
    ],
  },

  "integrais-improprias": {
    after: [
      {
        id: "dois-tipos-comparacao",
        title: "Os dois tipos e o teste da comparação",
        blocks: [
          {
            type: "list",
            items: [
              r`**Tipo 1, intervalo infinito**: $\int_a^\infty f=\lim_{b\to\infty}\int_a^bf$.`,
              r`**Tipo 2, função que explode**: se $f$ explode em $a$, $\int_a^bf=\lim_{c\to a^+}\int_c^bf$. Se explode no meio, quebre a integral nesse ponto.`,
              r`Converge se o limite é finito; caso contrário, diverge. Com integral quebrada em duas, **as duas** precisam convergir.`,
            ],
          },
          {
            type: "formula",
            title: "As integrais p (referência)",
            text: r`$$\int_1^\infty\frac{dx}{x^p}\ \text{converge}\iff p>1,\qquad\int_0^1\frac{dx}{x^p}\ \text{converge}\iff p<1$$`,
          },
          {
            type: "text",
            text: r`**Comparação**: se $0\le f\le g$ e $\int g$ converge, então $\int f$ converge; se $\int f$ diverge, $\int g$ diverge. Serve quando não dá para achar a primitiva: compare com uma integral $p$.`,
          },
          {
            type: "example",
            statement: r`$\displaystyle\int_1^\infty\frac{dx}{x^3+1}$ converge?`,
            steps: [r`Para $x\ge1$: $0<\frac1{x^3+1}<\frac1{x^3}$.`, r`$\int_1^\infty\frac{dx}{x^3}$ converge ($p=3>1$).`],
            answer: r`Converge, por comparação`,
          },
        ],
      },
    ],
  },

  "calculo-de-areas": {
    after: [
      {
        id: "roteiro-areas",
        title: "Roteiro para área entre curvas",
        blocks: [
          {
            type: "list",
            items: [
              r`Ache os pontos de **interseção**: iguale as funções.`,
              r`Veja **quem está em cima** em cada pedaço (teste um ponto ou faça um esboço).`,
              r`Integre **(de cima) − (de baixo)** em cada pedaço; se as curvas se cruzam, quebre a integral.`,
            ],
          },
          {
            type: "example",
            statement: r`Ache a área entre $y=x^2$ e $y=x+2$.`,
            steps: [
              r`$x^2=x+2$: $x=-1$ e $x=2$. Em $x=0$: $0<2$, então a reta está em cima.`,
              r`$\int_{-1}^2(x+2-x^2)\,dx=\left[\frac{x^2}2+2x-\frac{x^3}3\right]_{-1}^2=\frac{10}3+\frac76$.`,
            ],
            answer: r`$\dfrac92$`,
          },
          {
            type: "plot",
            plot: {
              alt: "Região entre a parábola y = x² (embaixo) e a reta y = x + 2 (em cima), de x = -1 a x = 2.",
              caption: r`Área entre $y=x+2$ e $y=x^2$.`,
              x: [-2, 3],
              y: [-1, 6],
              curves: [
                { f: (x) => x + 2, label: "y = x + 2", color: 1 },
                { f: (x) => x * x, label: "y = x²", color: 2 },
              ],
              area: { top: (x) => x + 2, bottom: (x) => x * x, from: -1, to: 2 },
            },
          },
        ],
      },
      {
        id: "integrar-em-y",
        title: "Quando é melhor integrar em y",
        blocks: [
          {
            type: "text",
            text: r`Se a região é limitada por curvas do tipo $x=g(y)$, ou se em $x$ seria preciso quebrar em vários pedaços, integre em $y$: **(da direita) − (da esquerda)**, com $y$ entre as interseções.`,
          },
          {
            type: "example",
            statement: r`Ache a área entre $x=y^2$ e $x=y+2$.`,
            steps: [r`$y^2=y+2$: $y=-1$ e $y=2$; a reta fica à direita.`, r`$\int_{-1}^2(y+2-y^2)\,dy$.`],
            answer: r`$\dfrac92$`,
          },
        ],
      },
    ],
    exercises: [
      [
        {
          statement: r`Ache a área sob $y=x^2$ de $x=0$ a $x=3$.`,
          hint: r`$\int_0^3x^2\,dx$.`,
          steps: [r`$\frac{27}3$.`],
          answer: r`$9$`,
        },
        {
          statement: r`Ache a área sob $y=\sqrt x$ de $x=0$ a $x=4$.`,
          hint: r`Primitiva $\frac23x^{3/2}$.`,
          steps: [r`$\frac23\cdot8$.`],
          answer: r`$\dfrac{16}3$`,
        },
        {
          statement: r`Ache a área sob $y=e^x$ de $x=0$ a $x=\ln2$.`,
          hint: r`$[e^x]_0^{\ln2}$.`,
          steps: [r`$2-1$.`],
          answer: r`$1$`,
        },
        {
          statement: r`Ache a área sob $y=\frac1x$ de $x=1$ a $x=e$.`,
          hint: r`$[\ln x]_1^e$.`,
          steps: [r`$1-0$.`],
          answer: r`$1$`,
        },
        {
          statement: r`Ache a área sob $y=\sen x$ de $0$ a $\pi$.`,
          hint: r`$[-\cos x]_0^\pi$.`,
          steps: [r`$1+1$.`],
          answer: r`$2$`,
        },
      ],
      [
        {
          statement: r`Ache a área entre $y=x^2$ e $y=x+2$.`,
          hint: r`Interseções em $-1$ e $2$; a reta fica em cima.`,
          steps: [r`$\int_{-1}^2(x+2-x^2)\,dx$.`],
          answer: r`$\dfrac92$`,
        },
        {
          statement: r`Ache a área entre $y=x$ e $y=x^3$ no primeiro quadrante.`,
          hint: r`Entre $0$ e $1$, $x\ge x^3$.`,
          steps: [r`$\int_0^1(x-x^3)\,dx=\frac12-\frac14$.`],
          answer: r`$\dfrac14$`,
        },
        {
          statement: r`Ache a área entre $y=4-x^2$ e o eixo $x$.`,
          hint: r`Raízes $\pm2$.`,
          steps: [r`$\int_{-2}^2(4-x^2)\,dx=16-\frac{16}3$.`],
          answer: r`$\dfrac{32}3$`,
        },
        {
          statement: r`Ache a área entre $y=\sqrt x$ e $y=x$.`,
          hint: r`Entre $0$ e $1$, $\sqrt x\ge x$.`,
          steps: [r`$\frac23-\frac12$.`],
          answer: r`$\dfrac16$`,
        },
      ],
      [
        {
          statement: r`Ache a área total entre $y=x^3$ e $y=x$.`,
          hint: r`Cruzam em $-1$, $0$ e $1$; as duas partes são iguais por simetria.`,
          steps: [r`$2\int_0^1(x-x^3)\,dx=2\cdot\frac14$.`],
          answer: r`$\dfrac12$`,
          pitfalls: [r`Integrar $x-x^3$ de $-1$ a $1$ direto: as duas partes se cancelam e dá $0$.`],
        },
        {
          statement: r`Ache a área entre $x=y^2$ e $x=y+2$.`,
          hint: r`Integre em $y$, de $-1$ a $2$.`,
          steps: [r`$\int_{-1}^2(y+2-y^2)\,dy$.`],
          answer: r`$\dfrac92$`,
        },
        {
          statement: r`Ache a área entre $y=\sen x$ e $y=\cos x$ de $x=0$ a $x=\frac\pi2$.`,
          hint: r`Elas se cruzam em $\frac\pi4$; as duas partes são iguais.`,
          steps: [r`$2\int_0^{\pi/4}(\cos x-\sen x)\,dx=2\left(\sqrt2-1\right)$.`],
          answer: r`$2\sqrt2-2$`,
        },
        {
          statement: r`Ache a área entre $y=x$ e $y=\frac1x$, de $x=1$ a $x=2$.`,
          hint: r`$x\ge\frac1x$ em $[1,2]$.`,
          steps: [r`$\left[\frac{x^2}2-\ln x\right]_1^2=2-\ln2-\frac12$.`],
          answer: r`$\dfrac32-\ln2$`,
        },
        {
          statement: r`Ache a área sob $y=xe^{-x}$ de $x=0$ a $x=1$.`,
          hint: r`Por partes: primitiva $-(x+1)e^{-x}$.`,
          steps: [r`$-2e^{-1}+1$.`],
          answer: r`$1-\dfrac2e$`,
        },
      ],
      [
        {
          statement: r`Ache a área da elipse $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$.`,
          hint: r`$4\int_0^ab\sqrt{1-\frac{x^2}{a^2}}\,dx$; a integral é um quarto de círculo esticado.`,
          steps: [r`Com $x=at$: $4ab\int_0^1\sqrt{1-t^2}\,dt=4ab\cdot\frac\pi4$.`],
          answer: r`$\pi ab$`,
        },
        {
          statement: r`Ache a área entre $y=x^2-2x$ e $y=x$.`,
          hint: r`Interseções em $0$ e $3$.`,
          steps: [r`$\int_0^3(3x-x^2)\,dx=\frac{27}2-9$.`],
          answer: r`$\dfrac92$`,
        },
        {
          statement: r`A região entre $y=x^2$ e $y=4$ tem área $\frac{32}3$. Para que valor de $c$ a reta $y=c$ a divide em duas partes de mesma área?`,
          hint: r`Área entre $y=x^2$ e $y=c$: $\frac43c^{3/2}$.`,
          steps: [r`$\frac43c^{3/2}=\frac{16}3$: $c^{3/2}=4$.`],
          answer: r`$c=\sqrt[3]{16}\approx2{,}52$`,
        },
        {
          statement: r`Ache a área entre $y=\ln x$, o eixo $x$ e a reta $x=e$.`,
          hint: r`$\int_1^e\ln x\,dx$.`,
          steps: [r`$[x\ln x-x]_1^e=0-(-1)$.`],
          answer: r`$1$`,
        },
      ],
    ],
  },

  "calculo-de-volumes": {
    after: [
      {
        id: "discos-ou-cascas",
        title: "Discos ou cascas?",
        blocks: [
          {
            type: "formula",
            title: "Os dois métodos (rotação em torno de um eixo)",
            text: r`**Discos/arruelas** (fatias perpendiculares ao eixo): $V=\pi\int_a^b\left(R^2-r^2\right)dx$. **Cascas** (tiras paralelas ao eixo): $V=2\pi\int_a^b(\text{raio})(\text{altura})\,dx$.`,
          },
          {
            type: "list",
            items: [
              r`Girando em torno do eixo $x$ com $y=f(x)$: discos em $x$ costumam ser o caminho direto.`,
              r`Girando em torno do eixo $y$ com $y=f(x)$: cascas em $x$ evitam ter de isolar $x$ em função de $y$.`,
              r`Eixo deslocado ($y=k$ ou $x=k$): o raio é a **distância** até o eixo, como $|k-y|$ ou $|x-k|$.`,
            ],
          },
          {
            type: "example",
            statement: r`A região entre $y=x$ e $y=x^2$ gira em torno do eixo $y$. Qual é o volume?`,
            steps: [r`Cascas: raio $x$, altura $x-x^2$, com $0\le x\le1$.`, r`$2\pi\int_0^1x(x-x^2)\,dx=2\pi\left(\frac13-\frac14\right)$.`],
            answer: r`$\dfrac\pi6$`,
          },
        ],
      },
    ],
  },

  "comprimento-de-arco": {
    after: [
      {
        id: "de-onde-vem",
        title: "De onde vem a fórmula",
        blocks: [
          {
            type: "text",
            text: r`Aproxime a curva por pequenos segmentos. Um pedaço com variação $\Delta x$ na horizontal e $\Delta y\approx f'(x)\Delta x$ na vertical mede, por Pitágoras, $\sqrt{\Delta x^2+\Delta y^2}=\sqrt{1+f'(x)^2}\,\Delta x$. Somando e passando ao limite, sai a integral.`,
          },
          {
            type: "formula",
            title: "Comprimento: gráfico e curva paramétrica",
            text: r`$$L=\int_a^b\sqrt{1+f'(x)^2}\,dx\qquad\qquad L=\int_{t_0}^{t_1}\sqrt{x'(t)^2+y'(t)^2}\,dt$$`,
          },
          {
            type: "warning",
            text: r`Quase sempre $\sqrt{1+f'^2}$ não tem primitiva elementar. Os exercícios "que fecham" são montados para que $1+f'^2$ vire um quadrado perfeito, como $\left(a+b\right)^2$ a partir de $\left(a-b\right)^2+4ab$. Procure esse quadrado.`,
          },
          {
            type: "example",
            statement: r`Ache o comprimento de $y=\dfrac{x^3}3+\dfrac1{4x}$ de $x=1$ a $x=2$.`,
            steps: [
              r`$y'=x^2-\frac1{4x^2}$, então $1+y'^2=\left(x^2+\frac{1}{4x^2}\right)^2$.`,
              r`$L=\int_1^2\left(x^2+\frac1{4x^2}\right)dx=\left[\frac{x^3}3-\frac1{4x}\right]_1^2=\frac73+\frac18$.`,
            ],
            answer: r`$\dfrac{59}{24}$`,
          },
        ],
      },
    ],
  },
};
