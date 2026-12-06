import type { Plot } from "@/content/aulas/types";

import type { Exam, ExamQuestion } from "./types";

/**
 * P1 de 2023.2 de Física III da UFRJ, Versão C. Os enunciados são os da prova;
 * as resoluções são nossas. As figuras foram redesenhadas a partir da prova.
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

/** elipse de centro (cx, cy) e semieixos rx, ry (círculo quando rx = ry) */
const ellipse = (cx: number, cy: number, rx: number, ry: number) => (t: number): [number, number] => [
  cx + rx * Math.cos(t),
  cy + ry * Math.sin(t),
];

const FULL: [number, number] = [0, 2 * Math.PI];

const ringFigure: Plot = {
  alt: "Anel de raio a centrado na origem dos eixos x e y. Um raio sai do centro fazendo o ângulo polar θ com o eixo x.",
  caption: "Anel de raio a; θ é medido a partir do eixo x",
  x: [-2.25, 2.25],
  y: [-1.5, 1.5],
  curves: [{ f: nothing, label: "anel", color: 1 }],
  paths: [
    { at: ellipse(0, 0, 1, 1), t: FULL, color: 1 },
    { at: segment(-2.1, 0, 2.1, 0), t: [0, 1], color: 3 },
    { at: segment(0, -1.4, 0, 1.4), t: [0, 1], color: 3 },
    { at: segment(0, 0, Math.cos(1), Math.sin(1)), t: [0, 1], color: 2 },
    { at: ellipse(0, 0, 0.3, 0.3), t: [0, 1], color: 2 },
  ],
  points: [
    { x: 2.1, y: 0, label: "x" },
    { x: 0, y: 1.4, label: "y" },
    { x: 0.45, y: 0.15, label: "θ" },
    { x: 0.3, y: 0.6, label: "a" },
  ],
  hideLegend: true,
};

const twoRingsFigure: Plot = {
  alt: "Dois anéis de raio R vistos de lado, com o mesmo eixo. O anel A, à esquerda, tem carga Q > 0; o anel B, à direita, tem carga Q < 0. Os centros estão a uma distância x.",
  caption: "Anéis A (Q > 0) e B (Q < 0), de raio R, com centros a uma distância x",
  x: [-1.2, 4.2],
  y: [-1.8, 1.8],
  curves: [{ f: nothing, label: "anéis", color: 1 }],
  paths: [
    { at: ellipse(0, 0, 0.35, 1.2), t: FULL, color: 1 },
    { at: ellipse(3, 0, 0.35, 1.2), t: FULL, color: 2 },
    { at: segment(0, 0, 3, 0), t: [0, 1], color: 3 },
    { at: segment(0, -1.55, 3, -1.55), t: [0, 1], color: 3 },
  ],
  points: [
    { x: 0, y: 0, label: "A" },
    { x: 3, y: 0, label: "B" },
    { x: 0, y: 1.2, label: "Q > 0" },
    { x: 3, y: 1.2, label: "Q < 0" },
    { x: 1.5, y: -1.55, label: "x" },
  ],
  hideLegend: true,
};

const pathFigure: Plot = {
  alt: "Uma partícula negativa percorre a curva C, do ponto A, embaixo à esquerda, até o ponto B, em cima à direita.",
  caption: "Trajetória C de A até B",
  x: [-0.75, 3.75],
  y: [-0.5, 2.5],
  curves: [{ f: nothing, label: "C", color: 1 }],
  paths: [
    {
      at: (t) => [3 * t, 2 * t - 0.5 * Math.sin(2 * Math.PI * t)],
      t: [0, 1],
      color: 1,
    },
  ],
  points: [
    { x: 0, y: 0, label: "A, V = −5 V" },
    { x: 3, y: 2, label: "B, V = −10 V" },
    { x: 1.5, y: 1, label: "⊖" },
    { x: 1.1, y: 0.25, label: "C" },
  ],
  hideLegend: true,
};

