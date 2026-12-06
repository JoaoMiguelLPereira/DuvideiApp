import type { Plot } from "@/content/aulas/types";

import type { Exam, ExamQuestion } from "./types";

/**
 * Provas finais (PF) de Cálculo III da UFRJ. Os enunciados são os das provas;
 * as resoluções são nossas, bem detalhadas: cada passo diz o que fazer e por
 * quê. Ainda sem os PDFs oficiais.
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

/** f só no intervalo [from, to]: fora dele não desenha. */
const between = (from: number, to: number, f: (x: number) => number) => (x: number) =>
  x >= from && x <= to ? f(x) : NaN;

/** segmento de reta de (x1, y1) a (x2, y2) */
const segment =
  (x1: number, y1: number, x2: number, y2: number) =>
  (t: number): [number, number] => [x1 + (x2 - x1) * t, y1 + (y2 - y1) * t];

/** elipse de centro (cx, cy) e semieixos rx, ry (círculo quando rx = ry) */
const ellipse = (cx: number, cy: number, rx: number, ry: number) => (t: number): [number, number] => [
  cx + rx * Math.cos(t),
  cy + ry * Math.sin(t),
];

/** curva polar r = f(θ) */
const polar = (f: (theta: number) => number) => (t: number): [number, number] => [
  f(t) * Math.cos(t),
  f(t) * Math.sin(t),
];

// ---------------------------------------------------------------- 2026.1

const circles2026_1_q1: Plot = {
  alt: "Dois círculos: o de raio √2 centrado na origem e o de raio 1 centrado em (1, 0). Eles se cruzam nos pontos (1, 1) e (1, −1). A região Ω é o que fica dentro de exatamente um dos dois: a parte do círculo grande à esquerda (fora do pequeno) e as duas pontinhas do círculo pequeno que escapam do grande, à direita.",
  caption: "Ω = dentro de um círculo e fora do outro (os dois pedaços sem a lente do meio)",
  x: [-1.75, 2.6],
  y: [-1.45, 1.45],
  curves: [{ f: nothing, label: "fronteira", color: 1 }],
  paths: [
    { at: ellipse(0, 0, Math.SQRT2, Math.SQRT2), t: [0, 2 * Math.PI], color: 1 },
    { at: ellipse(1, 0, 1, 1), t: [0, 2 * Math.PI], color: 2 },
  ],
  points: [
    { x: 1, y: 1, label: "(1, 1)" },
    { x: 1, y: -1, label: "(1, −1)" },
    { x: -0.85, y: 0, label: "Ω" },
    { x: 1.75, y: 0, label: "Ω" },
    { x: 0.7, y: 0, label: "lente" },
  ],
  hideLegend: true,
};

const arc2026_1_q2: Plot = {
  alt: "Metade de cima do círculo de centro (0, −1) e raio √3, indo de (−√3, −1) até (√3, −1) por cima, passando por (0, √3 − 1). A origem fica dentro do arco, acima do diâmetro tracejado y = −1.",
  caption: "C passa por cima da origem, da esquerda para a direita (sentido horário em volta dela)",
  x: [-2.2, 2.2],
  y: [-1.45, 1.5],
  curves: [{ f: nothing, label: "C", color: 1 }],
  paths: [
    { at: ellipse(0, -1, Math.sqrt(3), Math.sqrt(3)), t: [0, Math.PI], color: 1 },
    { at: segment(-Math.sqrt(3), -1, Math.sqrt(3), -1), t: [0, 1], color: 3 },
  ],
  points: [
    { x: 0, y: 0, label: "origem" },
    { x: -Math.sqrt(3), y: -1, label: "início" },
    { x: Math.sqrt(3), y: -1, label: "fim" },
  ],
  hideLegend: true,
};

