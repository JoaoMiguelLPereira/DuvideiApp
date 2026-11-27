import type { Lesson } from "../types";

const r = String.raw;

export const equacoesP3: Lesson = {
  slug: "equacoes",
  title: "Equações",
  summary: "Equações trigonométricas, exponenciais e logarítmicas.",
  goals: [
    "Resolver equações trigonométricas num intervalo e em geral",
    "Resolver equações exponenciais e logarítmicas",
    "Reconhecer equações que viram 2º grau com uma troca de variável",
  ],
  sections: [
    {
      id: "trigonometricas",
      title: "Equações trigonométricas",
      blocks: [
        {
          type: "text",
          text: r`Isole a função trigonométrica, ache o ângulo do 1º quadrante e use os sinais para achar os outros. Para a solução geral, some as voltas.`,
        },
        {
          type: "formula",
          title: "Soluções gerais (k inteiro)",
          text: r`$$\sen x=\sen a\iff x=a+2k\pi\ \text{ou}\ x=\pi-a+2k\pi$$ $$\cos x=\cos a\iff x=\pm a+2k\pi\qquad \tg x=\tg a\iff x=a+k\pi$$`,
        },
        {
          type: "example",
          statement: r`Resolva $2\cos^2x-1=0$ em $[0,2\pi]$.`,
          steps: [r`$\cos x=\pm\frac{\sqrt2}2$: um ângulo de $\frac\pi4$ em cada quadrante.`],
          answer: r`$\dfrac\pi4$, $\dfrac{3\pi}4$, $\dfrac{5\pi}4$ e $\dfrac{7\pi}4$`,
        },
      ],
    },
    {
      id: "exp-log",
      title: "Equações exponenciais e logarítmicas",
      blocks: [
        {
          type: "list",
          items: [
            r`**Mesma base:** iguale os expoentes.`,
            r`**Bases diferentes:** aplique logaritmo dos dois lados.`,
            r`**Potências parecidas juntas:** com $a^{2x}$ e $a^x$ na mesma equação, troque $u=a^x$ e resolva o 2º grau.`,
            r`**Logaritmos:** junte com as propriedades e confira o domínio no fim.`,
          ],
        },
        {
          type: "example",
          statement: r`Resolva $\log x+\log(x-3)=1$.`,
          steps: [
            r`$\log[x(x-3)]=1$, logo $x^2-3x=10$: raízes $5$ e $-2$.`,
            r`O domínio pede $x>3$.`,
          ],
          answer: r`$x=5$`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Resolva $\sen x=\dfrac{\sqrt3}2$ em $[0,2\pi]$.`,
        hint: r`1º e 2º quadrantes.`,
        steps: [r`$x=\frac\pi3$ ou $x=\pi-\frac\pi3$.`],
        answer: r`$\dfrac\pi3$ e $\dfrac{2\pi}3$`,
      },
      {
        statement: r`Resolva $5^{2x-1}=125$.`,
        hint: r`$125=5^3$.`,
        steps: [r`$2x-1=3$.`],
        answer: r`$x=2$`,
      },
      {
        statement: r`Resolva $\log_3(x+1)=2$.`,
        hint: r`$x+1=3^2$.`,
        steps: [r`$x+1=9$.`],
        answer: r`$x=8$`,
      },
      {
        statement: r`Dê a solução geral de $\cos x=0$.`,
        hint: r`Os pontos do círculo com $\cos=0$ estão no topo e na base.`,
        steps: [r`$x=\frac\pi2$ e $x=\frac{3\pi}2$, que diferem de $\pi$.`],
        answer: r`$x=\dfrac\pi2+k\pi$, com $k$ inteiro`,
      },
    ],
    [
      {
        statement: r`Resolva $2^x+2^{x+1}=24$.`,
        hint: r`$2^{x+1}=2\cdot2^x$.`,
        steps: [r`$3\cdot2^x=24$, logo $2^x=8$.`],
        answer: r`$x=3$`,
      },
      {
        statement: r`Resolva $\tg x=-1$ em $[0,2\pi]$.`,
        hint: r`A tangente é negativa no 2º e no 4º quadrantes.`,
        steps: [r`$\pi-\frac\pi4$ e $2\pi-\frac\pi4$.`],
        answer: r`$\dfrac{3\pi}4$ e $\dfrac{7\pi}4$`,
      },
      {
        statement: r`Resolva $\log_2(3x-2)=\log_2(x+4)$.`,
        hint: r`Iguale os argumentos e confira o domínio.`,
        steps: [r`$3x-2=x+4$ dá $x=3$; os dois argumentos valem $7$.`],
        answer: r`$x=3$`,
      },
    ],
    [
      {
        statement: r`Resolva $e^{2x}-3e^x+2=0$.`,
        hint: r`$u=e^x$.`,
        steps: [r`$u^2-3u+2=0$: $u=1$ ou $u=2$.`],
        answer: r`$x=0$ ou $x=\ln2$`,
      },
      {
        statement: r`Resolva $(\log_2x)^2-3\log_2x+2=0$.`,
        hint: r`$u=\log_2x$.`,
        steps: [r`$u=1$ ou $u=2$.`],
        answer: r`$x=2$ ou $x=4$`,
      },
      {
        statement: r`Resolva $2\sen^2x+3\cos x-3=0$ em $[0,2\pi]$.`,
        hint: r`Troque $\sen^2x=1-\cos^2x$.`,
        steps: [
          r`$2-2\cos^2x+3\cos x-3=0$, isto é, $2\cos^2x-3\cos x+1=0$: $\cos x=1$ ou $\cos x=\frac12$.`,
        ],
        answer: r`$x=0$, $\dfrac\pi3$, $\dfrac{5\pi}3$ ou $2\pi$`,
      },
    ],
    [
      {
        statement: r`Resolva $\sen2x=\cos x$ em $[0,2\pi)$.`,
        hint: r`$\sen 2x=2\sen x\cos x$; coloque $\cos x$ em evidência.`,
        steps: [r`$\cos x(2\sen x-1)=0$: $\cos x=0$ ou $\sen x=\frac12$.`],
        answer: r`$\dfrac\pi6$, $\dfrac\pi2$, $\dfrac{5\pi}6$ e $\dfrac{3\pi}2$`,
      },
      {
        statement: r`Resolva $3^x=2^{x+1}$.`,
        hint: r`Aplique $\ln$ dos dois lados.`,
        steps: [r`$x\ln3=(x+1)\ln2$, logo $x(\ln3-\ln2)=\ln2$.`],
        answer: r`$x=\dfrac{\ln2}{\ln\frac32}\approx1{,}71$`,
      },
      {
        statement: r`Resolva $\sen x+\cos x=1$ em $[0,2\pi)$.`,
        hint: r`$\sen x+\cos x=\sqrt2\sen\left(x+\frac\pi4\right)$.`,
        steps: [
          r`$\sen\left(x+\frac\pi4\right)=\frac{\sqrt2}2$: $x+\frac\pi4=\frac\pi4$ ou $x+\frac\pi4=\frac{3\pi}4$ (somando voltas, nada mais cai no intervalo).`,
        ],
        answer: r`$x=0$ ou $x=\dfrac\pi2$`,
      },
    ],
  ],
  moreTopics: [],
};

export const funcoesP3: Lesson = {
  slug: "funcoes-trigonometricas",
  title: "Funções",
  summary: "Funções trigonométricas: gráficos, período, amplitude e inversas.",
  goals: [
    "Achar período, amplitude, imagem e deslocamento",
    "Ler gráficos de seno, cosseno e tangente",
    "Calcular valores das inversas arcsen, arccos e arctg",
  ],
  sections: [
    {
      id: "graficos",
      title: "Gráficos de seno, cosseno e tangente",
      blocks: [
        {
          type: "formula",
          title: "Em f(x) = A sen(Bx + C) + D",
          text: r`Amplitude $|A|$, período $\dfrac{2\pi}{|B|}$, deslocamento horizontal $-\dfrac CB$ e linha média $y=D$. A imagem é $[D-|A|,\,D+|A|]$. Para a tangente, o período é $\dfrac{\pi}{|B|}$.`,
        },
        {
          type: "plot",
          plot: {
            alt: "Gráficos de seno de x e de 2 vezes seno de 2x: a segunda tem o dobro da altura e metade do período.",
            caption: "2 sen(2x): amplitude dobra (2) e o período cai pela metade (π).",
            x: [-0.5, 6.8],
            y: [-2.4, 2.4],
            curves: [
              { f: Math.sin, label: "y = sen x", color: 1, dashed: true },
              { f: (x) => 2 * Math.sin(2 * x), label: "y = 2 sen(2x)", color: 2 },
            ],
          },
        },
      ],
    },
    {
      id: "inversas",
      title: "Funções trigonométricas inversas",
      blocks: [
        {
          type: "text",
          text: r`Para ter inversa, cada função é restrita a um trecho em que é injetora. Por isso as respostas das inversas ficam sempre nesses intervalos.`,
        },
        {
          type: "formula",
          title: "Imagens das inversas",
          text: r`$$\operatorname{arcsen}x\in\left[-\tfrac\pi2,\tfrac\pi2\right]\qquad \arccos x\in[0,\pi]\qquad \operatorname{arctg}x\in\left(-\tfrac\pi2,\tfrac\pi2\right)$$`,
        },
        {
          type: "example",
          statement: r`Calcule $\cos\left(\operatorname{arcsen}\dfrac35\right)$.`,
          steps: [
            r`Seja $\theta=\operatorname{arcsen}\frac35$, com $\theta$ no 1º quadrante e $\sen\theta=\frac35$.`,
            r`$\cos\theta=\sqrt{1-\frac9{25}}$, positivo.`,
          ],
          answer: r`$\dfrac45$`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Qual é o período de $f(x)=\sen(3x)$?`,
        hint: r`$\frac{2\pi}{B}$.`,
        steps: [r`$B=3$.`],
        answer: r`$\dfrac{2\pi}3$`,
      },
      {
        statement: r`Qual é a imagem de $f(x)=2\cos x+1$?`,
        hint: r`$\cos x$ vai de $-1$ a $1$.`,
        steps: [r`$2\cdot(-1)+1$ até $2\cdot1+1$.`],
        answer: r`$[-1,3]$`,
      },
      {
        statement: r`Calcule $\operatorname{arcsen}\dfrac12$.`,
        hint: r`Ângulo entre $-\frac\pi2$ e $\frac\pi2$ com seno $\frac12$.`,
        steps: [r`$\sen\frac\pi6=\frac12$.`],
        answer: r`$\dfrac\pi6$`,
      },
      {
        statement: r`Qual é o período de $f(x)=\tg(2x)$?`,
        hint: r`Para a tangente, $\frac{\pi}{B}$.`,
        steps: [r`$\frac\pi2$.`],
        answer: r`$\dfrac\pi2$`,
      },
    ],
    [
      {
        statement: r`Para $f(x)=3\sen\left(2x-\dfrac\pi2\right)$, dê amplitude, período e deslocamento horizontal.`,
        hint: r`$2x-\frac\pi2=2\left(x-\frac\pi4\right)$.`,
        steps: [r`$A=3$, $B=2$ e o gráfico de $3\sen 2x$ vai $\frac\pi4$ para a direita.`],
        answer: r`Amplitude $3$, período $\pi$, deslocamento $\dfrac\pi4$ para a direita`,
      },
      {
        statement: r`Calcule $\arccos\left(-\dfrac12\right)$.`,
        hint: r`A resposta fica em $[0,\pi]$.`,
        steps: [r`$\cos\frac{2\pi}3=-\frac12$.`],
        answer: r`$\dfrac{2\pi}3$`,
      },
      {
        statement: r`Qual é o valor máximo de $f(x)=5-2\sen x$, e onde acontece em $[0,2\pi]$?`,
        hint: r`O máximo vem quando $\sen x$ é mínimo.`,
        steps: [r`$\sen x=-1$ em $x=\frac{3\pi}2$: $5+2$.`],
        answer: r`Máximo $7$, em $x=\dfrac{3\pi}2$`,
      },
    ],
    [
      {
        statement: r`Qual é o domínio de $f(x)=\sqrt{\sen x}$ em $[0,2\pi]$?`,
        hint: r`É preciso $\sen x\ge0$.`,
        steps: [r`O seno não é negativo de $0$ a $\pi$, e de novo em $2\pi$.`],
        answer: r`$[0,\pi]\cup\{2\pi\}$`,
      },
      {
        statement: r`Calcule $\tg\left(\arccos\dfrac13\right)$.`,
        hint: r`Com $\cos\theta=\frac13$ no 1º quadrante, ache $\sen\theta$.`,
        steps: [r`$\sen\theta=\sqrt{1-\frac19}=\frac{2\sqrt2}3$, e $\tg\theta=\dfrac{2\sqrt2/3}{1/3}$.`],
        answer: r`$2\sqrt2$`,
      },
      {
        statement: r`Qual é a imagem de $f(x)=\sen x+\cos x$?`,
        hint: r`$\sen x+\cos x=\sqrt2\sen\left(x+\frac\pi4\right)$.`,
        steps: [r`A amplitude é $\sqrt2$.`],
        answer: r`$\left[-\sqrt2,\sqrt2\right]$`,
      },
    ],
    [
      {
        statement: r`A altura da maré num porto é $h(t)=2+1{,}5\cos\left(\dfrac{\pi t}6\right)$ metros, com $t$ em horas. Qual é o período, a maré alta, a baixa, e a primeira vez que $h=2{,}75$ m?`,
        hint: r`Período $\frac{2\pi}{\pi/6}$.`,
        steps: [
          r`Período $12$ h. Alta: $3{,}5$ m em $t=0$; baixa: $0{,}5$ m em $t=6$.`,
          r`$1{,}5\cos\left(\frac{\pi t}6\right)=0{,}75$ dá $\cos\left(\frac{\pi t}6\right)=\frac12$, e o primeiro $t$ é com $\frac{\pi t}6=\frac\pi3$.`,
        ],
        answer: r`Período $12$ h; máxima $3{,}5$ m e mínima $0{,}5$ m; $h=2{,}75$ m pela primeira vez em $t=2$ h`,
      },
      {
        statement: r`Calcule $\operatorname{arcsen}\left(\sen\dfrac{5\pi}6\right)$.`,
        hint: r`A resposta precisa estar em $\left[-\frac\pi2,\frac\pi2\right]$.`,
        steps: [r`$\sen\frac{5\pi}6=\frac12$, e o ângulo do intervalo com esse seno é $\frac\pi6$.`],
        answer: r`$\dfrac\pi6$ (e não $\dfrac{5\pi}6$)`,
      },
      {
        statement: r`Mostre que $\operatorname{arctg}\dfrac12+\operatorname{arctg}\dfrac13=\dfrac\pi4$.`,
        hint: r`Calcule a tangente da soma.`,
        steps: [
          r`$\tg(a+b)=\dfrac{\frac12+\frac13}{1-\frac16}=\dfrac{5/6}{5/6}=1$.`,
          r`Como $a$ e $b$ estão entre $0$ e $\frac\pi4$, a soma está entre $0$ e $\frac\pi2$, onde a tangente só vale $1$ em $\frac\pi4$.`,
        ],
        answer: r`A soma vale $\dfrac\pi4$`,
      },
    ],
  ],
  moreTopics: [],
};
