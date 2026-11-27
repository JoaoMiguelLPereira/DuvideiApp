import type { Lesson } from "./types";

const r = String.raw;

export const integrais: Lesson = {
  slug: "integrais",
  title: "Integrais",
  summary: "Somar infinitas partes pequenas: áreas, volumes e o caminho de volta da derivada.",
  goals: [
    "Achar primitivas e calcular integrais definidas",
    "Usar o teorema fundamental do cálculo",
    "Integrar por substituição, por partes e com frações parciais",
    "Calcular áreas e volumes",
  ],
  sections: [
    {
      id: "primitivas",
      title: "Primitivas",
      blocks: [
        {
          type: "text",
          text: r`Integrar é fazer o caminho de volta da derivada. Uma **primitiva** de $f$ é uma função $F$ com $F'=f$. Como a derivada de constante é zero, sempre somamos uma constante $C$: $x^2$, $x^2+1$ e $x^2-7$ são todas primitivas de $2x$.`,
        },
        {
          type: "formula",
          title: "Tabela básica",
          text: r`$$\int x^n\,dx=\frac{x^{n+1}}{n+1}+C\ \ (n\ne-1)\qquad \int\frac1x\,dx=\ln|x|+C$$ $$\int e^x\,dx=e^x+C\qquad \int\cos x\,dx=\sen x+C\qquad \int\sen x\,dx=-\cos x+C$$`,
        },
        {
          type: "example",
          statement: r`Calcule $\displaystyle\int\left(3x^2-\frac4x+\sqrt x\right)dx$.`,
          steps: [
            r`Integre termo a termo, com $\sqrt x=x^{1/2}$.`,
            r`$\int 3x^2\,dx=x^3$, $\int\frac4x\,dx=4\ln|x|$ e $\int x^{1/2}\,dx=\frac23x^{3/2}$.`,
          ],
          answer: r`$x^3-4\ln|x|+\frac23x^{3/2}+C$`,
        },
        {
          type: "warning",
          text: r`Confira sempre derivando a resposta: tem que voltar ao que estava dentro da integral.`,
        },
      ],
    },
    {
      id: "definida",
      title: "A integral definida",
      blocks: [
        {
          type: "text",
          text: r`Para achar a área sob uma curva, corte a região em faixas finas e aproxime cada uma por um retângulo. Com mais retângulos, o erro diminui. O limite dessa soma é a **integral definida**.`,
        },
        {
          type: "plot",
          plot: {
            alt: "Curva x ao quadrado entre 0 e 2 com oito retângulos aproximando a área sob ela.",
            caption: "Oito retângulos já chegam perto da área exata, 8/3.",
            x: [-0.3, 2.4],
            y: [-0.5, 5],
            curves: [{ f: (x) => x * x, label: "y = x²", color: 1 }],
            rectangles: { f: (x) => x * x, from: 0, to: 2, count: 8 },
          },
        },
        {
          type: "formula",
          title: "Soma de Riemann",
          text: r`$$\int_a^b f(x)\,dx=\lim_{n\to\infty}\sum_{i=1}^{n}f(x_i)\,\Delta x,\qquad \Delta x=\frac{b-a}{n}$$`,
        },
        {
          type: "warning",
          text: r`A integral conta área **com sinal**: o que fica abaixo do eixo $x$ entra negativo.`,
        },
        {
          type: "example",
          statement: r`Calcule $\displaystyle\int_0^2x^2\,dx$ pela soma de Riemann.`,
          steps: [
            r`$\Delta x=\frac2n$ e $x_i=\frac{2i}{n}$. A soma é $\displaystyle\sum_{i=1}^n\frac{4i^2}{n^2}\cdot\frac2n=\frac{8}{n^3}\sum_{i=1}^n i^2$.`,
            r`Use $\displaystyle\sum_{i=1}^n i^2=\frac{n(n+1)(2n+1)}{6}$: a soma fica $\dfrac{8(n+1)(2n+1)}{6n^2}$.`,
            r`Com $n\to\infty$, $\dfrac{(n+1)(2n+1)}{n^2}\to 2$.`,
          ],
          answer: r`$\dfrac83$`,
        },
      ],
    },
    {
      id: "teorema-fundamental",
      title: "Teorema fundamental do cálculo",
      blocks: [
        {
          type: "text",
          text: r`É aqui que tudo se junta: em vez de somar infinitos retângulos, basta achar uma primitiva. Derivar e integrar são operações inversas.`,
        },
        {
          type: "formula",
          title: "As duas partes do teorema",
          text: r`Se $f$ é contínua, então $$\frac{d}{dx}\int_a^x f(t)\,dt=f(x)\qquad\text{e}\qquad \int_a^b f(x)\,dx=F(b)-F(a),$$ onde $F$ é qualquer primitiva de $f$.`,
        },
        {
          type: "example",
          statement: r`Calcule $\displaystyle\int_1^{e}\frac1x\,dx$.`,
          steps: [
            r`Uma primitiva de $\frac1x$ é $\ln x$.`,
            r`$\ln e-\ln 1=1-0$.`,
          ],
          answer: r`$1$`,
        },
        {
          type: "example",
          statement: r`Derive $\displaystyle F(x)=\int_0^{x^2}\sqrt{1+t^3}\,dt$.`,
          steps: [
            r`O limite de cima é $x^2$, então é uma função composta: use a cadeia.`,
            r`Troque $t$ por $x^2$ e multiplique por $(x^2)'=2x$.`,
          ],
          answer: r`$F'(x)=2x\sqrt{1+x^6}$`,
        },
      ],
    },
    {
      id: "substituicao",
      title: "Substituição",
      blocks: [
        {
          type: "text",
          text: r`A substituição é a regra da cadeia ao contrário. Procure uma expressão cuja derivada também apareça multiplicando, e chame essa expressão de $u$.`,
        },
        {
          type: "example",
          statement: r`Calcule $\displaystyle\int 2x\sqrt{x^2+1}\,dx$.`,
          steps: [
            r`Tome $u=x^2+1$. Então $du=2x\,dx$, que está na integral.`,
            r`A integral vira $\displaystyle\int\sqrt u\,du=\frac23u^{3/2}+C$.`,
            r`Volte para $x$.`,
          ],
          answer: r`$\frac23(x^2+1)^{3/2}+C$`,
        },
        {
          type: "example",
          statement: r`Calcule $\displaystyle\int_0^{\pi/2}\sen^2x\cos x\,dx$.`,
          steps: [
            r`Tome $u=\sen x$, com $du=\cos x\,dx$.`,
            r`Troque os limites também: $x=0$ dá $u=0$, e $x=\frac\pi2$ dá $u=1$.`,
            r`$\displaystyle\int_0^1u^2\,du=\frac13$.`,
          ],
          answer: r`$\dfrac13$`,
        },
        {
          type: "warning",
          text: r`Em integral definida, troque os limites **ou** volte para $x$ antes de substituir os números. Misturar os dois dá errado.`,
        },
      ],
    },
    {
      id: "partes-e-fracoes",
      title: "Por partes e frações parciais",
      blocks: [
        {
          type: "formula",
          title: "Integração por partes",
          text: r`$$\int u\,dv=uv-\int v\,du$$ Escolha para $u$ o que fica mais simples ao derivar. Uma ordem que costuma funcionar: logaritmo, potência de $x$, seno ou cosseno, exponencial.`,
        },
        {
          type: "example",
          statement: r`Calcule $\displaystyle\int xe^{2x}\,dx$.`,
          steps: [
            r`Tome $u=x$ e $dv=e^{2x}\,dx$. Então $du=dx$ e $v=\frac12e^{2x}$.`,
            r`$\displaystyle\int xe^{2x}\,dx=\frac12xe^{2x}-\frac12\int e^{2x}\,dx$.`,
          ],
          answer: r`$\frac12xe^{2x}-\frac14e^{2x}+C$`,
        },
        {
          type: "text",
          text: r`Quando a função é um polinômio sobre outro de grau maior, e o de baixo se fatora, separe em frações simples. Cada uma vira um logaritmo.`,
        },
        {
          type: "example",
          statement: r`Calcule $\displaystyle\int\frac{dx}{x^2-1}$.`,
          steps: [
            r`Escreva $\dfrac{1}{(x-1)(x+1)}=\dfrac{A}{x-1}+\dfrac{B}{x+1}$, isto é, $1=A(x+1)+B(x-1)$.`,
            r`Com $x=1$: $A=\frac12$. Com $x=-1$: $B=-\frac12$.`,
            r`Integre: $\frac12\ln|x-1|-\frac12\ln|x+1|$.`,
          ],
          answer: r`$\dfrac12\ln\left|\dfrac{x-1}{x+1}\right|+C$`,
        },
      ],
    },
    {
      id: "areas-e-volumes",
      title: "Áreas e volumes",
      blocks: [
        {
          type: "formula",
          title: "Área entre curvas",
          text: r`$$A=\int_a^b\big(\text{curva de cima}-\text{curva de baixo}\big)\,dx$$ Os limites $a$ e $b$ costumam ser os pontos em que as curvas se cruzam.`,
        },
        {
          type: "plot",
          plot: {
            alt: "Região entre a parábola 4 menos x ao quadrado e a reta x mais 2, de x igual a -2 até x igual a 1.",
            caption: "A área pintada vale 9/2.",
            x: [-3, 3],
            y: [-2, 5],
            curves: [
              { f: (x) => 4 - x * x, label: "y = 4 − x²", color: 1 },
              { f: (x) => x + 2, label: "y = x + 2", color: 2 },
            ],
            area: { top: (x) => 4 - x * x, bottom: (x) => x + 2, from: -2, to: 1 },
            points: [
              { x: -2, y: 0 },
              { x: 1, y: 3 },
            ],
          },
        },
        {
          type: "example",
          statement: r`Calcule a área entre $y=4-x^2$ e $y=x+2$.`,
          steps: [
            r`Cruzamentos: $4-x^2=x+2$ dá $x^2+x-2=0$, isto é, $x=-2$ e $x=1$.`,
            r`Entre eles, a parábola está por cima: $\displaystyle\int_{-2}^{1}(2-x-x^2)\,dx$.`,
            r`$\left[2x-\frac{x^2}{2}-\frac{x^3}{3}\right]_{-2}^{1}=\frac76-\left(-\frac{10}{3}\right)$.`,
          ],
          answer: r`$\dfrac92$`,
        },
        {
          type: "formula",
          title: "Volume de revolução (discos)",
          text: r`Girando em torno do eixo $x$ a região sob $y=f(x)$, cada fatia é um disco de raio $f(x)$: $$V=\pi\int_a^b f(x)^2\,dx$$`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Calcule $\displaystyle\int(6x^2-4x+5)\,dx$.`,
        hint: r`Termo a termo.`,
        steps: [r`$\int6x^2\,dx=2x^3$, $\int-4x\,dx=-2x^2$ e $\int5\,dx=5x$.`],
        answer: r`$2x^3-2x^2+5x+C$`,
      },
      {
        statement: r`Calcule $\displaystyle\int_1^4 3\sqrt x\,dx$.`,
        hint: r`$\sqrt x=x^{1/2}$.`,
        steps: [
          r`Uma primitiva de $3x^{1/2}$ é $2x^{3/2}$.`,
          r`$2\cdot 4^{3/2}-2\cdot 1=16-2$.`,
        ],
        answer: r`$14$`,
      },
      {
        statement: r`Ache $f$ sabendo que $f'(x)=4x-1$ e $f(1)=5$.`,
        hint: r`Integre e use a condição para achar o $C$.`,
        steps: [
          r`$f(x)=2x^2-x+C$.`,
          r`$f(1)=2-1+C=5$ dá $C=4$.`,
        ],
        answer: r`$f(x)=2x^2-x+4$`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\int\frac{x}{x^2+4}\,dx$.`,
        hint: r`Tome $u=x^2+4$.`,
        steps: [
          r`$du=2x\,dx$, logo $x\,dx=\frac12du$.`,
          r`$\displaystyle\frac12\int\frac{du}{u}=\frac12\ln|u|+C$. Como $x^2+4>0$, o módulo é dispensável.`,
        ],
        answer: r`$\frac12\ln(x^2+4)+C$`,
      },
      {
        statement: r`Calcule $\displaystyle\int_0^1xe^{-x}\,dx$.`,
        hint: r`Por partes, com $u=x$.`,
        steps: [
          r`$u=x$ e $dv=e^{-x}\,dx$ dão $du=dx$ e $v=-e^{-x}$.`,
          r`$\left[-xe^{-x}\right]_0^1+\displaystyle\int_0^1e^{-x}\,dx=-\frac1e+\left(1-\frac1e\right)$.`,
        ],
        answer: r`$1-\dfrac2e$`,
      },
      {
        statement: r`Calcule a área entre $y=x^2$ e $y=2x$.`,
        hint: r`Ache os cruzamentos e veja quem está por cima.`,
        steps: [
          r`$x^2=2x$ dá $x=0$ e $x=2$. Em $x=1$: $2>1$, a reta está por cima.`,
          r`$\displaystyle\int_0^2(2x-x^2)\,dx=\left[x^2-\frac{x^3}{3}\right]_0^2=4-\frac83$.`,
        ],
        answer: r`$\dfrac43$`,
      },
      {
        statement: r`Calcule $\displaystyle\int_0^{\pi/4}\tg x\,\sec^2x\,dx$.`,
        hint: r`Tome $u=\tg x$.`,
        steps: [
          r`$du=\sec^2x\,dx$. Os limites viram $u=0$ e $u=1$.`,
          r`$\displaystyle\int_0^1u\,du=\frac12$.`,
        ],
        answer: r`$\dfrac12$`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\int\frac{\ln x}{x^2}\,dx$.`,
        hint: r`Por partes, com $u=\ln x$.`,
        steps: [
          r`$u=\ln x$ e $dv=x^{-2}\,dx$ dão $du=\frac{dx}{x}$ e $v=-\frac1x$.`,
          r`$-\dfrac{\ln x}{x}+\displaystyle\int\frac{dx}{x^2}=-\dfrac{\ln x}{x}-\dfrac1x+C$.`,
        ],
        answer: r`$-\dfrac{\ln x+1}{x}+C$`,
      },
      {
        statement: r`Calcule $\displaystyle\int\frac{x+5}{x^2+x-2}\,dx$.`,
        hint: r`$x^2+x-2=(x+2)(x-1)$.`,
        steps: [
          r`Escreva $x+5=A(x-1)+B(x+2)$.`,
          r`Com $x=1$: $6=3B$, logo $B=2$. Com $x=-2$: $3=-3A$, logo $A=-1$.`,
          r`A integral é $\displaystyle\int\left(\frac{-1}{x+2}+\frac{2}{x-1}\right)dx$.`,
        ],
        answer: r`$2\ln|x-1|-\ln|x+2|+C$`,
      },
      {
        statement: r`A região entre $y=x(2-x)$ e o eixo $x$ gira em torno do eixo $x$. Qual é o volume do sólido?`,
        hint: r`Os limites são os zeros da função. Expanda o quadrado antes de integrar.`,
        steps: [
          r`A curva corta o eixo em $x=0$ e $x=2$.`,
          r`$V=\pi\displaystyle\int_0^2x^2(2-x)^2\,dx=\pi\int_0^2(4x^2-4x^3+x^4)\,dx$.`,
          r`$\pi\left[\frac{4x^3}{3}-x^4+\frac{x^5}{5}\right]_0^2=\pi\left(\frac{32}{3}-16+\frac{32}{5}\right)$.`,
        ],
        answer: r`$\dfrac{16\pi}{15}$`,
      },
    ],
    [
      {
        statement: r`Calcule $\displaystyle\int e^{2x}\cos x\,dx$.`,
        hint: r`Por partes duas vezes: a integral original reaparece, e você a isola.`,
        steps: [
          r`Chame a integral de $I$. Com $u=e^{2x}$ e $dv=\cos x\,dx$: $I=e^{2x}\sen x-2\displaystyle\int e^{2x}\sen x\,dx$.`,
          r`De novo, com $u=e^{2x}$ e $dv=\sen x\,dx$: $\displaystyle\int e^{2x}\sen x\,dx=-e^{2x}\cos x+2I$.`,
          r`Substituindo: $I=e^{2x}\sen x+2e^{2x}\cos x-4I$, logo $5I=e^{2x}(\sen x+2\cos x)$.`,
        ],
        answer: r`$\dfrac{e^{2x}(\sen x+2\cos x)}{5}+C$`,
      },
      {
        statement: r`Calcule $\displaystyle\lim_{x\to 0}\frac{1}{x^3}\int_0^x\sen(t^2)\,dt$.`,
        hint: r`É $\frac00$: use L'Hôpital e o teorema fundamental.`,
        steps: [
          r`Numerador e denominador tendem a zero.`,
          r`Pelo teorema fundamental, a derivada de cima é $\sen(x^2)$. A de baixo é $3x^2$.`,
          r`$\dfrac{\sen(x^2)}{3x^2}=\dfrac13\cdot\dfrac{\sen(x^2)}{x^2}\to\dfrac13$.`,
        ],
        answer: r`$\dfrac13$`,
      },
      {
        statement: r`Calcule $\displaystyle\int_0^{\pi/2}\frac{\sen^3x}{\sen^3x+\cos^3x}\,dx$ sem achar primitiva.`,
        hint: r`Troque $x$ por $\frac\pi2-x$ e some as duas integrais.`,
        steps: [
          r`Seja $I$ a integral. Com $x=\frac\pi2-t$, seno e cosseno trocam de lugar: $I=\displaystyle\int_0^{\pi/2}\frac{\cos^3t}{\cos^3t+\sen^3t}\,dt$.`,
          r`Some as duas formas: $2I=\displaystyle\int_0^{\pi/2}\frac{\sen^3x+\cos^3x}{\sen^3x+\cos^3x}\,dx=\int_0^{\pi/2}1\,dx=\frac\pi2$.`,
        ],
        answer: r`$\dfrac\pi4$`,
      },
    ],
  ],
  moreTopics: ["integrais", "tecnicas-de-integracao", "aplicacoes-da-integral"],
};