export const c3_pf_2026_1: Exam = {
  slug: "pf-2026-1",
  title: "PF",
  semester: "2026.1",
  details: "Cálculo 3, Prova Final",
  questions: [
    q(
      "Questão 1",
      r`Calcule a área da região $\Omega=\left\{(x,y)\in\mathbb R^2:\ (x^2+y^2-2)(x^2+y^2-2x)\le0\right\}$.`,
      [
        r`**Os dois fatores são dois círculos.** $x^2+y^2-2\le0$ é o disco $A$ de raio $\sqrt2$ centrado na origem. $x^2+y^2-2x\le0\iff(x-1)^2+y^2\le1$ é o disco $B$ de raio $1$ centrado em $(1,0)$.`,
        r`**Quando um produto é $\le0$?** Quando os fatores têm sinais opostos: um $\le0$ e o outro $\ge0$. Ou seja, o ponto está **dentro de um disco e fora do outro**. $\Omega$ é a "diferença simétrica": $A$ e $B$ juntos, sem a lente $A\cap B$ do meio (veja o desenho).`,
        r`**Conta da área.** $\text{área}(\Omega)=\text{área}(A)+\text{área}(B)-2\,\text{área}(A\cap B)$. (Subtraímos a lente duas vezes: uma porque ela foi contada em $A$, outra porque foi contada em $B$.) Temos $\text{área}(A)=2\pi$ e $\text{área}(B)=\pi$.`,
        r`**Onde os círculos se cruzam.** Subtraindo as equações: $-2+2x=0$, então $x=1$ e $y=\pm1$. A reta $x=1$ corta a lente em duas partes.`,
        r`**Parte da lente com $x\le1$:** é metade do disco $B$ (a reta $x=1$ passa pelo centro de $B$), área $\frac\pi2$. Ela está toda dentro de $A$, pois ali $x^2+y^2\le2x\le2$.`,
        r`**Parte da lente com $x\ge1$:** é o "segmento circular" de $A$ além da corda $x=1$. Em polares, $1\le r\cos\theta$ e $r\le\sqrt2$, com $|\theta|\le\frac\pi4$. Fórmula do segmento: $R^2(\alpha-\sin\alpha\cos\alpha)$ com $R=\sqrt2$, $\alpha=\frac\pi4$: $2\left(\frac\pi4-\frac12\right)=\frac\pi2-1$. (Ela está dentro de $B$: ali $x^2+y^2\le2\le2x$.)`,
        r`**Lente:** $\text{área}(A\cap B)=\frac\pi2+\frac\pi2-1=\pi-1$.`,
        r`**Resultado:** $\text{área}(\Omega)=2\pi+\pi-2(\pi-1)=\pi+2\approx5{,}14$.`,
      ],
      r`$\pi+2$`,
      { points: "2,5 pontos", solutionPlot: circles2026_1_q1 },
    ),
    q(
      "Questão 2",
      r`Sejam $C$ o trecho da curva plana $x^2+(y+1)^2=3$, com $y\ge-1$, orientado no sentido de crescimento de $x$, e $\vec F(x,y)=\left(\frac{-y}{x^2+y^2},\ \frac{x}{x^2+y^2}\right)$ um campo vetorial. Calcule a integral de linha $\int_C\vec F\cdot d\vec s$.`,
      [
        r`**Quem é esse campo.** É o famoso campo "do ângulo": fora da origem, $\vec F=\nabla\theta$, onde $\theta$ é o ângulo polar. Ele tem rotacional zero ($\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}=0$), mas **não** é conservativo em volta da origem: uma volta completa no sentido anti-horário em torno dela dá $2\pi$.`,
        r`**A curva.** É a metade de cima do círculo de centro $(0,-1)$ e raio $\sqrt3$: começa em $(-\sqrt3,-1)$, sobe até $(0,\sqrt3-1)\approx(0;\,0{,}73)$ e desce até $(\sqrt3,-1)$. A origem fica **dentro** dela ($0+1<3$ e $0\ge-1$), então $C$ passa por cima da origem.`,
        r`**Ideia: a integral é a variação do ângulo.** Como $\vec F=\nabla\theta$ localmente, $\int_C\vec F\cdot d\vec s=\Delta\theta$ ao longo da curva, contando as voltas (o ângulo varia de forma contínua).`,
        r`**Ângulo no início:** $(-\sqrt3,-1)$ está no 3º quadrante, com $\tan\theta=\frac1{\sqrt3}$: $\theta=\pi+\frac\pi6=\frac{7\pi}6$.`,
        r`**Caminhando pela curva:** passamos pelo topo, onde $\theta=\frac\pi2$, e terminamos em $(\sqrt3,-1)$, no 4º quadrante, com $\theta=-\frac\pi6$. O ângulo só diminui (giramos no sentido horário em volta da origem).`,
        r`**Resultado:** $\Delta\theta=-\frac\pi6-\frac{7\pi}6=-\frac{4\pi}3$.`,
        r`**Conferindo de outro jeito.** Feche $C$ com o segmento $L$ de $(\sqrt3,-1)$ a $(-\sqrt3,-1)$. A curva fechada dá uma volta horária em torno da origem: $-2\pi$. Em $L$, $y=-1$ e $dy=0$: $\int_L\frac{-y}{x^2+y^2}dx=\int_{\sqrt3}^{-\sqrt3}\frac{dx}{x^2+1}=-2\arctan\sqrt3=-\frac{2\pi}3$. Logo $\int_C=-2\pi-\left(-\frac{2\pi}3\right)=-\frac{4\pi}3$ ✓.`,
      ],
      r`$-\dfrac{4\pi}{3}$`,
      { points: "2,5 pontos", solutionPlot: arc2026_1_q2 },
    ),
    q(
      "Questão 3",
      r`Considere o campo vetorial $\vec F(x,y,z)=\left(z+e^{x^2},\ x+e^{y^2},\ y+e^{z^2}\right)$ e seja $C$ a curva parametrizada por $\gamma(t)=(\cos t,\ \sen t,\ t)$, $t\in[0,2\pi]$. Seja $S$ a superfície obtida unindo-se cada ponto de $C$ à origem por um segmento de reta e $\partial S$ o seu contorno. Calcule a integral de linha $\oint_{\partial S}\vec F\cdot d\vec s$ onde a orientação de $\partial S$ concorda com a orientação de $C$.`,
      [
        r`**Quem é $\partial S$.** $C$ é uma volta de hélice: começa em $(1,0,0)$ e termina em $(1,0,2\pi)$. Ela não é fechada! O contorno da "superfície em leque" é: $C$, depois o segmento de $(1,0,2\pi)$ até a origem, depois o segmento da origem até $(1,0,0)$. Esse sentido continua o de $C$ e fecha a curva.`,
        r`**Tirando a parte gradiente.** $\left(e^{x^2},e^{y^2},e^{z^2}\right)$ é o gradiente de $g=\int_0^xe^{s^2}ds+\int_0^ye^{s^2}ds+\int_0^ze^{s^2}ds$. Em curva fechada, a integral de um gradiente é $0$. Sobra $\oint_{\partial S}(z,x,y)\cdot d\vec s$.`,
        r`**Em $C$:** $d\vec s=(-\sen t,\cos t,1)\,dt$ e $(z,x,y)=(t,\cos t,\sen t)$. O produto é $-t\sen t+\cos^2t+\sen t$. Integrando de $0$ a $2\pi$: $\int t\sen t\,dt=[-t\cos t+\sen t]_0^{2\pi}=-2\pi$, então o primeiro termo dá $2\pi$; $\int\cos^2t=\pi$; $\int\sen t=0$. Total em $C$: $3\pi$.`,
        r`**Segmento de $(1,0,2\pi)$ até a origem:** $(x,y,z)=(1-u)(1,0,2\pi)$, $u\in[0,1]$, e $d\vec s=(-1,0,-2\pi)\,du$. Com $y=0$: $(z,x,y)\cdot d\vec s=-z=-2\pi(1-u)$. Integral: $-2\pi\cdot\frac12=-\pi$.`,
        r`**Segmento da origem até $(1,0,0)$:** aqui $z=0$ e $d\vec s=(1,0,0)\,du$, então $(z,x,y)\cdot d\vec s=z=0$. Contribui $0$.`,
        r`**Soma:** $3\pi-\pi+0=2\pi$.`,
        r`**Conferindo com Stokes.** $\nabla\times\vec F=(1,1,1)$. Parametrize $S$ por $\varphi(s,t)=s\,\gamma(t)$, $0\le s\le1$; então $\varphi_s\times\varphi_t=s\,(\sen t-t\cos t,\ -t\sen t-\cos t,\ 1)$, e a orientação bate com a de $C$ (é o lado $s=1$ percorrido com $t$ crescendo). $\iint(1,1,1)\cdot\vec N=\int_0^1s\,ds\int_0^{2\pi}(\sen t-t\cos t-t\sen t-\cos t+1)\,dt=\frac12\cdot4\pi=2\pi$ ✓.`,
      ],
      r`$2\pi$`,
    ),
    q(
      "Questão 4",
      r`Calcule o fluxo do campo vetorial $$\vec F(x,y,z)=\left(x\sec^2\!\left(\tfrac y2\right)-\ln(1+x^2),\ ye^z\sen(x)-2\tan\!\left(\tfrac y2\right),\ \frac{2xz}{1+x^2}-e^z\sen(x)+z\right)$$ através da superfície $\partial W$ do sólido $$W=\left\{(x,y,z)\in\mathbb R^3\mid 0\le x\le2,\ 0\le y\le2,\ xy\ge1,\ 0\le z\le ye^{xy}\right\}$$ orientada com o vetor normal apontado para fora de $W$.`,
      [
        r`**Superfície fechada e normal para fora: Gauss.** $\displaystyle\iint_{\partial W}\vec F\cdot d\vec s=\iiint_W\nabla\cdot\vec F\,dV$. O campo é suave em $W$ (ali $|y|\le2$, longe de onde $\tan\frac y2$ explode).`,
        r`**Divergente, termo a termo.** $\frac{\partial F_1}{\partial x}=\sec^2\frac y2-\frac{2x}{1+x^2}$. $\frac{\partial F_2}{\partial y}=e^z\sen x-\sec^2\frac y2$ (a derivada de $2\tan\frac y2$ é $\sec^2\frac y2$). $\frac{\partial F_3}{\partial z}=\frac{2x}{1+x^2}-e^z\sen x+1$.`,
        r`**Tudo se cancela!** Somando, $\sec^2$, $\frac{2x}{1+x^2}$ e $e^z\sen x$ somem aos pares: $\nabla\cdot\vec F=1$. Então o fluxo é só o **volume** de $W$.`,
        r`**Volume.** $W$ fica sobre a região $D=\{0\le x\le2,\ 0\le y\le2,\ xy\ge1\}$ (entre a hipérbole $xy=1$ e o canto $(2,2)$) e vai de $z=0$ até $z=ye^{xy}$: $\text{Vol}=\iint_Dye^{xy}\,dA$.`,
        r`**Ordem esperta: $x$ primeiro.** Com $y$ fixo, $x$ vai de $\frac1y$ até $2$, o que exige $\frac1y\le2$, isto é, $y\ge\frac12$. E $\int ye^{xy}\,dx=e^{xy}$ (o $y$ é exatamente a derivada interna!): $\int_{1/y}^2ye^{xy}\,dx=e^{2y}-e^1$.`,
        r`**Agora em $y$:** $\displaystyle\int_{1/2}^2\left(e^{2y}-e\right)dy=\left[\frac{e^{2y}}2\right]_{1/2}^2-e\cdot\frac32=\frac{e^4-e}2-\frac{3e}2=\frac{e^4}2-2e\approx21{,}86$.`,
      ],
      r`$\dfrac{e^4}{2}-2e$`,
    ),
  ],
};

// ---------------------------------------------------------------- 2025.2

const petals2025_2_q1: Plot = {
  alt: "Curva de duas pétalas, ρ = ½ sen 2θ: uma pétala no 1º quadrante, apontando na direção da reta y = x, e outra no 3º quadrante, apontando na direção oposta. As duas passam pela origem, e a ponta de cada uma fica a distância 1/2 da origem.",
  caption: "ρ = ½ sen 2θ: duas pétalas, no 1º e no 3º quadrantes (onde xy ≥ 0)",
  x: [-0.75, 0.75],
  y: [-0.5, 0.5],
  curves: [{ f: nothing, label: "curva", color: 1 }],
  paths: [
    { at: polar((t) => 0.5 * Math.sin(2 * t)), t: [0, Math.PI / 2], color: 1 },
    { at: polar((t) => 0.5 * Math.sin(2 * t)), t: [Math.PI, (3 * Math.PI) / 2], color: 1 },
    { at: segment(-0.7, 0, 0.7, 0), t: [0, 1], color: 3 },
    { at: segment(0, -0.48, 0, 0.48), t: [0, 1], color: 3 },
  ],
  points: [
    { x: Math.SQRT1_2 / 2, y: Math.SQRT1_2 / 2, label: "θ = π/4, ρ = 1/2" },
    { x: -Math.SQRT1_2 / 2, y: -Math.SQRT1_2 / 2, label: "θ = 5π/4" },
  ],
  hideLegend: true,
};

