import type { Plot } from "@/content/aulas/types";

import type { Exam, ExamQuestion } from "./types";

/**
 * P1 de 2025.2 de Física III da UFRJ. Os enunciados são os da prova; as
 * resoluções são nossas. As questões ME1, ME3 e ME6 da prova repetem as
 * questões 1, 3 e 6, então aparecem uma vez só. Ainda sem o PDF oficial.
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

/** círculo de centro (cx, cy) e raio r, como caminho */
const circle = (cx: number, cy: number, radius: number) => (t: number): [number, number] => [
  cx + radius * Math.cos(t),
  cy + radius * Math.sin(t),
];

// Questão 2: esboços de trajetória, todos saindo da origem.
const TRAJ_X: [number, number] = [-2.85, 2.85];
const TRAJ_Y: [number, number] = [-2.6, 1.2];

// Questão D1: V(z) em unidades de kQ/a, com z em unidades de a.
const vRings = (z: number) => 1 / Math.sqrt(z * z + 1) - 1 / Math.sqrt((z - 2) ** 2 + 1);

// Questão D2: |E| em unidades de ρ0R/ε0, com r em unidades de R.
const eShell = (x: number) =>
  x < 1 ? 0 : x <= 2 ? (x ** 6 - 1) / (6 * x * x) : 21 / (2 * x * x);

