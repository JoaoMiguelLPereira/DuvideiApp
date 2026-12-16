import type { Lesson } from "../types";

const r = String.raw;

export const trigonometria: Lesson = {
  slug: "trigonometria",
  title: "Trigonometria",
  summary:
    "Por que usamos radianos, como ler seno e cosseno no círculo trigonométrico, redução ao 1º quadrante, identidades fundamentais, soma de arcos e arco duplo.",
  goals: [
    "Converter graus e radianos com segurança",
    "Ler seno, cosseno e tangente no círculo trigonométrico e reduzir ao 1º quadrante",
    "Aplicar as identidades fundamentais respeitando o sinal do quadrante",
    "Usar soma de arcos e arco duplo para calcular e simplificar expressões",
  ],
  sections: [
    {
      id: "por-que-trigonometria",
      title: "Do triângulo retângulo ao Cálculo",
      blocks: [
        {
          type: "text",
          text: r`No ensino médio, seno, cosseno e tangente costumam nascer dentro de um triângulo retângulo — o que só faz sentido para ângulos agudos, entre $0^\circ$ e $90^\circ$. Mas no Cálculo, na Álgebra Linear e na Física, você precisa trabalhar com ângulos negativos, ângulos maiores que uma volta inteira e funções periódicas definidas para **qualquer** número real $x$.`,
        },
        {
          type: "intuition",
          title: "O salto de mentalidade",
          text: r`Em vez de pensar em "abertura de um canto em graus", pense em **caminhar sobre uma pista circular de raio $1$**. O ângulo em radianos é o comprimento do arco que você andou pela pista, e as coordenadas do ponto onde você parou dão diretamente o cosseno e o seno.`,
        },
        {
          type: "recipe",
          title: "O que você vai dominar nesta aula",
          steps: [
            r`**Medir em radianos e ler o círculo:** converter entre graus e radianos e localizar qualquer ângulo pelo quadrante.`,
            r`**Reduzir ao 1º quadrante:** calcular $\sen$, $\cos$ e $\tg$ de ângulos grandes usando só os valores básicos de $30^\circ$, $45^\circ$ e $60^\circ$.`,
            r`**Manipular identidades:** trocar expressões usando $\sen^2 x+\cos^2 x=1$, soma de arcos e arco duplo sem depender de decoreba.`,
          ],
        },
      ],
    },
    {
      id: "circulo",
      title: "Radianos e círculo trigonométrico",
      blocks: [
        {
          type: "text",
          text: r`Um **radiano** ($\text{rad}$) é o ângulo central cujo arco na circunferência tem exatamente o mesmo comprimento do raio $R$. Como o comprimento de uma volta completa é $2\pi R$, cabem $2\pi$ raios na volta toda — isto é, $2\pi\text{ rad} = 360^\circ$. Dividindo os dois lados por $2$, chegamos à equivalência que resolve qualquer conversão:`,
        },
        {
          type: "formula",
          title: "Conversão entre graus e radianos",
          text: r`$$\pi\text{ rad} = 180^\circ$$ Para passar de graus para radianos, multiplique por $\dfrac{\pi}{180^\circ}$. Para voltar de radianos para graus, basta trocar $\pi$ por $180^\circ$.`,
        },
        {
          type: "intuition",
          title: "Por que o Cálculo exige radianos?",
          text: r`O grau divide a volta em $360$ partes por pura convenção histórica. Já o radiano é uma razão adimensional ($\text{arco}/\text{raio}$). É só nessa escala natural que valem o limite $\lim_{x\to 0}\dfrac{\sen x}{x}=1$ e a derivada limpa $(\sen x)'=\cos x$ (em graus, apareceria um fator $\frac{\pi}{180}$ em toda derivada!).`,
        },
        {
          type: "text",
          text: r`Agora coloque uma circunferência de raio $1$ centrada na origem $(0,0)$. Partimos sempre do ponto $(1,0)$: ângulos positivos giram no **sentido anti-horário**, e negativos no **sentido horário**. Ao parar no ângulo $x$, as coordenadas $(X,Y)$ do ponto sobre a circunferência definem o cosseno e o seno:`,
        },
        {
          type: "formula",
          title: "O ponto no círculo trigonométrico",
          text: r`$$P(x) = (\cos x,\; \sen x)$$ O **cosseno** é a coordenada horizontal (eixo $x$) e o **seno** é a coordenada vertical (eixo $y$). Como o raio é $1$, os dois ficam sempre presos entre $-1$ e $1$.`,
        },
        {
          type: "plot",
          plot: {
            alt: "Círculo trigonométrico mostrando os ângulos π/6 no 1º quadrante e 5π/6 no 2º quadrante na mesma altura y = 1/2.",
            caption:
              "Simetria no círculo de raio 1: π/6 e 5π/6 = π − π/6 estão na mesma altura (seno igual a 1/2), mas em lados opostos do eixo vertical (cossenos opostos).",
            x: [-1.8, 1.8],
            y: [-1.2, 1.2],
            curves: [],
            hideLegend: true,
            guides: [{ y: 0.5 }],
            paths: [
              { at: (t) => [Math.cos(t), Math.sin(t)], t: [0, 2 * Math.PI], color: 1 },
              {
                at: (t) => [t * Math.cos(Math.PI / 6), t * Math.sin(Math.PI / 6)],
                t: [0, 1],
                color: 2,
              },
              {
                at: (t) => [t * Math.cos((5 * Math.PI) / 6), t * Math.sin((5 * Math.PI) / 6)],
                t: [0, 1],
                color: 3,
              },
            ],
            points: [
              {
                x: Math.cos(Math.PI / 6),
                y: Math.sin(Math.PI / 6),
                label: "π/6",
              },
              {
                x: Math.cos((5 * Math.PI) / 6),
                y: Math.sin((5 * Math.PI) / 6),
                label: "5π/6",
              },
            ],
          },
        },
        {
          type: "formula",
          title: "Ângulos notáveis (a base para todo o resto)",
          text: r`$$\begin{array}{c|ccccc}x & 0 & \frac{\pi}{6}\ (30^\circ) & \frac{\pi}{4}\ (45^\circ) & \frac{\pi}{3}\ (60^\circ) & \frac{\pi}{2}\ (90^\circ) \\\hline \sen x & 0 & \frac{1}{2} & \frac{\sqrt{2}}{2} & \frac{\sqrt{3}}{2} & 1 \\[4pt] \cos x & 1 & \frac{\sqrt{3}}{2} & \frac{\sqrt{2}}{2} & \frac{1}{2} & 0 \\[4pt] \tg x & 0 & \frac{\sqrt{3}}{3} & 1 & \sqrt{3} & \text{não existe}\end{array}$$ Nos outros eixos, basta ler o ponto direto: em $\pi\,(180^\circ)$ o ponto é $(-1,0)$ e em $\frac{3\pi}{2}\,(270^\circ)$ é $(0,-1)$.`,
        },
        {
          type: "text",
          text: r`Para calcular $\sen$, $\cos$ ou $\tg$ fora do 1º quadrante, você não precisa de uma tabela nova. Olhe só para o lado em que o ponto caiu: o **cosseno** (horizontal) é positivo à direita (1º e 4º) e negativo à esquerda (2º e 3º); o **seno** (vertical) é positivo em cima (1º e 2º) e negativo embaixo (3º e 4º). A **tangente** $\tg x=\dfrac{\sen x}{\cos x}$ é positiva quando seno e cosseno têm o **mesmo sinal** (1º e 3º) e negativa quando têm **sinais opostos** (2º e 4º).`,
        },
        {
          type: "recipe",
          title: "Como reduzir qualquer ângulo ao 1º quadrante",
          steps: [
            r`**Ajuste para uma volta ($[0,2\pi)$):** se o ângulo passar de $2\pi$ ou for negativo, some ou subtraia múltiplos de $2\pi$ ($360^\circ$) — voltas inteiras levam exatamente ao mesmo ponto do círculo.`,
            r`**Compare sempre com o eixo horizontal ($\pi$ ou $2\pi$):** escreva o ângulo usando um agudo $\alpha\in\left(0,\frac{\pi}{2}\right)$ conforme o quadrante: no **2º**, $\pi-\alpha$; no **3º**, $\pi+\alpha$; no **4º**, $2\pi-\alpha$.`,
            r`**Copie o valor de $\alpha$ e coloque o sinal do quadrante:** como você mediu em relação ao eixo horizontal, seno continua seno, cosseno continua cosseno e tangente continua tangente.`,
          ],
        },
        {
          type: "warning",
          text: r`Evite reduzir usando o eixo vertical ($\frac{\pi}{2}\pm\alpha$ ou $\frac{3\pi}{2}\pm\alpha$): essas referências trocam seno por cosseno e cosseno por seno. Medindo sempre a partir de $\pi$ ou $2\pi$, a função trigonométrica nunca muda de nome.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Reduzindo 5π/6 ao 1º quadrante",
          open: true,
          statement: r`Calcule $\sen\dfrac{5\pi}{6}$ e $\cos\dfrac{5\pi}{6}$.`,
          understand: r`Queremos descobrir em qual quadrante $\frac{5\pi}{6}$ cai e qual é a distância dele até o eixo horizontal ($\pi$) para reutilizar os valores do 1º quadrante.`,
          steps: [
            r`**Localize o quadrante:** como $\dfrac{\pi}{2}=\dfrac{3\pi}{6} < \dfrac{5\pi}{6} < \dfrac{6\pi}{6}=\pi$, o ângulo está no **2º quadrante**.`,
            r`**Escreva em relação a $\pi$:** no 2º quadrante usamos $\pi-\alpha$, logo $$\frac{5\pi}{6} = \pi - \frac{\pi}{6}.$$ O ângulo de referência no 1º quadrante é $\alpha=\dfrac{\pi}{6}$ ($30^\circ$).`,
            r`**Aplique os sinais do 2º quadrante:** no 2º quadrante o ponto está acima do eixo horizontal ($\sen>0$) e à esquerda do vertical ($\cos<0$). Portanto: $$\sen\frac{5\pi}{6}=+\sen\frac{\pi}{6}=\frac{1}{2},\qquad \cos\frac{5\pi}{6}=-\cos\frac{\pi}{6}=-\frac{\sqrt{3}}{2}.$$`,
          ],
          answer: r`$\sen\dfrac{5\pi}{6}=\dfrac{1}{2}$ e $\cos\dfrac{5\pi}{6}=-\dfrac{\sqrt{3}}{2}$`,
          pitfalls: [
            r`Achar que no 2º quadrante o seno também fica negativo. Lembre que $\sen$ é a altura ($y$): acima do eixo horizontal ($0$ até $\pi$), ele é sempre positivo.`,
          ],
          takeaway: r`Escreveu como $\pi\pm\alpha$ ou $2\pi-\alpha$? O valor absoluto é o de $\alpha$; só falta o sinal do quadrante.`,
        },
        {
          type: "example",
          title: "Tente você antes de abrir — Ângulo no 3º quadrante",
          open: false,
          statement: r`Calcule $\cos\dfrac{7\pi}{6}$ e $\tg\dfrac{7\pi}{6}$.`,
          understand: r`Veja que $\frac{7\pi}{6}$ passou um pouco de $\pi=\frac{6\pi}{6}$, então está no 3º quadrante.`,
          steps: [
            r`**Decomponha a partir de $\pi$:** $$\frac{7\pi}{6} = \pi + \frac{\pi}{6},$$ logo o ângulo de referência é $\dfrac{\pi}{6}$.`,
            r`**Verifique os sinais no 3º quadrante:** à esquerda ($\cos<0$) e abaixo ($\sen<0$). Como seno e cosseno têm o mesmo sinal, a tangente é **positiva** ($\tg>0$).`,
            r`**Calcule com a tabela de $\frac{\pi}{6}$:** $$\cos\frac{7\pi}{6}=-\cos\frac{\pi}{6}=-\frac{\sqrt{3}}{2},\qquad \tg\frac{7\pi}{6}=+\tg\frac{\pi}{6}=\frac{\sqrt{3}}{3}.$$`,
          ],
          answer: r`$\cos\dfrac{7\pi}{6}=-\dfrac{\sqrt{3}}{2}$ e $\tg\dfrac{7\pi}{6}=\dfrac{\sqrt{3}}{3}$`,
        },
        {
          type: "checkpoint",
          question: r`Qual é o valor de $\cos\dfrac{2\pi}{3}$?`,
          options: [
            {
              label: r`$\dfrac{1}{2}$`,
              feedback: r`Você acertou o módulo ($\cos\frac{\pi}{3}=\frac{1}{2}$), mas esqueceu o sinal: $\frac{2\pi}{3}=\pi-\frac{\pi}{3}$ está no 2º quadrante, à esquerda do eixo vertical, onde o cosseno é negativo.`,
            },
            {
              label: r`$-\dfrac{1}{2}$`,
              correct: true,
              feedback: r`Perfeito! Como $\frac{2\pi}{3}=\pi-\frac{\pi}{3}$ cai no 2º quadrante, o cosseno é negativo e vale $-\cos\frac{\pi}{3}=-\frac{1}{2}$.`,
            },
            {
              label: r`$-\dfrac{\sqrt{3}}{2}$`,
              feedback: r`Cuidado com a referência: $\frac{2\pi}{3}=\pi-\frac{\pi}{3}$ usa $\frac{\pi}{3}$ ($60^\circ$), cujo cosseno tem módulo $\frac{1}{2}$, e não $\frac{\sqrt{3}}{2}$ (que seria para $\frac{\pi}{6}$).`,
            },
          ],
        },
      ],
    },
    {
      id: "identidades",
      title: "Identidades",
      blocks: [
        {
          type: "text",
          text: r`No círculo trigonométrico de raio $1$, as coordenadas $(\cos x,\sen x)$ formam os dois catetos de um triângulo retângulo de hipotenusa $1$. Aplicando o Teorema de Pitágoras a esse triângulo, nasce a **identidade fundamental**, acompanhada das quatro razões derivadas de seno e cosseno:`,
        },
        {
          type: "formula",
          title: "Identidades fundamentais",
          text: r`$$\sen^2 x+\cos^2 x=1$$ $$\tg x=\frac{\sen x}{\cos x}\qquad \sec x=\frac{1}{\cos x}\qquad \operatorname{cossec} x=\frac{1}{\sen x}\qquad \operatorname{cotg} x=\frac{\cos x}{\sen x}$$`,
        },
        {
          type: "intuition",
          title: "Não decore $1+\tg^2 x=\sec^2 x$ — deduza em uma linha",
          text: r`Se você dividir os dois lados de $\sen^2 x+\cos^2 x=1$ por $\cos^2 x$ (para $\cos x\ne 0$), aparece $\dfrac{\sen^2 x}{\cos^2 x}+\dfrac{\cos^2 x}{\cos^2 x}=\dfrac{1}{\cos^2 x}$, isto é, **$1+\tg^2 x=\sec^2 x$**. E se dividir por $\sen^2 x$, aparece **$1+\operatorname{cotg}^2 x=\operatorname{cossec}^2 x$**.`,
        },
        {
          type: "compare",
          title: "Achando seno ou cosseno pela relação fundamental",
          left: {
            label: "O que a conta dá",
            tone: "neutral",
            items: [
              r`Isolar $\sen^2 x=1-\cos^2 x$ entrega apenas o **quadrado** (ou o módulo $|\sen x|$).`,
              r`Ao tirar a raiz, sobram duas possibilidades: $+\sqrt{1-\cos^2 x}$ e $-\sqrt{1-\cos^2 x}$.`,
            ],
          },
          right: {
            label: "O que decide o sinal",
            tone: "good",
            items: [
              r`O **quadrante** de $x$ dado pelo enunciado!`,
              r`Ex.: se $\cos x=\frac{4}{5}$ e $x$ está no 4º quadrante, o seno é negativo, então $\sen x=-\frac{3}{5}$.`,
            ],
          },
        },
        {
          type: "text",
          text: r`Muitas vezes você precisa descobrir valores de ângulos que não estão na tabela básica (como $75^\circ = 45^\circ + 30^\circ$) ou reescrever expressões com ângulos dobrados em limites e integrais. Tudo isso sai das fórmulas de **soma e diferença de arcos**:`,
        },
        {
          type: "formula",
          title: "Soma e diferença de arcos",
          text: r`$$\sen(a\pm b)=\sen a\cos b\pm\cos a\sen b$$ $$\cos(a\pm b)=\cos a\cos b\mp\sen a\sen b$$ $$\tg(a\pm b)=\frac{\tg a\pm\tg b}{1\mp\tg a\tg b}$$`,
        },
        {
          type: "intuition",
          title: "Macete para não trocar os sinais",
          text: r`No **seno**, as funções se misturam ($\sen\cos$ e $\cos\sen$) e o sinal do meio **se mantém** ($\pm\to\pm$). No **cosseno**, os iguais ficam juntos ($\cos\cos$ e $\sen\sen$) e o sinal do meio **inverte** ($\pm\to\mp$: soma vira menos, diferença vira mais).`,
        },
        {
          type: "text",
          text: r`Fazendo $a=b=x$ nas fórmulas da soma, obtemos diretamente o **arco duplo**. No caso de $\cos 2x$, trocar $\sen^2 x$ por $1-\cos^2 x$ (ou $\cos^2 x$ por $1-\sen^2 x$) gera duas formas extras que economizam muita conta quando você só conhece um dos dois — ou quando quer eliminar um quadrado:`,
        },
        {
          type: "formula",
          title: "Arco duplo (e as 3 formas de cos 2x)",
          text: r`$$\sen 2x=2\sen x\cos x\qquad \tg 2x=\frac{2\tg x}{1-\tg^2 x}$$ $$\cos 2x=\cos^2 x-\sen^2 x = 2\cos^2 x-1 = 1-2\sen^2 x$$`,
        },
        {
          type: "warning",
          text: r`Erro clássico de prova: $\sen(a+b)\ne\sen a+\sen b$ e $\sen(2x)\ne 2\sen x$. Seno, cosseno e tangente **não** distribuem sobre somas nem tiram constantes multiplicando de dentro do ângulo.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Calculando cos 75° por soma de arcos",
          open: true,
          statement: r`Calcule $\cos 75^\circ$.`,
          understand: r`$75^\circ$ não está na tabela básica, mas pode ser escrito como soma de dois ângulos notáveis: $75^\circ = 45^\circ + 30^\circ$.`,
          steps: [
            r`**Aplique a fórmula de $\cos(a+b)$** (lembrando que o sinal do meio **inverte** para menos): $$\cos(45^\circ+30^\circ)=\cos 45^\circ\cos 30^\circ-\sen 45^\circ\sen 30^\circ.$$`,
            r`**Substitua os valores notáveis** ($\cos 45^\circ=\sen 45^\circ=\frac{\sqrt{2}}{2}$, $\cos 30^\circ=\frac{\sqrt{3}}{2}$, $\sen 30^\circ=\frac{1}{2}$): $$\cos 75^\circ=\frac{\sqrt{2}}{2}\cdot\frac{\sqrt{3}}{2}-\frac{\sqrt{2}}{2}\cdot\frac{1}{2}.$$`,
            r`**Multiplique e junte no mesmo denominador:** $$\cos 75^\circ=\frac{\sqrt{6}}{4}-\frac{\sqrt{2}}{4}=\frac{\sqrt{6}-\sqrt{2}}{4}.$$`,
          ],
          answer: r`$\dfrac{\sqrt{6}-\sqrt{2}}{4}$`,
          pitfalls: [
            r`Colocar sinal $+$ no meio de $\cos(45^\circ+30^\circ)$: isso daria $\cos(45^\circ-30^\circ)=\cos 15^\circ$, que é maior do que $\cos 75^\circ$.`,
          ],
          takeaway: r`Ângulos como $15^\circ$, $75^\circ$ e $105^\circ$ quase sempre pedem soma ou diferença com $30^\circ$, $45^\circ$ e $60^\circ$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Escolhendo a melhor forma de cos 2x",
          open: true,
          statement: r`Sabendo que $\cos x=-\dfrac{2}{3}$, calcule $\cos 2x$ (mesmo sem saber o quadrante de $x$).`,
          understand: r`Se usássemos $\cos 2x=\cos^2 x-\sen^2 x$, teríamos de achar $\sen^2 x$ antes. Mas usando a forma $2\cos^2 x-1$, só precisamos de $\cos x$, e o sinal de $\sen x$ nem importa!`,
          steps: [
            r`**Escolha a versão que usa apenas $\cos x$:** $$\cos 2x=2\cos^2 x-1.$$`,
            r`**Substitua $\cos x=-\dfrac{2}{3}$:** $$\cos 2x=2\left(-\frac{2}{3}\right)^2-1=2\cdot\frac{4}{9}-1=\frac{8}{9}-\frac{9}{9}=-\frac{1}{9}.$$`,
          ],
          answer: r`$-\dfrac{1}{9}$`,
          takeaway: r`Só conhece $\cos x$? Use $\cos 2x=2\cos^2 x-1$. Só conhece $\sen x$? Use $\cos 2x=1-2\sen^2 x$.`,
        },
        {
          type: "checkpoint",
          question: r`Sabendo que $\sen x=\dfrac{5}{13}$ e que $x$ está no 2º quadrante, quanto vale $\cos x$?`,
          options: [
            {
              label: r`$\dfrac{12}{13}$`,
              feedback: r`Quase lá: o módulo está certinho ($1-\frac{25}{169}=\frac{144}{169}$), mas no 2º quadrante o ponto fica à esquerda do eixo vertical, então o cosseno é negativo.`,
            },
            {
              label: r`$-\dfrac{12}{13}$`,
              correct: true,
              feedback: r`Exato! Pela relação fundamental, $\cos^2 x=1-\left(\frac{5}{13}\right)^2=\frac{144}{169}$, e como $x$ está no 2º quadrante ($\cos x<0$), ficamos com $-\frac{12}{13}$.`,
            },
            {
              label: r`$-\dfrac{8}{13}$`,
              feedback: r`Cuidado para não fazer $1-\frac{5}{13}$ sem elevar ao quadrado! Na identidade $\sen^2 x+\cos^2 x=1$, os termos estão ao quadrado: $\cos^2 x=1-\frac{25}{169}=\frac{144}{169}$.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Converta $150^\circ$ para radianos.`,
        hint: r`Multiplique por $\frac\pi{180}$.`,
        steps: [r`$150\cdot\frac{\pi}{180}$.`],
        answer: r`$\dfrac{5\pi}6$`,
      },
      {
        statement: r`Converta $\dfrac{7\pi}4$ para graus.`,
        hint: r`Troque $\pi$ por $180^\circ$.`,
        steps: [r`$\frac{7\cdot180^\circ}4$.`],
        answer: r`$315^\circ$`,
      },
      {
        statement: r`Calcule $\cos\dfrac{4\pi}3$ e $\tg\dfrac{4\pi}{3}$.`,
        hint: r`$\frac{4\pi}3=\pi+\frac\pi3$, no 3º quadrante.`,
        steps: [r`No 3º quadrante, o cosseno é negativo e a tangente, positiva: $-\cos\frac\pi3$ e $\tg\frac\pi3$.`],
        answer: r`$\cos\dfrac{4\pi}3=-\dfrac12$ e $\tg\dfrac{4\pi}3=\sqrt3$`,
      },
      {
        statement: r`Sabendo que $\cos x=\dfrac45$ e que $x$ está no 4º quadrante, ache $\sen x$ e $\tg x$.`,
        hint: r`No 4º quadrante, o seno é negativo.`,
        steps: [r`$\sen^2x=1-\frac{16}{25}$, logo $\sen x=-\frac35$, e $\tg x=\dfrac{-3/5}{4/5}$.`],
        answer: r`$\sen x=-\dfrac35$ e $\tg x=-\dfrac34$`,
      },
    ],
    [
      {
        statement: r`Calcule $\sen15^\circ$.`,
        hint: r`$45^\circ-30^\circ$.`,
        steps: [r`$\dfrac{\sqrt2}2\cdot\dfrac{\sqrt3}2-\dfrac{\sqrt2}2\cdot\dfrac12$.`],
        answer: r`$\dfrac{\sqrt6-\sqrt2}{4}$`,
      },
      {
        statement: r`Simplifique $\dfrac{1-\cos^2x}{\sen x\cos x}$.`,
        hint: r`$1-\cos^2x=\sen^2x$.`,
        steps: [r`$\dfrac{\sen^2x}{\sen x\cos x}=\dfrac{\sen x}{\cos x}$.`],
        answer: r`$\tg x$`,
      },
      {
        statement: r`Se $\sen x=\dfrac35$ e $x$ está no 1º quadrante, calcule $\sen2x$.`,
        hint: r`Ache $\cos x$ primeiro.`,
        steps: [r`$\cos x=\frac45$ e $\sen 2x=2\cdot\frac35\cdot\frac45$.`],
        answer: r`$\dfrac{24}{25}$`,
      },
    ],
    [
      {
        statement: r`Mostre que $\sec^2x-\tg^2x=1$.`,
        hint: r`Escreva tudo com seno e cosseno.`,
        steps: [r`$\dfrac1{\cos^2x}-\dfrac{\sen^2x}{\cos^2x}=\dfrac{1-\sen^2x}{\cos^2x}=\dfrac{\cos^2x}{\cos^2x}$.`],
        answer: r`Vale $1$ sempre que $\cos x\ne0$`,
      },
      {
        statement: r`Se $\tg x=\dfrac12$, calcule $\tg\left(\dfrac\pi4+x\right)$.`,
        hint: r`$\tg\frac\pi4=1$.`,
        steps: [r`$\dfrac{1+\frac12}{1-\frac12}$.`],
        answer: r`$3$`,
      },
      {
        statement: r`Se $\sen x=\dfrac13$, calcule $\cos 2x$.`,
        hint: r`Use $\cos2x=1-2\sen^2x$, que não pede o cosseno.`,
        steps: [r`$1-2\cdot\frac19$.`],
        answer: r`$\dfrac79$`,
      },
    ],
    [
      {
        statement: r`Mostre que $\sen3x=3\sen x-4\sen^3x$.`,
        hint: r`$3x=2x+x$.`,
        steps: [
          r`$\sen(2x+x)=\sen2x\cos x+\cos2x\sen x=2\sen x\cos^2x+(1-2\sen^2x)\sen x$.`,
          r`Com $\cos^2x=1-\sen^2x$: $2\sen x-2\sen^3x+\sen x-2\sen^3x$.`,
        ],
        answer: r`$\sen3x=3\sen x-4\sen^3x$`,
      },
      {
        statement: r`Calcule $\sen15^\circ\cos15^\circ$ sem achar cada fator.`,
        hint: r`Arco duplo.`,
        steps: [r`$\sen15^\circ\cos15^\circ=\frac12\sen30^\circ$.`],
        answer: r`$\dfrac14$`,
      },
      {
        statement: r`Simplifique $\dfrac{\sen x+\sen3x}{\cos x+\cos3x}$.`,
        hint: r`Escreva $x=2x-x$ e $3x=2x+x$ e abra com a soma de arcos.`,
        steps: [
          r`$\sen(2x+x)+\sen(2x-x)=2\sen2x\cos x$.`,
          r`$\cos(2x+x)+\cos(2x-x)=2\cos2x\cos x$.`,
        ],
        answer: r`$\tg2x$`,
      },
    ],
  ],
  moreTopics: [],
};
