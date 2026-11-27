import type { Lesson } from "../types";

const r = String.raw;

export const tfc: Lesson = {
  slug: "teorema-fundamental-do-calculo",
  title: "Teorema Fundamental do Cálculo",
  summary: "Integral definida, as duas partes do teorema e o valor médio.",
  goals: [
    "Calcular integrais definidas com primitivas",
    "Derivar funções definidas por integrais",
    "Calcular o valor médio de uma função",
  ],
  sections: [
    {
      id: "teorema",
      title: "O teorema",
      blocks: [
        {
          type: "formula",
          title: "As duas partes",
          text: r`$$\frac{d}{dx}\int_a^{x}f(t)\,dt=f(x)\qquad\qquad \int_a^bf(x)\,dx=F(b)-F(a)$$ com $F$ qualquer primitiva de $f$. Com limite variável $g(x)$, a cadeia multiplica por $g'(x)$.`,
        },
        {
          type: "example",
          statement: r`Derive $F(x)=\displaystyle\int_x^{x^2}e^{t^2}\,dt$.`,
          steps: [r`Limite de cima: $e^{x^4}\cdot2x$. Limite de baixo entra com sinal de menos: $-e^{x^2}$.`],
          answer: r`$F'(x)=2xe^{x^4}-e^{x^2}$`,
        },
      ],
    },
    {
      id: "valor-medio",
      title: "Valor médio",
      blocks: [
        {
          type: "formula",
          title: "Média de f em [a, b]",
          text: r`$$\bar f=\frac1{b-a}\int_a^bf(x)\,dx$$`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Calcule $\displaystyle\int_0^2(3x^2-2x)\,dx$.`,
        hint: r`Primitiva $x^3-x^2$.`,
        steps: [r`$8-4$.`],
        answer: r`$4$`,
      },
      {
        statement: r`Derive $F(x)=\displaystyle\int_1^x\sqrt{1+t^2}\,dt$.`,
        hint: r`Parte 1 do teorema.`,
        steps: [r`Troque $t$ por $x$.`],
        answer: r`$F'(x)=\sqrt{1+x^2}$`,
      },
    ],
    [
      {
        statement: r`Derive $F(x)=\displaystyle\int_0^{\sen x}\frac{dt}{1+t^2}$.`,
        hint: r`Cadeia com $g(x)=\sen x$.`,
        steps: [r`$\dfrac{1}{1+\sen^2x}\cdot\cos x$.`],
        answer: r`$F'(x)=\dfrac{\cos x}{1+\sen^2x}$`,
      },
    ],
    [
      {
        statement: r`Qual é o valor médio de $\sen x$ em $[0,\pi]$?`,
        hint: r`$\int_0^\pi\sen x\,dx=2$.`,
        steps: [r`$\dfrac{1}{\pi}\cdot2$.`],
        answer: r`$\dfrac2\pi$`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\int_{-1}^{2}|x|\,dx$.`,
        hint: r`Separe em $0$.`,
        steps: [r`$\displaystyle\int_{-1}^0(-x)\,dx+\int_0^2x\,dx=\frac12+2$.`],
        answer: r`$\dfrac52$`,
      },
    ],
  ],
  moreTopics: ["integrais"],
};

export const metodos1: Lesson = {
  slug: "metodos-de-integracao-parte-1",
  title: "Métodos de Integração – Parte I",
  summary: "Substituição e integração por partes.",
  goals: [
    "Escolher a substituição certa",
    "Integrar por partes, inclusive quando a integral volta",
  ],
  sections: [
    {
      id: "substituicao",
      title: "Substituição",
      blocks: [
        {
          type: "text",
          text: r`Procure uma função cuja derivada também apareça multiplicando. Chame-a de $u$; em integral definida, troque também os limites.`,
        },
        {
          type: "example",
          statement: r`Calcule $\displaystyle\int x\cos(x^2)\,dx$.`,
          steps: [r`$u=x^2$, $du=2x\,dx$: $\frac12\displaystyle\int\cos u\,du$.`],
          answer: r`$\dfrac{\sen(x^2)}{2}+C$`,
        },
      ],
    },
    {
      id: "partes",
      title: "Por partes",
      blocks: [
        {
          type: "formula",
          title: "Integração por partes",
          text: r`$$\int u\,dv=uv-\int v\,du$$ Para $u$, prefira nesta ordem: logaritmo, inversa trigonométrica, potência de $x$, trigonométrica, exponencial.`,
        },
        {
          type: "example",
          statement: r`Calcule $\displaystyle\int x\ln x\,dx$.`,
          steps: [r`$u=\ln x$, $dv=x\,dx$: $\dfrac{x^2\ln x}{2}-\displaystyle\int\frac x2\,dx$.`],
          answer: r`$\dfrac{x^2\ln x}{2}-\dfrac{x^2}{4}+C$`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Calcule $\displaystyle\int\frac{\ln x}{x}\,dx$.`,
        hint: r`$u=\ln x$.`,
        steps: [r`$du=\frac{dx}x$: $\displaystyle\int u\,du$.`],
        answer: r`$\dfrac{(\ln x)^2}{2}+C$`,
      },
      {
        statement: r`Calcule $\displaystyle\int_0^{\pi/2}x\sen x\,dx$.`,
        hint: r`Por partes com $u=x$.`,
        steps: [r`$\left[-x\cos x\right]_0^{\pi/2}+\displaystyle\int_0^{\pi/2}\cos x\,dx=0+1$.`],
        answer: r`$1$`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\int\frac{x}{\sqrt{1+x^2}}\,dx$.`,
        hint: r`$u=1+x^2$.`,
        steps: [r`$\frac12\displaystyle\int u^{-1/2}\,du=u^{1/2}$.`],
        answer: r`$\sqrt{1+x^2}+C$`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\int e^x\sen x\,dx$.`,
        hint: r`Por partes duas vezes; a integral volta.`,
        steps: [
          r`$I=-e^x\cos x+\displaystyle\int e^x\cos x\,dx=-e^x\cos x+e^x\sen x-I$.`,
        ],
        answer: r`$\dfrac{e^x(\sen x-\cos x)}{2}+C$`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\int\operatorname{arctg}x\,dx$.`,
        hint: r`Por partes com $u=\operatorname{arctg}x$ e $dv=dx$.`,
        steps: [r`$x\operatorname{arctg}x-\displaystyle\int\frac{x}{1+x^2}\,dx$.`],
        answer: r`$x\operatorname{arctg}x-\dfrac12\ln(1+x^2)+C$`,
      },
    ],
  ],
  moreTopics: ["integrais", "tecnicas-de-integracao"],
};

export const improprias1: Lesson = {
  slug: "integrais-improprias",
  title: "Integrais impróprias",
  summary: "Integrais com limite infinito ou função ilimitada, e o teste da comparação.",
  goals: [
    "Calcular integrais impróprias por limite",
    "Decidir convergência por comparação",
  ],
  sections: [
    {
      id: "definicao",
      title: "Definição",
      blocks: [
        {
          type: "text",
          text: r`Troque o infinito, ou o ponto onde a função explode, por uma variável; calcule normalmente e tome o limite. Se ele for finito, a integral **converge**.`,
        },
        {
          type: "formula",
          title: "Para comparar",
          text: r`$$\int_1^\infty\frac{dx}{x^p}\ \text{converge}\iff p>1\qquad\qquad \int_0^1\frac{dx}{x^p}\ \text{converge}\iff p<1$$ Se $0\le f\le g$ e $\int g$ converge, então $\int f$ converge.`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Calcule $\displaystyle\int_1^\infty\frac{dx}{x^2}$.`,
        hint: r`$\left[-\frac1x\right]_1^t$.`,
        steps: [r`$1-\frac1t\to1$.`],
        answer: r`$1$`,
      },
      {
        statement: r`Calcule $\displaystyle\int_0^1\ln x\,dx$.`,
        hint: r`Primitiva $x\ln x-x$; e $s\ln s\to0$.`,
        steps: [r`$\left[x\ln x-x\right]_s^1=-1-(s\ln s-s)\to-1$.`],
        answer: r`$-1$`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\int_0^\infty\frac{dx}{1+x^2}$.`,
        hint: r`$\operatorname{arctg}$.`,
        steps: [r`$\operatorname{arctg}t\to\frac\pi2$.`],
        answer: r`$\dfrac\pi2$`,
      },
    ],
    [
      {
        statement: r`Decida se $\displaystyle\int_1^\infty e^{-x^2}\,dx$ converge.`,
        hint: r`Para $x\ge1$, $x^2\ge x$.`,
        steps: [r`$0<e^{-x^2}\le e^{-x}$, e $\displaystyle\int_1^\infty e^{-x}\,dx=\frac1e$ converge.`],
        answer: r`Converge`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\int_0^\infty e^{-x}\sen x\,dx$.`,
        hint: r`Primitiva $-\frac{e^{-x}(\sen x+\cos x)}{2}$.`,
        steps: [r`Em $\infty$, o termo vai a $0$. Em $0$: $-\frac12$. Resultado: $0-\left(-\frac12\right)$.`],
        answer: r`$\dfrac12$`,
      },
    ],
  ],
  moreTopics: [],
};

export const volumes: Lesson = {
  slug: "calculo-de-volumes",
  title: "Cálculo de volumes",
  summary: "Sólidos de revolução por discos, arruelas e cascas cilíndricas.",
  goals: [
    "Usar discos e arruelas",
    "Usar cascas cilíndricas",
    "Escolher o método mais simples",
  ],
  sections: [
    {
      id: "discos",
      title: "Discos e arruelas",
      blocks: [
        {
          type: "formula",
          title: "Girando em torno do eixo x",
          text: r`$$V=\pi\int_a^bf(x)^2\,dx\qquad\text{arruela: } V=\pi\int_a^b\left(R(x)^2-r(x)^2\right)dx$$ $R$ é o raio de fora e $r$, o de dentro.`,
        },
      ],
    },
    {
      id: "cascas",
      title: "Cascas cilíndricas",
      blocks: [
        {
          type: "formula",
          title: "Girando em torno do eixo y",
          text: r`$$V=2\pi\int_a^bx\,f(x)\,dx$$ Use cascas quando, com discos, seria preciso isolar $x$ em função de $y$.`,
        },
        {
          type: "example",
          statement: r`A região sob $y=\sen x$, $0\le x\le\pi$, gira em torno do eixo $y$. Qual é o volume?`,
          steps: [r`$2\pi\displaystyle\int_0^\pi x\sen x\,dx=2\pi\cdot\pi$, pois $\int_0^\pi x\sen x\,dx=\pi$ (por partes).`],
          answer: r`$2\pi^2$`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Gire $y=x$, $0\le x\le2$, em torno do eixo $x$. Qual é o volume?`,
        hint: r`É um cone.`,
        steps: [r`$\pi\displaystyle\int_0^2x^2\,dx=\pi\cdot\frac83$.`],
        answer: r`$\dfrac{8\pi}3$`,
      },
      {
        statement: r`Gire $y=\sqrt x$, $0\le x\le4$, em torno do eixo $x$.`,
        hint: r`$f^2=x$.`,
        steps: [r`$\pi\displaystyle\int_0^4x\,dx$.`],
        answer: r`$8\pi$`,
      },
    ],
    [
      {
        statement: r`A região entre $y=x$ e $y=x^2$ gira em torno do eixo $x$. Qual é o volume?`,
        hint: r`Arruelas: $R=x$ e $r=x^2$.`,
        steps: [r`$\pi\displaystyle\int_0^1(x^2-x^4)\,dx=\pi\left(\frac13-\frac15\right)$.`],
        answer: r`$\dfrac{2\pi}{15}$`,
      },
    ],
    [
      {
        statement: r`A região sob $y=x^2$, $0\le x\le2$, gira em torno do eixo $y$. Qual é o volume?`,
        hint: r`Cascas.`,
        steps: [r`$2\pi\displaystyle\int_0^2x\cdot x^2\,dx=2\pi\cdot4$.`],
        answer: r`$8\pi$`,
      },
    ],
    [
      {
        statement: r`O disco $(x-2)^2+y^2\le1$ gira em torno do eixo $y$, formando um toro. Qual é o volume?`,
        hint: r`Cascas com altura $2\sqrt{1-(x-2)^2}$; troque $u=x-2$.`,
        steps: [
          r`$V=2\pi\displaystyle\int_1^3x\cdot2\sqrt{1-(x-2)^2}\,dx=4\pi\int_{-1}^1(u+2)\sqrt{1-u^2}\,du$.`,
          r`A parte com $u$ é ímpar e some; $\displaystyle\int_{-1}^1\sqrt{1-u^2}\,du=\frac\pi2$. Então $V=4\pi\cdot2\cdot\frac\pi2$.`,
        ],
        answer: r`$4\pi^2$`,
      },
    ],
  ],
  moreTopics: ["aplicacoes-da-integral"],
};

export const arco: Lesson = {
  slug: "comprimento-de-arco",
  title: "Comprimento de arco",
  summary: "O comprimento de uma curva como integral.",
  goals: ["Montar a integral de comprimento", "Escolher curvas em que ela simplifica"],
  sections: [
    {
      id: "formula",
      title: "A fórmula",
      blocks: [
        {
          type: "formula",
          title: "Comprimento do gráfico de f em [a, b]",
          text: r`$$L=\int_a^b\sqrt{1+f'(x)^2}\,dx$$`,
        },
        {
          type: "warning",
          text: r`A raiz deixa quase toda integral difícil. Nos exercícios, as curvas são escolhidas para $1+f'^2$ virar um quadrado perfeito.`,
        },
        {
          type: "example",
          statement: r`Ache o comprimento de $y=\ln(\cos x)$ de $0$ a $\frac\pi4$.`,
          steps: [
            r`$f'=-\tg x$, e $1+\tg^2x=\sec^2x$.`,
            r`$\displaystyle\int_0^{\pi/4}\sec x\,dx=\left[\ln|\sec x+\tg x|\right]_0^{\pi/4}$.`,
          ],
          answer: r`$\ln\left(\sqrt2+1\right)$`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Ache o comprimento de $y=2x+1$ de $x=0$ a $x=3$.`,
        hint: r`$\sqrt{1+4}$ constante.`,
        steps: [r`$3\sqrt5$.`],
        answer: r`$3\sqrt5$`,
      },
      {
        statement: r`Ache o comprimento de $y=x^{3/2}$ de $x=0$ a $x=4$.`,
        hint: r`$1+f'^2=1+\frac94x$.`,
        steps: [r`$\displaystyle\int_0^4\sqrt{1+\tfrac94x}\,dx=\frac{8}{27}\left[\left(1+\tfrac94x\right)^{3/2}\right]_0^4$.`],
        answer: r`$\dfrac{8}{27}\left(10\sqrt{10}-1\right)$`,
      },
    ],
    [
      {
        statement: r`Ache o comprimento de $y=\dfrac{x^2}4-\dfrac{\ln x}2$ de $x=1$ a $x=e$.`,
        hint: r`$1+f'^2=\left(\frac x2+\frac1{2x}\right)^2$.`,
        steps: [r`$\displaystyle\int_1^e\left(\frac x2+\frac{1}{2x}\right)dx=\frac{e^2-1}{4}+\frac12$.`],
        answer: r`$\dfrac{e^2+1}{4}$`,
      },
    ],
    [
      {
        statement: r`Ache o comprimento de $y=\cosh x=\dfrac{e^x+e^{-x}}2$ de $x=0$ a $x=1$.`,
        hint: r`$1+\operatorname{senh}^2x=\cosh^2x$, com $\operatorname{senh}x=\frac{e^x-e^{-x}}2$.`,
        steps: [r`$\displaystyle\int_0^1\cosh x\,dx=\operatorname{senh}1$.`],
        answer: r`$\dfrac{e-e^{-1}}{2}\approx1{,}175$`,
      },
    ],
    [
      {
        statement: r`Use a fórmula do comprimento para mostrar que a circunferência de raio $R$ mede $2\pi R$.`,
        hint: r`Metade de cima: $y=\sqrt{R^2-x^2}$.`,
        steps: [
          r`$1+f'^2=1+\dfrac{x^2}{R^2-x^2}=\dfrac{R^2}{R^2-x^2}$.`,
          r`$\displaystyle\int_{-R}^R\frac{R}{\sqrt{R^2-x^2}}\,dx=R\left[\operatorname{arcsen}\frac xR\right]_{-R}^R=\pi R$, e a circunferência é o dobro.`,
        ],
        answer: r`$2\pi R$`,
      },
    ],
  ],
  moreTopics: ["aplicacoes-da-integral"],
};