export const f3_p1_2025_2: Exam = {
  slug: "p1-2025-2",
  title: "P1",
  semester: "2025.2",
  details: "Física 3, Primeira Prova",
  questions: [
    q(
      r`Considere um triângulo equilátero de lado $a$. Em dois de seus vértices, há partículas de carga $Q>0$ e $-Q$. Adote que o potencial eletrostático gerado por tais partículas é nulo no infinito.

O trabalho $W_e$ realizado pela força eletrostática devida a tais partículas, para trazer uma partícula de carga $Q_0$ de uma distância infinitamente afastada das duas primeiras partículas até o vértice desocupado do triângulo, e a energia potencial eletrostática $U_e$, associada à configuração formada pelo conjunto das três partículas, são, respectivamente:`,
      [
        r`**Potencial no vértice vazio.** Ele fica à mesma distância $a$ das duas cargas: $V=\dfrac{1}{4\pi\varepsilon_0}\left(\dfrac{Q}{a}+\dfrac{-Q}{a}\right)=0$.`,
        r`**Trabalho da força elétrica.** $W_e=-Q_0\,(V_{\text{final}}-V_\infty)=-Q_0\,(0-0)=0$. A força elétrica até age no caminho, mas o que ela faz de trabalho positivo numa parte ela desfaz na outra.`,
        r`**Energia da configuração.** É a soma sobre os três pares, todos à distância $a$: $U_e=\dfrac{1}{4\pi\varepsilon_0 a}\left[Q(-Q)+QQ_0+(-Q)Q_0\right]$.`,
        r`Os termos com $Q_0$ se cancelam e sobra o par $Q,-Q$: $U_e=-\dfrac{1}{4\pi\varepsilon_0}\dfrac{Q^2}{a}$.`,
      ],
      r`(D) $W_e=0$ e $U_e=-\dfrac{1}{4\pi\varepsilon_0}\dfrac{Q^2}{a}$`,
      {
        options: [
          r`$0$ e $0$`,
          r`$\dfrac{1}{2\pi\varepsilon_0}\dfrac{Q_0Q}{a}$ e $-\dfrac{1}{4\pi\varepsilon_0}\dfrac{Q^2}{a}$`,
          r`$-\dfrac{1}{2\pi\varepsilon_0}\dfrac{Q_0Q}{a}$ e $\dfrac{1}{4\pi\varepsilon_0}\dfrac{Q^2}{a}$`,
          r`$0$ e $-\dfrac{1}{4\pi\varepsilon_0}\dfrac{Q^2}{a}$`,
          r`$\dfrac{1}{4\pi\varepsilon_0}\dfrac{Q_0Q}{a}$ e $-\dfrac{1}{4\pi\varepsilon_0}\dfrac{Q^2+2QQ_0}{a}$`,
          r`$-\dfrac{1}{4\pi\varepsilon_0}\dfrac{Q^2}{a}$ e $0$`,
        ],
      },
    ),
    q(
      r`Considere uma partícula de massa $m$ e carga $q>0$. No instante $t=0$, ela está na origem de um sistema de coordenadas cartesianas e possui velocidade inicial $\vec v_0=-a(\hat x+\hat y)$, onde $a>0$ é uma constante. Nesta região, atua um campo elétrico $\vec E=E_0\hat x$, onde $E_0>0$ é uma constante. A seguir estão cinco esboços de trajetórias numerados de (I) a (V). Qual deles melhor representa a trajetória da partícula para $t>0$?`,
      [
        r`**Força.** O campo é uniforme, então a força é constante: $\vec F=q\vec E=qE_0\hat x$, só na direção $+x$. A aceleração é $\vec a=\dfrac{qE_0}{m}\hat x$.`,
        r`**Movimento em $y$.** Não há força em $y$: $y(t)=-a\,t$. A partícula desce sem parar, com velocidade constante.`,
        r`**Movimento em $x$.** $x(t)=-a\,t+\dfrac{qE_0}{2m}t^2$. No começo ela vai para a esquerda, freia, para em $x$ no instante $t^*=\dfrac{ma}{qE_0}$ e depois volta para a direita, cada vez mais rápido, cruzando o eixo $y$.`,
        r`**Forma.** Eliminando $t=-y/a$: $x=y+\dfrac{qE_0}{2ma^2}\,y^2$. É uma parábola de eixo horizontal, com a "boca" para $+x$ (a direção da força).`,
        r`Isso descarta a reta (I) (haveria força só se ela fosse paralela à velocidade), a curva (II) (que se afasta para a esquerda) e os círculos (IV) e (V), que exigiriam uma força sempre perpendicular à velocidade, como a magnética. Sobra (III): sai da origem para baixo e para a esquerda e se curva para a direita, descendo.`,
      ],
      r`(C) (III): uma parábola que sai para baixo e para a esquerda e se curva para $+x$, o sentido da força.`,
      {
        options: ["(I)", "(II)", "(III)", "(IV)", "(V)"],
        figures: [
          {
            label: "I",
            plot: mini("Reta saindo da origem para baixo e para a esquerda, na direção de v0.", {
              x: TRAJ_X, y: TRAJ_Y, curves: [{ f: nothing, label: "I", color: 1 }],
              paths: [{ at: (t) => [-t, -t], t: [0, 2], color: 1 }],
              points: [{ x: 0, y: 0 }],
            }),
          },
          {
            label: "II",
            plot: mini("Curva saindo da origem para baixo e para a esquerda, que se abre cada vez mais para a esquerda.", {
              x: TRAJ_X, y: TRAJ_Y, curves: [{ f: nothing, label: "II", color: 1 }],
              paths: [{ at: (t) => [-t - 0.45 * t * t, -t], t: [0, 1.4], color: 1 }],
              points: [{ x: 0, y: 0 }],
            }),
          },
          {
            label: "III",
            plot: mini("Parábola saindo da origem para baixo e para a esquerda, que se curva para a direita e cruza o eixo y, sempre descendo.", {
              x: TRAJ_X, y: TRAJ_Y, curves: [{ f: nothing, label: "III", color: 1 }],
              paths: [{ at: (t) => [-t + 0.6 * t * t, -t], t: [0, 2.4], color: 1 }],
              points: [{ x: 0, y: 0 }],
            }),
          },
          {
            label: "IV",
            plot: mini("Círculo que passa pela origem, à esquerda do eixo y.", {
              x: TRAJ_X, y: TRAJ_Y, curves: [{ f: nothing, label: "IV", color: 1 }],
              paths: [{ at: circle(-0.85, -0.85, 1.2), t: [0, 2 * Math.PI], color: 1 }],
              points: [{ x: 0, y: 0 }],
            }),
          },
          {
            label: "V",
            plot: mini("Meio círculo que sai da origem para baixo, dá a volta pela esquerda e sobe.", {
              x: TRAJ_X, y: TRAJ_Y, curves: [{ f: nothing, label: "V", color: 1 }],
              paths: [{ at: circle(-0.85, 0, 0.85), t: [-Math.PI / 2 - 0.05, Math.PI / 2], color: 1 }],
              points: [{ x: 0, y: 0 }],
            }),
          },
        ],
      },
    ),
    q(
      r`Considere as seguintes afirmativas sobre o regime eletrostático:

(I) O campo eletrostático é sempre perpendicular à superfície de um material isolante.

(II) Se o potencial eletrostático é nulo em um ponto do espaço, então o campo elétrico nesse ponto também é nulo.

(III) Duas superfícies equipotenciais associadas a valores distintos do potencial eletrostático podem se intersectar.

De tais afirmações, qual(is) é(são) a(s) verdadeira(s)?`,
      [
        r`**(I) Falsa.** Quem obriga o campo a ser perpendicular à superfície é o **condutor** em equilíbrio: se houvesse componente tangente, as cargas livres se moveriam. Num isolante as cargas não se movem, e o campo na superfície pode ter qualquer direção.`,
        r`**(II) Falsa.** O campo depende de como o potencial **varia**, $\vec E=-\nabla V$, e não do valor dele. Contraexemplo: no ponto médio de um dipolo, $V=\dfrac{kq}{d}-\dfrac{kq}{d}=0$, mas $\vec E\neq\vec 0$ (os dois campos apontam para a carga negativa e se somam).`,
        r`**(III) Falsa.** Num ponto de interseção, o potencial teria dois valores diferentes ao mesmo tempo. Como $V$ é uma função (um único valor em cada ponto), isso é impossível.`,
      ],
      r`(A) Nenhuma delas.`,
      { options: ["Nenhuma delas.", "I", "II", "III", "I e II", "I e III", "II e III", "Todas elas"] },
    ),
    q(
      r`Considere um anel circular, delgado, de raio $R$, centrado na origem e contido no plano cartesiano $XY$. A densidade linear de carga desse anel é dada por $\lambda(\phi)=\lambda_0\cos\phi$, onde $\phi$ é o ângulo azimutal medido a partir do eixo $X$ e $\lambda_0>0$ é uma constante. Seja $P:(0,0,z)$ um ponto sobre o eixo $Z$. Longe do anel, ou seja, para $z\gg R$, a dependência assintótica do módulo do campo eletrostático $E(z)$, gerado por tal anel, com respeito à cota $z$ de $P$ é:`,
      [
        r`**Carga total.** $Q=\displaystyle\int_0^{2\pi}\lambda_0\cos\phi\,R\,d\phi=0$. Sem carga total, o campo não pode cair como $z^{-2}$ (o termo de monopolo some).`,
        r`**Cálculo direto.** O elemento em $(R\cos\phi,R\sin\phi,0)$ fica à distância $\sqrt{R^2+z^2}$ de $P$, e o vetor dele até $P$ é $(-R\cos\phi,-R\sin\phi,z)$. Então $d\vec E=\dfrac{1}{4\pi\varepsilon_0}\dfrac{\lambda_0\cos\phi\,R\,d\phi}{(R^2+z^2)^{3/2}}(-R\cos\phi,-R\sin\phi,z)$.`,
        r`As componentes $y$ e $z$ somem, porque $\displaystyle\int_0^{2\pi}\cos\phi\sin\phi\,d\phi=\int_0^{2\pi}\cos\phi\,d\phi=0$. Sobra $x$, com $\displaystyle\int_0^{2\pi}\cos^2\phi\,d\phi=\pi$: $\vec E=-\dfrac{\lambda_0R^2}{4\varepsilon_0(R^2+z^2)^{3/2}}\hat x$.`,
        r`**Longe do anel.** Para $z\gg R$, $(R^2+z^2)^{3/2}\approx z^3$, então $E\approx\dfrac{\lambda_0R^2}{4\varepsilon_0}\,z^{-3}$. É o campo de um dipolo: metade do anel é positiva, metade negativa, com momento $\vec p=\pi\lambda_0R^2\hat x$.`,
      ],
      r`(B) $E\propto z^{-3}$ (campo de dipolo; o anel tem carga total nula).`,
      { options: [r`$z^{-4}$`, r`$z^{-3}$`, r`$z^{-2}$`, r`$z^{-1}$`, r`uma constante não nula (independente de $z$)`, r`$0$`] },
    ),
    q(
      r`Três partículas com cargas $q$, $q$ e $-2q$ estão localizadas **sobre o eixo cartesiano X**, com abscissas $-a$, $0$ e $a$, respectivamente. Suponha que o **potencial** eletrostático gerado pelas três partículas é igual a zero no infinito. **Considere**, agora, um ponto P do eixo cartesiano Y com ordenada $y>0$. **No limite assintótico** $y\gg a$, qual é a expressão para o potencial eletrostático $V(P)$ devido a essa distribuição de cargas?`,
      [
        r`**Potencial exato.** As cargas em $\pm a$ ficam à distância $\sqrt{y^2+a^2}$ de $P$, e a da origem à distância $y$: $V=\dfrac{1}{4\pi\varepsilon_0}\left[\dfrac{q}{y}+\dfrac{q}{\sqrt{y^2+a^2}}-\dfrac{2q}{\sqrt{y^2+a^2}}\right]=\dfrac{q}{4\pi\varepsilon_0}\left[\dfrac{1}{y}-\dfrac{1}{\sqrt{y^2+a^2}}\right]$.`,
        r`**Expansão.** Para $y\gg a$: $\dfrac{1}{\sqrt{y^2+a^2}}=\dfrac1y\left(1+\dfrac{a^2}{y^2}\right)^{-1/2}\approx\dfrac1y\left(1-\dfrac{a^2}{2y^2}\right)$.`,
        r`Os termos $1/y$ se cancelam e sobra $V(P)\approx\dfrac{q}{4\pi\varepsilon_0}\cdot\dfrac{a^2}{2y^3}=\dfrac{qa^2}{8\pi\varepsilon_0\,y^3}$.`,
        r`**Por que $y^{-3}$?** A carga total é zero (some o termo $1/y$). O momento de dipolo, $p=q(-a)+q\cdot0+(-2q)a=-3qa$, aponta ao longo de $x$, perpendicular à direção de $P$, então o termo $1/y^2$ também some. O primeiro termo que sobra é o de quadrupolo, que cai como $1/y^3$.`,
      ],
      r`$V(P)\approx\dfrac{qa^2}{8\pi\varepsilon_0\,y^3}$`,
    ),
    q(
      r`Um arranjo de cargas elétricas estacionárias é composto por uma esfera maciça de raio $a$, com densidade volumar de carga uniforme $\rho$, e uma casca esférica (bidimensional) de raio $b$, com densidade superficial de carga uniforme $\sigma$, sendo ambos os corpos concêntricos com a origem. Considere que o fluxo do campo elétrico gerado pelo arranjo de cargas através de uma superfície cúbica, de lado $c$, concêntrica com a origem, é nulo. Determine a relação entre $\rho$ e $\sigma$, sob a condição $c>2b>2a$ (a esfera maciça está no interior da casca enquanto o cubo envolve a casca).`,
      [
        r`**Lei de Gauss.** O fluxo por qualquer superfície fechada é $\Phi=\dfrac{Q_{\text{int}}}{\varepsilon_0}$, seja ela uma esfera ou um cubo. Como $c>2b$, o cubo envolve a esfera e a casca inteiras.`,
        r`**Carga interna.** $Q_{\text{int}}=\rho\cdot\dfrac43\pi a^3+\sigma\cdot4\pi b^2$.`,
        r`**Fluxo nulo.** $\dfrac43\pi a^3\rho+4\pi b^2\sigma=0$. Dividindo por $\dfrac43\pi$: $a^3\rho=-3b^2\sigma$. As duas densidades têm sinais opostos, como era de esperar.`,
      ],
      r`(F) $a^3\rho=-3b^2\sigma$`,
      {
        options: [
          r`$bc\rho=a\sigma$`,
          r`$bc\rho=-a\sigma$`,
          r`$c\rho=3\sigma$`,
          r`$c\rho=-3\sigma$`,
          r`$a^3\rho=3b^2\sigma$`,
          r`$a^3\rho=-3b^2\sigma$`,
        ],
      },
    ),
    q(
      r`Dois anéis circulares, de mesmo raio $a$, são coaxiais com o eixo $Z$, e possuem cargas $Q>0$ e $-Q$, estacionária e uniformemente distribuídas pelas suas extensões. O centro do anel positivo encontra-se em $z=0$, ao passo que o centro do anel negativo encontra-se em $z=2a$.

a) Usando integração direta, determine o potencial eletrostático $V(z)$ gerado pelo sistema de anéis em um ponto $P:(0,0,z)$ sobre o eixo $Z$, com cota $z$ arbitrária.

b) Obtenha o campo elétrico total $\vec E(P)$ gerado pelos anéis no ponto $P$ mencionado no item anterior.

c) Faça um gráfico de $V$ contra $z$ no intervalo $-2a\le z\le a$.`,
      [
        r`**a) Um anel.** Todo elemento $dq$ do anel em $z=0$ está à mesma distância $\sqrt{a^2+z^2}$ de $P$. Então $V_+=\displaystyle\int\dfrac{1}{4\pi\varepsilon_0}\dfrac{dq}{\sqrt{a^2+z^2}}=\dfrac{1}{4\pi\varepsilon_0}\dfrac{1}{\sqrt{a^2+z^2}}\int dq=\dfrac{1}{4\pi\varepsilon_0}\dfrac{Q}{\sqrt{z^2+a^2}}$.`,
        r`O anel negativo é igual, deslocado para $z=2a$ e com $-Q$. Pela superposição: $$V(z)=\dfrac{Q}{4\pi\varepsilon_0}\left[\dfrac{1}{\sqrt{z^2+a^2}}-\dfrac{1}{\sqrt{(z-2a)^2+a^2}}\right]$$`,
        r`**b)** Sobre o eixo, por simetria, as componentes perpendiculares se cancelam e só sobra $E_z=-\dfrac{dV}{dz}$: $$\vec E(P)=\dfrac{Q}{4\pi\varepsilon_0}\left[\dfrac{z}{(z^2+a^2)^{3/2}}-\dfrac{z-2a}{\left[(z-2a)^2+a^2\right]^{3/2}}\right]\hat z$$`,
        r`Conferindo no meio, $z=a$: os dois termos valem $\dfrac{a}{(2a^2)^{3/2}}$ e se somam, e $\vec E$ aponta para $+\hat z$, do anel positivo para o negativo, como esperado.`,
        r`**c) Pontos do gráfico** (em unidades de $\dfrac{Q}{4\pi\varepsilon_0a}$): $V(-2a)=\dfrac{1}{\sqrt5}-\dfrac{1}{\sqrt{17}}\approx0{,}20$; $V(-a)=\dfrac{1}{\sqrt2}-\dfrac{1}{\sqrt{10}}\approx0{,}39$; $V(0)=1-\dfrac{1}{\sqrt5}\approx0{,}55$; $V(a)=\dfrac{1}{\sqrt2}-\dfrac{1}{\sqrt2}=0$ (o ponto médio, equidistante de $Q$ e $-Q$).`,
        r`O máximo fica um pouco antes do anel positivo, em $z\approx-0{,}17a$, com $V\approx0{,}57$: ali $E_z=0$, porque o campo do anel positivo (que aponta para $-z$ desse lado) é cancelado pelo do negativo. Para $z\to-\infty$, $V\to0^+$ (o anel positivo está mais perto).`,
      ],
      r`a) $V(z)=\dfrac{Q}{4\pi\varepsilon_0}\left[\dfrac{1}{\sqrt{z^2+a^2}}-\dfrac{1}{\sqrt{(z-2a)^2+a^2}}\right]$. b) $\vec E=\dfrac{Q}{4\pi\varepsilon_0}\left[\dfrac{z}{(z^2+a^2)^{3/2}}-\dfrac{z-2a}{[(z-2a)^2+a^2]^{3/2}}\right]\hat z$. c) Sobe de $\approx0{,}20$ em $z=-2a$ até o máximo $\approx0{,}57$ em $z\approx-0{,}17a$ e desce até $0$ em $z=a$ (unidades de $Q/4\pi\varepsilon_0a$).`,
      {
        label: "Questão D1",
        statementPlot: {
          alt: "Eixo z horizontal com marcas em −2a, 0, 2a e 4a. Dois anéis de raio a vistos de lado, como elipses: o de carga Q > 0 centrado em z = 0 e o de carga −Q centrado em z = 2a.",
          caption: "Anel com Q > 0 em z = 0 e anel com −Q em z = 2a (raio a)",
          x: [-2.5, 4.5],
          y: [-1.5, 1.5],
          curves: [{ f: nothing, label: "eixo z", color: 1 }],
          paths: [
            { at: (t) => [0.25 * Math.cos(t), Math.sin(t)], t: [0, 2 * Math.PI], color: 1 },
            { at: (t) => [2 + 0.25 * Math.cos(t), Math.sin(t)], t: [0, 2 * Math.PI], color: 2 },
          ],
          points: [
            { x: 0, y: 1, label: "Q > 0" },
            { x: 2, y: 1, label: "−Q" },
            { x: -2, y: 0, label: "−2a" },
            { x: 4, y: 0, label: "4a" },
          ],
          hideLegend: true,
        },
        solutionPlot: {
          alt: "Gráfico de V contra z entre −2a e a: começa em cerca de 0,20, sobe até um máximo de cerca de 0,57 perto de z = −0,17a e desce até zero em z = a.",
          caption: "V(z) em unidades de Q/(4πε₀a), com z em unidades de a",
          x: [-2.1, 1.1],
          y: [-0.1, 0.7],
          curves: [{ f: between(-2, 1, vRings), label: "V(z)", color: 1 }],
          points: [
            { x: -2, y: vRings(-2) },
            { x: 0, y: vRings(0), label: "z = 0" },
            { x: -0.17, y: vRings(-0.17), label: "máx." },
            { x: 1, y: 0, label: "z = a" },
          ],
        },
      },
    ),
    q(
      r`Considere uma coroa esférica (casca esférica espessa), de raios interno $R$ e externo $2R$, com densidade volumar de carga elétrica

$$\rho(r)=\begin{cases}0, & 0\le r<R\\ \rho_0\left(\dfrac{r}{R}\right)^3, & R\le r\le 2R\\ 0, & 2R<r<\infty\end{cases}$$

onde $r$ é a distância até o centro da coroa e $\rho_0$ é uma constante.

a) Trabalhando, claro, com coordenadas esféricas ($0\le r<\infty$, $0\le\theta\le\pi$, $0\le\phi<2\pi$), use argumentos de simetria para deduzir a(s) componente(s) escalar(es) não nula(s) e de que coordenada(s) ela(s) pode(m) depender. Justifique tudo com o máximo de cuidado e detalhe.

b) Baseado no item a), escolha uma superfície gaussiana conveniente para a determinação posterior do campo elétrico, indicando explicitamente (inclusive numa figura) a sua forma, tamanho e posição. A seguir, expresse o fluxo do campo elétrico através dela, em termos da(s) componente(s) escalar(es) do campo elétrico não nula(s) e dos parâmetros geométricos da superfície gaussiana.

c) Determine a carga elétrica no interior da superfície gaussiana escolhida, nas três regiões típicas definidas pela coroa ($0\le r\le R$, $R\le r\le 2R$ e $2R\le r<\infty$) e deduza, a seguir, o campo elétrico em cada uma delas.

d) Faça um esboço cuidadoso do gráfico do módulo do campo elétrico $E$ versus a distância radial $r$, no intervalo $0\le r\le 3R$. Indique os valores de $E$ nos pontos $r=0$, $R$, $2R$ e $3R$.`,
      [
        r`**a) Dependência.** A densidade só depende de $r$: a distribuição não muda se girarmos tudo em torno de qualquer eixo que passe pelo centro. Então o campo também não pode mudar com essas rotações, e as componentes não podem depender de $\theta$ nem de $\phi$: só de $r$.`,
        r`**a) Direção.** Suponha que houvesse uma componente $E_\theta$ ou $E_\phi$ num ponto. Girando a distribuição de $180^\circ$ em torno do eixo que liga o centro a esse ponto, a distribuição fica igual, mas essa componente tangente troca de sentido. Como o campo tem que ser o mesmo, ela é nula. Sobra só a radial: $\vec E=E_r(r)\,\hat r$.`,
        r`**b) Gaussiana.** Uma esfera de raio $r$ concêntrica com a coroa (na figura, um círculo tracejado de raio $r$ com o mesmo centro). Em toda ela, $\vec E$ é perpendicular à superfície e tem o mesmo valor $E_r(r)$. Então $\Phi=\displaystyle\oint\vec E\cdot d\vec A=E_r(r)\cdot4\pi r^2$.`,
        r`**c) Região $0\le r<R$.** Não há carga dentro: $Q_{\text{int}}=0$, logo $E_r=0$.`,
        r`**c) Região $R\le r\le2R$.** Com $dV=4\pi r'^2dr'$: $Q_{\text{int}}=\displaystyle\int_R^r\rho_0\dfrac{r'^3}{R^3}4\pi r'^2\,dr'=\dfrac{4\pi\rho_0}{R^3}\cdot\dfrac{r^6-R^6}{6}=\dfrac{2\pi\rho_0}{3R^3}\left(r^6-R^6\right)$.`,
        r`Pela lei de Gauss, $E_r\cdot4\pi r^2=\dfrac{Q_{\text{int}}}{\varepsilon_0}$: $E_r(r)=\dfrac{\rho_0\left(r^6-R^6\right)}{6\varepsilon_0R^3r^2}$.`,
        r`**c) Região $r\ge2R$.** Toda a carga está dentro: $Q=\dfrac{2\pi\rho_0}{3R^3}\left(64R^6-R^6\right)=42\pi\rho_0R^3$. Então $E_r(r)=\dfrac{Q}{4\pi\varepsilon_0r^2}=\dfrac{21\rho_0R^3}{2\varepsilon_0r^2}$, como o de uma carga pontual no centro.`,
        r`**d) Valores.** $E(0)=0$; $E(R)=0$ (o campo cresce continuamente a partir de zero); $E(2R)=\dfrac{\rho_0(64-1)R^6}{6\varepsilon_0R^3\cdot4R^2}=\dfrac{21\rho_0R}{8\varepsilon_0}\approx2{,}6\,\dfrac{\rho_0R}{\varepsilon_0}$ (as duas fórmulas dão o mesmo, o campo é contínuo); $E(3R)=\dfrac{21\rho_0R^3}{2\varepsilon_0\cdot9R^2}=\dfrac{7\rho_0R}{6\varepsilon_0}\approx1{,}2\,\dfrac{\rho_0R}{\varepsilon_0}$.`,
        r`**d) Forma.** Zero até $R$; dentro da coroa, sobe cada vez mais rápido (cresce quase como $r^4$) até o máximo em $2R$; fora, decai como $1/r^2$.`,
      ],
      r`a) $\vec E=E_r(r)\hat r$. b) Esfera concêntrica de raio $r$: $\Phi=4\pi r^2E_r$. c) $E=0$ para $r<R$; $E=\dfrac{\rho_0(r^6-R^6)}{6\varepsilon_0R^3r^2}$ para $R\le r\le2R$; $E=\dfrac{21\rho_0R^3}{2\varepsilon_0r^2}$ para $r\ge2R$. d) $E(0)=E(R)=0$, $E(2R)=\dfrac{21\rho_0R}{8\varepsilon_0}$ (máximo), $E(3R)=\dfrac{7\rho_0R}{6\varepsilon_0}$.`,
      {
        label: "Questão D2",
        statementPlot: {
          alt: "Corte de uma coroa esférica: dois círculos concêntricos, o interno de raio R e o externo de raio 2R; a carga fica entre eles.",
          caption: "Coroa esférica de raios R e 2R",
          x: [-3.6, 3.6],
          y: [-2.4, 2.4],
          curves: [{ f: nothing, label: "coroa", color: 1 }],
          paths: [
            { at: circle(0, 0, 1), t: [0, 2 * Math.PI], color: 1 },
            { at: circle(0, 0, 2), t: [0, 2 * Math.PI], color: 1 },
          ],
          points: [
            { x: 0, y: 0 },
            { x: 0.71, y: -0.71, label: "R" },
            { x: 1.41, y: 1.41, label: "2R" },
          ],
          hideLegend: true,
        },
        solutionPlot: {
          alt: "Gráfico de E contra r de 0 a 3R: zero até R, sobe cada vez mais rápido até cerca de 2,6 em r = 2R e depois cai como 1/r², chegando a cerca de 1,2 em 3R.",
          caption: "E(r) em unidades de ρ₀R/ε₀, com r em unidades de R",
          x: [0, 3.1],
          y: [-0.2, 3],
          curves: [{ f: between(0, 3, eShell), label: "E(r)", color: 1 }],
          points: [
            { x: 1, y: 0, label: "R" },
            { x: 2, y: eShell(2), label: "2R" },
            { x: 3, y: eShell(3), label: "3R" },
          ],
          guides: [{ x: 2 }],
        },
      },
    ),
  ],
};
