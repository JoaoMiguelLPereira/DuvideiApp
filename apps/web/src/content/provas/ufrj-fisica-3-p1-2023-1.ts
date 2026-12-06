import type { Plot } from "@/content/aulas/types";

import type { Exam, ExamQuestion } from "./types";

/**
 * P1 de 2023.1 de Física III da UFRJ. Os enunciados são os da prova; as
 * resoluções são nossas. As figuras foram redesenhadas a partir da prova.
 */
const r = String.raw;

const q = (
  label: string,
  statement: string,
  steps: string[],
  answer: string,
  extra: Partial<ExamQuestion> = {},
): ExamQuestion => ({ label, statement, steps, answer, ...extra });

const nothing = () => NaN;

/** segmento de reta de (x1, y1) a (x2, y2) */
const segment =
  (x1: number, y1: number, x2: number, y2: number) =>
  (t: number): [number, number] => [x1 + (x2 - x1) * t, y1 + (y2 - y1) * t];

/** arco de círculo de centro (cx, cy) */
const arc = (cx: number, cy: number, radius: number) => (t: number): [number, number] => [
  cx + radius * Math.cos(t),
  cy + radius * Math.sin(t),
];

const dipoleFigure: Plot = {
  alt: "Dipolo sobre o eixo X: carga +q na origem e carga −q em x = a. O campo E aponta na diagonal, para cima e para a direita, a 45°.",
  caption: "+q na origem, −q em x = a; E = E₀(x̂ + ŷ) a 45°",
  x: [-1, 3.5],
  y: [-1, 2],
  curves: [{ f: nothing, label: "dipolo", color: 1 }],
  paths: [
    { at: segment(-0.8, 0, 3.3, 0), t: [0, 1], color: 3 },
    { at: segment(0, -0.8, 0, 1.8), t: [0, 1], color: 3 },
    { at: segment(0, 0, 2, 0), t: [0, 1], color: 1 },
    { at: segment(1, 0.6, 1.9, 1.5), t: [0, 1], color: 2 },
  ],
  points: [
    { x: 0, y: 0, label: "+q" },
    { x: 2, y: 0, label: "−q" },
    { x: 1, y: -0.35, label: "a" },
    { x: 1.9, y: 1.5, label: "E" },
    { x: 3.3, y: 0, label: "X" },
    { x: 0, y: 1.8, label: "Y" },
  ],
  hideLegend: true,
};

const halfRingsFigure: Plot = {
  alt: "Dois anéis concêntricos. O de raio R₁ só tem carga (λ₁) na metade da direita, x > 0. O de raio 2R₁ só tem carga (λ₂) na metade da esquerda, x < 0. As metades sem carga estão tracejadas.",
  caption: "Linha cheia: metades carregadas (λ₁ à direita, no anel menor; λ₂ à esquerda, no maior)",
  x: [-3, 3],
  y: [-2, 2],
  curves: [{ f: nothing, label: "anéis", color: 1 }],
  paths: [
    { at: arc(0, 0, 0.9), t: [-Math.PI / 2, Math.PI / 2], color: 1 },
    { at: arc(0, 0, 1.8), t: [Math.PI / 2, (3 * Math.PI) / 2], color: 2 },
    { at: segment(-2.6, 0, 2.6, 0), t: [0, 1], color: 3 },
    { at: segment(0, -1.95, 0, 1.95), t: [0, 1], color: 3 },
  ],
  points: [
    { x: 0.95, y: -0.7, label: "λ₁ (raio R₁)" },
    { x: -1.6, y: 1.25, label: "λ₂ (raio 2R₁)" },
    { x: 2.6, y: 0, label: "x" },
    { x: 0, y: 1.95, label: "y" },
  ],
  hideLegend: true,
};

const circuitFigure: Plot = {
  alt: "Circuito retangular. À esquerda ficam os terminais a (em cima) e b (embaixo), com um capacitor C entre eles. Na aresta de cima há um 2C, na da direita outro 2C e na de baixo outro 2C. Um capacitor C liga, na diagonal, o canto de cima à esquerda (nó a) ao canto de baixo à direita.",
  caption: "Leitura da figura: o C do meio vai, na diagonal, do nó a ao canto de baixo à direita",
  x: [-1.2, 4.2],
  y: [-0.8, 2.8],
  curves: [{ f: nothing, label: "fios", color: 1 }],
  paths: [
    { at: segment(0, 0, 0, 2), t: [0, 1], color: 1 },
    { at: segment(0, 2, 3, 2), t: [0, 1], color: 1 },
    { at: segment(3, 2, 3, 0), t: [0, 1], color: 1 },
    { at: segment(3, 0, 0, 0), t: [0, 1], color: 1 },
    { at: segment(0, 2, 3, 0), t: [0, 1], color: 2 },
  ],
  points: [
    { x: 0, y: 2, label: "a" },
    { x: 0, y: 0, label: "b" },
    { x: 0, y: 1, label: "C" },
    { x: 1.5, y: 2, label: "2C" },
    { x: 3, y: 1, label: "2C" },
    { x: 1.5, y: 0, label: "2C" },
    { x: 1.5, y: 1, label: "C" },
  ],
  hideLegend: true,
};