export const c3_pf_2025_2: Exam = {
  slug: "pf-2025-2",
  title: "PF",
  semester: "2025.2",
  details: "Cálculo 3, Prova Final",
  questions: [
    q(
      "Questão 1",
      r`Considere a curva plana dada em coordenadas cartesianas por $$\left(x^2+y^2\right)^{\frac32}=xy.$$ (a) Encontre a equação polar da curva (relação entre $\rho$ e $\theta$ em coordenadas polares), indicando claramente o domínio do ângulo $\theta$; (b) esboce o gráfico da curva no plano $xy$; (c) determine o valor da área da região limitada pela curva no plano $xy$.`,
      [
        r`**Trocando para polares.** $x=\rho\cos\theta$, $y=\rho\sin\theta$ e $x^2+y^2=\rho^2$. A equação vira $(\rho^2)^{3/2}=\rho^2\cos\theta\sin\theta$, ou seja, $\rho^3=\rho^2\cos\theta\sin\theta$.`,
        r`**Dividindo por $\rho^2$** (o caso $\rho=0$, a origem, já está na curva): $\rho=\cos\theta\sin\theta=\frac12\sin2\theta$.`,
        r`**Domínio de $\theta$.** O lado esquerdo da equação original, $(x^2+y^2)^{3/2}$, nunca é negativo, então os pontos da curva têm $xy\ge0$: só 1º e 3º quadrantes. Em polares isso é $\rho\ge0$, isto é, $\sin2\theta\ge0$: $\theta\in\left[0,\frac\pi2\right]\cup\left[\pi,\frac{3\pi}2\right]$.`,
        r`**Esboço.** Para $\theta$ de $0$ a $\frac\pi2$, $\rho$ sai de $0$, cresce até $\frac12$ em $\theta=\frac\pi4$ e volta a $0$: é uma **pétala** no 1º quadrante, simétrica em relação a $y=x$. De $\pi$ a $\frac{3\pi}2$ sai a pétala igual no 3º quadrante (veja o desenho).`,
        r`**Área em polares:** $A=\frac12\int\rho^2\,d\theta$. Uma pétala: $\frac12\int_0^{\pi/2}\frac14\sin^22\theta\,d\theta=\frac18\cdot\frac\pi4=\frac\pi{32}$ (a média de $\sin^2$ num período é $\frac12$, e o intervalo tem comprimento $\frac\pi2$).`,
        r`**As duas pétalas:** $A=2\cdot\frac\pi{32}=\frac\pi{16}\approx0{,}196$.`,
      ],
      r`$\rho=\frac12\sin2\theta$, com $\theta\in\left[0,\frac\pi2\right]\cup\left[\pi,\frac{3\pi}2\right]$ (duas pétalas, no 1º e no 3º quadrantes); área $=\dfrac{\pi}{16}$.`,
      { solutionPlot: petals2025_2_q1 },
    ),
    q(
      "Questão 2",
      r`Calcule o fluxo do campo vetorial $$\vec F(x,y,z)=\left(\frac{x}{(x^2+y^2+z^2)^{3/2}},\ \frac{y}{(x^2+y^2+z^2)^{3/2}},\ \frac{z}{(x^2+y^2+z^2)^{3/2}}+\frac{3z}4\right)$$ através da parte da superfície $z=x^2+y^2-4$ com $z\le0$, orientada pelo vetor normal cuja componente $z$ é positiva.`,
      [
        r`**Separe o campo em dois.** $\vec F=\vec E+\vec G$, com $\vec E=\frac{(x,y,z)}{\rho^3}$ (o campo "de carga pontual" na origem, $\rho=\sqrt{x^2+y^2+z^2}$) e $\vec G=\left(0,0,\frac{3z}4\right)$. Calculamos cada fluxo separado.`,
        r`**A superfície.** $S$ é uma tigela: fundo em $(0,0,-4)$ e borda no círculo $x^2+y^2=4$ do plano $z=0$. A origem **não** está em $S$ (em $r=0$ a tigela está em $z=-4$): ela fica no centro da "boca".`,
        r`**Fluxo de $\vec E$: fechando a tigela.** $\nabla\cdot\vec E=0$ fora da origem. Seja $E_\varepsilon$ o pedaço entre a tigela e o plano $z=0$, sem uma meia bolinha $\rho<\varepsilon$, $z\le0$ em volta da origem. Gauss em $E_\varepsilon$: a soma dos fluxos para fora é $0$.`,
        r`**Pedaços do bordo de $E_\varepsilon$:** (i) a tigela, com normal para fora de $E_\varepsilon$ = **para baixo**; (ii) a tampa no plano $z=0$: ali $E_z=0$, fluxo $0$; (iii) a meia esfera $\rho=\varepsilon$, com normal para fora de $E_\varepsilon$ = **apontando para a origem**, $-\hat\rho$. Nela $\vec E\cdot(-\hat\rho)=-\frac1{\varepsilon^2}$ e a área é $2\pi\varepsilon^2$: fluxo $-2\pi$.`,
        r`**Conclusão para $\vec E$:** $\text{fluxo}_{\text{baixo}}+0-2\pi=0$, então pela tigela com normal para baixo dá $2\pi$. Com a normal pedida (para cima), troca o sinal: $\boxed{-2\pi}$. (Interpretação: vista da origem, a tigela cobre o hemisfério de baixo inteiro, ângulo sólido $2\pi$, e a normal pedida aponta "contra" a origem.)`,
        r`**Fluxo de $\vec G$, direto.** Parametrize por $(x,y)\mapsto(x,y,x^2+y^2-4)$; normal para cima: $\vec N=(-2x,-2y,1)$. Então $\vec G\cdot\vec N=\frac{3z}4=\frac34(x^2+y^2-4)$.`,
        r`**Em polares** no disco $r\le2$: $\frac34\int_0^{2\pi}\int_0^2(r^2-4)\,r\,dr\,d\theta=\frac34\cdot2\pi\left[\frac{r^4}4-2r^2\right]_0^2=\frac34\cdot2\pi\cdot(4-8)=-6\pi$.`,
        r`**Total:** $-2\pi-6\pi=-8\pi$.`,
      ],
      r`$-8\pi$`,
    ),
    q(
      "Questão 3",
      r`Calcule a integral de superfície $\iint_S\sqrt{1+x^2+y^2}\,dS$ onde $S$ é a parte da superfície $z=xy$ localizada dentro do cilindro $x^2+y^2=2x$.`,
      [
        r`**Gráfico $z=f(x,y)$:** $dS=\sqrt{1+f_x^2+f_y^2}\,dA$. Com $f=xy$: $f_x=y$, $f_y=x$, então $dS=\sqrt{1+x^2+y^2}\,dA$.`,
        r`**A raiz se junta com a outra raiz!** $\sqrt{1+x^2+y^2}\cdot\sqrt{1+x^2+y^2}=1+x^2+y^2$. A integral vira $\iint_D(1+x^2+y^2)\,dA$.`,
        r`**A região $D$:** dentro do cilindro, $x^2+y^2\le2x\iff(x-1)^2+y^2\le1$: disco de raio $1$ centrado em $(1,0)$. Em polares, $r^2\le2r\cos\theta$, ou seja, $0\le r\le2\cos\theta$ com $-\frac\pi2\le\theta\le\frac\pi2$.`,
        r`**Parte do $1$:** é a área do disco, $\pi$.`,
        r`**Parte do $x^2+y^2=r^2$:** $\displaystyle\int_{-\pi/2}^{\pi/2}\int_0^{2\cos\theta}r^2\cdot r\,dr\,d\theta=\int_{-\pi/2}^{\pi/2}4\cos^4\theta\,d\theta=4\cdot\frac{3\pi}8=\frac{3\pi}2$. (Use $\cos^4=\frac38+\frac12\cos2\theta+\frac18\cos4\theta$; os cossenos integram a $0$.)`,
        r`**Total:** $\pi+\frac{3\pi}2=\frac{5\pi}2\approx7{,}85$.`,
      ],
      r`$\dfrac{5\pi}{2}$`,
    ),
    q(
      "Questão 4",
      r`Confira se os campos vetoriais $\vec F$ e $\vec G$ abaixo são conservativos ou não: $$\vec F(x,y,z)=\big(y\cos(xy)+z\cos(xz),\ x\cos(xy)+\sen x,\ x\cos(xz)+\sen z\big),$$ $$\vec G(x,y,z)=\big(3x^2,\ y\cos(e^y)+3y^2,\ z\sen(\cos(e^z))+3z^2\big).$$ Caso o campo seja conservativo, calcule sua integral de linha do ponto $(-1,0,0)$ até o ponto $(1,0,0)$.`,
      [
        r`**Teste:** em $\mathbb R^3$ (simplesmente conexo), um campo $C^1$ é conservativo exatamente quando o rotacional é zero. Basta comparar as derivadas cruzadas: $\frac{\partial F_1}{\partial y}$ com $\frac{\partial F_2}{\partial x}$, $\frac{\partial F_1}{\partial z}$ com $\frac{\partial F_3}{\partial x}$ e $\frac{\partial F_2}{\partial z}$ com $\frac{\partial F_3}{\partial y}$.`,
        r`**$\vec F$, par $(x,y)$:** $\frac{\partial F_1}{\partial y}=\cos(xy)-xy\sin(xy)$ e $\frac{\partial F_2}{\partial x}=\cos(xy)-xy\sin(xy)+\cos x$. Sobra um $\cos x$ de diferença! (Os outros pares batem: $\frac{\partial F_1}{\partial z}=\frac{\partial F_3}{\partial x}=\cos(xz)-xz\sin(xz)$ e $\frac{\partial F_2}{\partial z}=\frac{\partial F_3}{\partial y}=0$.)`,
        r`**Conclusão para $\vec F$:** $\nabla\times\vec F=(0,0,\cos x)\ne\vec0$, então $\vec F$ **não é conservativo**. O culpado é o $\sen x$ na segunda componente: ele depende de $x$ mas está na componente $y$. A integral de $\vec F$ entre dois pontos depende do caminho, por isso não há um valor para calcular.`,
        r`**$\vec G$:** cada componente depende **só da sua própria variável**: $G_1$ só de $x$, $G_2$ só de $y$, $G_3$ só de $z$. Então todas as derivadas cruzadas são $0$ e $\nabla\times\vec G=\vec0$: $\vec G$ **é conservativo**.`,
        r`**Potencial.** $g(x,y,z)=x^3+\int_0^y\left(s\cos(e^s)+3s^2\right)ds+\int_0^z\left(s\sen(\cos(e^s))+3s^2\right)ds$. As duas integrais não têm primitiva elementar, mas tudo bem: não precisamos delas!`,
        r`**Integral de linha:** $g(1,0,0)-g(-1,0,0)$. Nos dois pontos $y=0$ e $z=0$, então as integrais de $0$ a $0$ somem. Sobra $1^3-(-1)^3=2$. (O mesmo que andar pelo eixo $x$: $\int_{-1}^13x^2\,dx=2$.)`,
      ],
      r`$\vec F$ não é conservativo ($\nabla\times\vec F=(0,0,\cos x)$); $\vec G$ é conservativo e $\int\vec G\cdot d\vec r=2$.`,
    ),
  ],
};