// cubo em perspectiva: frente de (0,0) a (2,2), fundo deslocado de (0,8; 0,8)
const D = 0.8;
const cubeFigure: Plot = {
  alt: "Cubo de lado a. A face da direita está sombreada e a carga q está no vértice de cima, atrás, à direita, que é um dos cantos da face sombreada.",
  caption: "A face sombreada é a da direita; q está num dos vértices dela",
  x: [-1.3, 4.1],
  y: [-0.4, 3.2],
  curves: [{ f: nothing, label: "cubo", color: 1 }],
  area: { top: (x) => x, bottom: (x) => x - 2, from: 2, to: 2 + D },
  paths: [
    { at: segment(0, 0, 2, 0), t: [0, 1], color: 1 },
    { at: segment(2, 0, 2, 2), t: [0, 1], color: 1 },
    { at: segment(2, 2, 0, 2), t: [0, 1], color: 1 },
    { at: segment(0, 2, 0, 0), t: [0, 1], color: 1 },
    { at: segment(D, 2 + D, 2 + D, 2 + D), t: [0, 1], color: 1 },
    { at: segment(2 + D, 2 + D, 2 + D, D), t: [0, 1], color: 1 },
    { at: segment(D, D, D, 2 + D), t: [0, 1], color: 3 },
    { at: segment(D, D, 2 + D, D), t: [0, 1], color: 3 },
    { at: segment(0, 0, D, D), t: [0, 1], color: 3 },
    { at: segment(0, 2, D, 2 + D), t: [0, 1], color: 1 },
    { at: segment(2, 2, 2 + D, 2 + D), t: [0, 1], color: 1 },
    { at: segment(2, 0, 2 + D, D), t: [0, 1], color: 1 },
  ],
  points: [
    { x: 2 + D, y: 2 + D, label: "q" },
    { x: 1, y: 0, label: "a" },
  ],
  hideLegend: true,
};

const rodFigure: Plot = {
  alt: "Bastão sobre o eixo z, de z = 0 até z = L. O ponto P fica no eixo, à direita do bastão, na coordenada z.",
  caption: "Bastão de 0 a L no eixo z; P em z > L",
  x: [-0.5, 4],
  y: [-1.5, 1.5],
  curves: [{ f: nothing, label: "bastão", color: 1 }],
  paths: [
    { at: segment(-0.4, 0, 3.9, 0), t: [0, 1], color: 3 },
    { at: segment(0, 0, 2, 0), t: [0, 1], color: 1 },
    { at: segment(0, 0.03, 2, 0.03), t: [0, 1], color: 1 },
    { at: segment(0, -0.03, 2, -0.03), t: [0, 1], color: 1 },
  ],
  points: [
    { x: 0, y: 0, label: "0" },
    { x: 2, y: 0, label: "L" },
    { x: 3, y: 0, label: "P (z)" },
    { x: 3.9, y: 0, label: "Z" },
  ],
  hideLegend: true,
};

// V(r) em unidades de ρ0R²/ε0, com r em unidades de R
const vInside = (x: number) => (x <= 1 ? (4 - x ** 3) / 12 : NaN);
const vOutside = (x: number) => (x >= 1 ? 1 / (4 * x) : NaN);

const statement2 = r`Uma esfera não condutora de raio $R$ possui uma densidade volumar de cargas dada pela expressão $\rho(r)=\rho_0\,(r/R)$, onde $r$ é a distância ao centro da esfera e $\rho_0=\text{constante}>0$.`;

