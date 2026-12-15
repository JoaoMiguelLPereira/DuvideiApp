import type { Lesson } from "../types";

const r = String.raw;

/** Aproximação de Funções (linearização, diferencial e Newton), do Cálculo I do CEFET/MG. */
export const aproximacaoDeFuncoes: Lesson = {
  slug: "aproximacao-de-funcoes",
  title: "Aproximação de Funções",
  summary:
    "Linearização pela reta tangente, diferencial, propagação de erros e o método de Newton para achar raízes.",
  goals: [
    "aproximar valores de funções pela reta tangente",
    "estimar erros com a diferencial",
    "achar raízes com o método de Newton",
  ],
  sections: [
    {
      id: "linearizacao",
      title: "Linearização",
      blocks: [
        {
          type: "text",
          text: r`Perto de um ponto $a$, o gráfico de uma função derivável quase coincide com sua reta tangente. Então, para $x$ próximo de $a$, dá para trocar a função pela reta.`,
        },
        {
          type: "formula",
          title: "Linearização em torno de a",
          text: r`$$f(x)\approx L(x)=f(a)+f'(a)(x-a)$$ Escolha $a$ perto de $x$ e com $f(a)$ e $f'(a)$ fáceis de calcular.`,
        },
        {
          type: "example",
          statement: r`Aproxime $\sqrt{4{,}1}$.`,
          steps: [
            r`$f(x)=\sqrt x$, $a=4$: $f(4)=2$ e $f'(4)=\frac1{2\sqrt4}=\frac14$.`,
            r`$L(4{,}1)=2+\frac14\cdot0{,}1=2{,}025$.`,
          ],
          answer: r`$\sqrt{4{,}1}\approx2{,}025$ (o valor exato é $2{,}02485\ldots$)`,
        },
        {
          type: "plot",
          plot: {
            alt: "Curva raiz de x e sua reta tangente em x igual a 4, quase coincidentes perto desse ponto.",
            caption: r`$\sqrt x$ e a tangente $L(x)=2+\frac{x-4}4$: perto de $x=4$ as duas quase coincidem.`,
            x: [0, 9],
            y: [0, 4],
            curves: [
              { f: (x) => Math.sqrt(x), label: "√x", color: 1 },
              { f: (x) => 2 + (x - 4) / 4, label: "L(x)", color: 2, dashed: true },
            ],
          },
        },
      ],
    },
    {
      id: "diferencial",
      title: "Diferencial e erros",
      blocks: [
        {
          type: "formula",
          title: "Diferencial",
          text: r`$$dy=f'(x)\,dx\qquad\Delta y\approx dy$$ Se uma medida $x$ tem erro $dx$, o erro em $y=f(x)$ é cerca de $dy$. O **erro relativo** é $\frac{dy}{y}$.`,
        },
        {
          type: "warning",
          text: r`A aproximação só é boa para $dx$ **pequeno**. Quanto mais curva a função (maior $|f''|$), mais rápido o erro cresce: ele é da ordem de $\frac{f''(a)}2(x-a)^2$, que é o próximo termo de Taylor.`,
        },
      ],
    },
    {
      id: "newton",
      title: "Método de Newton",
      blocks: [
        {
          type: "formula",
          title: "Iteração",
          text: r`$$x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)}$$ Cada passo segue a tangente em $x_n$ até o eixo $x$. Perto de uma raiz simples, o número de casas certas costuma dobrar a cada passo.`,
        },
        {
          type: "warning",
          text: r`Newton pode falhar se $f'(x_n)$ for zero ou muito pequeno, ou se o chute inicial estiver longe da raiz.`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Ache a linearização de $f(x)=\sqrt x$ em $a=9$.`,
        hint: r`$f'(x)=\frac1{2\sqrt x}$.`,
        steps: [r`$f(9)=3$, $f'(9)=\frac16$.`],
        answer: r`$L(x)=3+\dfrac{x-9}6$`,
      },
      {
        statement: r`Use a linearização em $a=0$ para aproximar $\sen(0{,}1)$.`,
        hint: r`$\sen0=0$ e $\cos0=1$.`,
        steps: [r`$L(x)=0+1\cdot x$.`],
        answer: r`$\sen(0{,}1)\approx0{,}1$`,
      },
      {
        statement: r`Calcule $dy$ para $y=x^3$ com $x=2$ e $dx=0{,}01$.`,
        hint: r`$dy=3x^2\,dx$.`,
        steps: [r`$dy=3\cdot4\cdot0{,}01$.`],
        answer: r`$dy=0{,}12$`,
      },
    ],
    [
      {
        statement: r`Aproxime $\sqrt[3]{8{,}03}$.`,
        hint: r`$a=8$; $f'(x)=\frac13x^{-2/3}$.`,
        steps: [r`$f(8)=2$, $f'(8)=\frac1{12}$.`, r`$L=2+\frac{0{,}03}{12}$.`],
        answer: r`$\approx2{,}0025$`,
      },
      {
        statement: r`Aproxime $\ln(1{,}05)$.`,
        hint: r`Linearize $\ln x$ em $a=1$.`,
        steps: [r`$\ln1=0$, $(\ln x)'=\frac1x=1$ em $x=1$.`],
        answer: r`$\approx0{,}05$`,
      },
      {
        statement: r`O raio de uma esfera mede $10$ cm, com erro de $0{,}1$ cm. Estime o erro no volume e o erro relativo.`,
        hint: r`$V=\frac43\pi r^3$, então $dV=4\pi r^2\,dr$.`,
        steps: [r`$dV=4\pi\cdot100\cdot0{,}1=40\pi\approx126$ cm³.`, r`$\frac{dV}V=3\frac{dr}r=3\cdot0{,}01$.`],
        answer: r`$\approx126$ cm³, ou $3\%$`,
      },
    ],
    [
      {
        statement: r`Aplique dois passos do método de Newton para $\sqrt2$, com $f(x)=x^2-2$ e $x_0=1$.`,
        hint: r`$x_{n+1}=x_n-\frac{x_n^2-2}{2x_n}$.`,
        steps: [r`$x_1=1-\frac{-1}2=1{,}5$.`, r`$x_2=1{,}5-\frac{0{,}25}3\approx1{,}41667$.`],
        answer: r`$x_2\approx1{,}4167$ ($\sqrt2=1{,}41421\ldots$)`,
      },
      {
        statement: r`Aproxime $(1{,}01)^{10}$ pela linearização.`,
        hint: r`$f(x)=x^{10}$ em $a=1$.`,
        steps: [r`$f(1)=1$, $f'(1)=10$.`, r`$L=1+10\cdot0{,}01$.`],
        answer: r`$\approx1{,}1$ (o valor exato é $1{,}1046\ldots$)`,
      },
      {
        statement: r`O lado de um quadrado passa de $10$ cm para $10{,}2$ cm. Estime a variação da área com a diferencial e compare com a variação exata.`,
        hint: r`$dA=2\ell\,d\ell$.`,
        steps: [r`$dA=2\cdot10\cdot0{,}2=4$.`, r`Exato: $10{,}2^2-100=4{,}04$.`],
        answer: r`$dA=4$ cm², contra $4{,}04$ cm² exatos`,
      },
    ],
    [
      {
        statement: r`Linearize $e^x$ em $0$ e estime $e^{0{,}1}$. Compare o erro com $\frac{x^2}2$.`,
        hint: r`O erro é cerca do termo de segunda ordem de Taylor.`,
        steps: [r`$L(x)=1+x$, então $L(0{,}1)=1{,}1$.`, r`$e^{0{,}1}=1{,}10517\ldots$; o erro é $\approx0{,}0052$.`, r`$\frac{0{,}1^2}2=0{,}005$.`],
        answer: r`$e^{0{,}1}\approx1{,}1$, com erro $\approx0{,}005\approx\frac{x^2}2$`,
      },
      {
        statement: r`Use dois passos de Newton para achar a raiz de $x^3-x-1=0$, partindo de $x_0=1{,}5$.`,
        hint: r`$f'(x)=3x^2-1$.`,
        steps: [
          r`$f(1{,}5)=0{,}875$, $f'(1{,}5)=5{,}75$: $x_1\approx1{,}3478$.`,
          r`$f(x_1)\approx0{,}1005$, $f'(x_1)\approx4{,}450$: $x_2\approx1{,}3252$.`,
        ],
        answer: r`$x_2\approx1{,}3252$ (a raiz é $1{,}3247\ldots$)`,
      },
      {
        statement: r`O período de um pêndulo é $T=2\pi\sqrt{L/g}$. Se o comprimento aumenta $1\%$, quanto muda o período?`,
        hint: r`Diferencial logarítmica: $\frac{dT}T=\frac12\frac{dL}L$.`,
        steps: [r`$\ln T=\text{cte}+\frac12\ln L$, então $\frac{dT}T=\frac12\cdot1\%$.`],
        answer: r`Aumenta cerca de $0{,}5\%$`,
      },
    ],
  ],
  moreTopics: ["Reta tangente", "Polinômio de Taylor", "Métodos numéricos"],
};