// ---------------------------------------------------------------- 2025.1

export const c3_pf_2025_1: Exam = {
  slug: "pf-2025-1",
  title: "PF",
  semester: "2025.1",
  details: "Cálculo 3, Prova Final",
  questions: [
    q(
      "Questão 1",
      r`Calcule a área da região $D$ limitada pela curva $$(x-2y)^2+\frac{(2x+y)^2}4=1.$$`,
      [
        r`**A curva pede uma troca de variáveis.** Faça $u=x-2y$ e $v=2x+y$. A curva vira $u^2+\frac{v^2}4=1$: uma elipse "bonita" de semieixos $1$ e $2$.`,
        r`**Área no plano $uv$:** elipse de semieixos $a=1$, $b=2$ tem área $\pi ab=2\pi$.`,
        r`**Jacobiano.** $\frac{\partial(u,v)}{\partial(x,y)}=\det\begin{pmatrix}1&-2\\2&1\end{pmatrix}=1+4=5$. Isso quer dizer que áreas no plano $uv$ são $5$ vezes as áreas no plano $xy$: $du\,dv=5\,dx\,dy$.`,
        r`**Área de $D$:** $\displaystyle\iint_Ddx\,dy=\iint_{\text{elipse}}\frac15\,du\,dv=\frac{2\pi}5\approx1{,}26$.`,
      ],
      r`$\dfrac{2\pi}{5}$`,
    ),
    q(
      "Questão 2",
      r`Seja $Q$ a região de $\mathbb R^3$ definida por $\left\{(x,y,z)\in\mathbb R^3\mid x^2+y^2\ge1,\ x^2+y^2+z^2\le5\right\}$. Calcule $$\iiint_Q(z^2+1)\,dV.$$`,
      [
        r`**A região.** É a bola de raio $\sqrt5$ **sem** o cilindro de raio $1$ que a atravessa: um "anel" esférico. Cilíndricas são o natural: $1\le r\le\sqrt5$ e, para cada $r$, $|z|\le h$, com $h=\sqrt{5-r^2}$.`,
        r`**Integral em $z$:** $\int_{-h}^h(z^2+1)\,dz=\frac{2h^3}3+2h$.`,
        r`**Integral em $r$** (não esqueça o $r$ do jacobiano): $\int_1^{\sqrt5}\left(\frac23(5-r^2)^{3/2}+2(5-r^2)^{1/2}\right)r\,dr$. Substitua $w=5-r^2$, $r\,dr=-\frac{dw}2$; $r=1\to w=4$ e $r=\sqrt5\to w=0$.`,
        r`**Fica:** $\displaystyle\int_0^4\left(\frac13w^{3/2}+w^{1/2}\right)dw=\frac13\cdot\frac25\cdot4^{5/2}+\frac23\cdot4^{3/2}=\frac{64}{15}+\frac{16}3=\frac{144}{15}=\frac{48}5$.`,
        r`**Integral em $\theta$:** multiplica por $2\pi$: $\frac{96\pi}5\approx60{,}3$.`,
      ],
      r`$\dfrac{96\pi}{5}$`,
    ),
    q(
      "Questão 3",
      r`Calcule $\int_C\vec F\cdot d\vec r$, onde $C$ é a interseção do plano $y+z=4$ com o cilindro $x^2+z^2=1$ parametrizada por $\vec r(t)=(\cos t,\ 4-\sen t,\ \sen t)$, $0\le t\le2\pi$, e $$\vec F=\left(\frac1y+z,\ 2-\frac x{y^2},\ xy+\cos z\right).$$`,
      [
        r`**Procure gradientes escondidos.** $\left(\frac1y,-\frac x{y^2},0\right)=\nabla\left(\frac xy\right)$; $(0,2,0)=\nabla(2y)$; $(0,0,\cos z)=\nabla(\sen z)$. Na curva, $y=4-\sen t\in[3,5]$, longe de $y=0$, então $\frac xy$ é suave ali.`,
        r`**$C$ é fechada** ($\vec r(0)=\vec r(2\pi)$), então os gradientes integram a $0$. Sobra $\oint_C(z,\ 0,\ xy)\cdot d\vec r$.`,
        r`**Derivada da parametrização:** $\vec r'(t)=(-\sen t,\ -\cos t,\ \cos t)$.`,
        r`**Produto escalar:** $z\cdot(-\sen t)+xy\cos t=-\sen^2t+\cos t\,(4-\sen t)\cos t=-\sen^2t+4\cos^2t-\sen t\cos^2t$.`,
        r`**Integrando de $0$ a $2\pi$:** $\int\sen^2t=\pi$, $\int\cos^2t=\pi$ e $\int\sen t\cos^2t=\left[-\frac{\cos^3t}3\right]_0^{2\pi}=0$. Total: $-\pi+4\pi=3\pi$.`,
      ],
      r`$3\pi$`,
    ),
    q(
      "Questão 4",
      r`Calcule o fluxo do campo vetorial $$\vec F=\left(-\frac{y}{\sqrt{x^2+y^2+z^2}},\ \frac{x}{\sqrt{x^2+y^2+z^2}},\ 3z\right)$$ através da superfície $S$ definida por $x^2+y^2+z^2=9$, se $z\ge0$; $x^2+y^2=9$, se $-2\le z\le0$; $z=-2$, se $x^2+y^2\le9$. Orientada com normal apontando para fora.`,
      [
        r`**A superfície** (o enunciado escreve "$x=-2$" no último pedaço, mas é o disco $z=-2$, que fecha o fundo): meia esfera de raio $3$ em cima, cilindro de raio $3$ de $z=-2$ a $z=0$ e o disco do fundo. É uma superfície **fechada**, uma "cápsula".`,
        r`**Separe o campo.** $\vec F=\vec H+(0,0,3z)$, com $\vec H=\frac{(-y,\,x,\,0)}{\rho}$. O $\vec H$ gira em volta do eixo $z$ (é horizontal e perpendicular ao raio $(x,y)$). Atenção: ele não é derivável na origem, então é melhor não usar Gauss nele.`,
        r`**Fluxo de $\vec H$ direto: é zero em cada pedaço.** Na esfera, $\vec n=\frac{(x,y,z)}3$ e $\vec H\cdot\vec n\propto-yx+xy=0$. No cilindro, $\vec n=\frac{(x,y,0)}3$: o mesmo cancelamento. No disco, $\vec n=(0,0,-1)$ e $H_z=0$. Logo o fluxo de $\vec H$ é $0$.`,
        r`**Fluxo de $(0,0,3z)$ por Gauss** (esse é suave em todo lugar): divergente $=3$, fluxo $=3\cdot\text{Vol}$.`,
        r`**Volume da cápsula:** meia bola $\frac12\cdot\frac43\pi\cdot27=18\pi$ mais cilindro $\pi\cdot9\cdot2=18\pi$: total $36\pi$. Fluxo $=3\cdot36\pi=108\pi$.`,
        r`**Conferindo direto.** Esfera: $3z\cdot\frac z3=z^2$, e $\iint z^2\,dS$ na meia esfera é $\frac16\iint\rho^2\,dS$ na esfera toda $=\frac16\cdot9\cdot36\pi=54\pi$. Cilindro: $n_z=0$, nada. Disco: $3z\cdot(-1)=6$ vezes a área $9\pi$ dá $54\pi$. Soma $108\pi$ ✓.`,
      ],
      r`$108\pi$`,
    ),
  ],
};

// ---------------------------------------------------------------- 2024.2

