import type { Plot } from "@/content/aulas/types";

import type { Exam, ExamQuestion } from "./types";

/**
 * P1 de 2026.1 de Física III da UFRJ. Os enunciados são os da prova; as
 * resoluções são nossas. As figuras foram redesenhadas a partir da prova.
 * Ainda sem o PDF oficial publicado.
 */
const r = String.raw;

const q = (
  statement: string,
  steps: string[],
  answer: string,
  extra: Partial<ExamQuestion> = {},
): ExamQuestion => ({ statement, steps, answer, ...extra });

function mini(alt: string, plot: Omit<Plot, "alt" | "caption" | "hideLegend">): Plot {
  return { alt, caption: "", hideLegend: true, ...plot };
}

/** f só no intervalo [from, to]: fora dele não desenha. */
const between = (from: number, to: number, f: (x: number) => number) => (x: number) =>
  x >= from && x <= to ? f(x) : NaN;

const nothing = () => NaN;

/** segmento de reta de (x1, y1) a (x2, y2) */
const segment =
  (x1: number, y1: number, x2: number, y2: number) =>
  (t: number): [number, number] => [x1 + (x2 - x1) * t, y1 + (y2 - y1) * t];

/** círculo de centro (cx, cy) e raio r */
const circle = (cx: number, cy: number, radius: number) => (t: number): [number, number] => [
  cx + radius * Math.cos(t),
  cy + radius * Math.sin(t),
];

// Questão 1: V(x)/V0 com x em unidades de L. O trecho curvo é um arco de
// parábola que chega em V0 com inclinação zero, como no desenho da prova.
const v1 = (x: number) => (x <= 2 ? 1 + x : x <= 3 ? 1 + 2 * (3 - x) ** 2 : 1);
const E_AXES = { x: [0.5, 4.3] as [number, number], y: [-1.5, 4.5] as [number, number] };

// Questão 6: λ(θ)/λ0.
const lambda6 = (t: number) => (t < (3 * Math.PI) / 2 ? Math.sin(t) : 0);

