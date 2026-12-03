import type { Plot } from "@/content/aulas/types";

import type { Exam, ExamQuestion } from "./types";

/**
 * P1 de 2025.1 de Física III da UFRJ (questão discursiva D1 e as de múltipla
 * escolha ME1 a ME6). Os enunciados são os da prova; as resoluções são nossas.
 * As figuras foram redesenhadas a partir da prova. Ainda sem o PDF oficial.
 */
const r = String.raw;

const q = (
  label: string,
  statement: string,
  steps: string[],
  answer: string,
  extra: Partial<ExamQuestion> = {},
): ExamQuestion => ({ label, statement, steps, answer, ...extra });

const between = (from: number, to: number, f: (x: number) => number) => (x: number) =>
  x >= from && x <= to ? f(x) : NaN;

const nothing = () => NaN;

/** metade de cima (sign = 1) ou de baixo (sign = −1) de um círculo, como função */
const half = (radius: number, sign: 1 | -1) => (x: number) =>
  Math.abs(x) <= radius ? sign * Math.sqrt(radius * radius - x * x) : NaN;

const circle = (cx: number, cy: number, rx: number, ry = rx) => (t: number): [number, number] => [
  cx + rx * Math.cos(t),
  cy + ry * Math.sin(t),
];

const segment =
  (x1: number, y1: number, x2: number, y2: number) =>
  (t: number): [number, number] => [x1 + (x2 - x1) * t, y1 + (y2 - y1) * t];

// D1: E em unidades de q/(4πε0a²), com r em unidades de a (já com ρ0/q = 1/2πa³).
const eD1 = (x: number) => (x < 1 ? 1 / (x * x) : x <= 5 ? 1 : 25 / (x * x));

// ME1: Ez em unidades de Q/(4πε0R²), com z em unidades de R.
const ezRing = (z: number) => z / (z * z + 1) ** 1.5;

const D1_R = 6.6;