export const c3_pf_2024_2: Exam = {
  slug: "pf-2024-2",
  title: "PF",
  semester: "2024.2",
  details: "Cálculo 3, Prova Final",
  questions: [
    q(
      "Questão 1",
      r`Calcule o volume do sólido limitado pela superfície $x^2+y^2=1$, com $y\ge0$, e pelos planos $y=0$, $z=-1$ e $y+z=1$.`,
      [
        r`**A base.** No plano $xy$, o cilindro $x^2+y^2=1$ com $y\ge0$ e o plano $y=0$ cercam o **meio disco** de cima: $x^2+y^2\le1$, $y\ge0$.`,
        r`**A altura.** Embaixo, o plano $z=-1$; em cima, o plano $z=1-y$. Como $y\le1$, temos $1-y\ge0>-1$: o teto está sempre acima do chão. Altura em cada ponto: $(1-y)-(-1)=2-y$.`,
        r`**Volume:** $\displaystyle\iint_{\text{meio disco}}(2-y)\,dA=2\cdot\frac\pi2-\iint y\,dA$.`,
        r`**$\iint y\,dA$ em polares:** $\int_0^\pi\int_0^1r\sin\theta\cdot r\,dr\,d\theta=\frac13\cdot[-\cos\theta]_0^\pi=\frac13\cdot2=\frac23$.`,
        r`**Resultado:** $\pi-\frac23\approx2{,}47$.`,
      ],
      r`$\pi-\dfrac{2}{3}$`,
    ),
    q(
      "Questão 2",
      r`Seja o campo vetorial $\vec F:\mathbb R^2\to\mathbb R^2$ dado por $\vec F(x,y)=(xy^2,\ x^2y)$ e seja $c$ a curva parametrizada pela função $\vec r:[0,1]\to\mathbb R^2$ dada por $\vec r(t)=\left(t^3-2t+\sen^2(2\pi t),\ t^3+2t\right)$. Calcule $\int_c\vec F\cdot d\vec r$.`,
      [
        r`**Não parametrize na força bruta!** A curva é horrível de propósito. Primeiro teste se $\vec F$ é conservativo: $\frac{\partial}{\partial y}(xy^2)=2xy$ e $\frac{\partial}{\partial x}(x^2y)=2xy$. Iguais, em $\mathbb R^2$ todo: é conservativo.`,
        r`**Potencial:** $f(x,y)=\frac{x^2y^2}2$. Confira: $f_x=xy^2$ e $f_y=x^2y$ ✓.`,
        r`**Pontas da curva.** $\vec r(0)=(0,0)$. $\vec r(1)=\left(1-2+\sen^2(2\pi),\ 1+2\right)=(-1,3)$, pois $\sen(2\pi)=0$.`,
        r`**Teorema fundamental:** $\int_c\vec F\cdot d\vec r=f(-1,3)-f(0,0)=\frac{1\cdot9}2-0=\frac92$.`,
      ],
      r`$\dfrac{9}{2}$`,
    ),
    q(
      "Questão 3",
      r`Considere o campo vetorial $\vec F:\mathbb R^3\to\mathbb R^3$ dado por $\vec F(x,y,z)=\left(xz^2-3e^y,\ yx^2-\cos(z),\ 2x+zy^2\right)$. Seja o sólido $W=\left\{(x,y,z)\in\mathbb R^3\mid x^2+y^2+z^2\le2z\right\}$. Seja a superfície $S=\partial W$ orientada positivamente. Utilizando o Teorema de Gauss, calcule a integral de superfície $\iint_S(\vec F\cdot\vec n)\,ds$.`,
      [
        r`**Divergente.** $\frac{\partial}{\partial x}(xz^2-3e^y)=z^2$; $\frac{\partial}{\partial y}(yx^2-\cos z)=x^2$; $\frac{\partial}{\partial z}(2x+zy^2)=y^2$. Total: $\nabla\cdot\vec F=x^2+y^2+z^2$.`,
        r`**O sólido.** $x^2+y^2+z^2\le2z\iff x^2+y^2+(z-1)^2\le1$: bola de raio $1$ centrada em $(0,0,1)$, encostada na origem. "Orientada positivamente" = normal para fora, que é o que Gauss usa.`,
        r`**Gauss:** fluxo $=\iiint_W\rho^2\,dV$. Em esféricas centradas na origem, a bola é $\rho^2\le2\rho\cos\phi$, ou seja, $0\le\rho\le2\cos\phi$, com $0\le\phi\le\frac\pi2$.`,
        r`**Integral:** $\displaystyle\int_0^{2\pi}\int_0^{\pi/2}\int_0^{2\cos\phi}\rho^2\cdot\rho^2\sin\phi\,d\rho\,d\phi\,d\theta=2\pi\int_0^{\pi/2}\frac{32}5\cos^5\phi\sin\phi\,d\phi=2\pi\cdot\frac{32}5\cdot\frac16=\frac{32\pi}{15}$.`,
        r`**Conferindo pelo centro da bola.** Com $z=1+w$: $x^2+y^2+z^2=(x^2+y^2+w^2)+2w+1$. Na bola unitária, $\iiint(x^2+y^2+w^2)=\frac{4\pi}5$, $\iiint2w=0$ (simetria) e $\iiint1=\frac{4\pi}3$. Soma: $\frac{12\pi+20\pi}{15}=\frac{32\pi}{15}\approx6{,}70$ ✓.`,
      ],
      r`$\dfrac{32\pi}{15}$`,
    ),
    q(
      "Questão 4",
      r`Seja o campo vetorial $\vec F:\mathbb R^3\to\mathbb R^3$ dado por $\vec F(x,y,z)=(x,\ 2y,\ 3z)$. Seja $S$ a superfície dada por $z=1-\sqrt{x^2+y^2}$ com $0\le z\le\frac12$ e com vetor normal orientado para fora. A partir da definição de integral de superfície de campo vetorial, calcule $$\iint_S(\vec F\cdot\vec n)\,ds.$$`,
      [
        r`**A superfície.** $z=1-r$ é um cone com vértice em $(0,0,1)$, abrindo para baixo. $0\le z\le\frac12$ quer dizer $\frac12\le r\le1$: é uma faixa (tronco) do cone, sem a ponta.`,
        r`**Parametrização:** $\varphi(r,\theta)=(r\cos\theta,\ r\sin\theta,\ 1-r)$, $\frac12\le r\le1$, $0\le\theta\le2\pi$.`,
        r`**Normal.** $\varphi_r=(\cos\theta,\sin\theta,-1)$ e $\varphi_\theta=(-r\sin\theta,r\cos\theta,0)$, então $\vec N=\varphi_r\times\varphi_\theta=(r\cos\theta,\ r\sin\theta,\ r)$. Ela aponta para longe do eixo e para cima: é **para fora** do cone ✓.`,
        r`**Definição:** $\iint_S\vec F\cdot\vec n\,ds=\iint\vec F(\varphi)\cdot\vec N\,dr\,d\theta$ (o $|\vec N|$ do $ds$ cancela com o do $\vec n$).`,
        r`**Produto escalar:** $\vec F(\varphi)=(r\cos\theta,\ 2r\sin\theta,\ 3(1-r))$, então $\vec F\cdot\vec N=r^2\cos^2\theta+2r^2\sin^2\theta+3r(1-r)$.`,
        r`**Integral em $\theta$:** $\int_0^{2\pi}\cos^2=\int_0^{2\pi}\sin^2=\pi$, então fica $\pi r^2+2\pi r^2+2\pi(3r-3r^2)=6\pi r-3\pi r^2$.`,
        r`**Integral em $r$:** $\displaystyle\int_{1/2}^1(6\pi r-3\pi r^2)\,dr=\left[3\pi r^2-\pi r^3\right]_{1/2}^1=2\pi-\left(\frac{3\pi}4-\frac\pi8\right)=2\pi-\frac{5\pi}8=\frac{11\pi}8\approx4{,}32$.`,
      ],
      r`$\dfrac{11\pi}{8}$`,
    ),
  ],
};

// ---------------------------------------------------------------- 2024.1

const region2024_1_q1: Plot = {
  alt: "Região do plano entre a parábola deitada x = 2y² (à esquerda/em cima) e a parábola deitada x = y² + 1 (à direita/embaixo), com y de 0 a 1. Ela começa na origem, vai pelo eixo x até (1, 0) e termina no ponto (2, 1), onde as duas parábolas se encontram.",
  caption: "D: para cada y entre 0 e 1, x vai de 2y² até y² + 1",
  x: [-0.3, 2.4],
  y: [-0.4, 1.4],
  curves: [
    { f: between(0, 2, (x) => Math.sqrt(x / 2)), label: "x = 2y²", color: 1 },
    { f: between(1, 2, (x) => Math.sqrt(x - 1)), label: "x = y² + 1", color: 2 },
  ],
  area: {
    top: (x) => Math.sqrt(x / 2),
    bottom: (x) => (x <= 1 ? 0 : Math.sqrt(x - 1)),
    from: 0,
    to: 2,
  },
  guides: [{ x: 1 }],
  points: [
    { x: 1, y: 0, label: "(1, 0)" },
    { x: 2, y: 1, label: "(2, 1)" },
  ],
};