export const f3_p1_2023_2_c: Exam = {
  slug: "p1-2023-2-c",
  title: "P1",
  semester: "2023.2",
  details: "Física 3, Primeira Prova, Versão C",
  questions: [
    q(
      "Questão 1.1",
      r`Seja um anel de raio $a$ carregado de maneira não-uniforme, com densidade de cargas por unidade de comprimento dada por $\lambda(\theta)=\lambda_0\cos(2\theta)$, sendo $\lambda_0=cte.>0$ e $\theta$ o ângulo polar indicado na figura. Marque a alternativa que corretamente representa a direção e o sentido do campo elétrico por esta distribuição no centro do anel.`,
      [
        r`**Campo de um pedacinho.** O elemento em $\theta$ tem carga $dq=\lambda(\theta)\,a\,d\theta$ e fica na posição $a(\cos\theta,\sin\theta)$. No centro, seu campo aponta do elemento para o centro: $d\vec E=\dfrac{dq}{4\pi\varepsilon_0a^2}\,(-\cos\theta,-\sin\theta)$.`,
        r`**Somando.** $\vec E=-\dfrac{\lambda_0}{4\pi\varepsilon_0a}\displaystyle\int_0^{2\pi}\cos(2\theta)\,(\cos\theta,\sin\theta)\,d\theta$.`,
        r`**As integrais.** $\cos2\theta\cos\theta=\tfrac12[\cos3\theta+\cos\theta]$ e $\cos2\theta\sin\theta=\tfrac12[\sin3\theta-\sin\theta]$. Seno e cosseno de $\theta$ e $3\theta$ integram a zero numa volta completa, então as duas componentes dão $0$.`,
        r`**Por simetria, sem conta.** $\cos2\theta$ é igual em $\theta$ e $\theta+\pi$: pontos diametralmente opostos têm a mesma carga, e seus campos no centro se cancelam par a par.`,
      ],
      r`(E) $0$`,
      {
        statementPlot: ringFigure,
        options: [
          r`$\hat y$`,
          r`$\hat x$`,
          r`$-\hat y$`,
          r`$-\hat x$`,
          r`$0$`,
          r`$\dfrac{\hat x+\hat y}{\sqrt2}$`,
          r`$\dfrac{\hat x-\hat y}{\sqrt2}$`,
        ],
      },
    ),
    q(
      "Questão 1.2",
      r`Uma chapa isolante de espessura desprezível tem a forma de um disco de raio $R$. Ela se encontra uniformemente carregada e possui carga total positiva $Q$. Considere um ponto $P$ localizado sobre o eixo de simetria da chapa a uma distância $d$ do centro da mesma. Se $d\ll R$, podemos afirmar que o campo elétrico produzido pela chapa neste ponto tem módulo igual a, aproximadamente`,
      [
        r`**Campo no eixo do disco.** $E=\dfrac{\sigma}{2\varepsilon_0}\left(1-\dfrac{d}{\sqrt{d^2+R^2}}\right)$, com $\sigma=\dfrac{Q}{\pi R^2}$.`,
        r`**Perto do disco** ($d\ll R$): $\dfrac{d}{\sqrt{d^2+R^2}}\approx\dfrac dR\to0$. O disco "parece" um plano infinito, e $E\approx\dfrac{\sigma}{2\varepsilon_0}$.`,
        r`**Em termos de $Q$:** $E\approx\dfrac{Q}{2\pi\varepsilon_0R^2}$.`,
      ],
      r`(G) $\dfrac{Q}{2\pi\varepsilon_0R^2}$`,
      {
        options: [
          r`$0$`,
          r`$\dfrac{Q}{\pi\varepsilon_0R^2}$`,
          r`$\dfrac{Q}{4\pi\varepsilon_0R^2}$`,
          r`$\dfrac{Q}{2\pi\varepsilon_0d^2}$`,
          r`$\dfrac{Q}{\pi\varepsilon_0d^2}$`,
          r`$\dfrac{Q}{4\pi\varepsilon_0d^2}$`,
          r`$\dfrac{Q}{2\pi\varepsilon_0R^2}$`,
        ],
      },
    ),
    q(
      "Questão 1.3",
      r`Dois anéis circulares, designados como A e B, estão eletricamente carregados de forma uniforme com carga de mesma magnitude, representadas por $Q$, porém com polaridades opostas. O anel A está carregado positivamente, enquanto o anel B apresenta uma carga negativa. Seus centros estão perfeitamente alinhados ao longo do mesmo eixo e separados por uma distância $x$ conforme ilustrado na figura. Ambos os anéis possuem um raio $R$. Qual é o ponto, no segmento de reta que conecta os centros desses anéis, onde o potencial assume o menor valor?`,
      [
        r`**Potencial no eixo.** Um anel de carga $q$ e raio $R$ gera, a uma distância $s$ do centro sobre o eixo, $V=\dfrac{q}{4\pi\varepsilon_0\sqrt{R^2+s^2}}$. Medindo $z$ a partir de A ($0\le z\le x$): $V(z)=\dfrac{Q}{4\pi\varepsilon_0}\left[\dfrac{1}{\sqrt{R^2+z^2}}-\dfrac{1}{\sqrt{R^2+(x-z)^2}}\right]$.`,
        r`**Como $V$ varia.** O primeiro termo diminui quando $z$ cresce (afasta de A). O segundo termo, com o sinal de menos, também diminui (aproxima de B, então $\tfrac{1}{\sqrt{\cdots}}$ cresce e entra subtraindo). Logo $V$ é **decrescente** em todo o segmento.`,
        r`**Conferindo a derivada:** $V'(z)=-\dfrac{Q}{4\pi\varepsilon_0}\left[\dfrac{z}{(R^2+z^2)^{3/2}}+\dfrac{x-z}{(R^2+(x-z)^2)^{3/2}}\right]<0$ para $0<z<x$.`,
        r`**Intuição.** No eixo, entre os anéis, o campo aponta de A (positivo) para B (negativo), e o potencial cai no sentido do campo. O menor valor fica na ponta, no centro de B.`,
      ],
      r`(B) No centro do anel B`,
      {
        statementPlot: twoRingsFigure,
        options: [
          "No centro do anel A",
          "No centro do anel B",
          "No ponto médio da linha que une seus centros",
          r`A uma distância $x/\sqrt2$ do centro de B`,
          r`A uma distância $x/\sqrt2$ do centro de A`,
          "Não existe um ponto onde o potencial assuma o menor valor no segmento de reta que conecta os seus centros",
        ],
      },
    ),
    q(
      "Questão 1.4",
      r`Uma partícula de carga negativa segue uma trajetória $C$, desde o ponto inicial A até o ponto final B, em uma região com um campo eletrostático não uniforme. Os pontos mencionados têm potencial eletrostático iguais a $V(A)=-5\,V$ e $V(B)=-10\,V$. Marque a alternativa que contém afirmações corretas sobre tal situação.`,
      [
        r`**Energia potencial.** $U=qV$ com $q=-|q|$: $U_A=(-|q|)(-5)=5|q|$ e $U_B=(-|q|)(-10)=10|q|$. Então $U_A<U_B$: a energia é **menor em A**.`,
        r`**Trabalho da força elétrica.** $W=-\Delta U=U_A-U_B=-5|q|<0$: **negativo**.`,
        r`**E o caminho?** A força eletrostática é conservativa: $\Delta U$ e $W$ só dependem de A e B, não da curva $C$. Por isso a alternativa (E) é falsa.`,
      ],
      r`(D) A energia potencial elétrica da partícula é menor em A do que em B e o trabalho realizado pela força elétrica, ao longo de C, é negativo`,
      {
        statementPlot: pathFigure,
        options: [
          "A energia potencial elétrica da partícula é maior em A do que em B e o trabalho realizado pela força elétrica, ao longo de C, é negativo",
          "A energia potencial elétrica da partícula é menor em A do que em B e o trabalho realizado pela força elétrica, ao longo de C, é positivo",
          "A energia potencial elétrica da partícula é maior em A do que em B e o trabalho realizado pela força elétrica, ao longo de C, é positivo",
          "A energia potencial elétrica da partícula é menor em A do que em B e o trabalho realizado pela força elétrica, ao longo de C, é negativo",
          "A variação da energia potencial da partícula e o trabalho realizado pela força elétrica sobre ela dependerão do particular caminho C",
        ],
      },
    ),
    q(
      "Questão 1.5",
      r`Uma partícula de carga $q$ é posicionada sobre um dos vértices de uma superfície cúbica imaginária de lado $a$, como mostra a figura. O fluxo do campo elétrico produzido pela partícula através da face sombreada na figura vale, em módulo:`,
      [
        r`**Onde está a carga.** Pela figura, $q$ está num vértice que é um dos cantos da própria face sombreada.`,
        r`**Campo rasante.** Em cada ponto dessa face, o campo de $q$ aponta radialmente a partir do vértice, ou seja, ao longo de uma reta que fica **dentro do plano da face**. Então $\vec E\perp\hat n$ em toda a face e $\vec E\cdot\hat n\,dA=0$.`,
        r`**Fluxo:** $\Phi=0$. (As três faces que tocam o vértice têm fluxo zero; as outras três dividem o fluxo e cada uma recebe $\dfrac{q}{24\varepsilon_0}$, pois o cubo é $\tfrac18$ de um cubo maior centrado na carga, que tem 24 dessas faces.)`,
      ],
      r`(A) $0$`,
      {
        statementPlot: cubeFigure,
        options: [
          r`$0$`,
          r`$\dfrac{q}{\varepsilon_0}$`,
          r`$\dfrac{q}{6\varepsilon_0}$`,
          r`$\dfrac{q}{8\varepsilon_0}$`,
          r`$\dfrac{q}{24\varepsilon_0}$`,
          r`$\dfrac{q}{32\varepsilon_0}$`,
          r`$\dfrac{q}{48\varepsilon_0}$`,
        ],
      },
    ),
    q(
      "Questão 1.6",
      r`Considere um bastão fino, colinear com o eixo cartesiano $Z$, entre $z=0$ e $z=L$, com densidade linear de carga $\lambda=const.$ Determine o potencial eletrostático $V(P)$ em um ponto $P$ do eixo $Z$, com coordenada genérica $z>L$, supondo-o zero no infinito:`,
      [
        r`**Pedacinho do bastão.** O trecho em $z'$, de comprimento $dz'$, tem carga $\lambda\,dz'$ e está a uma distância $z-z'$ de $P$ (positiva, pois $z>L\ge z'$).`,
        r`**Somando:** $V(P)=\dfrac{\lambda}{4\pi\varepsilon_0}\displaystyle\int_0^L\dfrac{dz'}{z-z'}=\dfrac{\lambda}{4\pi\varepsilon_0}\Big[-\ln(z-z')\Big]_0^L=\dfrac{\lambda}{4\pi\varepsilon_0}\ln\dfrac{z}{z-L}$.`,
        r`**Conferindo.** Para $z\gg L$: $\ln\dfrac{z}{z-L}\approx\dfrac Lz$, e $V\approx\dfrac{\lambda L}{4\pi\varepsilon_0z}$, o potencial de uma carga pontual $\lambda L$. Certo.`,
      ],
      r`(F) $\dfrac{\lambda}{4\pi\varepsilon_0}\ln\left[\dfrac{z}{z-L}\right]$`,
      {
        statementPlot: rodFigure,
        options: [
          r`$\dfrac{\lambda}{4\pi\varepsilon_0}\ln\left[\dfrac{L}{z-\frac L2}\right]$`,
          r`$\dfrac{\lambda}{4\pi\varepsilon_0}\ln\left[\dfrac{z-L}{z}\right]$`,
          r`$\dfrac{\lambda}{4\pi\varepsilon_0}$`,
          r`$\dfrac{\lambda}{4\pi\varepsilon_0}\ln\left[\dfrac{z+L}{z-L}\right]$`,
          r`$\dfrac{\lambda L}{4\pi\varepsilon_0}$`,
          r`$\dfrac{\lambda}{4\pi\varepsilon_0}\ln\left[\dfrac{z}{z-L}\right]$`,
        ],
      },
    ),
    q(
      "Questão 2.1a",
      r`${statement2}

a) Usando a lei de Gauss e apresentando todas as etapas necessárias, obtenha o campo elétrico no interior da esfera $r\le R$ e mostre que ele é dado por $$\vec E_{int}(r)=\left(\dfrac{\rho_0r^2}{4\varepsilon_0R}\right)\hat r.$$ Usando o mesmo procedimento anterior, obtenha o campo elétrico $\vec E_{ext}(r)$ para um ponto fora da esfera, a uma distância $r$ de seu centro, $r\ge R$.`,
      [
        r`**Simetria e gaussiana.** A carga tem simetria esférica, então $\vec E=E(r)\,\hat r$. Numa esfera gaussiana de raio $r$: $\oint\vec E\cdot d\vec A=E\cdot4\pi r^2=\dfrac{Q_{int}}{\varepsilon_0}$.`,
        r`**Carga interna ($r\le R$).** Cascas de raio $r'$ e espessura $dr'$ têm volume $4\pi r'^2dr'$: $Q_{int}=\displaystyle\int_0^r\rho_0\dfrac{r'}{R}\,4\pi r'^2\,dr'=\dfrac{4\pi\rho_0}{R}\cdot\dfrac{r^4}{4}=\dfrac{\pi\rho_0r^4}{R}$.`,
        r`**Campo interno.** $E\cdot4\pi r^2=\dfrac{\pi\rho_0r^4}{\varepsilon_0R}\Rightarrow\vec E_{int}=\dfrac{\rho_0r^2}{4\varepsilon_0R}\,\hat r$, como pedido.`,
        r`**Fora ($r\ge R$).** A gaussiana envolve toda a carga: $Q=\dfrac{\pi\rho_0R^4}{R}=\pi\rho_0R^3$. Então $E\cdot4\pi r^2=\dfrac{\pi\rho_0R^3}{\varepsilon_0}\Rightarrow\vec E_{ext}=\dfrac{\rho_0R^3}{4\varepsilon_0r^2}\,\hat r$.`,
        r`**Conferindo em $r=R$:** as duas dão $\dfrac{\rho_0R}{4\varepsilon_0}$. O campo é contínuo, como deve ser (não há carga superficial).`,
      ],
      r`$\vec E_{int}=\dfrac{\rho_0r^2}{4\varepsilon_0R}\hat r$ para $r\le R$ e $\vec E_{ext}=\dfrac{\rho_0R^3}{4\varepsilon_0r^2}\hat r$ para $r\ge R$.`,
    ),
    q(
      "Questão 2.1b",
      r`${statement2}

b) Partindo da definição de diferença de potencial entre dois pontos e assumindo que o potencial para um ponto infinitamente afastado da esfera é nulo, obtenha o potencial elétrico, como função da distância $r$ ao centro da esfera, para um ponto fora dela ($r\ge R$) e mostre que ele é dado por $$V_{ext}(r)=\dfrac{\rho_0R^3}{4\varepsilon_0r}.$$ Apresente a forma completa todas as passagens seguidas nessa demonstração.`,
      [
        r`**Definição.** $V(r)-V(\infty)=-\displaystyle\int_\infty^r\vec E\cdot d\vec l$. Com $V(\infty)=0$ e o caminho radial ($d\vec l=dr'\,\hat r$): $V(r)=-\displaystyle\int_\infty^rE(r')\,dr'$.`,
        r`**Para $r\ge R$** o caminho todo fica fora da esfera, onde $E=\dfrac{\rho_0R^3}{4\varepsilon_0r'^2}$ (item a).`,
        r`**Integrando:** $V_{ext}(r)=-\dfrac{\rho_0R^3}{4\varepsilon_0}\displaystyle\int_\infty^r\dfrac{dr'}{r'^2}=-\dfrac{\rho_0R^3}{4\varepsilon_0}\left[-\dfrac1{r'}\right]_\infty^r=\dfrac{\rho_0R^3}{4\varepsilon_0r}$.`,
        r`**Leitura.** É o potencial de uma carga pontual $Q=\pi\rho_0R^3$ no centro: $\dfrac{Q}{4\pi\varepsilon_0r}$.`,
      ],
      r`$V_{ext}(r)=\dfrac{\rho_0R^3}{4\varepsilon_0r}$ para $r\ge R$.`,
    ),
    q(
      "Questão 2.1c",
      r`${statement2}

c) Usando o mesmo procedimento, considerando aquele resultado e a continuidade de $V(r)$, obtenha o potencial elétrico $V_{int}(r)$ para um ponto a uma distância $r$ no interior da esfera ($r\le R$).`,
      [
        r`**Ponto de partida na superfície.** Pela continuidade, $V_{int}(R)=V_{ext}(R)=\dfrac{\rho_0R^2}{4\varepsilon_0}$.`,
        r`**De $R$ até $r$, por dentro.** $V_{int}(r)=V(R)-\displaystyle\int_R^r\dfrac{\rho_0r'^2}{4\varepsilon_0R}\,dr'=\dfrac{\rho_0R^2}{4\varepsilon_0}-\dfrac{\rho_0}{12\varepsilon_0R}\left(r^3-R^3\right)$.`,
        r`**Arrumando:** $V_{int}(r)=\dfrac{\rho_0R^2}{4\varepsilon_0}+\dfrac{\rho_0R^2}{12\varepsilon_0}-\dfrac{\rho_0r^3}{12\varepsilon_0R}=\dfrac{\rho_0}{12\varepsilon_0R}\left(4R^3-r^3\right)$.`,
        r`**Conferindo:** em $r=R$ dá $\dfrac{3\rho_0R^2}{12\varepsilon_0}=\dfrac{\rho_0R^2}{4\varepsilon_0}$. No centro, $V(0)=\dfrac{\rho_0R^2}{3\varepsilon_0}$, o máximo.`,
      ],
      r`$V_{int}(r)=\dfrac{\rho_0}{12\varepsilon_0R}\left(4R^3-r^3\right)$ para $r\le R$.`,
    ),
    q(
      "Questão 2.1d",
      r`${statement2}

d) Com os resultados obtidos nos itens anteriores, faça um gráfico esboçando o comportamento do potencial elétrico $V(r)$, mostrando o seu comportamento nas regiões interna e externa à esfera.`,
      [
        r`**Dentro ($r\le R$).** $V=\dfrac{\rho_0}{12\varepsilon_0R}(4R^3-r^3)$: começa em $\dfrac{\rho_0R^2}{3\varepsilon_0}$ no centro, com tangente horizontal ($V'(0)=0$, pois $E(0)=0$), e cai como $-r^3$.`,
        r`**Na superfície.** $V(R)=\dfrac{\rho_0R^2}{4\varepsilon_0}$. A curva não tem "bico": as inclinações de dentro e de fora são iguais, $-E(R)=-\dfrac{\rho_0R}{4\varepsilon_0}$.`,
        r`**Fora ($r\ge R$).** $V=\dfrac{\rho_0R^3}{4\varepsilon_0r}$: cai como $1/r$ e tende a $0$ quando $r\to\infty$, sem nunca ficar negativo.`,
        r`**O esboço** (com $r$ em unidades de $R$ e $V$ em unidades de $\rho_0R^2/\varepsilon_0$) está no gráfico: máximo $1/3$ no centro, $1/4$ em $r=R$, depois a hipérbole.`,
      ],
      r`$V(r)$ é máximo no centro ($\rho_0R^2/3\varepsilon_0$), cai como $-r^3$ até $\rho_0R^2/4\varepsilon_0$ em $r=R$ e depois decai como $1/r$ até zero, sempre contínuo e suave.`,
      {
        solutionPlot: {
          alt: "Gráfico de V(r). De r = 0 a r = R, a curva começa em 1/3, plana, e desce suavemente até 1/4. Depois de R, cai como 1/r, tendendo a zero.",
          caption: "V(r) em unidades de ρ₀R²/ε₀, com r em unidades de R; a linha vertical marca r = R",
          x: [0, 5],
          y: [0, 0.4],
          curves: [
            { f: vInside, label: "dentro: (4 − r³)/12", color: 1 },
            { f: vOutside, label: "fora: 1/(4r)", color: 2 },
          ],
          points: [
            { x: 0, y: 1 / 3, label: "1/3" },
            { x: 1, y: 0.25, label: "1/4" },
          ],
          guides: [{ x: 1 }],
        },
      },
    ),
  ],
};