export const f3_p1_2023_1: Exam = {
  slug: "p1-2023-1",
  title: "P1",
  semester: "2023.1",
  details: "Física 3, Primeira Prova",
  questions: [
    q(
      "Questão D1a",
      r`Tendo em conta a expressão para o potencial elétrico de uma partícula, obtenha, por integração, o potencial elétrico $V_A(P)$ criado por um anel fino, de raio $s$, que possui uma carga total $q$ uniforme e estacionariamente distribuída pela sua extensão; suponha que tal potencial é zero no infinito. Considere que o ponto $P$ situa-se no eixo perpendicular $Z$ de simetria do anel, com coordenada $z$ definida a partir do seu centro $O$.`,
      [
        r`**Partícula.** Uma carga $dq$ a uma distância $\ell$ gera $dV=\dfrac{dq}{4\pi\varepsilon_0\ell}$, com $V=0$ no infinito.`,
        r`**Distância até $P$.** Todo pedacinho do anel está à mesma distância de $P$: $\ell=\sqrt{s^2+z^2}$ (Pitágoras, raio $s$ e altura $z$).`,
        r`**Integrando.** Como $\ell$ é a mesma para todos, sai da integral: $V_A(P)=\dfrac{1}{4\pi\varepsilon_0\sqrt{s^2+z^2}}\displaystyle\int dq=\dfrac{q}{4\pi\varepsilon_0\sqrt{s^2+z^2}}$.`,
      ],
      r`$V_A(P)=\dfrac{q}{4\pi\varepsilon_0\sqrt{s^2+z^2}}$`,
    ),
    q(
      "Questão D1b",
      r`Uma coroa circular, de raios interno $a$ e externo $b$, possui uma densidade superficial de carga constante $\sigma$. Determine o potencial $V_C(P)$ produzido por tal coroa num ponto $P$ situado no eixo perpendicular $Z$ de simetria da coroa, com coordenada $z$ definida a partir do seu centro $O$. Sugestão: suponha que a coroa é formada por um conjunto de anéis concêntricos de raios típicos $s$ e largura $ds$.`,
      [
        r`**Um anel da coroa.** Raio $s$, largura $ds$: área $2\pi s\,ds$ e carga $dq=\sigma\,2\pi s\,ds$. Pelo item (a): $dV=\dfrac{\sigma\,2\pi s\,ds}{4\pi\varepsilon_0\sqrt{s^2+z^2}}=\dfrac{\sigma}{2\varepsilon_0}\dfrac{s\,ds}{\sqrt{s^2+z^2}}$.`,
        r`**Somando de $a$ a $b$.** Com $u=s^2+z^2$, $\displaystyle\int\dfrac{s\,ds}{\sqrt{s^2+z^2}}=\sqrt{s^2+z^2}$.`,
        r`**Resultado:** $V_C(P)=\dfrac{\sigma}{2\varepsilon_0}\left[\sqrt{b^2+z^2}-\sqrt{a^2+z^2}\right]$.`,
      ],
      r`$V_C(P)=\dfrac{\sigma}{2\varepsilon_0}\left[\sqrt{b^2+z^2}-\sqrt{a^2+z^2}\right]$`,
    ),
    q(
      "Questão D1c",
      r`Deduza o campo elétrico $\vec E_C(P)$ produzido pela coroa no ponto $P$ descrito no item (b).`,
      [
        r`**Simetria.** No eixo, as componentes radiais de pedacinhos opostos se cancelam: $\vec E=E_z\,\hat z$.`,
        r`**Do potencial.** $E_z=-\dfrac{dV_C}{dz}=-\dfrac{\sigma}{2\varepsilon_0}\left[\dfrac{z}{\sqrt{b^2+z^2}}-\dfrac{z}{\sqrt{a^2+z^2}}\right]$.`,
        r`**Arrumando:** $\vec E_C(P)=\dfrac{\sigma z}{2\varepsilon_0}\left[\dfrac{1}{\sqrt{a^2+z^2}}-\dfrac{1}{\sqrt{b^2+z^2}}\right]\hat z$. Para $\sigma>0$ e $z>0$ o colchete é positivo: o campo aponta para longe da coroa, como esperado.`,
      ],
      r`$\vec E_C(P)=\dfrac{\sigma z}{2\varepsilon_0}\left[\dfrac{1}{\sqrt{a^2+z^2}}-\dfrac{1}{\sqrt{b^2+z^2}}\right]\hat z$`,
    ),
    q(
      "Questão D1d",
      r`Utilizando o resultado encontrado no item (c), obtenha a expressão para o campo elétrico $\vec E_P$ produzido por um plano infinito uniforme e estacionariamente carregado em um ponto qualquer fora do plano. Sugestão: tome os limites em que $a\to0$ e $b\to\infty$ no resultado mencionado.`,
      [
        r`**$a\to0$:** $\dfrac{z}{\sqrt{a^2+z^2}}\to\dfrac{z}{|z|}$, que vale $+1$ acima do plano e $-1$ abaixo.`,
        r`**$b\to\infty$:** $\dfrac{z}{\sqrt{b^2+z^2}}\to0$.`,
        r`**Plano infinito:** $\vec E_P=\dfrac{\sigma}{2\varepsilon_0}\dfrac{z}{|z|}\hat z$. Módulo constante $\dfrac{\sigma}{2\varepsilon_0}$, sem depender da distância, apontando para longe do plano (se $\sigma>0$) dos dois lados.`,
      ],
      r`$\vec E_P=\dfrac{\sigma}{2\varepsilon_0}\,\dfrac{z}{|z|}\,\hat z$ (módulo $\sigma/2\varepsilon_0$ em qualquer ponto fora do plano)`,
    ),
    q(
      "Questão ME1",
      r`Um dipolo elétrico, de comprimento $a>0$, está situado no eixo $X$, conforme indicado na figura. O dipolo está na presença de um campo eletrostático dado por $\vec E=E_0(\hat x+\hat y)$, $E_0>0$. Qual é o torque inicial, $\vec\tau_i$, devido à força elétrica sobre tal dipolo e qual é o trabalho, $W$, realizado pela força elétrica para levar o dipolo da sua posição inicial para a sua posição de equilíbrio estável, respectivamente?`,
      [
        r`**Momento de dipolo.** Aponta da carga negativa para a positiva: $-q$ está em $x=a$ e $+q$ na origem, então $\vec p=-qa\,\hat x$.`,
        r`**Torque.** $\vec\tau=\vec p\times\vec E=-qaE_0\,\hat x\times(\hat x+\hat y)=-qaE_0\,\hat z$.`,
        r`**Energias.** $U=-\vec p\cdot\vec E$. No início: $U_i=-(-qa)(E_0)=qaE_0$. No equilíbrio estável, $\vec p$ fica paralelo a $\vec E$ (módulo $E_0\sqrt2$): $U_f=-qaE_0\sqrt2$.`,
        r`**Trabalho da força elétrica:** $W=U_i-U_f=qaE_0\left(1+\sqrt2\right)$. Positivo, como deve ser: o campo leva o dipolo sozinho para o equilíbrio estável.`,
      ],
      r`(C) $-qE_0a\hat z$ e $qaE_0\left(1+\sqrt2\right)$`,
      {
        statementPlot: dipoleFigure,
        options: [
          r`$-qE_0a(\hat y+\hat x)$ e $qaE_0\left(1+\sqrt2\right)$`,
          r`$-qE_0a\hat z$ e $qaE_0\left(1-\sqrt2\right)$`,
          r`$-qE_0a\hat z$ e $qaE_0\left(1+\sqrt2\right)$`,
          r`$-2qE_0a\hat z$ e $qaE_0\sqrt2$`,
          r`$-2qE_0a\hat z$ e $qaE_0\sqrt2$`,
          r`$-2qE_0a\hat z$ e $-qaE_0$`,
        ],
      },
    ),
    q(
      "Questão ME2",
      r`Considere uma camada cilíndrica condutora infinita de raio interno $a$ e raio externo $b$ inicialmente neutra. No interior da cavidade interna dessa camada é introduzido um fio retilíneo muito longo carregado com densidade linear $\lambda>0$, coincidente com o eixo de simetria da camada. Após atingido o equilíbrio eletrostático, assinale a alternativa que corretamente representa o campo elétrico $\vec E$ no interior da camada ($a<s<b$), bem como a densidade superficial de carga induzida nas superfícies interna, $\sigma_a$, e externa, $\sigma_b$, respectivamente.`,
      [
        r`**Dentro do metal:** em equilíbrio, $\vec E=\vec0$ para $a<s<b$.`,
        r`**Superfície interna.** Uma gaussiana cilíndrica dentro do metal (comprimento $L$) tem fluxo zero, então a carga dentro dela é zero: $\lambda L+\sigma_a\,2\pi aL=0\Rightarrow\sigma_a=-\dfrac{\lambda}{2\pi a}$.`,
        r`**Superfície externa.** A camada é neutra: a carga $+\lambda L$ que saiu da face interna vai para a externa. $\sigma_b\,2\pi bL=\lambda L\Rightarrow\sigma_b=\dfrac{\lambda}{2\pi b}$.`,
      ],
      r`(E) $\vec0$, $-\dfrac{\lambda}{2\pi a}$ e $\dfrac{\lambda}{2\pi b}$`,
      {
        options: [
          r`$\dfrac{\lambda}{2\pi\varepsilon_0s}\hat s$, $0$ e $0$`,
          r`$\dfrac{\lambda}{2\pi\varepsilon_0s}\hat s$, $\dfrac{\lambda}{2\pi a}$ e $0$`,
          r`$\vec0$, $0$ e $0$`,
          r`$\vec0$, $\dfrac{\lambda}{2\pi a}$ e $-\dfrac{\lambda}{2\pi b}$`,
          r`$\vec0$, $-\dfrac{\lambda}{2\pi a}$ e $\dfrac{\lambda}{2\pi b}$`,
        ],
      },
    ),
    q(
      "Questão ME3",
      r`Considere o sistema constituído pelos seguintes 2 componentes: (i) uma partícula, de carga $q$, fixa em um ponto $O$; e (ii) uma casca esférica bidimensional, de carga também $q$ uniformemente distribuída, com centro em $O$, e raio $R$ variando no tempo como $R(t)=R_0\left[1+\tfrac12\,\text{sen}\!\left(\tfrac{2\pi t}{T}\right)\right]$, onde $R_0$ e $T$ são constantes positivas. Indique a alternativa que melhor determina o campo elétrico criado por tal sistema, em um ponto de raio vetor $R_0\hat r$, a partir de $O$, nos instantes $t=T/4$ e $t=3T/4$, respectivamente.`,
      [
        r`**$t=T/4$:** $\text{sen}(\pi/2)=1$, então $R=\tfrac32R_0>R_0$. O ponto está **dentro** da casca, que não contribui. Só a partícula: $\vec E=\dfrac{1}{4\pi\varepsilon_0}\dfrac{q}{R_0^2}\hat r$.`,
        r`**$t=3T/4$:** $\text{sen}(3\pi/2)=-1$, então $R=\tfrac12R_0<R_0$. O ponto está **fora** da casca: Gauss vê a carga total $2q$. $\vec E=\dfrac{1}{4\pi\varepsilon_0}\dfrac{2q}{R_0^2}\hat r=\dfrac{1}{2\pi\varepsilon_0}\dfrac{q}{R_0^2}\hat r$.`,
      ],
      r`(C) $\dfrac{1}{4\pi\varepsilon_0}\dfrac{q}{R_0^2}\hat r$ e $\dfrac{1}{2\pi\varepsilon_0}\dfrac{q}{R_0^2}\hat r$`,
      {
        options: [
          r`$\dfrac{1}{4\pi\varepsilon_0}\dfrac{q}{R_0^2}\hat r$ e $\vec0$`,
          r`$\vec0$ e $\dfrac{1}{4\pi\varepsilon_0}\dfrac{q}{R_0^2}\hat r$`,
          r`$\dfrac{1}{4\pi\varepsilon_0}\dfrac{q}{R_0^2}\hat r$ e $\dfrac{1}{2\pi\varepsilon_0}\dfrac{q}{R_0^2}\hat r$`,
          r`$\dfrac{1}{4\pi\varepsilon_0}\dfrac{q}{R_0^2}\hat r$ e $\dfrac{1}{4\pi\varepsilon_0}\dfrac{q}{R_0^2}\hat r$`,
          r`$\dfrac{1}{2\pi\varepsilon_0}\dfrac{q}{R_0^2}\hat r$ e $\dfrac{1}{4\pi\varepsilon_0}\dfrac{q}{R_0^2}\hat r$`,
        ],
      },
    ),
    q(
      "Questão ME4",
      r`Na figura, estão ilustrados dois anéis circulares, finos, concêntricos. No anel de raio menor $R_1$, há uma densidade linear de carga constante $\lambda_1$ apenas para $x>0$. Já no outro anel, com o dobro do raio, há uma densidade linear de carga constante $\lambda_2$, mas, agora, apenas para $x<0$. Sabendo que, no centro dos anéis, o campo elétrico é nulo, determine a razão $\lambda_1/\lambda_2$.`,
      [
        r`**Campo de um semianel no centro.** Raio $R$, densidade $\lambda$: as componentes paralelas ao diâmetro se cancelam e sobra $E=\dfrac{\lambda}{4\pi\varepsilon_0R}\displaystyle\int_{-\pi/2}^{\pi/2}\cos\theta\,d\theta=\dfrac{2\lambda}{4\pi\varepsilon_0R}$, apontando para longe do semianel (se $\lambda>0$).`,
        r`**Semianel 1** (à direita, raio $R_1$): $\vec E_1=-\dfrac{2\lambda_1}{4\pi\varepsilon_0R_1}\hat x$.`,
        r`**Semianel 2** (à esquerda, raio $2R_1$): $\vec E_2=+\dfrac{2\lambda_2}{4\pi\varepsilon_0\cdot2R_1}\hat x=\dfrac{\lambda_2}{4\pi\varepsilon_0R_1}\hat x$.`,
        r`**Soma nula:** $2\lambda_1=\lambda_2\Rightarrow\dfrac{\lambda_1}{\lambda_2}=\dfrac12$. Mesmo sinal: os dois semianéis empurram (ou puxam) em sentidos opostos, e o de fora, mais longe, precisa do dobro da densidade.`,
      ],
      r`(A) $\dfrac12$`,
      {
        statementPlot: halfRingsFigure,
        options: [r`$\dfrac12$`, r`$2$`, r`$-\dfrac12$`, r`$-2$`, r`$-\dfrac14$`, r`$\dfrac14$`],
      },
    ),
    q(
      "Questão ME5",
      r`Considere uma esfera sólida de raio $a$ com capacitância $C_1=4\pi\varepsilon_0a$. Em seguida, adiciona-se uma casca esférica fina, concêntrica com a esfera sólida, de raio $b$. Sabendo que a capacitância da esfera aumenta por um fator de $4$ ($C_2=4C_1$), qual é a razão $b/a$ entre os raios?`,
      [
        r`**Capacitor esférico.** Esfera de raio $a$ e casca de raio $b$: $C_2=4\pi\varepsilon_0\dfrac{ab}{b-a}$.`,
        r`**Impondo $C_2=4C_1$:** $\dfrac{ab}{b-a}=4a\Rightarrow b=4(b-a)\Rightarrow3b=4a$.`,
        r`**Razão:** $\dfrac ba=\dfrac43$. Faz sentido: quanto mais perto a casca, maior a capacitância.`,
      ],
      r`(D) $4/3$`,
      { options: [r`$2$`, r`$4$`, r`$7/5$`, r`$4/3$`, r`$8/5$`] },
    ),
    q(
      "Questão ME6",
      r`Para o circuito de capacitores indicado na figura, a diferença de potencial através de $a$ e $b$ é de $V_{ab}$. Encontre a energia total armazenada nesse circuito.`,
      [
        r`**Nós.** Chame de $a$ o canto de cima à esquerda, $b$ o de baixo à esquerda, $c$ o de cima à direita e $d$ o de baixo à direita. Capacitores: $C$ entre $a$ e $b$; $2C$ entre $a$ e $c$; $2C$ entre $c$ e $d$; $2C$ entre $d$ e $b$; e o $C$ diagonal entre $a$ e $d$.`,
        r`**Caminho por cima.** $2C$ ($a$–$c$) em série com $2C$ ($c$–$d$): $\dfrac{2C\cdot2C}{4C}=C$, entre $a$ e $d$.`,
        r`**Com o diagonal.** Esse $C$ fica em paralelo com o $C$ diagonal (ambos entre $a$ e $d$): $2C$.`,
        r`**Até $b$.** $2C$ ($a$–$d$) em série com o $2C$ de baixo ($d$–$b$): $C$. Em paralelo com o $C$ da esquerda: $C_{eq}=2C$.`,
        r`**Energia:** $U=\tfrac12C_{eq}V_{ab}^2=\tfrac12(2C)V_{ab}^2=CV_{ab}^2$.`,
      ],
      r`(B) $CV_{ab}^2$`,
      {
        statementPlot: circuitFigure,
        options: [r`$CV_{ab}^2/2$`, r`$CV_{ab}^2$`, r`$2CV_{ab}^2$`, r`$3CV_{ab}^2$`, r`$4CV_{ab}^2$`],
      },
    ),
  ],
};