export const c3_pf_2024_1: Exam = {
  slug: "pf-2024-1",
  title: "PF",
  semester: "2024.1",
  details: "Cálculo 3, Prova Final",
  questions: [
    q(
      "Questão 1",
      r`Considere a soma $$I=\int_0^1\int_0^{\sqrt{x/2}}f(x,y)\,dy\,dx+\int_1^2\int_{\sqrt{x-1}}^{\sqrt{x/2}}f(x,y)\,dy\,dx.$$ (a) Expresse a soma das integrais como uma única integral dupla invertendo a ordem de integração. (b) Calcule $I$ com a função $f(x,y)=\dfrac{1}{1+y(3-y^2)}$.`,
      [
        r`**(a) Lendo as curvas.** $y=\sqrt{x/2}\iff x=2y^2$ (parábola deitada). $y=\sqrt{x-1}\iff x=y^2+1$ (outra parábola deitada, com vértice em $(1,0)$). Elas se encontram quando $2y^2=y^2+1$, ou seja, $y=1$, no ponto $(2,1)$.`,
        r`**Desenhando a região.** Na 1ª integral ($0\le x\le1$), $y$ vai do eixo $x$ até $x=2y^2$. Na 2ª ($1\le x\le2$), $y$ vai de $x=y^2+1$ até $x=2y^2$. Juntas, formam uma região só: à esquerda a parábola $x=2y^2$ e à direita a parábola $x=y^2+1$ (veja o desenho).`,
        r`**Invertendo: $y$ por fora.** $y$ vai de $0$ a $1$ e, para cada $y$, $x$ vai da curva da esquerda à da direita: $2y^2\le x\le y^2+1$. (Confira em $y=\frac12$: $x$ de $\frac12$ a $\frac54$, um intervalo de verdade.) $$I=\int_0^1\int_{2y^2}^{y^2+1}f(x,y)\,dx\,dy.$$ Por isso a prova junta as duas: na ordem $dx\,dy$ basta **uma** integral.`,
        r`**(b) Integral de dentro.** $f$ só depende de $y$, então $\int_{2y^2}^{y^2+1}f\,dx=f(y)\cdot\left(y^2+1-2y^2\right)=\frac{1-y^2}{1+3y-y^3}$.`,
        r`**Substituição.** O denominador $u=1+3y-y^3$ tem derivada $u'=3-3y^2=3(1-y^2)$: é o numerador vezes $3$! Então $\int\frac{1-y^2}{u}\,dy=\frac13\ln|u|$.`,
        r`**Limites:** $u(0)=1$ e $u(1)=1+3-1=3$. $I=\frac13(\ln3-\ln1)=\frac{\ln3}3\approx0{,}366$. Na ordem original isso seria bem mais difícil: o truque é exatamente inverter.`,
      ],
      r`(a) $I=\displaystyle\int_0^1\int_{2y^2}^{y^2+1}f(x,y)\,dx\,dy$; (b) $I=\dfrac{\ln 3}{3}$.`,
      { solutionPlot: region2024_1_q1 },
    ),
    q(
      "Questão 2",
      r`Seja $D\subset\mathbb R^3$ o domínio limitado pelos paraboloides definidos por $z=4-x^2-4y^2$ e $z=4-4x^2-16y^2$ e a superfície $x^2+4y^2=4$. Calcule $$\iiint_De^{(x^2+4y^2)^2}\,dx\,dy\,dz.$$`,
      [
        r`**Tudo depende de $w=x^2+4y^2$.** Os paraboloides são $z=4-w$ e $z=4-4w$, a superfície lateral é $w=4$ (um cilindro elíptico) e o integrando é $e^{w^2}$. Vale escolher coordenadas em que $w$ fique simples.`,
        r`**Quem está em cima?** Como $w\ge0$, $4-w\ge4-4w$. Então, sobre cada ponto da elipse $w\le4$, $z$ vai de $4-4w$ até $4-w$: altura $3w$.`,
        r`**Integrando em $z$:** o integrando não depende de $z$, então $\iiint_D=\iint_{w\le4}3w\,e^{w^2}\,dA$.`,
        r`**Polares "esticadas".** $x=r\cos\theta$, $y=\frac r2\sin\theta$. Aí $w=r^2\cos^2\theta+r^2\sin^2\theta=r^2$, a elipse vira $0\le r\le2$, e o jacobiano é $\left|\begin{smallmatrix}\cos\theta&-r\sin\theta\\\frac12\sin\theta&\frac r2\cos\theta\end{smallmatrix}\right|=\frac r2$.`,
        r`**Integral:** $\displaystyle\int_0^{2\pi}\int_0^23r^2e^{r^4}\cdot\frac r2\,dr\,d\theta=2\pi\cdot\frac32\int_0^2r^3e^{r^4}dr$.`,
        r`**Substituição $u=r^4$**, $du=4r^3\,dr$: $\int_0^2r^3e^{r^4}dr=\frac14\left(e^{16}-1\right)$. Resultado: $3\pi\cdot\frac{e^{16}-1}4=\frac{3\pi}4\left(e^{16}-1\right)$ (um número enorme, perto de $2\cdot10^7$, por causa do $e^{16}$).`,
      ],
      r`$\dfrac{3\pi}{4}\left(e^{16}-1\right)$`,
    ),
    q(
      "Questão 3",
      r`Seja $S$ a superfície em $\mathbb R^3$ tal que $y^2+z^2=2$ e $-1\le x\le1$, e $$\vec F(x,y,z)=\left(x^2yz+1,\ y^2z(1-x),\ z-z^2y\right).$$ Determine $\iint_S\vec F\cdot d\vec A$ em relação com o vetor normal apontando à direção do eixo $x$.`,
      [
        r`**A superfície.** $y^2+z^2=2$ é um cilindro de raio $\sqrt2$ **deitado**, em volta do eixo $x$, cortado em $-1\le x\le1$ (sem tampas). "Normal apontando à direção do eixo $x$" = normal apontando **para o eixo**, ou seja, para dentro do cilindro.`,
        r`**Parametrização:** $\varphi(x,t)=(x,\ \sqrt2\cos t,\ \sqrt2\sin t)$, $-1\le x\le1$, $0\le t\le2\pi$.`,
        r`**Normal.** $\varphi_x=(1,0,0)$ e $\varphi_t=(0,-\sqrt2\sin t,\sqrt2\cos t)$, então $\varphi_x\times\varphi_t=(0,\ -\sqrt2\cos t,\ -\sqrt2\sin t)=(0,-y,-z)$. Aponta para o eixo ✓ (é o oposto do raio $(0,y,z)$).`,
        r`**Produto escalar.** A 1ª componente de $\vec F$ não importa (o normal não tem parte em $x$). $\vec F\cdot\vec N=-y\cdot y^2z(1-x)-z(z-z^2y)=-y^3z(1-x)-z^2+z^3y$.`,
        r`**O que some em $t$.** $y^3z=4\cos^3t\sin t$ e $z^3y=4\sin^3t\cos t$ integram a $0$ em $[0,2\pi]$ (são derivadas de $-\cos^4t$ e $\sin^4t$, que voltam ao mesmo valor). Sobra só $-z^2=-2\sin^2t$.`,
        r`**Fluxo:** $\displaystyle\int_{-1}^1\int_0^{2\pi}-2\sin^2t\,dt\,dx=2\cdot(-2\pi)=-4\pi$. (Com a normal para fora do cilindro, daria $+4\pi$.)`,
      ],
      r`$-4\pi$ (normal apontando para o eixo $x$; para fora seria $4\pi$)`,
    ),
    q(
      "Questão 4",
      r`Seja $\Gamma$ dado por $\gamma(\theta)=(\cos\theta,\ \sin\theta,\ e^\theta)$, com $\theta\in[0,2\pi]$, e $$\vec F=\left(\frac{x}{(x^2+y^2)^{3/2}},\ \frac{y}{(x^2+y^2)^{3/2}},\ \frac1{z^2}\right).$$ (a) Determine as singularidades de $\vec F$. (b) Determine $\operatorname{rot}\vec F$. (c) Determine $\int_\Gamma\vec F\cdot d\vec s$.`,
      [
        r`**(a) Onde $\vec F$ não existe.** As duas primeiras componentes dividem por $(x^2+y^2)^{3/2}$, que zera quando $x=y=0$: o **eixo $z$** inteiro. A terceira divide por $z^2$: o **plano $z=0$**. Singularidades: $\{x=y=0\}\cup\{z=0\}$.`,
        r`**(b) Rotacional.** $\frac{\partial F_3}{\partial y}-\frac{\partial F_2}{\partial z}=0-0$ e $\frac{\partial F_1}{\partial z}-\frac{\partial F_3}{\partial x}=0-0$ ($F_1,F_2$ não têm $z$ e $F_3$ só tem $z$). Falta $\frac{\partial F_2}{\partial x}-\frac{\partial F_1}{\partial y}=-\frac{3xy}{(x^2+y^2)^{5/2}}-\left(-\frac{3xy}{(x^2+y^2)^{5/2}}\right)=0$. Então $\operatorname{rot}\vec F=\vec0$ onde $\vec F$ está definido.`,
        r`**(c) Achando um potencial.** Com $r=\sqrt{x^2+y^2}$: $\nabla\left(-\frac1r\right)=\frac{(x,y,0)}{r^3}$ e $\nabla\left(-\frac1z\right)=\left(0,0,\frac1{z^2}\right)$. Então $f=-\frac1{\sqrt{x^2+y^2}}-\frac1z$ é potencial de $\vec F$ em todo o domínio. (Diferente do campo do ângulo, esse $f$ não dá "saltos": é uma função de verdade.)`,
        r`**A curva fica no domínio:** em $\Gamma$, $x^2+y^2=1$ (longe do eixo $z$) e $z=e^\theta>0$ (longe do plano $z=0$).`,
        r`**Pontas:** $\gamma(0)=(1,0,1)$ e $\gamma(2\pi)=(1,0,e^{2\pi})$. A curva **não** é fechada: sobe uma volta em hélice.`,
        r`**Resultado:** $f(1,0,e^{2\pi})-f(1,0,1)=\left(-1-e^{-2\pi}\right)-(-1-1)=1-e^{-2\pi}\approx0{,}998$. (Intuição: a parte horizontal dá $0$, pois a distância ao eixo é sempre $1$; só conta a subida $\int_1^{e^{2\pi}}\frac{dz}{z^2}$.)`,
      ],
      r`(a) o eixo $z$ ($x=y=0$) e o plano $z=0$; (b) $\operatorname{rot}\vec F=\vec 0$; (c) $1-e^{-2\pi}$.`,
    ),
  ],
};