export const f3_p1_2026_1: Exam = {
  slug: "p1-2026-1",
  title: "P1",
  semester: "2026.1",
  details: "Física 3, Primeira Prova",
  questions: [
    q(
      r`Em uma certa região, temos um potencial eletrostático, função somente da coordenada cartesiana $x$, cujo gráfico é mostrado a seguir. Aqui $V_0$ e $L$ são constantes positivas.

Qual é a alternativa que melhor representa o gráfico da componente $x$ (escalar) do correspondente campo eletrostático? Considere $E_0$ como uma constante positiva.`,
      [
        r`**Ideia.** Com $V$ dependendo só de $x$, o campo é $E_x=-\dfrac{dV}{dx}$: menos a **inclinação** do gráfico de $V$. Onde $V$ sobe, $E_x<0$; onde $V$ desce, $E_x>0$; onde $V$ é constante, $E_x=0$.`,
        r`**Trecho $L<x<2L$.** $V$ sobe em linha reta de $2V_0$ a $3V_0$: inclinação constante $\dfrac{V_0}{L}$. Logo $E_x=-\dfrac{V_0}{L}=-E_0$, um patamar **negativo**.`,
        r`**Trecho $2L<x<3L$.** $V$ desce de $3V_0$ a $V_0$, bem inclinado no começo e cada vez mais plano até chegar em $V_0$. Então $E_x$ é **positivo**, grande logo depois de $2L$ e diminuindo até zero em $3L$. (Se o arco for uma parábola, $V=V_0\left[1+2\left(3-\tfrac{x}{L}\right)^2\right]$, o campo cai em linha reta de $4E_0$ a $0$.)`,
        r`**Trecho $x>3L$.** $V$ é constante: $E_x=0$.`,
        r`Só o gráfico (a) tem os três trechos: patamar em $-E_0$, salto em $2L$ para um valor positivo que cai até zero em $3L$, e zero depois. O (b) copia a forma de $V$ (esqueceu a derivada) e o (c) não tem o patamar negativo e fica negativo depois de $3L$.`,
      ],
      r`(A) Gráfico (a): $E_x=-E_0$ entre $L$ e $2L$, positivo e decrescendo até zero entre $2L$ e $3L$, e nulo depois.`,
      {
        statementPlot: {
          alt: "Gráfico de V(x)/V0 contra x/L: sobe em linha reta de 2 em x = 1 até 3 em x = 2, desce em curva até 1 em x = 3, chegando plano, e fica em 1 até x = 4.",
          caption: "V(x)/V₀ contra x/L",
          x: [0.5, 4.3],
          y: [0, 3.5],
          curves: [{ f: between(1, 4, v1), label: "V/V₀", color: 1 }],
          points: [
            { x: 1, y: 2 },
            { x: 2, y: 3 },
            { x: 3, y: 1 },
          ],
        },
        options: ["Gráfico (a)", "Gráfico (b)", "Gráfico (c)"],
        figures: [
          {
            label: "(a)",
            plot: mini("Em −1 entre x = 1 e x = 2; em x = 2 salta para 4 e cai em linha reta até 0 em x = 3; depois fica em 0.", {
              ...E_AXES,
              curves: [
                { f: between(1, 1.98, () => -1), label: "a1", color: 1 },
                { f: between(2.02, 4, (x) => (x <= 3 ? 4 * (3 - x) : 0)), label: "a2", color: 1 },
              ],
            }),
          },
          {
            label: "(b)",
            plot: mini("Igual ao gráfico do potencial: sobe de 2 a 3 entre x = 1 e x = 2, cai em curva até 1 em x = 3 e fica em 1.", {
              ...E_AXES,
              curves: [{ f: between(1, 4, v1), label: "b", color: 1 }],
            }),
          },
          {
            label: "(c)",
            plot: mini("Nulo até x = 2; em x = 2 começa em 4 e cai em linha reta, cruzando o zero em x = 3 e chegando a −1.", {
              ...E_AXES,
              curves: [{ f: between(2, 3.25, (x) => 4 * (3 - x)), label: "c", color: 1 }],
            }),
          },
        ],
      },
    ),
    q(
      r`A figura seguinte mostra uma partícula, de carga $-7\,C$, sujeita a um campo eletrostático, cujas linhas de campo são como tracejadas. A partícula é transportada do ponto inicial $a$ até o ponto final $b$. Determine o sinal da variação do potencial eletrostático, $V(b)-V(a)$, e o sinal do trabalho realizado pela correspondente força eletrostática ao longo do caminho $C_1$ e do caminho $C_2$.`,
      [
        r`**Sinal de $\Delta V$.** O potencial sempre **diminui** no sentido das linhas de campo. As linhas apontam para a direita e $b$ está à direita de $a$, "rio abaixo": $V(b)<V(a)$, ou seja, $V(b)-V(a)<0$.`,
        r`**Trabalho não depende do caminho.** A força eletrostática é conservativa: $W_e=-q\,[V(b)-V(a)]$, qualquer que seja o caminho. Então $W_e[C_1]=W_e[C_2]$.`,
        r`**Sinal do trabalho.** Com $q=-7\,C<0$ e $V(b)-V(a)<0$: $W_e=-(-7)\cdot(\text{negativo})<0$. Faz sentido: a força numa carga negativa aponta contra o campo (para a esquerda), e a partícula foi levada para a direita.`,
      ],
      r`(F) $V(b)-V(a)<0$ e $W_e[C_1]=W_e[C_2]<0$`,
      {
        statementPlot: {
          alt: "Linhas de campo tracejadas quase horizontais, apontando para a direita. O ponto a, com a carga −7 C, fica à esquerda e o ponto b à direita, um pouco acima. Dois caminhos ligam a até b: C2 por cima, fazendo uma volta maior, e C1 por baixo, mais curto.",
          caption: "Linhas de campo tracejadas (apontam para a direita) e os caminhos C₁ e C₂ de a até b",
          x: [-2.2, 2.4],
          y: [-1.3, 1.5],
          curves: [
            { f: (x) => 0.9 + 0.08 * x, label: "linha 1", color: 3, dashed: true },
            { f: (x) => 0.15 + 0.05 * x, label: "linha 2", color: 3, dashed: true },
            { f: (x) => -0.7 + 0.08 * x, label: "linha 3", color: 3, dashed: true },
          ],
          paths: [
            { at: (t) => [-1 + 2 * t, -0.4 + 0.75 * t + 0.9 * Math.sin(Math.PI * t)], t: [0, 1], color: 1 },
            { at: (t) => [-1 + 2 * t, -0.4 + 0.75 * t - 0.3 * Math.sin(Math.PI * t)], t: [0, 1], color: 2 },
          ],
          points: [
            { x: -1, y: -0.4, label: "a (−7 C)" },
            { x: 1, y: 0.35, label: "b" },
            { x: 0, y: 0.98, label: "C₂" },
            { x: 0, y: -0.33, label: "C₁" },
            { x: 2.2, y: 0.26, label: "→ E" },
          ],
          hideLegend: true,
        },
        options: [
          r`$V(b)-V(a)>0$, $W_e[C_2]>W_e[C_1]>0$`,
          r`$V(b)-V(a)>0$, $W_e[C_1]=W_e[C_2]<0$`,
          r`$V(b)-V(a)=0$, $W_e[C_1]=W_e[C_2]=0$`,
          r`$V(b)-V(a)>0$, $W_e[C_1]=W_e[C_2]>0$`,
          r`$V(b)-V(a)<0$, $W_e[C_1]=W_e[C_2]>0$`,
          r`$V(b)-V(a)<0$, $W_e[C_1]=W_e[C_2]<0$`,
          r`$V(b)-V(a)<0$, $W_e[C_2]>W_e[C_1]>0$`,
        ],
      },
    ),
    q(
      r`Considere a seguinte figura, que representa um corte plano de um condutor oco isolado, em equilíbrio eletrostático, com carga total $-3\,C$, no interior de cuja cavidade há uma partícula de carga $1\,C$. Nessa figura, também são mostradas 8 curvas orientadas. Qual(is) dessas, nitidamente, não pode(m) representar uma linha(s) de campo elétrico do sistema?`,
      [
        r`**Distribuição de carga.** Uma gaussiana dentro do metal, envolvendo a cavidade, tem $\vec E=\vec0$, então a carga dentro dela é zero: a parede da cavidade fica com $-1\,C$. O resto, $-3-(-1)=-2\,C$, vai para a superfície externa.`,
        r`**Regras das linhas de campo:** (i) não existem dentro do metal, onde $\vec E=\vec0$; (ii) saem de carga positiva e chegam em carga negativa; (iii) não podem sair de um condutor e voltar para ele mesmo, porque o potencial cai ao longo da linha e o condutor é equipotencial.`,
        r`**Fora do condutor.** A superfície externa é negativa ($-2\,C$), então as linhas de fora **chegam** nela, vindas do infinito. A curva 4, que chega à superfície, pode. As curvas 1 e 3 **saem** da superfície para o infinito: não podem. A curva 2 sai do condutor e volta para ele: não pode (regra iii).`,
        r`**Dentro do metal.** As curvas 5 e 6 passam pelo material do condutor: não podem (regra i).`,
        r`**Na cavidade.** As linhas saem da partícula ($+1\,C$) e chegam na parede ($-1\,C$). A curva 8, da partícula até a parede, pode. A curva 7 chega na partícula positiva: não pode.`,
        r`Não podem: 1, 2, 3, 5, 6 e 7. Podem: 4 e 8.`,
      ],
      r`(B) Somente a 1, 2, 3, 5, 6 e 7.`,
      {
        statementPlot: {
          alt: "Corte de um condutor oco (anel grosso) com carga −3 C e uma partícula de 1 C na cavidade. Curva 1: sai da superfície externa, no alto à direita, para o infinito. Curva 2: sai da superfície externa, no alto à esquerda, e volta a ela. Curva 3: sai da superfície externa, embaixo à esquerda, para o infinito. Curva 4: vem do infinito, por baixo, e chega na superfície externa. Curvas 5 e 6: dentro do material do condutor, à esquerda e à direita. Curva 7: vai da parede da cavidade até a partícula. Curva 8: vai da partícula até a parede da cavidade.",
          caption: "Figura redesenhada: o ponto na ponta de cada curva marca a ponta da seta",
          x: [-4.5, 4.5],
          y: [-3, 3],
          curves: [{ f: nothing, label: "condutor", color: 1 }],
          paths: [
            { at: circle(0, 0, 2), t: [0, 2 * Math.PI], color: 1 },
            { at: circle(0.1, 0, 0.9), t: [0, 2 * Math.PI], color: 1 },
            { at: segment(1.41, 1.41, 2.6, 2.6), t: [0, 1], color: 2 },
            { at: (t) => [-1.2 - 0.6 * Math.sin(Math.PI * t) + 0.6 * t, 1.6 + 0.3 * t + 0.7 * Math.sin(Math.PI * t)], t: [0, 1], color: 2 },
            { at: segment(-1.41, -1.41, -2.6, -2.6), t: [0, 1], color: 2 },
            { at: segment(0.4, -2.9, 0.25, -1.98), t: [0, 1], color: 2 },
            { at: segment(-1.9, 0.1, -0.85, 0.1), t: [0, 1], color: 3 },
            { at: segment(1.05, -0.2, 1.9, -0.4), t: [0, 1], color: 3 },
            { at: segment(-0.7, -0.35, 0, 0), t: [0, 1], color: 3 },
            { at: segment(0.2, 0.1, 0.4, 0.82), t: [0, 1], color: 3 },
          ],
          points: [
            { x: 0.1, y: 0, label: "+1 C" },
            { x: 2.6, y: 2.6, label: "1" },
            { x: -0.6, y: 1.9, label: "2" },
            { x: -2.6, y: -2.6, label: "3" },
            { x: 0.25, y: -1.98, label: "4" },
            { x: -0.85, y: 0.1, label: "5" },
            { x: 1.9, y: -0.4, label: "6" },
            { x: -0.05, y: -0.05, label: "7" },
            { x: 0.4, y: 0.82, label: "8" },
            { x: 0, y: 2, label: "−3 C" },
          ],
          hideLegend: true,
        },
        options: [
          "Somente a 3",
          "Somente a 1, 2, 3, 5, 6 e 7",
          "Somente a 1, 2, 3, 4, 7 e 8",
          "Somente a 2, 5, 6 e 7",
          "Somente a 5 e a 6",
          "Somente a 4 e a 8",
          "Somente a 2 e a 7",
        ],
      },
    ),
    q(
      r`Considere as seguintes distribuições de carga elétrica:

(I) um fio retilíneo infinito fixo, coincidente com o eixo $z$, com uma densidade linear de carga estacionária, mas não homogênea (não uniforme), $\lambda(z)$.

(II) uma casca esférica fina, de carga total $Q$, com centro fixo, mas raio variável, de modo que a densidade superficial de carga, $\sigma(t)$, é homogênea (uniforme), mas não estacionária.

(III) uma bola esférica fixa, com uma densidade volumar de carga estacionária, mas não homogênea (não uniforme), que varia com um certo ângulo, ou seja, $\rho(\theta)$.

Para qual(is) de tais distribuições podemos deduzir, via argumentos de simetria e a lei de Gauss, a expressão para o vetor campo elétrico em um ponto arbitrário?`,
      [
        r`**O que a lei de Gauss precisa.** Ela só dá o fluxo total. Para tirar $\vec E$ dela, a simetria tem que garantir que $\vec E$ tenha direção conhecida e o mesmo módulo em toda a gaussiana. Na prática: simetria esférica, cilíndrica infinita ou plana infinita.`,
        r`**(I) Não.** Com $\lambda(z)$ variando, o fio não é igual em todas as alturas: não há simetria de translação em $z$. O campo pode ter componente $E_z$ e o módulo muda com $z$ ao longo de um cilindro gaussiano.`,
        r`**(II) Sim.** A cada instante, a carga $Q$ está espalhada uniformemente numa esfera: a distribuição tem simetria esférica, que se mantém enquanto o raio muda. Então $\vec E=E(r,t)\hat r$, e a lei de Gauss (que vale também para cargas em movimento) dá $\vec E=\dfrac{Q}{4\pi\varepsilon_0r^2}\hat r$ fora da casca e $\vec E=\vec0$ dentro. (Uma casca pulsando com simetria esférica nem irradia.)`,
        r`**(III) Não.** Com $\rho(\theta)$, a bola não é igual em todas as direções: perde a simetria esférica. O módulo de $\vec E$ muda sobre uma esfera gaussiana e aparece componente $E_\theta$.`,
      ],
      r`(B) Somente a II.`,
      {
        options: [
          "Somente a III",
          "Somente a II",
          "Nenhuma delas",
          "Somente a I e a III",
          "Somente a I",
          "Todas elas",
          "Somente a I e a II",
          "Somente a II e a III",
        ],
      },
    ),
    q(
      r`A figura mostra uma casca condutora, neutra, cilíndrica circular, oca, muito longa, de raios interno $a$ e externo $b$. No eixo de tal casca, há uma reta carregada com densidade linear constante (estacionária e uniforme) $\lambda$. O sistema todo encontra-se em equilíbrio eletrostático. Quais são as densidades superficiais de carga nas faces interna, $\sigma_a$, e externa, $\sigma_b$, de tal casca?`,
      [
        r`**Face interna.** Pegue um cilindro gaussiano de comprimento $\ell$ com a superfície lateral dentro do metal, onde $\vec E=\vec0$. O fluxo é zero, então a carga dentro é zero: $\lambda\ell+\sigma_a\cdot2\pi a\ell=0$, logo $\sigma_a=-\dfrac{\lambda}{2\pi a}$.`,
        r`**Face externa.** A casca é neutra: a carga que foi para dentro saiu de fora. Por comprimento $\ell$: $\sigma_a\cdot2\pi a\ell+\sigma_b\cdot2\pi b\ell=0$, então $\sigma_b\cdot2\pi b=\lambda$ e $\sigma_b=\dfrac{\lambda}{2\pi b}$.`,
        r`Conferindo: fora da casca, o campo é o de um fio com $\lambda$ (como se a casca não existisse), e as densidades nas duas faces têm sinais opostos.`,
      ],
      r`(B) $\sigma_a=-\dfrac{\lambda}{2\pi a}$, $\sigma_b=\dfrac{\lambda}{2\pi b}$`,
      {
        options: [
          r`$\sigma_a=0$, $\sigma_b=-\dfrac{\lambda}{2\pi b}$`,
          r`$\sigma_a=-\dfrac{\lambda}{2\pi a}$, $\sigma_b=\dfrac{\lambda}{2\pi b}$`,
          r`$\sigma_a=-\dfrac{\lambda}{4\pi a}$, $\sigma_b=\dfrac{\lambda}{4\pi b}$`,
          r`$\sigma_a=-\dfrac{\lambda}{2\pi a}$, $\sigma_b=0$`,
          r`$\sigma_a=\dfrac{\lambda}{2\pi a}$, $\sigma_b=-\dfrac{\lambda}{2\pi b}$`,
        ],
      },
    ),
    q(
      r`Considere um anel circular fino, de raio $R$, situado no plano $z=0$, centrado na origem $O$ de um sistema de coordenadas polares $(r,\theta)$. Ao longo de tal anel, temos uma distribuição de carga com uma densidade linear de carga estacionária, mas não homogênea, dada por

$$\lambda(\theta)=\begin{cases}\lambda_0\sin\theta, & 0\le\theta<\dfrac{3\pi}{2}\\ 0, & \dfrac{3\pi}{2}\le\theta<2\pi\end{cases}$$

onde $\lambda_0$ é constante.

a) Supondo $\lambda_0>0$, faça um gráfico detalhado de $\lambda(\theta)\times\theta$ para todo o domínio do anel, ou seja, para $0\le\theta<2\pi$.

b) Determine a carga total $Q$ no anel.

c) Determine o vetor campo elétrico resultante $\vec E$ no centro $O$ do anel.`,
      [
        r`**a)** De $0$ a $\dfrac{3\pi}{2}$ é a senoide: sobe de $0$ até $\lambda_0$ em $\theta=\dfrac\pi2$, volta a $0$ em $\pi$ e desce até $-\lambda_0$ em $\dfrac{3\pi}{2}$. Ali $\lambda$ **salta** de $-\lambda_0$ para $0$ e fica nulo até $2\pi$. Ou seja: o arco de cima é positivo, o terceiro quadrante é negativo e o quarto quadrante está vazio.`,
        r`**b)** Com $dq=\lambda\,R\,d\theta$: $Q=\displaystyle\int_0^{3\pi/2}\lambda_0\sin\theta\,R\,d\theta=\lambda_0R\left[-\cos\theta\right]_0^{3\pi/2}=\lambda_0R\,(0+1)=\lambda_0R$. A parte negativa ($\pi$ a $\tfrac{3\pi}{2}$) cancela metade da positiva.`,
        r`**c) Montagem.** O elemento em $\theta$ fica em $R(\cos\theta,\sin\theta)$. Se $dq>0$, o campo dele em $O$ aponta do elemento para o centro: $d\vec E=\dfrac{1}{4\pi\varepsilon_0}\dfrac{dq}{R^2}(-\cos\theta,-\sin\theta)$. A mesma fórmula vale para $dq<0$ (o sinal inverte o vetor sozinho).`,
        r`Com $dq=\lambda_0\sin\theta\,R\,d\theta$: $\vec E=-\dfrac{\lambda_0}{4\pi\varepsilon_0R}\displaystyle\int_0^{3\pi/2}\left(\sin\theta\cos\theta,\ \sin^2\theta\right)d\theta$.`,
        r`**Integrais.** $\displaystyle\int_0^{3\pi/2}\sin\theta\cos\theta\,d\theta=\left[\tfrac{\sin^2\theta}{2}\right]_0^{3\pi/2}=\tfrac12$ e $\displaystyle\int_0^{3\pi/2}\sin^2\theta\,d\theta=\left[\tfrac\theta2-\tfrac{\sin2\theta}{4}\right]_0^{3\pi/2}=\tfrac{3\pi}{4}$.`,
        r`**Resultado.** $\vec E=-\dfrac{\lambda_0}{4\pi\varepsilon_0R}\left(\dfrac12\hat x+\dfrac{3\pi}{4}\hat y\right)=-\dfrac{\lambda_0}{8\pi\varepsilon_0R}\hat x-\dfrac{3\lambda_0}{16\varepsilon_0R}\hat y$.`,
        r`**Conferindo os sinais.** A carga positiva está em cima, então empurra o campo em $O$ para baixo ($-\hat y$); a negativa, no terceiro quadrante, puxa para baixo e para a esquerda. As duas componentes negativas batem.`,
      ],
      r`a) Senoide de $0$ a $\tfrac{3\pi}{2}$ (máximo $\lambda_0$ em $\tfrac\pi2$, mínimo $-\lambda_0$ em $\tfrac{3\pi}{2}$), salto para $0$ e nula até $2\pi$. b) $Q=\lambda_0R$. c) $\vec E=-\dfrac{\lambda_0}{8\pi\varepsilon_0R}\hat x-\dfrac{3\lambda_0}{16\varepsilon_0R}\hat y$.`,
      {
        statementPlot: {
          alt: "Anel circular de raio R centrado na origem O dos eixos x e y, com o ângulo θ medido a partir do eixo x.",
          caption: "Fig. 1: anel de raio R, com θ medido a partir do eixo x",
          x: [-2.1, 2.1],
          y: [-1.4, 1.4],
          curves: [{ f: nothing, label: "anel", color: 1 }],
          paths: [
            { at: circle(0, 0, 1), t: [0, 2 * Math.PI], color: 1 },
            { at: segment(0, 0, Math.cos(1), Math.sin(1)), t: [0, 1], color: 2 },
          ],
          points: [
            { x: 0, y: 0, label: "O" },
            { x: Math.cos(1), y: Math.sin(1), label: "R" },
            { x: 0.35, y: 0.18, label: "θ" },
          ],
          hideLegend: true,
        },
        solutionPlot: {
          alt: "Gráfico de λ/λ0 contra θ de 0 a 2π: senoide de 0 a 3π/2, com máximo 1 em π/2 e mínimo −1 em 3π/2; ali salta para 0 e fica nula até 2π.",
          caption: "λ(θ)/λ₀ contra θ (em radianos)",
          x: [0, 2 * Math.PI],
          y: [-1.2, 1.2],
          curves: [
            { f: between(0, (3 * Math.PI) / 2 - 0.001, lambda6), label: "λ/λ₀", color: 1 },
            { f: between((3 * Math.PI) / 2 + 0.001, 2 * Math.PI, lambda6), label: "nula", color: 1 },
          ],
          points: [
            { x: Math.PI / 2, y: 1, label: "π/2" },
            { x: Math.PI, y: 0, label: "π" },
            { x: (3 * Math.PI) / 2, y: -1, label: "3π/2" },
            { x: (3 * Math.PI) / 2, y: 0, open: true },
          ],
          guides: [{ x: (3 * Math.PI) / 2 }],
          hideLegend: true,
        },
      },
    ),
    q(
      r`Considere uma haste retilínea, fina, de comprimento $L>0$, disposta no intervalo $0\le z\le L$ do eixo cartesiano $Z$, conforme mostra a Fig 2. Tal barra possui uma densidade linear de carga constante (estacionária e homogênea) $\lambda_0$.

a) Determine o potencial eletrostático criado por tal haste, em um ponto $P:(0,0,z)$ do seu próprio eixo, com $z>L$, escolhendo o potencial como zero no infinito.

b) Deduza o vetor campo elétrico resultante $\vec E$ no ponto $P$.

c) Qual é o comportamento assintótico esperado para o potencial elétrico no infinito? Demonstre que isso, de fato, decorre da expressão no item a).

d) Qual é o comportamento assintótico esperado para o vetor campo elétrico no infinito? Demonstre que isso, de fato, decorre da expressão no item b).`,
      [
        r`**a)** O pedaço $dz'$ em $z'$ tem carga $\lambda_0\,dz'$ e está à distância $z-z'$ de $P$ (positiva, pois $z>L\ge z'$). Somando: $V(z)=\dfrac{\lambda_0}{4\pi\varepsilon_0}\displaystyle\int_0^L\dfrac{dz'}{z-z'}=\dfrac{\lambda_0}{4\pi\varepsilon_0}\left[-\ln(z-z')\right]_0^L=\dfrac{\lambda_0}{4\pi\varepsilon_0}\ln\dfrac{z}{z-L}$.`,
        r`**b)** Sobre o eixo, por simetria, $\vec E$ só tem componente $z$, e $E_z=-\dfrac{dV}{dz}=-\dfrac{\lambda_0}{4\pi\varepsilon_0}\left(\dfrac1z-\dfrac{1}{z-L}\right)=\dfrac{\lambda_0}{4\pi\varepsilon_0}\cdot\dfrac{L}{z(z-L)}$. Logo $\vec E=\dfrac{\lambda_0L}{4\pi\varepsilon_0\,z(z-L)}\hat z$ (para $\lambda_0>0$, aponta para longe da haste).`,
        r`Dá para conferir integrando direto: $E_z=\dfrac{\lambda_0}{4\pi\varepsilon_0}\displaystyle\int_0^L\dfrac{dz'}{(z-z')^2}=\dfrac{\lambda_0}{4\pi\varepsilon_0}\left(\dfrac{1}{z-L}-\dfrac1z\right)$, o mesmo resultado.`,
        r`**c) Esperado:** muito longe, a haste parece uma carga pontual $Q=\lambda_0L$, então $V\approx\dfrac{Q}{4\pi\varepsilon_0z}$. **Demonstração:** $\ln\dfrac{z}{z-L}=-\ln\left(1-\dfrac Lz\right)=\dfrac Lz+\dfrac{L^2}{2z^2}+\dots$ Para $z\gg L$, fica o primeiro termo: $V\approx\dfrac{\lambda_0}{4\pi\varepsilon_0}\dfrac Lz=\dfrac{Q}{4\pi\varepsilon_0z}$.`,
        r`**d) Esperado:** o campo de carga pontual, $\vec E\approx\dfrac{Q}{4\pi\varepsilon_0z^2}\hat z$. **Demonstração:** $z(z-L)=z^2\left(1-\dfrac Lz\right)\approx z^2$ para $z\gg L$, então $\vec E\approx\dfrac{\lambda_0L}{4\pi\varepsilon_0z^2}\hat z=\dfrac{Q}{4\pi\varepsilon_0z^2}\hat z$.`,
      ],
      r`a) $V(z)=\dfrac{\lambda_0}{4\pi\varepsilon_0}\ln\dfrac{z}{z-L}$. b) $\vec E=\dfrac{\lambda_0L}{4\pi\varepsilon_0z(z-L)}\hat z$. c) $V\to\dfrac{Q}{4\pi\varepsilon_0z}$ com $Q=\lambda_0L$. d) $\vec E\to\dfrac{Q}{4\pi\varepsilon_0z^2}\hat z$.`,
    ),
  ],
};