export const f3_p1_2025_1: Exam = {
  slug: "p1-2025-1",
  title: "P1",
  semester: "2025.1",
  details: "Física 3, Primeira Prova (D1 e ME1 a ME6)",
  questions: [
    q(
      "Questão D1",
      r`A figura a seguir mostra uma projeção plana de um sistema constituído por uma camada esférica não condutora, de raios interno $a$ e externo $5a$, e uma partícula de carga $q$, concêntrica com a camada. Essa camada possui uma densidade volumar dada por $\rho(r)=\rho_0\left(\dfrac ar\right)$, onde $r$ é a distância de um ponto ao centro da camada e $\rho_0=\text{const}$.

1. Na mesma figura, apresentamos, tracejadas, duas superfícies esféricas imaginárias, concêntricas com a partícula: (1) $S_1$, com raio $r$ tal que $a<r<5a$, e (2) $S_2$, com raio $r$ tal que $r>5a$. Considerando tais superfícies, mostre que as cargas totais nos seus interiores são, respectivamente: $Q_1=q+2\pi\rho_0a\left(r^2-a^2\right)$ e $Q_2=q+48\pi\rho_0a^3$.

2. Usando a lei de Gauss, determine o campo elétrico $E$ nas seguintes três regiões: (I) $0<r<a$, (II) $a<r<5a$, (III) $5a<r<\infty$.

3. Determine a diferença de potencial $V(5a)-V(a)$ entre as superfícies delimitadoras da camada esférica.

4. Deduza qual deve ser a razão $\dfrac{\rho_0}{q}$ para que o módulo do campo elétrico seja constante no interior da camada ($a<r<5a$).

5. Considerando satisfeita a condição do item anterior sobre a razão $\rho_0/q$, faça um esboço detalhado e cuidadoso de $E_r\times r$, no intervalo $0<r<8a$, destacando os detalhes importantes da função (valores em $r=a$, $5a$, $8a$, concavidades, divergências, etc). Suponha aqui que $q>0$ e $\rho_0>0$.`,
      [
        r`**1) Carga em $S_1$.** Dentro de $S_1$ estão a partícula e a parte da camada entre $a$ e $r$. Em cascas finas, $dV=4\pi r'^2dr'$: $Q_1=q+\displaystyle\int_a^r\rho_0\dfrac{a}{r'}\,4\pi r'^2\,dr'=q+4\pi\rho_0a\int_a^r r'\,dr'=q+4\pi\rho_0a\,\dfrac{r^2-a^2}{2}=q+2\pi\rho_0a\left(r^2-a^2\right)$.`,
        r`**1) Carga em $S_2$.** Agora a camada inteira está dentro: basta pôr $r=5a$. $Q_2=q+2\pi\rho_0a\left(25a^2-a^2\right)=q+48\pi\rho_0a^3$.`,
        r`**2) Simetria e Gauss.** A distribuição só depende de $r$, então $\vec E=E_r(r)\hat r$ e, numa esfera gaussiana de raio $r$, $4\pi r^2E_r=\dfrac{Q_{\text{int}}}{\varepsilon_0}$.`,
        r`(I) $0<r<a$: só a partícula, $E_r=\dfrac{q}{4\pi\varepsilon_0r^2}$. (II) $a<r<5a$: $E_r=\dfrac{q+2\pi\rho_0a\left(r^2-a^2\right)}{4\pi\varepsilon_0r^2}=\dfrac{q-2\pi\rho_0a^3}{4\pi\varepsilon_0r^2}+\dfrac{\rho_0a}{2\varepsilon_0}$. (III) $r>5a$: $E_r=\dfrac{q+48\pi\rho_0a^3}{4\pi\varepsilon_0r^2}$.`,
        r`**3) Diferença de potencial.** $V(5a)-V(a)=-\displaystyle\int_a^{5a}E_r\,dr=-\int_a^{5a}\left[\dfrac{q-2\pi\rho_0a^3}{4\pi\varepsilon_0r^2}+\dfrac{\rho_0a}{2\varepsilon_0}\right]dr$.`,
        r`O primeiro termo dá $\dfrac{q-2\pi\rho_0a^3}{4\pi\varepsilon_0}\left(\dfrac1a-\dfrac1{5a}\right)=\dfrac{q-2\pi\rho_0a^3}{5\pi\varepsilon_0a}$ e o segundo, $\dfrac{\rho_0a}{2\varepsilon_0}\cdot4a=\dfrac{2\rho_0a^2}{\varepsilon_0}$. Somando: $\dfrac{q}{5\pi\varepsilon_0a}-\dfrac{2\rho_0a^2}{5\varepsilon_0}+\dfrac{2\rho_0a^2}{\varepsilon_0}=\dfrac{q}{5\pi\varepsilon_0a}+\dfrac{8\rho_0a^2}{5\varepsilon_0}$.`,
        r`Logo $V(5a)-V(a)=-\dfrac{q}{5\pi\varepsilon_0a}-\dfrac{8\rho_0a^2}{5\varepsilon_0}$. (Com $q$ e $\rho_0$ positivos, o potencial cai de dentro para fora, no sentido do campo.)`,
        r`**4) Campo constante.** Pelo item 2, na camada $E_r=\dfrac{q-2\pi\rho_0a^3}{4\pi\varepsilon_0r^2}+\dfrac{\rho_0a}{2\varepsilon_0}$. Ele só não depende de $r$ se o termo em $1/r^2$ sumir: $q=2\pi\rho_0a^3$, ou seja, $\dfrac{\rho_0}{q}=\dfrac{1}{2\pi a^3}$. Aí $E_r=\dfrac{\rho_0a}{2\varepsilon_0}=\dfrac{q}{4\pi\varepsilon_0a^2}$.`,
        r`**5) Valores** (chamando $E_a=\dfrac{q}{4\pi\varepsilon_0a^2}$). Com $\rho_0=\dfrac{q}{2\pi a^3}$, a carga total vira $q+48\pi a^3\dfrac{q}{2\pi a^3}=25q$. Então: perto de $0$, $E_r\to+\infty$; em $r=a$, $E_r=E_a$; em $a<r<5a$, constante $E_a$; em $r=5a$, $E_r=\dfrac{25q}{4\pi\varepsilon_0\cdot25a^2}=E_a$; em $r=8a$, $E_r=\dfrac{25}{64}E_a\approx0{,}39\,E_a$.`,
        r`**5) Forma.** De $0$ a $a$: desce como $1/r^2$, com concavidade para cima, divergindo em $r=0$. De $a$ a $5a$: patamar horizontal (o campo é contínuo em $a$ e em $5a$, porque não há carga superficial). De $5a$ a $8a$: volta a cair como $1/r^2$, concavidade para cima, como se toda a carga $25q$ estivesse no centro.`,
      ],
      r`1) $Q_1=q+2\pi\rho_0a(r^2-a^2)$, $Q_2=q+48\pi\rho_0a^3$. 2) $\dfrac{q}{4\pi\varepsilon_0r^2}$; $\dfrac{q+2\pi\rho_0a(r^2-a^2)}{4\pi\varepsilon_0r^2}$; $\dfrac{q+48\pi\rho_0a^3}{4\pi\varepsilon_0r^2}$. 3) $V(5a)-V(a)=-\dfrac{q}{5\pi\varepsilon_0a}-\dfrac{8\rho_0a^2}{5\varepsilon_0}$. 4) $\dfrac{\rho_0}{q}=\dfrac{1}{2\pi a^3}$. 5) $1/r^2$ divergindo em $0$, patamar $E_a=\dfrac{q}{4\pi\varepsilon_0a^2}$ entre $a$ e $5a$, depois $\dfrac{25q}{4\pi\varepsilon_0r^2}$, chegando a $\tfrac{25}{64}E_a$ em $8a$.`,
      {
        statementPlot: {
          alt: "Corte da camada esférica: círculo interno de raio a com a partícula q no centro e círculo externo de raio 5a. Tracejadas: a superfície S1, com raio entre a e 5a, e a superfície S2, com raio maior que 5a.",
          caption: "Camada entre a e 5a, partícula q no centro e as gaussianas tracejadas S₁ e S₂",
          x: [-D1_R * 1.5, D1_R * 1.5],
          y: [-D1_R, D1_R],
          curves: [
            { f: half(3, 1), label: "S₁ cima", color: 3, dashed: true },
            { f: half(3, -1), label: "S₁ baixo", color: 3, dashed: true },
            { f: half(5.8, 1), label: "S₂ cima", color: 2, dashed: true },
            { f: half(5.8, -1), label: "S₂ baixo", color: 2, dashed: true },
          ],
          paths: [
            { at: circle(0, 0, 1), t: [0, 2 * Math.PI], color: 1 },
            { at: circle(0, 0, 5), t: [0, 2 * Math.PI], color: 1 },
          ],
          points: [
            { x: 0, y: 0, label: "q" },
            { x: 0.7, y: -0.7, label: "a" },
            { x: 3.54, y: 3.54, label: "5a" },
            { x: -3, y: 0, label: "S₁" },
            { x: 0, y: -5.8, label: "S₂" },
          ],
          hideLegend: true,
        },
        solutionPlot: {
          alt: "Gráfico de E contra r de 0 a 8a: desce como 1/r² vindo do infinito até o valor 1 em r = a, fica constante em 1 até r = 5a e depois cai como 1/r² até cerca de 0,39 em r = 8a.",
          caption: "Eᵣ(r) em unidades de q/(4πε₀a²), com r em unidades de a",
          x: [0, 8.3],
          y: [-0.2, 3.2],
          curves: [{ f: between(0.55, 8, eD1), label: "Eᵣ", color: 1 }],
          points: [
            { x: 1, y: 1, label: "a" },
            { x: 5, y: 1, label: "5a" },
            { x: 8, y: eD1(8), label: "8a" },
          ],
          guides: [{ x: 1 }, { x: 5 }],
        },
      },
    ),
    q(
      "Questão ME1",
      r`Um anel circular, de raio $R$, uniformemente carregado com carga $Q>0$, repousa sobre o plano $XY$ com seu centro na origem $O$ do sistema de coordenadas (cf. Figura). Considere um ponto $P:(0,0,z)$, situado sobre o eixo $Z$. Qual dos gráficos melhor representa o comportamento da componente $E_z$ do campo elétrico, gerado por esse anel, no ponto $P$, em função de sua coordenada $z$?

(Os gráficos das alternativas não vieram na imagem da prova: aqui, esboce $E_z\times z$.)`,
      [
        r`**Campo no eixo.** Todo elemento $dq$ está à distância $\sqrt{R^2+z^2}$ de $P$. As componentes perpendiculares ao eixo se cancelam aos pares, e a componente $z$ de cada um é $\dfrac{1}{4\pi\varepsilon_0}\dfrac{dq}{R^2+z^2}\cdot\dfrac{z}{\sqrt{R^2+z^2}}$. Somando: $E_z(z)=\dfrac{1}{4\pi\varepsilon_0}\dfrac{Qz}{\left(R^2+z^2\right)^{3/2}}$.`,
        r`**Características.** $E_z(0)=0$ (no centro, tudo se cancela). A função é **ímpar**: positiva para $z>0$ (o campo aponta para longe do anel) e negativa para $z<0$.`,
        r`**Máximo.** $\dfrac{dE_z}{dz}=0$ quando $R^2+z^2-3z^2=0$, ou seja, $z=\pm\dfrac{R}{\sqrt2}$. Ali $|E_z|=\dfrac{2Q}{3\sqrt3\cdot4\pi\varepsilon_0R^2}\approx0{,}38\,\dfrac{Q}{4\pi\varepsilon_0R^2}$.`,
        r`**Longe.** Para $|z|\gg R$, $E_z\approx\dfrac{Q}{4\pi\varepsilon_0z^2}$ com o sinal de $z$: o anel parece uma carga pontual, e o campo vai a zero.`,
        r`O gráfico certo é o de uma curva ímpar que passa pela origem, sobe até um pico em $z=R/\sqrt2$, desce até zero para $z\to+\infty$ e é o espelho (com sinal trocado) para $z<0$.`,
      ],
      r`$E_z=\dfrac{Qz}{4\pi\varepsilon_0(R^2+z^2)^{3/2}}$: ímpar, nula em $z=0$, com extremos em $z=\pm R/\sqrt2$ e indo a zero como $1/z^2$ longe do anel.`,
      {
        statementPlot: {
          alt: "Anel de raio R visto de lado, centrado na origem O; o eixo z sai horizontal pelo centro do anel e o ponto P (0, 0, z) está sobre esse eixo.",
          caption: "Anel de raio R e o ponto P sobre o eixo z",
          x: [-2.4, 4.4],
          y: [-1.5, 1.5],
          curves: [{ f: (x) => (x >= -2.2 ? 0 : NaN), label: "eixo z", color: 3 }],
          paths: [{ at: circle(0, 0, 0.3, 1), t: [0, 2 * Math.PI], color: 1 }],
          points: [
            { x: 0, y: 0, label: "O" },
            { x: 0, y: 1, label: "R" },
            { x: 2.8, y: 0, label: "P: (0,0,z)" },
            { x: 4.2, y: 0, label: "z" },
          ],
          hideLegend: true,
        },
        solutionPlot: {
          alt: "Gráfico de Ez contra z: curva ímpar, zero na origem, máximo de cerca de 0,38 em z = 0,71R, mínimo de −0,38 em z = −0,71R, e tendendo a zero nos dois lados.",
          caption: "E_z(z) em unidades de Q/(4πε₀R²), com z em unidades de R",
          x: [-5, 5],
          y: [-0.5, 0.5],
          curves: [{ f: ezRing, label: "E_z", color: 1 }],
          points: [
            { x: Math.SQRT1_2, y: ezRing(Math.SQRT1_2), label: "R/√2" },
            { x: -Math.SQRT1_2, y: ezRing(-Math.SQRT1_2), label: "−R/√2" },
          ],
        },
      },
    ),
    q(
      "Questão ME2",
      r`A figura abaixo representa as linhas de campo elétrico geradas por um sistema formado por duas partículas de cargas elétricas $q_1$ e $q_2$.

Sobre esse sistema, são realizadas as seguintes afirmativas:

(I) A carga $q_1$ é negativa e a carga $q_2$ é positiva;

(II) O módulo da carga $q_1$ é maior que o módulo da carga $q_2$;

(III) Esse sistema representa as linhas de campo de um dipolo elétrico.

Qual(is) de tais afirmativas é(são) verdadeira(s)?`,
      [
        r`**(I) Verdadeira.** As setas mostram as linhas **chegando** em $q_1$ e **saindo** de $q_2$ (as que nascem em $q_2$ dão a volta e terminam em $q_1$). Linhas saem de carga positiva e chegam em negativa: $q_1<0$ e $q_2>0$.`,
        r`**(II) Verdadeira.** O número de linhas é proporcional ao módulo da carga. Em $q_1$ chegam muito mais linhas: as que vêm de $q_2$ e ainda várias que vêm do infinito. Logo $|q_1|>|q_2|$.`,
        r`**(III) Falsa.** Um dipolo tem cargas **opostas e de mesmo módulo**, e aí todas as linhas que saem da positiva chegam na negativa, sem linhas vindas do infinito. Aqui $|q_1|\neq|q_2|$.`,
      ],
      r`(E) Somente a I e a II.`,
      {
        statementPlot: {
          alt: "Duas cargas no eixo horizontal: q1 à esquerda, com muitas linhas chegando nela, e q2 à direita. Algumas linhas saem de q2, fazem um arco por cima ou por baixo e terminam em q1; as outras vêm de longe (de cima, de baixo e da esquerda) e também terminam em q1.",
          caption: "Figura redesenhada: todas as linhas terminam em q₁; as que nascem em q₂ fazem um arco até q₁",
          x: [-3.6, 3.6],
          y: [-2.4, 2.4],
          curves: [{ f: nothing, label: "linhas", color: 1 }],
          paths: [
            { at: (t) => [-1 + 2.6 * t, 1.1 * Math.sin(Math.PI * t)], t: [0, 1], color: 1 },
            { at: (t) => [-1 + 2.6 * t, -1.1 * Math.sin(Math.PI * t)], t: [0, 1], color: 1 },
            { at: (t) => [-1 + 2.6 * t, 0.5 * Math.sin(Math.PI * t)], t: [0, 1], color: 1 },
            { at: (t) => [-1 + 2.6 * t, -0.5 * Math.sin(Math.PI * t)], t: [0, 1], color: 1 },
            { at: segment(-1, 0, -3.4, 0), t: [0, 1], color: 1 },
            { at: segment(-1, 0, -2.9, 1.9), t: [0, 1], color: 1 },
            { at: segment(-1, 0, -2.9, -1.9), t: [0, 1], color: 1 },
            { at: segment(-1, 0, -1.3, 2.3), t: [0, 1], color: 1 },
            { at: segment(-1, 0, -1.3, -2.3), t: [0, 1], color: 1 },
            { at: segment(-1, 0, 0, 2.3), t: [0, 1], color: 1 },
            { at: segment(-1, 0, 0, -2.3), t: [0, 1], color: 1 },
          ],
          points: [
            { x: -1, y: 0, label: "q₁" },
            { x: 1.6, y: 0, label: "q₂" },
          ],
          hideLegend: true,
        },
        options: [
          "Nenhuma delas.",
          "Somente a I.",
          "Somente a II.",
          "Somente a III.",
          "Somente a I e a II.",
          "Somente a I e a III.",
          "Somente a II e a III.",
          "Todas elas.",
        ],
      },
    ),
    q(
      "Questão ME3",
      r`Um fio retilíneo infinito se encontra ao longo do eixo $Z$ e possui densidade linear de carga estacionária, mas não uniforme, dada por $\lambda(z)=\lambda_0\cos\left[\dfrac{\pi z}{2a}\right]$, na qual $\lambda_0$ e $a$ são constantes. Considere uma superfície gaussiana esférica, de raio $a$, centrada no ponto $O$ do fio, em que $z=0$, de maneira que tal fio intercepte dois polos opostos da gaussiana (em $z=a$ e $z=-a$) (cf. figura). Determine o fluxo do campo elétrico gerado por todo o fio através da superfície gaussiana.`,
      [
        r`**Lei de Gauss.** O fluxo só depende da carga **dentro** da esfera, mesmo que o fio continue para fora e que o campo não tenha simetria nenhuma: $\Phi=\dfrac{Q_{\text{int}}}{\varepsilon_0}$.`,
        r`**Carga dentro.** É o trecho do fio entre $z=-a$ e $z=a$: $Q_{\text{int}}=\displaystyle\int_{-a}^{a}\lambda_0\cos\dfrac{\pi z}{2a}\,dz=\lambda_0\dfrac{2a}{\pi}\left[\sin\dfrac{\pi z}{2a}\right]_{-a}^{a}=\lambda_0\dfrac{2a}{\pi}\,(1+1)=\dfrac{4\lambda_0a}{\pi}$.`,
        r`**Fluxo.** $\Phi=\dfrac{4\lambda_0a}{\pi\varepsilon_0}$.`,
      ],
      r`(B) $\Phi=\dfrac{4\lambda_0a}{\pi\varepsilon_0}$`,
      {
        statementPlot: {
          alt: "Esfera de raio a centrada no ponto O, atravessada por um fio vertical ao longo do eixo z, que entra no polo de baixo (z = −a) e sai pelo de cima (z = a).",
          caption: "Gaussiana esférica de raio a atravessada pelo fio no eixo z",
          x: [-2.25, 2.25],
          y: [-1.5, 1.5],
          curves: [{ f: nothing, label: "fio", color: 1 }],
          paths: [
            { at: circle(0, 0, 1), t: [0, 2 * Math.PI], color: 1 },
            { at: circle(0, 0, 1, 0.25), t: [Math.PI, 2 * Math.PI], color: 1 },
            { at: segment(0, -1.45, 0, 1.45), t: [0, 1], color: 2 },
          ],
          points: [
            { x: 0, y: 0, label: "O" },
            { x: 0, y: 1, label: "a" },
            { x: 0, y: -1, label: "−a" },
            { x: 0, y: 1.45, label: "z" },
          ],
          hideLegend: true,
        },
        options: [
          r`$\dfrac{\lambda_0a}{\varepsilon_0}$`,
          r`$\dfrac{4\lambda_0a}{\pi\varepsilon_0}$`,
          r`$\dfrac{2\lambda_0a}{\pi\varepsilon_0}$`,
          r`$0$`,
          r`$\dfrac{2\lambda_0a}{\varepsilon_0}$`,
          r`$\dfrac{\lambda_0a}{\pi\varepsilon_0}$`,
        ],
      },
    ),
    q(
      "Questão ME4",
      r`Uma partícula de massa $m$ e carga $q$ encontra-se em uma região sob a ação somente de um campo elétrico cujo potencial eletrostático é descrito por $V(x,y,z)=V_0e^{-y^2/c^2}$, onde $V_0$ e $c$ são constantes positivas. Nesse caso, a sua aceleração em um ponto $P:(x=0,\ y=d,\ z=2d)$ será:`,
      [
        r`**Campo.** $\vec E=-\nabla V$. Como $V$ só depende de $y$, sobra $E_y=-\dfrac{\partial V}{\partial y}=-V_0e^{-y^2/c^2}\cdot\left(-\dfrac{2y}{c^2}\right)=\dfrac{2V_0y}{c^2}e^{-y^2/c^2}$, e $E_x=E_z=0$.`,
        r`**Aceleração.** $\vec a=\dfrac{q\vec E}{m}$. Em $P$, com $y=d$ (os valores de $x$ e $z$ não importam): $\vec a=\dfrac{2qV_0d}{mc^2}e^{-d^2/c^2}\,\hat y$.`,
      ],
      r`(D) $\vec a=\left(\dfrac{2qV_0d}{mc^2}\right)e^{-d^2/c^2}\hat y$`,
      {
        options: [
          r`$\left(\dfrac{qV_0d}{mc^2}\right)e^{-d^2/c^2}\hat z$`,
          r`$-\left(\dfrac{qV_0}{md}\right)e^{-d^2/c^2}\hat x$`,
          r`$-\left(\dfrac{2qV_0d}{mc^2}\right)e^{-d^2/c^2}\hat y$`,
          r`$\left(\dfrac{2qV_0d}{mc^2}\right)e^{-d^2/c^2}\hat y$`,
          r`$-\left(\dfrac{qV_0d}{mc^2}\right)e^{-d^2/c^2}\hat z$`,
        ],
      },
    ),
    q(
      "Questão ME5",
      r`Considere as seguintes três afirmativas sobre o potencial eletrostático (coulombiano):

(I) Ele é o gradiente do campo elétrico;

(II) Ele satisfaz um princípio de superposição;

(III) A diferença de potencial entre quaisquer dois pontos sempre pode ser feita positiva.

Qual(is) de tais afirmativas é(são) verdadeira(s)?`,
      [
        r`**(I) Falsa.** É o contrário: o **campo** é (menos) o gradiente do potencial, $\vec E=-\nabla V$. O potencial é um escalar; não faz sentido ele ser o gradiente de um vetor.`,
        r`**(II) Verdadeira.** O potencial de várias cargas é a soma dos potenciais de cada uma, $V=\sum_i\dfrac{q_i}{4\pi\varepsilon_0r_i}$, porque o campo obedece à superposição e $V$ é uma integral linear dele.`,
        r`**(III) Falsa.** A diferença $V(B)-V(A)$ é fixada pelo campo, $-\int_A^B\vec E\cdot d\vec\ell$: não depende da escolha do zero do potencial, então não dá para "fazê-la" positiva. E se os dois pontos estiverem na mesma equipotencial, a diferença é zero, qualquer que seja a ordem.`,
      ],
      r`(C) Somente a II.`,
      {
        options: [
          "Nenhuma delas.",
          "Somente a I.",
          "Somente a II.",
          "Somente a III.",
          "Somente a I e a II.",
          "Somente a I e a III.",
          "Somente a II e a III.",
          "Todas elas.",
        ],
      },
    ),
    q(
      "Questão ME6",
      r`Uma superfície imaginária no espaço (não fechada) é definida pelo hemisfério de uma esfera de raio $a$, com a base não incluída. Um anel circular fino, de raio $b$ (com $b<a$), encontra-se na base dessa superfície e é concêntrico com o hemisfério (cf. Figura). Se o anel circular possui uma densidade linear de carga $\lambda$ constante (estacionária e uniforme), determine o módulo do fluxo do campo elétrico gerado pelo anel através da superfície imaginária.`,
      [
        r`**Feche a superfície.** Junte ao hemisfério de cima o de baixo (o espelho dele): forma uma esfera inteira de raio $a$, que envolve todo o anel (pois $b<a$). Pela lei de Gauss, o fluxo pela esfera é $\dfrac{Q}{\varepsilon_0}=\dfrac{2\pi b\lambda}{\varepsilon_0}$.`,
        r`**Simetria.** O anel está no plano da base, então o campo dele é simétrico em relação a esse plano: o que atravessa o hemisfério de cima é igual ao que atravessa o de baixo.`,
        r`**Metade.** O fluxo pelo hemisfério é a metade do total: $|\Phi|=\dfrac12\cdot\dfrac{2\pi b\lambda}{\varepsilon_0}=\dfrac{\pi b\lambda}{\varepsilon_0}$. Não depende de $a$, como a lei de Gauss já sugere.`,
      ],
      r`(E) $|\Phi|=\dfrac{\pi b\lambda}{\varepsilon_0}$`,
      {
        statementPlot: {
          alt: "Hemisfério de raio a visto de lado, com a base (não incluída) no plano horizontal; sobre a base, um anel de raio b menor que a, concêntrico.",
          caption: "Hemisfério de raio a (sem a base) e o anel de raio b na base",
          x: [-1.8, 1.8],
          y: [-0.5, 1.9],
          curves: [{ f: nothing, label: "hemisfério", color: 1 }],
          paths: [
            { at: circle(0, 0, 1.2), t: [0, Math.PI], color: 1 },
            { at: circle(0, 0, 1.2, 0.3), t: [0, 2 * Math.PI], color: 3 },
            { at: circle(0, 0, 0.6, 0.15), t: [0, 2 * Math.PI], color: 2 },
          ],
          points: [
            { x: -1.2, y: 0, label: "a" },
            { x: 0.6, y: 0, label: "b" },
          ],
          hideLegend: true,
        },
        options: [
          r`$\dfrac{2\pi b\lambda}{\varepsilon_0}$`,
          r`$\dfrac{\pi a\lambda}{\varepsilon_0}$`,
          r`$\dfrac{2\pi a\lambda}{\varepsilon_0}$`,
          r`$\dfrac{b^2\lambda}{a\varepsilon_0}$`,
          r`$\dfrac{\pi b\lambda}{\varepsilon_0}$`,
        ],
      },
    ),
  ],
};