// ---------------------------------------------------------------- 2023.2

const region2023_2_q1: Plot = {
  alt: "Região abaixo da curva y = √x (que é a parábola deitada x = y²) e acima do eixo x, com x de 0 a 4. À direita, ela é fechada pela reta vertical x = 4, que vai de (4, 0) até (4, 2).",
  caption: "D: tipo II (y de 0 a 2, x de y² a 4) ou tipo I (x de 0 a 4, y de 0 a √x)",
  x: [-0.5, 4.6],
  y: [-0.7, 2.7],
  curves: [{ f: between(0, 4, Math.sqrt), label: "x = y²  (y = √x)", color: 1 }],
  area: { top: Math.sqrt, bottom: () => 0, from: 0, to: 4 },
  guides: [{ x: 4 }],
  points: [{ x: 4, y: 2, label: "(4, 2)" }],
};

const region2023_2_q2: Plot = {
  alt: "Região abaixo da parábola y = x² e acima do eixo x, com x de 0 a 1, fechada à direita pela reta x = 1. O canto de cima é o ponto (1, 1).",
  caption: "A região: x de √y a 1 (dada) = y de 0 a x² (invertida)",
  x: [-0.3, 1.5],
  y: [-0.1, 1.1],
  curves: [{ f: between(0, 1, (x) => x * x), label: "y = x²  (x = √y)", color: 1 }],
  area: { top: (x) => x * x, bottom: () => 0, from: 0, to: 1 },
  guides: [{ x: 1 }],
  points: [{ x: 1, y: 1, label: "(1, 1)" }],
};

export const c3_pf_2023_2: Exam = {
  slug: "pf-2023-2",
  title: "PF",
  semester: "2023.2",
  details: "Cálculo 3, Prova Final",
  questions: [
    q(
      "Questão 1",
      r`Considere a integral iterada $I=\int_0^2\int_{y^2}^4ye^{x^2}\,dx\,dy$. (a) Determine a região $D$ do tipo II no plano $xy$ tal que a integral $I$ é expressa como uma integral dupla sobre $D$. Faça um esboço da região $D$. (b) Escreva $D$ como uma região do tipo I e com isso expresse a integral $I$ com a ordem de integração trocada. (c) Calcule a integral $I$ usando a nova ordem de integração do item (b).`,
      [
        r`**(a) Lendo os limites.** Por fora, $0\le y\le2$; por dentro, $y^2\le x\le4$. Então $D=\{(x,y):\ 0\le y\le2,\ y^2\le x\le4\}$: a região entre a parábola deitada $x=y^2$ (à esquerda) e a reta $x=4$ (à direita), acima do eixo $x$ (veja o esboço).`,
        r`**Por que trocar?** $\int e^{x^2}dx$ não tem primitiva elementar. Na ordem dada, travamos logo na primeira integral.`,
        r`**(b) Tipo I: $x$ por fora.** $x$ vai de $0$ a $4$. Para cada $x$, $y$ vai do eixo ($y=0$) até a parábola: $x=y^2\iff y=\sqrt x$ (com $y\ge0$). $D=\{0\le x\le4,\ 0\le y\le\sqrt x\}$ e $$I=\int_0^4\int_0^{\sqrt x}ye^{x^2}\,dy\,dx.$$`,
        r`**(c) Integral de dentro:** $e^{x^2}$ é constante em $y$: $\int_0^{\sqrt x}y\,dy=\frac{(\sqrt x)^2}2=\frac x2$. Sobra $\int_0^4\frac x2e^{x^2}dx$.`,
        r`**Agora sim tem primitiva:** com $u=x^2$, $du=2x\,dx$, temos $\int\frac x2e^{x^2}dx=\frac14e^{x^2}$. De $0$ a $4$: $I=\frac14\left(e^{16}-1\right)$.`,
      ],
      r`(a) $D=\{0\le y\le2,\ y^2\le x\le4\}$; (b) $I=\displaystyle\int_0^4\int_0^{\sqrt x}ye^{x^2}\,dy\,dx$; (c) $I=\dfrac{e^{16}-1}{4}$.`,
      { solutionPlot: region2023_2_q1 },
    ),
    q(
      "Questão 2",
      r`Esboce a região da integração e mude a ordem de integração para calcular a integral: $$\int_0^1\int_{\sqrt y}^1\sen(x^3)\,dx\,dy.$$`,
      [
        r`**O problema:** $\int\sen(x^3)\,dx$ não tem primitiva elementar. Precisamos trocar a ordem.`,
        r`**A região.** $0\le y\le1$ e $\sqrt y\le x\le1$. A curva $x=\sqrt y$ é $y=x^2$. Então é a região **abaixo** da parábola $y=x^2$, acima do eixo $x$, com $0\le x\le1$ (veja o esboço).`,
        r`**Nova ordem:** $x$ de $0$ a $1$ e, para cada $x$, $y$ de $0$ a $x^2$: $\displaystyle\int_0^1\int_0^{x^2}\sen(x^3)\,dy\,dx$.`,
        r`**Integral de dentro:** $\sen(x^3)$ não depende de $y$, então dá $x^2\sen(x^3)$. Apareceu o $x^2$ que faltava!`,
        r`**Substituição $u=x^3$**, $du=3x^2dx$: $\int_0^1x^2\sen(x^3)\,dx=\frac13[-\cos u]_0^1=\frac{1-\cos1}3\approx0{,}153$.`,
      ],
      r`$\dfrac{1-\cos 1}{3}$`,
      { solutionPlot: region2023_2_q2 },
    ),
    q(
      "Questão 4",
      r`Calcule o fluxo do campo vetorial $$\vec F(x,y,z)=\left(-\frac{y}{x^2+y^2+z^2},\ \frac{x}{x^2+y^2+z^2},\ 2z\right)$$ através da superfície $S$ definida como o elipsoide $\frac{x^2}4+\frac{y^2}9+\frac{z^2}4=1$ com normal apontando para fora.`,
      [
        r`**Separe o campo.** $\vec F=\vec H+(0,0,2z)$, com $\vec H=\frac{(-y,\,x,\,0)}{\rho^2}$ ($\rho^2=x^2+y^2+z^2$). O $\vec H$ explode na origem, que está **dentro** do elipsoide: cuidado com Gauss nele.`,
        r`**Divergente de $\vec H$ fora da origem:** $\frac{\partial}{\partial x}\left(\frac{-y}{\rho^2}\right)=\frac{2xy}{\rho^4}$ e $\frac{\partial}{\partial y}\left(\frac{x}{\rho^2}\right)=-\frac{2xy}{\rho^4}$. Soma: $0$.`,
        r`**Isolando a origem.** Tire uma bolinha $\rho<\varepsilon$. Na região entre a bolinha e o elipsoide, $\nabla\cdot\vec H=0$, então pelo Gauss: $\text{fluxo}_{\text{elipsoide}}=\text{fluxo}_{\text{esfera }\varepsilon}$ (as duas com normal para fora).`,
        r`**Na esferinha o fluxo é $0$:** a normal é $\frac{(x,y,z)}\varepsilon$ e $\vec H\cdot(x,y,z)=\frac{-yx+xy}{\rho^2}=0$. O campo só gira em volta do eixo $z$; nunca atravessa uma esfera centrada na origem. Logo o fluxo de $\vec H$ pelo elipsoide também é $0$.`,
        r`**Fluxo de $(0,0,2z)$ por Gauss** (campo suave): divergente $2$, fluxo $=2\cdot\text{Vol}$. O elipsoide tem semieixos $2$, $3$, $2$: $\text{Vol}=\frac43\pi\cdot2\cdot3\cdot2=16\pi$.`,
        r`**Total:** $0+2\cdot16\pi=32\pi$.`,
      ],
      r`$32\pi$`,
    ),
  ],
};

// ---------------------------------------------------------------- 2023.1

