import type { Lesson } from "../types";

const r = String.raw;

export const improprias: Lesson = {
  slug: "integrais-improprias-e-aplicacoes",
  title: "Integrais impróprias e aplicações",
  summary: "Integrais até o infinito, funções que explodem, volumes e comprimentos.",
  goals: [
    "Calcular integrais com limite infinito ou função ilimitada",
    "Decidir convergência por comparação",
    "Calcular volumes pelo método das cascas",
    "Calcular o comprimento de uma curva",
  ],
  sections: [
    {
      id: "limite-infinito",
      title: "Até o infinito",
      blocks: [
        {
          type: "text",
          text: r`Uma região que se estende até o infinito pode ter área finita. Para saber, troque o infinito por um número $t$, calcule normalmente e veja o que acontece quando $t\to\infty$.`,
        },
        {
          type: "formula",
          title: "Definição",
          text: r`$$\int_a^{\infty}f(x)\,dx=\lim_{t\to\infty}\int_a^t f(x)\,dx$$ Se o limite existe e é finito, a integral **converge**; senão, **diverge**.`,
        },
        {
          type: "plot",
          plot: {
            alt: "Curvas 1 sobre x e 1 sobre x ao quadrado para x maior que 1, com a área sob 1 sobre x ao quadrado pintada.",
            caption: "As duas curvas tendem a zero, mas só a área sob 1/x² é finita.",
            x: [0, 6],
            y: [-0.2, 1.5],
            curves: [
              { f: (x) => (x > 0.3 ? 1 / x : NaN), label: "y = 1/x (diverge)", color: 2, dashed: true },
              { f: (x) => (x > 0.3 ? 1 / (x * x) : NaN), label: "y = 1/x² (converge)", color: 1 },
            ],
            area: { top: (x) => 1 / (x * x), bottom: () => 0, from: 1, to: 6 },
          },
        },
        {
          type: "formula",
          title: "Para comparar depois",
          text: r`$$\int_1^\infty\frac{dx}{x^p}\ \text{converge se}\ p>1\ \text{e diverge se}\ p\le1$$`,
        },
        {
          type: "example",
          statement: r`Calcule $\displaystyle\int_1^\infty\frac{dx}{x^2}$.`,
          steps: [
            r`$\displaystyle\int_1^t\frac{dx}{x^2}=\left[-\frac1x\right]_1^t=1-\frac1t$.`,
            r`Com $t\to\infty$, $\frac1t\to0$.`,
          ],
          answer: r`$1$ (converge)`,
        },
      ],
    },
    {
      id: "funcao-ilimitada",
      title: "Quando a função explode",
      blocks: [
        {
          type: "text",
          text: r`Se $f$ vai ao infinito em um ponto do intervalo, a integral também é imprópria. Aproxime-se do ponto ruim por um limite lateral.`,
        },
        {
          type: "warning",
          text: r`Olhe o intervalo antes de integrar. $\displaystyle\int_{-1}^{1}\frac{dx}{x^2}$ não é $-2$, como a conta direta daria: a função explode em $x=0$ e a integral diverge.`,
        },
        {
          type: "example",
          statement: r`Calcule $\displaystyle\int_0^1\frac{dx}{\sqrt x}$.`,
          steps: [
            r`A função explode em $0$: $\displaystyle\lim_{s\to0^+}\int_s^1x^{-1/2}\,dx=\lim_{s\to0^+}\left(2-2\sqrt s\right)$.`,
          ],
          answer: r`$2$ (converge)`,
        },
        {
          type: "formula",
          title: "Teste da comparação",
          text: r`Se $0\le f(x)\le g(x)$: quando $\int g$ converge, $\int f$ também converge; quando $\int f$ diverge, $\int g$ também diverge.`,
        },
      ],
    },
    {
      id: "volumes-por-cascas",
      title: "Volumes pelo método das cascas",
      blocks: [
        {
          type: "text",
          text: r`Girando uma região em torno do eixo $y$, cada faixa vertical de largura $dx$ vira uma casca cilíndrica: raio $x$, altura $f(x)$ e espessura $dx$. Abrindo a casca, ela é quase uma placa de área $2\pi x\,f(x)$.`,
        },
        {
          type: "formula",
          title: "Cascas em torno do eixo y",
          text: r`$$V=2\pi\int_a^b x\,f(x)\,dx$$`,
        },
        {
          type: "example",
          statement: r`A região sob $y=x^2$, de $0$ a $1$, gira em torno do eixo $y$. Qual é o volume?`,
          steps: [r`$V=2\pi\displaystyle\int_0^1x\cdot x^2\,dx=2\pi\cdot\frac14$.`],
          answer: r`$\dfrac\pi2$`,
        },
      ],
    },
    {
      id: "comprimento",
      title: "Comprimento de curva",
      blocks: [
        {
          type: "text",
          text: r`Um pedaço pequeno da curva é quase a hipotenusa de um triângulo de catetos $dx$ e $dy=f'(x)\,dx$. Somando esses pedaços:`,
        },
        {
          type: "formula",
          title: "Comprimento de arco",
          text: r`$$L=\int_a^b\sqrt{1+f'(x)^2}\,dx$$`,
        },
        {
          type: "warning",
          text: r`A raiz quase sempre deixa a integral difícil. Nos exercícios, as funções são escolhidas para $1+f'^2$ virar um quadrado perfeito ou algo simples.`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Calcule $\displaystyle\int_1^\infty\frac{dx}{x^3}$.`,
        hint: r`Troque $\infty$ por $t$.`,
        steps: [r`$\left[-\dfrac1{2x^2}\right]_1^t=\dfrac12-\dfrac1{2t^2}\to\dfrac12$.`],
        answer: r`$\dfrac12$`,
      },
      {
        statement: r`Calcule $\displaystyle\int_0^\infty e^{-2x}\,dx$.`,
        hint: r`Primitiva: $-\frac12e^{-2x}$.`,
        steps: [r`$\left[-\dfrac12e^{-2x}\right]_0^t=\dfrac12-\dfrac12e^{-2t}\to\dfrac12$.`],
        answer: r`$\dfrac12$`,
      },
      {
        statement: r`Calcule $\displaystyle\int_0^1\frac{dx}{\sqrt[3]{x}}$.`,
        hint: r`$x^{-1/3}$, com limite em $0^+$.`,
        steps: [r`$\left[\dfrac32x^{2/3}\right]_s^1=\dfrac32-\dfrac32s^{2/3}\to\dfrac32$.`],
        answer: r`$\dfrac32$`,
      },
      {
        statement: r`Decida se $\displaystyle\int_1^\infty\frac{dx}{x}$ converge.`,
        hint: r`Primitiva: $\ln x$.`,
        steps: [r`$\displaystyle\int_1^t\frac{dx}x=\ln t\to\infty$.`],
        answer: r`Diverge`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\int_0^\infty xe^{-x}\,dx$.`,
        hint: r`Por partes; no fim, $te^{-t}\to0$.`,
        steps: [
          r`$\displaystyle\int_0^t xe^{-x}\,dx=\left[-xe^{-x}-e^{-x}\right]_0^t=1-te^{-t}-e^{-t}$.`,
          r`Quando $t\to\infty$, $te^{-t}\to0$ (por L'Hôpital) e $e^{-t}\to0$.`,
        ],
        answer: r`$1$`,
      },
      {
        statement: r`Calcule $\displaystyle\int_{-\infty}^{\infty}\frac{dx}{1+x^2}$.`,
        hint: r`Separe em $0$ e use $\operatorname{arctg}$.`,
        steps: [
          r`$\displaystyle\int_0^t\frac{dx}{1+x^2}=\operatorname{arctg}t\to\frac\pi2$. Por simetria, a parte negativa também dá $\frac\pi2$.`,
        ],
        answer: r`$\pi$`,
      },
      {
        statement: r`Calcule $\displaystyle\int_0^2\frac{dx}{(x-1)^2}$.`,
        hint: r`Cuidado com o que acontece em $x=1$.`,
        steps: [
          r`A função explode em $x=1$, dentro do intervalo: separe em $\int_0^1+\int_1^2$.`,
          r`$\displaystyle\int_0^s\frac{dx}{(x-1)^2}=\left[-\frac{1}{x-1}\right]_0^s=-\frac1{s-1}-1\to\infty$ quando $s\to1^-$.`,
        ],
        answer: r`Diverge (a conta direta, que daria $-2$, está errada)`,
      },
    ],
    [
      {
        statement: r`Decida se $\displaystyle\int_1^\infty\frac{\sen^2x}{x^2}\,dx$ converge.`,
        hint: r`Compare com $\frac1{x^2}$.`,
        steps: [r`$0\le\dfrac{\sen^2x}{x^2}\le\dfrac1{x^2}$, e $\displaystyle\int_1^\infty\frac{dx}{x^2}$ converge ($p=2>1$).`],
        answer: r`Converge`,
      },
      {
        statement: r`A região sob $y=x^2$, de $0$ a $1$, gira em torno do eixo $x$. Compare o volume com o da rotação em torno do eixo $y$, que é $\frac\pi2$.`,
        hint: r`Em torno do eixo $x$, use discos: $\pi\int f^2$.`,
        steps: [r`$V=\pi\displaystyle\int_0^1x^4\,dx=\frac\pi5$.`],
        answer: r`$\dfrac\pi5$, menor que $\dfrac\pi2$`,
      },
      {
        statement: r`Calcule o comprimento de $y=\frac23x^{3/2}$ entre $x=0$ e $x=3$.`,
        hint: r`$f'(x)=\sqrt x$.`,
        steps: [
          r`$1+f'(x)^2=1+x$.`,
          r`$\displaystyle\int_0^3\sqrt{1+x}\,dx=\left[\frac23(1+x)^{3/2}\right]_0^3=\frac23(8-1)$.`,
        ],
        answer: r`$\dfrac{14}{3}$`,
      },
    ],
    [
      {
        statement: r`Para quais $p>0$ a integral $\displaystyle\int_0^1\frac{dx}{x^p}$ converge? Quanto ela vale?`,
        hint: r`Separe $p=1$ dos outros casos.`,
        steps: [
          r`Se $p\ne1$: $\displaystyle\int_s^1x^{-p}\,dx=\frac{1-s^{1-p}}{1-p}$. Com $s\to0^+$, $s^{1-p}\to0$ só se $1-p>0$.`,
          r`Se $p=1$: $-\ln s\to\infty$.`,
        ],
        answer: r`Converge só para $p<1$, e vale $\dfrac{1}{1-p}$`,
      },
      {
        statement: r`Calcule $\displaystyle\int_2^\infty\frac{dx}{x(\ln x)^2}$.`,
        hint: r`$u=\ln x$.`,
        steps: [
          r`$du=\frac{dx}x$: $\displaystyle\int_{\ln2}^{\infty}\frac{du}{u^2}=\left[-\frac1u\right]_{\ln 2}^{\infty}$.`,
        ],
        answer: r`$\dfrac{1}{\ln 2}$`,
      },
      {
        statement: r`A região sob $y=\frac1x$, para $x\ge1$, gira em torno do eixo $x$. Mostre que o sólido tem volume finito, embora a região tenha área infinita.`,
        hint: r`Discos para o volume; para a área, você já fez a conta nesta lista.`,
        steps: [
          r`Área: $\displaystyle\int_1^\infty\frac{dx}x$ diverge.`,
          r`Volume: $\pi\displaystyle\int_1^\infty\frac{dx}{x^2}=\pi\cdot1$.`,
        ],
        answer: r`O volume vale $\pi$, embora a área seja infinita`,
      },
    ],
  ],
  moreTopics: ["aplicacoes-da-integral"],
};