export const c3_pf_2023_1: Exam = {
  slug: "pf-2023-1",
  title: "PF",
  semester: "2023.1",
  details: "Cálculo 3, Prova Final",
  questions: [
    q(
      "Questão 1",
      r`Determine o volume da parte do sólido que fica entre as superfícies $x^2+y^2+z^2=2z$ e $x^2+y^2+z^2=4z$ e acima da superfície $z=\sqrt{x^2+y^2}$.`,
      [
        r`**Duas esferas encostadas na origem.** $x^2+y^2+z^2=2z$ é a esfera de raio $1$ e centro $(0,0,1)$; $x^2+y^2+z^2=4z$ é a de raio $2$ e centro $(0,0,2)$. A menor fica dentro da maior, e as duas tocam a origem.`,
        r`**Esféricas simplificam tudo.** Com $\rho^2=x^2+y^2+z^2$ e $z=\rho\cos\phi$: a primeira vira $\rho=2\cos\phi$ e a segunda $\rho=4\cos\phi$. O cone $z=\sqrt{x^2+y^2}$ é $\phi=\frac\pi4$, e "acima do cone" é $0\le\phi\le\frac\pi4$.`,
        r`**Limites:** $2\cos\phi\le\rho\le4\cos\phi$, $0\le\phi\le\frac\pi4$, $0\le\theta\le2\pi$.`,
        r`**Integral em $\rho$:** $\int_{2\cos\phi}^{4\cos\phi}\rho^2d\rho=\frac{64-8}3\cos^3\phi=\frac{56}3\cos^3\phi$.`,
        r`**Em $\phi$** (com o $\sin\phi$ do jacobiano): $\int_0^{\pi/4}\frac{56}3\cos^3\phi\sin\phi\,d\phi=\frac{56}3\left[-\frac{\cos^4\phi}4\right]_0^{\pi/4}=\frac{56}3\cdot\frac14\left(1-\frac14\right)=\frac72$. (Usamos $\cos^4\frac\pi4=\left(\frac{\sqrt2}2\right)^4=\frac14$.)`,
        r`**Em $\theta$:** $2\pi\cdot\frac72=7\pi\approx22$.`,
      ],
      r`$7\pi$`,
    ),
    q(
      "Questão 2",
      r`Seja $C$ a curva contida no plano cartesiano $yz$ cujos pontos satisfazem $y^2-8y+z^2=-12$. Encontre a área da superfície de revolução $S$ obtida girando a curva $C$ em torno do eixo $z$.`,
      [
        r`**Completando o quadrado:** $y^2-8y+16+z^2=4$, ou seja, $(y-4)^2+z^2=4$. É um círculo de raio $2$ com centro em $y=4$, $z=0$. Ele não encosta no eixo $z$ (fica entre $y=2$ e $y=6$).`,
        r`**Girando em volta do eixo $z$:** um círculo girando em volta de um eixo que não o corta gera um **toro** (uma "boia"), com raio maior $4$ e raio menor $2$.`,
        r`**Parametrização.** O círculo é $y=4+2\cos t$, $z=2\sin t$. Girando: $\varphi(t,\theta)=\left((4+2\cos t)\cos\theta,\ (4+2\cos t)\sin\theta,\ 2\sin t\right)$, $t,\theta\in[0,2\pi]$.`,
        r`**Elemento de área.** Numa superfície de revolução, $dS=(\text{distância ao eixo})\cdot(\text{comprimento do pedacinho da curva})\,dt\,d\theta$. A distância ao eixo é $4+2\cos t$ e o círculo tem velocidade $|(-2\sin t,2\cos t)|=2$. Então $dS=2(4+2\cos t)\,dt\,d\theta$.`,
        r`**Área:** $\displaystyle\int_0^{2\pi}\int_0^{2\pi}2(4+2\cos t)\,dt\,d\theta=2\pi\cdot2\cdot8\pi=32\pi^2\approx316$. (O $\cos t$ integra a $0$.)`,
        r`**Conferindo com Pappus:** área = comprimento da curva $\times$ distância que o centro percorre $=(2\pi\cdot2)\cdot(2\pi\cdot4)=32\pi^2$ ✓.`,
      ],
      r`$32\pi^2$`,
    ),
    q(
      "Questão 3",
      r`Seja $S$ o pedaço da esfera $x^2+y^2+z^2=R^2$ localizado acima do plano $z=-\frac{\sqrt2}2R$ e embaixo do plano $z=\frac{\sqrt3}2R$, onde $R>0$ é uma constante. Utilizando a definição da integral de superfície de função vetorial, calcule o fluxo $I$ do campo $\vec F=\left(\frac{xz}{x^2+y^2},\ \frac{yz}{x^2+y^2},\ z\right)$ através da $S$ na direção de seu vetor normal $\vec n$ orientado para fora da esfera.`,
      [
        r`**Parametrização esférica:** $\varphi(\phi,\theta)=R(\sin\phi\cos\theta,\ \sin\phi\sin\theta,\ \cos\phi)$, com $\vec N=\varphi_\phi\times\varphi_\theta=R^2\sin\phi\,(\sin\phi\cos\theta,\ \sin\phi\sin\theta,\ \cos\phi)$, que aponta para fora.`,
        r`**Limites em $\phi$.** $z=R\cos\phi$. $z=\frac{\sqrt3}2R\Rightarrow\phi=\frac\pi6$ e $z=-\frac{\sqrt2}2R\Rightarrow\phi=\frac{3\pi}4$. Entre os planos: $\frac\pi6\le\phi\le\frac{3\pi}4$. (O campo não está definido no eixo $z$, mas essa faixa não toca o eixo.)`,
        r`**Produto escalar simplifica muito.** $\vec F\cdot(x,y,z)=\frac{x^2z+y^2z}{x^2+y^2}+z^2=z+z^2$. Como $\vec N=R\sin\phi\,(x,y,z)$: $\vec F\cdot\vec N=R\sin\phi\,(z+z^2)=R\sin\phi\left(R\cos\phi+R^2\cos^2\phi\right)$.`,
        r`**Integral:** $I=2\pi\displaystyle\int_{\pi/6}^{3\pi/4}\left(R^2\cos\phi\sin\phi+R^3\cos^2\phi\sin\phi\right)d\phi$.`,
        r`**1ª parte:** $\int\cos\phi\sin\phi\,d\phi=\left[\frac{\sin^2\phi}2\right]_{\pi/6}^{3\pi/4}=\frac12\left(\frac12-\frac14\right)=\frac18$.`,
        r`**2ª parte:** $\int\cos^2\phi\sin\phi\,d\phi=\left[-\frac{\cos^3\phi}3\right]_{\pi/6}^{3\pi/4}=\frac13\left(\frac{3\sqrt3}8+\frac{\sqrt2}4\right)=\frac{3\sqrt3+2\sqrt2}{24}$. (Usamos $\cos^3\frac\pi6=\frac{3\sqrt3}8$ e $\cos^3\frac{3\pi}4=-\frac{\sqrt2}4$.)`,
        r`**Resultado:** $I=2\pi\left(\frac{R^2}8+R^3\frac{3\sqrt3+2\sqrt2}{24}\right)=\frac{\pi R^2}4+\frac{\pi R^3\left(3\sqrt3+2\sqrt2\right)}{12}$.`,
      ],
      r`$I=\dfrac{\pi R^2}{4}+\dfrac{\pi R^3\left(3\sqrt3+2\sqrt2\right)}{12}$`,
    ),
    q(
      "Questão 4",
      r`Utilize o Teorema de Stokes para calcular $\int_C\vec F\cdot d\vec r$ onde $\vec F(x,y,z)=\left(4x+y,\ \sen(y),\ x^2z-y\right)$ e $C$ é a curva obtida pela intersecção do plano $x+z=1$ com a esfera $x^2+y^2+(z-1)^2=1$. Oriente a curva de forma que sua projeção no plano cartesiano $xy$ esteja orientada no sentido anti-horário.`,
      [
        r`**Rotacional.** $\nabla\times\vec F=\left(\frac{\partial F_3}{\partial y}-\frac{\partial F_2}{\partial z},\ \frac{\partial F_1}{\partial z}-\frac{\partial F_3}{\partial x},\ \frac{\partial F_2}{\partial x}-\frac{\partial F_1}{\partial y}\right)=(-1-0,\ 0-2xz,\ 0-1)=(-1,\ -2xz,\ -1)$.`,
        r`**Projeção da curva.** No plano, $z-1=-x$. Na esfera: $x^2+y^2+x^2=1$, isto é, $2x^2+y^2=1$: uma elipse de semieixos $\frac1{\sqrt2}$ (em $x$) e $1$ (em $y$).`,
        r`**Superfície de Stokes:** o pedaço do plano dentro da esfera, $z=1-x$ sobre a elipse. Projeção anti-horária $\Rightarrow$ normal **para cima**: $\vec N=(-z_x,-z_y,1)=(1,0,1)$.`,
        r`**Produto escalar:** $(\nabla\times\vec F)\cdot\vec N=-1+0-1=-2$. O termo $-2xz$ some porque $N_y=0$.`,
        r`**Stokes:** $\int_C\vec F\cdot d\vec r=\iint_{\text{elipse}}(-2)\,dA=-2\cdot\pi\cdot\frac1{\sqrt2}\cdot1=-\sqrt2\,\pi\approx-4{,}44$.`,
      ],
      r`$-\sqrt2\,\pi$`,
    ),
  ],
};
