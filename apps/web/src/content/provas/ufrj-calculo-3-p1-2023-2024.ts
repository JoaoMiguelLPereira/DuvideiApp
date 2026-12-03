import type { Plot } from "@/content/aulas/types";

import type { Exam, ExamQuestion } from "./types";

/**
 * Primeiras provas de Cálculo III da UFRJ (2023.1, 2023.2, 2024.1 e 2024.2).
 * Os enunciados são os das provas; as resoluções são nossas, bem detalhadas:
 * cada passo diz o que fazer e por quê. Ainda sem os PDFs oficiais publicados.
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

/** elipse de centro (cx, cy) e semieixos rx, ry */
const ellipse = (cx: number, cy: number, rx: number, ry: number) => (t: number): [number, number] => [
  cx + rx * Math.cos(t),
  cy + ry * Math.sin(t),
];

// ---------------------------------------------------------------- 2024.2

const region2024_2_q1: Plot = {
  alt: "Triângulo com vértices (0, 0), (1, 0) e (1, 1): abaixo da reta y = x, com x de 0 a 1.",
  caption: "Região: 0 ≤ y ≤ 1 e y ≤ x ≤ 1, o mesmo que 0 ≤ x ≤ 1 e 0 ≤ y ≤ x",
  x: [-0.4, 1.6],
  y: [-0.2, 1.2],
  curves: [{ f: between(0, 1, (x) => x), label: "y = x", color: 1 }],
  area: { top: (x) => x, bottom: () => 0, from: 0, to: 1 },
  guides: [{ x: 1 }],
};

const loop2024_2_q2: Plot = {
  alt: "Laço fechado r = 2cos θ − 1, com θ de −π/3 a π/3. Sai da origem, chega ao ponto mais à direita (1, 0) e volta à origem, simétrico em relação ao eixo x.",
  caption: "A curva c: r = 2cos θ − 1, para −π/3 ≤ θ ≤ π/3 (um laço que passa pela origem)",
  x: [-0.5, 1.3],
  y: [-0.6, 0.6],
  curves: [{ f: nothing, label: "c", color: 1 }],
  paths: [
    {
      at: (t) => [(2 * Math.cos(t) - 1) * Math.cos(t), (2 * Math.cos(t) - 1) * Math.sin(t)],
      t: [-Math.PI / 3, Math.PI / 3],
      color: 1,
    },
    { at: segment(-0.4, 0, 1.2, 0), t: [0, 1], color: 3 },
  ],
  points: [
    { x: 0, y: 0, label: "O" },
    { x: 1, y: 0, label: "(1, 0)" },
  ],
  hideLegend: true,
};

const region2024_2_q3: Plot = {
  alt: "A reta c₁, de A = (0, 4) até B = (4, 0), e a parábola c₂, y = x² − 5x + 4, que sai de A, desce até o mínimo perto de (2,5; −2,25) e sobe até B. A região D fica entre as duas, com a reta por cima.",
  caption: "D: entre a reta c₁ (em cima) e a parábola c₂ (embaixo)",
  x: [-1.5, 5.5],
  y: [-2.8, 4.5],
  curves: [
    { f: between(0, 4, (x) => 4 - x), label: "c₁: y = 4 − x", color: 1 },
    { f: between(0, 4, (x) => x * x - 5 * x + 4), label: "c₂: y = x² − 5x + 4", color: 2 },
  ],
  area: { top: (x) => 4 - x, bottom: (x) => x * x - 5 * x + 4, from: 0, to: 4 },
  points: [
    { x: 0, y: 4, label: "A" },
    { x: 4, y: 0, label: "B" },
  ],
};

export const c3_p1_2024_2: Exam = {
  slug: "p1-2024-2",
  title: "P1",
  semester: "2024.2",
  details: "Cálculo 3, Primeira Prova",
  questions: [
    q(
      "Questão 1",
      r`Calcule $\displaystyle\int_0^1\int_y^1e^{x^2}\,dx\,dy$.`,
      [
        r`**O problema.** A integral de dentro é $\int e^{x^2}dx$, que **não tem primitiva elementar**. Do jeito que está, não sai. O caminho é **trocar a ordem de integração**.`,
        r`**A região.** $0\le y\le1$ e $y\le x\le1$: os pontos à direita da reta $x=y$, até $x=1$. É o triângulo de vértices $(0,0)$, $(1,0)$ e $(1,1)$ (veja o gráfico).`,
        r`**Lendo ao contrário.** Fixando $x$ entre $0$ e $1$ e subindo na vertical: começa em $y=0$ e para na reta $y=x$. Então $$\int_0^1\int_y^1e^{x^2}dx\,dy=\int_0^1\int_0^{x}e^{x^2}dy\,dx.$$`,
        r`**Integral de dentro.** $e^{x^2}$ não depende de $y$: $\int_0^xe^{x^2}dy=x\,e^{x^2}$. Apareceu o fator $x$, que é justamente a derivada de $x^2$ (a menos de um 2).`,
        r`**Substituição** $u=x^2$, $du=2x\,dx$: $\displaystyle\int_0^1xe^{x^2}dx=\frac12\int_0^1e^u\,du=\frac{e-1}2$.`,
      ],
      r`$\dfrac{e-1}{2}$`,
      { solutionPlot: region2024_2_q1 },
    ),
    q(
      "Questão 2",
      r`Seja $c$ a curva no plano $xy$ dada pela equação $x^2+y^2-2x+\sqrt{x^2+y^2}=0$. Seja $D$ a região do plano $xy$ delimitada por $c$.

1. Obtenha a equação da curva $c$ nas coordenadas polares $r$ e $\theta$.

2. Calcule a área da região $D$.`,
      [
        r`**1. Substituindo.** $x^2+y^2=r^2$, $x=r\cos\theta$ e $\sqrt{x^2+y^2}=r$ (com $r\ge0$): $r^2-2r\cos\theta+r=0\Rightarrow r\left(r-2\cos\theta+1\right)=0$.`,
        r`**1. A curva.** Fora a origem ($r=0$, que já está nela): $$r=2\cos\theta-1.$$`,
        r`**1. Cuidado com o sinal de $r$.** A equação veio de $\sqrt{x^2+y^2}=r$, então só vale $r\ge0$: $2\cos\theta-1\ge0\iff\cos\theta\ge\frac12\iff-\frac\pi3\le\theta\le\frac\pi3$. A curva é um **laço só**: sai da origem em $\theta=-\frac\pi3$, chega a $(1,0)$ em $\theta=0$ e volta à origem em $\theta=\frac\pi3$ (veja o gráfico). (O "laço grande" da limaçon $r=2\cos\theta-1$ usaria $r<0$ e não satisfaz a equação original.)`,
        r`**2. Área em polares.** $A=\displaystyle\int\frac12r^2\,d\theta$. Pela simetria em relação ao eixo $x$, faça de $0$ a $\frac\pi3$ e dobre: $A=\displaystyle\int_0^{\pi/3}(2\cos\theta-1)^2\,d\theta$.`,
        r`**2. Abrindo o quadrado.** $(2\cos\theta-1)^2=4\cos^2\theta-4\cos\theta+1$. Com $\cos^2\theta=\frac{1+\cos2\theta}{2}$: $=3+2\cos2\theta-4\cos\theta$.`,
        r`**2. Integrando:** $\big[3\theta+\sin2\theta-4\sin\theta\big]_0^{\pi/3}=\pi+\frac{\sqrt3}2-2\sqrt3=\pi-\frac{3\sqrt3}{2}\approx0{,}544$. Positivo, como uma área tem que ser.`,
      ],
      r`1. $r=2\cos\theta-1$, com $-\frac\pi3\le\theta\le\frac\pi3$. 2. Área $=\pi-\dfrac{3\sqrt3}{2}$.`,
      { solutionPlot: loop2024_2_q2 },
    ),
    q(
      "Questão 3",
      r`Seja $c_1$ o segmento de reta orientado no plano $xy$ que vai do ponto $A=(0,4)$ ao ponto $B=(4,0)$. Seja $c_2$ o arco da parábola $y=x^2-5x+4$ no plano $xy$ entre os pontos $A$ e $B$, orientado de $A$ para $B$. Seja o campo vetorial $F:\mathbb R^2\to\mathbb R^2$ dado por $F(x,y)=(xy,\,4x)$.

1. Calcule $\int_{c_1}F\cdot dr$ e $\int_{c_2}F\cdot dr$.

2. Seja $D$ a região do plano $xy$ delimitada pelas curvas $c_1$ e $c_2$. Utilizando o teorema de Green, calcule $\oint_{\partial D}F\cdot dr$.

3. Explique como os resultados dos itens a) e b) se relacionam.`,
      [
        r`**1. Em $c_1$.** Parametrize por $x=t$: $y=4-t$, $t$ de $0$ a $4$, $dx=dt$, $dy=-dt$. Então $F\cdot dr=xy\,dx+4x\,dy=t(4-t)\,dt-4t\,dt=-t^2\,dt$. $\displaystyle\int_{c_1}F\cdot dr=\int_0^4-t^2dt=-\frac{64}{3}$.`,
        r`**1. Em $c_2$.** $x=t$, $y=t^2-5t+4$, $dy=(2t-5)dt$, $t$ de $0$ a $4$. Então $F\cdot dr=t(t^2-5t+4)\,dt+4t(2t-5)\,dt=\left(t^3+3t^2-16t\right)dt$. $\displaystyle\int_{c_2}F\cdot dr=\left[\frac{t^4}4+t^3-8t^2\right]_0^4=64+64-128=0$.`,
        r`**2. Quem está em cima.** Em $x=2$: reta $y=2$, parábola $y=-2$. A reta $c_1$ fica **em cima** e a parábola $c_2$ **embaixo** (veja o gráfico).`,
        r`**2. Green.** $\dfrac{\partial Q}{\partial x}-\dfrac{\partial P}{\partial y}=4-x$. Então $\displaystyle\oint_{\partial D}F\cdot dr=\iint_D(4-x)\,dA=\int_0^4(4-x)\Big[(4-x)-(x^2-5x+4)\Big]dx$.`,
        r`**2. Simplificando.** O colchete é $4x-x^2=x(4-x)$, então o integrando vira $x(4-x)^2=16x-8x^2+x^3$. $\left[8x^2-\frac{8x^3}3+\frac{x^4}4\right]_0^4=128-\frac{512}3+64=\frac{64}{3}$.`,
        r`**3. A relação.** A fronteira de $D$ no sentido anti-horário é: ir de $A$ a $B$ por **baixo** (pela parábola, igual a $c_2$) e voltar de $B$ a $A$ por **cima** (pela reta, ao contrário de $c_1$). Logo $\oint_{\partial D}=\int_{c_2}-\int_{c_1}=0-\left(-\frac{64}3\right)=\frac{64}3$. Bate com Green!`,
        r`**3. A lição.** Os dois caminhos de $A$ a $B$ dão valores diferentes ($-\frac{64}3$ e $0$), então $F$ **não é conservativo**. É coerente com Green: $\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}=4-x\ne0$. A diferença entre os caminhos é exatamente a integral dupla desse rotacional.`,
      ],
      r`1. $\int_{c_1}F\cdot dr=-\dfrac{64}3$ e $\int_{c_2}F\cdot dr=0$. 2. $\oint_{\partial D}F\cdot dr=\dfrac{64}3$. 3. $\oint_{\partial D}=\int_{c_2}-\int_{c_1}$.`,
      { solutionPlot: region2024_2_q3 },
    ),
    q(
      "Questão 4",
      r`Seja $D=\mathbb R^2\setminus\{(0,0)\}$. Seja o campo vetorial $F:D\to\mathbb R^2$ dado por $$F(x,y)=\left(\frac{x}{x^2+y^2},\ \frac{y}{x^2+y^2}\right)$$ Discuta se o campo vetorial $F$ é conservativo e, se $F$ for conservativo, encontre um potencial.`,
      [
        r`**Primeiro teste: rotacional.** $\dfrac{\partial Q}{\partial x}=\dfrac{\partial}{\partial x}\dfrac{y}{x^2+y^2}=\dfrac{-2xy}{(x^2+y^2)^2}$ e $\dfrac{\partial P}{\partial y}=\dfrac{\partial}{\partial y}\dfrac{x}{x^2+y^2}=\dfrac{-2xy}{(x^2+y^2)^2}$. São iguais: o rotacional é zero.`,
        r`**Isso basta? Não!** O domínio $D$ tem um buraco na origem (**não é simplesmente conexo**). Nesse caso, rotacional zero **não garante** que o campo seja conservativo. O contraexemplo clássico é $\frac{(-y,\,x)}{x^2+y^2}$: tem rotacional zero, mas dá $2\pi$ numa volta em torno da origem.`,
        r`**Então procuramos o potencial na mão.** Queremos $\varphi$ com $\varphi_x=\dfrac{x}{x^2+y^2}$. Integrando em $x$: $\varphi=\frac12\ln\left(x^2+y^2\right)+g(y)$.`,
        r`**Ajustando $g$.** $\varphi_y=\dfrac{y}{x^2+y^2}+g'(y)$. Para bater com $Q=\dfrac{y}{x^2+y^2}$, precisa $g'=0$: $g$ é constante.`,
        r`**Conclusão.** $\varphi(x,y)=\frac12\ln\left(x^2+y^2\right)=\ln\sqrt{x^2+y^2}$ está definida em **todo** $D$ e $\nabla\varphi=F$. Logo $F$ **é conservativo**. Em polares, $\varphi=\ln r$: o campo é radial, $F=\frac{1}{r}\hat r$.`,
        r`**Conferência.** Numa volta em torno da origem, a integral de um gradiente dá zero. De fato, no círculo $r=a$, $F$ é perpendicular à curva, então $F\cdot dr=0$ em todo ponto.`,
      ],
      r`$F$ é conservativo em $D$, com potencial $\varphi(x,y)=\frac12\ln\left(x^2+y^2\right)$ (mais uma constante).`,
    ),
  ],
};

// ---------------------------------------------------------------- 2024.1

const region2024_1_q1: Plot = {
  alt: "Região entre o eixo y e a curva x = −cos y, para y de 0 a π/2. A curva sai de (−1, 0) e chega em (0, π/2).",
  caption: "Região: −cos y ≤ x ≤ 0, com 0 ≤ y ≤ π/2 (a mesma que 0 ≤ y ≤ π/2 + arcsen x)",
  x: [-1.6, 0.8],
  y: [-0.2, 1.8],
  curves: [
    { f: between(-1, 0, (x) => Math.PI / 2 + Math.asin(x)), label: "y = π/2 − arcsen(−x)", color: 1 },
  ],
  area: { top: (x) => Math.PI / 2 + Math.asin(x), bottom: () => 0, from: -1, to: 0 },
  points: [
    { x: -1, y: 0, label: "(−1, 0)" },
    { x: 0, y: Math.PI / 2, label: "(0, π/2)" },
  ],
};

export const c3_p1_2024_1: Exam = {
  slug: "p1-2024-1",
  title: "P1",
  semester: "2024.1",
  details: "Cálculo 3, Primeira Prova",
  questions: [
    q(
      "Questão 1",
      r`Calcule $$\int_{-1}^{0}\left(\int_0^{\frac\pi2-\arcsin(-x)}y\,dy\right)dx.$$`,
      [
        r`**Dá para ir direto, mas é ruim.** A integral de dentro dá $\frac12\left(\frac\pi2+\arcsin x\right)^2$ (usamos $\arcsin(-x)=-\arcsin x$), e integrar isso em $x$ dá trabalho. Trocar a ordem deixa tudo limpo.`,
        r`**A curva de cima.** $y=\frac\pi2+\arcsin x$ vai de $y=0$ (em $x=-1$) até $y=\frac\pi2$ (em $x=0$) e é crescente. Isolando $x$: $\arcsin x=y-\frac\pi2\Rightarrow x=\sin\left(y-\frac\pi2\right)=-\cos y$.`,
        r`**A região.** $-1\le x\le0$ e $0\le y\le\frac\pi2+\arcsin x$. Como a curva é crescente, estar abaixo dela é estar à **direita** de $x=-\cos y$. Então $0\le y\le\frac\pi2$ e $-\cos y\le x\le0$ (veja o gráfico).`,
        r`**Ordem trocada.** $$\int_0^{\pi/2}\int_{-\cos y}^{0}y\,dx\,dy=\int_0^{\pi/2}y\cos y\,dy.$$ A integral em $x$ só multiplicou $y$ pelo comprimento $\cos y$.`,
        r`**Por partes** ($u=y$, $dv=\cos y\,dy$): $\int y\cos y\,dy=y\sin y+\cos y$. De $0$ a $\frac\pi2$: $\left(\frac\pi2+0\right)-(0+1)=\frac\pi2-1\approx0{,}571$.`,
      ],
      r`$\dfrac{\pi}{2}-1$`,
      { solutionPlot: region2024_1_q1 },
    ),
    q(
      "Questão 2",
      r`Calcule a integral $$\iint_D\frac{e^{\frac{x+2y}{x-y}}}{(x-y)^2}\,dx\,dy,$$ onde $D=\left\{(x,y)\in\mathbb R^2:1\le x-y\le2,\ y\le0\ \text{e}\ 2x+y\ge0\right\}$.`,
      [
        r`**Escolhendo as variáveis.** O integrando pede $u=x-y$ e $v=x+2y$: o expoente é $\frac vu$ e o denominador é $u^2$.`,
        r`**A região em $(u,v)$.** $1\le u\le2$ vem direto. As retas $y=0$ e $y=-2x$ passam pela origem, então viram condições sobre $\frac vu$. Em $y=0$: $u=x$, $v=x$, logo $\frac vu=1$. Em $y=-2x$: $u=3x$, $v=-3x$, logo $\frac vu=-1$. Entre elas (teste com $(1,-\frac12)$: $\frac vu=0$): $-1\le\frac vu\le1$, ou seja, $-u\le v\le u$.`,
        r`**Jacobiano.** $\dfrac{\partial(u,v)}{\partial(x,y)}=\begin{vmatrix}1&-1\\1&2\end{vmatrix}=3$. Então $dx\,dy=\frac13\,du\,dv$.`,
        r`**Montando:** $$I=\frac13\int_1^2\int_{-u}^{u}\frac{e^{v/u}}{u^2}\,dv\,du.$$ A ordem importa: $v$ por dentro, porque os limites de $v$ dependem de $u$.`,
        r`**Integral em $v$** ($u$ é constante aqui): $\displaystyle\int_{-u}^{u}e^{v/u}dv=u\left[e^{v/u}\right]_{-u}^{u}=u\left(e-e^{-1}\right)$.`,
        r`**Integral em $u$:** $\displaystyle\frac13\int_1^2\frac{u\left(e-e^{-1}\right)}{u^2}du=\frac{e-e^{-1}}3\int_1^2\frac{du}u=\frac{\left(e-e^{-1}\right)\ln2}{3}\approx0{,}543$.`,
      ],
      r`$\dfrac{\left(e-e^{-1}\right)\ln 2}{3}$`,
    ),
    q(
      "Questão 3",
      r`Sejam $P(x,y)=\dfrac{y}{4x^2+y^2}$, $Q(x,y)=-\dfrac{x}{4x^2+y^2}$ e seja $\gamma$ uma curva parametrizada por $\vec r(t)=\left(\sqrt2\cos t,\ \sqrt2\sin t\right)$, com $t\in[0,2\pi]$. Calcule $$\oint_\gamma P\,dx+Q\,dy.$$`,
      [
        r`**Rotacional.** Com $D=4x^2+y^2$: $\dfrac{\partial Q}{\partial x}=\dfrac{-D+8x^2}{D^2}=\dfrac{4x^2-y^2}{D^2}$ e $\dfrac{\partial P}{\partial y}=\dfrac{D-2y^2}{D^2}=\dfrac{4x^2-y^2}{D^2}$. A diferença é **zero** fora da origem.`,
        r`**Por que a resposta não é zero.** O campo não existe na origem, que está **dentro** do círculo $\gamma$. Green não vale na região toda. Mas vale na região **entre** $\gamma$ e outra curva em volta da origem, e essa troca é o truque.`,
        r`**Trocando o círculo por uma elipse.** Seja $E$ a elipse $4x^2+y^2=1$, também anti-horária, que fica dentro de $\gamma$. Na região entre as duas, o rotacional é $0$, então Green dá $\oint_\gamma-\oint_E=\iint0\,dA=0$, ou seja, $\oint_\gamma=\oint_E$.`,
        r`**Por que essa elipse.** Nela o denominador vale $1$ e o campo fica simples. Parametrize $x=\frac12\cos t$, $y=\sin t$: $P\,dx+Q\,dy=y\,dx-x\,dy=\left(\sin t\cdot\left(-\frac12\sin t\right)-\frac12\cos t\cdot\cos t\right)dt=-\frac12\,dt$.`,
        r`**Resultado:** $\displaystyle\oint_E=\int_0^{2\pi}-\frac12\,dt=-\pi$. Logo $\displaystyle\oint_\gamma P\,dx+Q\,dy=-\pi$. O sinal negativo faz sentido: o campo $(y,-x)$ gira no sentido horário, contra a orientação de $\gamma$.`,
      ],
      r`$-\pi$`,
    ),
    q(
      "Questão 4",
      r`Seja $D\subseteq\mathbb R^3$ o domínio limitado por $x^2+y^2+z^2=4$ tal que $4x^2+4y^2\le z^2$ e $x,y,z\ge0$. Determine $$\iiint_Dz\,dx\,dy\,dz.$$`,
      [
        r`**Que sólido é esse.** Dentro da esfera de raio 2 e dentro do cone $z\ge2\sqrt{x^2+y^2}$ (um cone fechado, perto do eixo $z$), só no primeiro octante. Esfera + cone pedem **coordenadas esféricas**.`,
        r`**O cone em esféricas.** $z=2\sqrt{x^2+y^2}\Rightarrow\rho\cos\varphi=2\rho\sin\varphi\Rightarrow\tan\varphi=\frac12$. Chame $\alpha=\arctan\frac12$. "Dentro do cone" é $0\le\varphi\le\alpha$.`,
        r`**Limites.** $0\le\rho\le2$, $0\le\varphi\le\alpha$ e $0\le\theta\le\frac\pi2$ ($x,y\ge0$ é o primeiro quadrante no plano $xy$).`,
        r`**Integrando.** $z\,dV=\rho\cos\varphi\cdot\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta$. Separa em três integrais: $$\int_0^{\pi/2}d\theta\cdot\int_0^2\rho^3d\rho\cdot\int_0^\alpha\sin\varphi\cos\varphi\,d\varphi=\frac\pi2\cdot4\cdot\frac{\sin^2\alpha}{2}.$$`,
        r`**Quanto vale $\sin^2\alpha$.** Pense num triângulo retângulo com catetos $1$ (oposto) e $2$ (adjacente): a hipotenusa é $\sqrt5$, então $\sin\alpha=\frac1{\sqrt5}$ e $\sin^2\alpha=\frac15$.`,
        r`**Resultado:** $\frac\pi2\cdot4\cdot\frac1{10}=\dfrac\pi5$.`,
      ],
      r`$\dfrac{\pi}{5}$`,
    ),
  ],
};

// ---------------------------------------------------------------- 2023.2

const region2023_2_q1: Plot = {
  alt: "No primeiro quadrante, a região entre as elipses x² + y²/3 = 1 (interna) e x²/3 + y²/9 = 1 (externa), entre o eixo x e a reta y = x. A reta corta a elipse interna em (√3/2, √3/2) e a externa em (3/2, 3/2).",
  caption: "A região entre as duas elipses, de y = 0 até y = x",
  x: [-0.3, 2.85],
  y: [-0.2, 1.9],
  curves: [{ f: between(0, 1.5, (x) => x), label: "y = x", color: 3 }],
  paths: [
    { at: ellipse(0, 0, 1, Math.sqrt(3)), t: [0, Math.PI / 3], color: 1 },
    { at: ellipse(0, 0, Math.sqrt(3), 3), t: [0, Math.PI / 3], color: 2 },
    { at: segment(1, 0, Math.sqrt(3), 0), t: [0, 1], color: 3 },
  ],
  points: [
    { x: Math.sqrt(3) / 2, y: Math.sqrt(3) / 2, label: "(√3/2, √3/2)" },
    { x: 1.5, y: 1.5, label: "(3/2, 3/2)" },
    { x: 1, y: 0, label: "1" },
    { x: Math.sqrt(3), y: 0, label: "√3" },
  ],
  hideLegend: true,
};

export const c3_p1_2023_2: Exam = {
  slug: "p1-2023-2",
  title: "P1",
  semester: "2023.2",
  details: "Cálculo 3, Primeira Prova",
  questions: [
    q(
      "Questão 1",
      r`Considere o domínio plano localizado no $1^\circ$ quadrante e limitado por $x^2+\frac{y^2}3=1$, $\frac{x^2}3+\frac{y^2}9=1$, $y=0$ e $y=x$.

(a) Escreva a integral dupla que define a área deste domínio na forma iterada em coordenadas cartesianas $(x,y)$.

(b) Usando uma mudança de variáveis apropriada, calcule a área deste domínio.`,
      [
        r`**Reconhecendo as elipses.** Multiplicando a segunda por 3: $x^2+\frac{y^2}3=3$. As duas são $x^2+\frac{y^2}3=c$, com $c=1$ (interna) e $c=3$ (externa): **a mesma elipse em duas escalas**. Isso já sugere a mudança de variáveis do item (b).`,
        r`**Pontos de corte.** Reta $y=x$ com a interna: $x^2+\frac{x^2}3=1\Rightarrow x=\frac{\sqrt3}2$. Com a externa: $\frac43x^2=3\Rightarrow x=\frac32$. No eixo $x$: a interna corta em $x=1$, a externa em $x=\sqrt3$.`,
        r`**(a) Qual ordem escolher.** Fatiando na horizontal ($y$ por fora), a borda direita é sempre a elipse externa, $x=\sqrt{3-\frac{y^2}3}$. A borda esquerda muda: até $y=\frac{\sqrt3}2$ é a elipse interna, e daí até $y=\frac32$ é a reta $x=y$. Ficam duas integrais.`,
        r`**(a) Resultado:** $$A=\int_0^{\sqrt3/2}\int_{\sqrt{1-y^2/3}}^{\sqrt{3-y^2/3}}dx\,dy+\int_{\sqrt3/2}^{3/2}\int_{y}^{\sqrt{3-y^2/3}}dx\,dy.$$ (Fatiando na vertical também dá, mas a borda de baixo muda duas vezes, em $x=1$ e em $x=\sqrt3$, e ficam três integrais.)`,
        r`**(b) Polares "esticadas".** Para a elipse virar círculo, tome $x=r\cos\theta$, $y=\sqrt3\,r\sin\theta$. Então $x^2+\frac{y^2}3=r^2$: as elipses viram $r=1$ e $r=\sqrt3$.`,
        r`**(b) Jacobiano.** $\begin{vmatrix}\cos\theta&-r\sin\theta\\\sqrt3\sin\theta&\sqrt3r\cos\theta\end{vmatrix}=\sqrt3\,r$.`,
        r`**(b) As retas.** $y=0$ é $\theta=0$. A reta $y=x$ dá $\sqrt3r\sin\theta=r\cos\theta\Rightarrow\tan\theta=\frac1{\sqrt3}\Rightarrow\theta=\frac\pi6$. **Atenção:** esse $\theta$ não é o ângulo de verdade do ponto (a reta faz $45^\circ$), porque o $y$ foi esticado.`,
        r`**(b) Área:** $A=\displaystyle\int_0^{\pi/6}\int_1^{\sqrt3}\sqrt3\,r\,dr\,d\theta=\frac\pi6\cdot\sqrt3\cdot\frac{3-1}{2}=\frac{\sqrt3\,\pi}6\approx0{,}907$.`,
      ],
      r`(a) $A=\int_0^{\sqrt3/2}\int_{\sqrt{1-y^2/3}}^{\sqrt{3-y^2/3}}dx\,dy+\int_{\sqrt3/2}^{3/2}\int_y^{\sqrt{3-y^2/3}}dx\,dy$. (b) $A=\dfrac{\sqrt3\,\pi}{6}$.`,
      { solutionPlot: region2023_2_q1 },
    ),
    q(
      "Questão 2",
      r`Calcule a integral tripla $\displaystyle\iiint_Q\frac{dV}{x^2+y^2+z^2}$ onde $$Q=\left\{(x,y,z)\in\mathbb R^3\ \middle|\ x^2+y^2+z^2\le12;\ x^2+y^2+z^2\ge4z;\ z\ge\sqrt{\frac{x^2+y^2}{3}}\right\}.$$`,
      [
        r`**Por que esféricas.** O integrando é $\frac1{\rho^2}$, e as três condições ficam simples em $(\rho,\varphi,\theta)$. Melhor ainda: $\frac1{\rho^2}$ **cancela** o $\rho^2$ do $dV=\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta$.`,
        r`**As condições.** (1) $\rho^2\le12\Rightarrow\rho\le2\sqrt3$. (2) $\rho^2\ge4\rho\cos\varphi\Rightarrow\rho\ge4\cos\varphi$: fora da esfera de raio 2 centrada em $(0,0,2)$. (3) $\rho\cos\varphi\ge\frac{\rho\sin\varphi}{\sqrt3}\Rightarrow\tan\varphi\le\sqrt3\Rightarrow\varphi\le\frac\pi3$.`,
        r`**Onde o intervalo de $\rho$ existe.** Precisamos de $4\cos\varphi\le2\sqrt3$, ou seja, $\cos\varphi\le\frac{\sqrt3}2$, ou seja, $\varphi\ge\frac\pi6$. Perto do eixo ($\varphi<\frac\pi6$), a esfera pequena ultrapassa a grande e não sobra nada. Então $\frac\pi6\le\varphi\le\frac\pi3$.`,
        r`**Montando:** $$I=\int_0^{2\pi}\int_{\pi/6}^{\pi/3}\int_{4\cos\varphi}^{2\sqrt3}\sin\varphi\,d\rho\,d\varphi\,d\theta=2\pi\int_{\pi/6}^{\pi/3}\left(2\sqrt3-4\cos\varphi\right)\sin\varphi\,d\varphi.$$`,
        r`**Primeira parte:** $2\sqrt3\int_{\pi/6}^{\pi/3}\sin\varphi\,d\varphi=2\sqrt3\left(\frac{\sqrt3}2-\frac12\right)=3-\sqrt3$.`,
        r`**Segunda parte:** $4\int_{\pi/6}^{\pi/3}\sin\varphi\cos\varphi\,d\varphi=4\left[\frac{\sin^2\varphi}2\right]_{\pi/6}^{\pi/3}=2\left(\frac34-\frac14\right)=1$.`,
        r`**Total:** $I=2\pi\left(3-\sqrt3-1\right)=2\pi\left(2-\sqrt3\right)\approx1{,}68$.`,
      ],
      r`$2\pi\left(2-\sqrt3\right)$`,
    ),
    q(
      "Questão 3",
      r`Calcule a integral de linha escalar $$\int_C\left(x^2-y^2\right)e^{x^2+y^2}\,ds,$$ onde $C$ é o pedaço do círculo de raio $2$ com centro em $(0,0)$ acima do eixo $x$.`,
      [
        r`**Parametrização.** $x=2\cos t$, $y=2\sin t$, com $0\le t\le\pi$ (acima do eixo $x$). Então $ds=\left|\vec r\,'(t)\right|dt=\sqrt{4\sin^2t+4\cos^2t}\,dt=2\,dt$.`,
        r`**A exponencial é constante.** No círculo, $x^2+y^2=4$ o tempo todo, então $e^{x^2+y^2}=e^4$. Ela sai da integral.`,
        r`**O resto.** $x^2-y^2=4\cos^2t-4\sin^2t=4\cos2t$.`,
        r`**Integral:** $\displaystyle\int_0^\pi4\cos2t\cdot e^4\cdot2\,dt=8e^4\left[\frac{\sin2t}2\right]_0^\pi=0$.`,
        r`**Por que dá zero, sem conta.** A função $x^2-y^2$ é positiva perto do eixo $x$ e negativa perto do eixo $y$. No semicírculo, os trechos positivos ($0<t<\frac\pi4$ e $\frac{3\pi}4<t<\pi$) compensam exatamente o trecho negativo do meio.`,
      ],
      r`$0$`,
    ),
    q(
      "Questão 4",
      r`Seja $C$ o contorno do retângulo $[-1,1]\times[-2,2]$ orientado no sentido anti-horário. Determine $$\int_C\left(\frac{y}{x^2+y^2}-y\right)dx+\left(x-\frac{x}{x^2+y^2}\right)dy.$$`,
      [
        r`**Separando o campo em duas partes.** $F=\underbrace{(-y,\ x)}_{F_1}+\underbrace{\frac{(y,\ -x)}{x^2+y^2}}_{F_2}$. Cada uma tem uma "receita" conhecida.`,
        r`**Parte $F_1=(-y,x)$.** É suave em todo lugar e tem rotacional $\frac{\partial}{\partial x}x-\frac{\partial}{\partial y}(-y)=2$. Por Green: $\oint_CF_1\cdot dr=\iint2\,dA=2\cdot\text{área}=2\cdot(2\cdot4)=16$.`,
        r`**Parte $F_2$.** Ela é $-1$ vezes o famoso $\frac{(-y,\,x)}{x^2+y^2}$, que tem rotacional zero fora da origem e dá $2\pi$ em qualquer curva que dê **uma volta** anti-horária em torno da origem. A origem está dentro do retângulo, então $\oint_CF_2\cdot dr=-2\pi$.`,
        r`**Por que vale para o retângulo.** Use Green na região entre o retângulo e um círculo pequeno $x^2+y^2=\varepsilon^2$: o rotacional de $F_2$ é zero ali, então a integral no retângulo é igual à do círculo. No círculo, $x=\varepsilon\cos t$, $y=\varepsilon\sin t$: $\frac{y\,dx-x\,dy}{\varepsilon^2}=\frac{-\varepsilon^2\sin^2t-\varepsilon^2\cos^2t}{\varepsilon^2}dt=-dt$, e $\int_0^{2\pi}-dt=-2\pi$.`,
        r`**Total:** $16-2\pi\approx9{,}72$.`,
      ],
      r`$16-2\pi$`,
    ),
  ],
};

// ---------------------------------------------------------------- 2023.1

const region2023_1_q1: Plot = {
  alt: "No primeiro quadrante, a região entre a meia elipse (x − 1)² + y²/4 = 1 (embaixo, de (0, 0) a (2, 0), com topo em (1, 2)) e a elipse x²/4 + y²/16 = 1 (em cima, de (0, 4) a (2, 0)).",
  caption: "A região: acima de y = 2√(2x − x²) e abaixo de y = 2√(4 − x²), com 0 ≤ x ≤ 2",
  x: [-1.5, 4.5],
  y: [-0.3, 4.3],
  curves: [
    { f: between(0, 2, (x) => 2 * Math.sqrt(4 - x * x)), label: "y = 2√(4 − x²)", color: 1 },
    { f: between(0, 2, (x) => 2 * Math.sqrt(Math.max(0, 2 * x - x * x))), label: "y = 2√(2x − x²)", color: 2 },
  ],
  area: {
    top: (x) => 2 * Math.sqrt(4 - x * x),
    bottom: (x) => 2 * Math.sqrt(Math.max(0, 2 * x - x * x)),
    from: 0,
    to: 2,
  },
  points: [
    { x: 0, y: 4, label: "(0, 4)" },
    { x: 1, y: 2, label: "(1, 2)" },
    { x: 2, y: 0, label: "(2, 0)" },
  ],
};

const arch2023_1_q4: Plot = {
  alt: "O arco y = cos x, de (−π/2, 0) até (π/2, 0), com topo em (0, 1). A região D fica entre o arco e o eixo x.",
  caption: "C: o arco de y = cos x, percorrido da esquerda para a direita; D é a região embaixo dele",
  x: [-2.2, 2.2],
  y: [-0.3, 1.3],
  curves: [{ f: between(-Math.PI / 2, Math.PI / 2, Math.cos), label: "C: y = cos x", color: 1 }],
  area: { top: Math.cos, bottom: () => 0, from: -Math.PI / 2, to: Math.PI / 2 },
  points: [
    { x: -Math.PI / 2, y: 0, label: "início" },
    { x: Math.PI / 2, y: 0, label: "fim" },
  ],
};

// triângulo equilátero de lado √10 com A = (0, 2) e B = (1, −1)
const TRI_C: [number, number] = [0.5 - (3 * Math.sqrt(3)) / 2, 0.5 - Math.sqrt(3) / 2];
const triangle2023_1_q5: Plot = {
  alt: "Triângulo equilátero com vértices A = (0, 2), B = (1, −1) e C ≈ (−2,1; −0,37), à esquerda. A origem fica dentro do triângulo.",
  caption: "Γ: o triângulo ABC (a origem está dentro dele)",
  x: [-3, 2],
  y: [-1.5, 2.5],
  curves: [{ f: nothing, label: "Γ", color: 1 }],
  paths: [
    { at: segment(0, 2, TRI_C[0], TRI_C[1]), t: [0, 1], color: 1 },
    { at: segment(TRI_C[0], TRI_C[1], 1, -1), t: [0, 1], color: 1 },
    { at: segment(1, -1, 0, 2), t: [0, 1], color: 1 },
    { at: segment(-2.9, 0, 1.9, 0), t: [0, 1], color: 3 },
    { at: segment(0, -1.4, 0, 2.4), t: [0, 1], color: 3 },
  ],
  points: [
    { x: 0, y: 2, label: "A" },
    { x: 1, y: -1, label: "B" },
    { x: TRI_C[0], y: TRI_C[1], label: "C" },
    { x: 0, y: 0, label: "O" },
  ],
  hideLegend: true,
};

export const c3_p1_2023_1: Exam = {
  slug: "p1-2023-1",
  title: "P1",
  semester: "2023.1",
  details: "Cálculo 3, Primeira Prova",
  questions: [
    q(
      "Questão 1",
      r`Seja $$I=\int_0^2\int_{2\sqrt{2x-x^2}}^{2\sqrt{4-x^2}}f(x,y)\,dy\,dx$$

a) Trocar a ordem de integração da integral $I$;

b) Escrever a integral $I$ em coordenadas polares $(\rho,t)$ supondo que a origem do sistema de coordenadas polares coincide com a origem do sistema de coordenadas cartesianas e o ângulo polar se calcula no sentido anti-horário da parte positiva do eixo $OX$.`,
      [
        r`**As curvas.** $y=2\sqrt{4-x^2}\Rightarrow\frac{y^2}4=4-x^2\Rightarrow\frac{x^2}4+\frac{y^2}{16}=1$: elipse centrada na origem, com semieixos 2 (em $x$) e 4 (em $y$). E $y=2\sqrt{2x-x^2}\Rightarrow\frac{y^2}4=2x-x^2\Rightarrow(x-1)^2+\frac{y^2}4=1$: elipse centrada em $(1,0)$, com semieixos 1 e 2. Ambas na metade de cima ($y\ge0$).`,
        r`**A região.** Para $0\le x\le2$, entre a elipse pequena (embaixo) e a grande (em cima). As duas passam por $(2,0)$, e a pequena também por $(0,0)$. É a parte do quarto de elipse grande que fica **fora** da elipse pequena (veja o gráfico).`,
        r`**(a) Fatiando na horizontal.** $y$ vai de $0$ a $4$. A borda direita é sempre a elipse grande: $x=\sqrt{4-\frac{y^2}4}$. A elipse pequena só existe até $y=2$ (seu topo, em $(1,2)$), e lá $x=1\pm\sqrt{1-\frac{y^2}4}$.`,
        r`**(a) Para $0\le y\le2$** a horizontal cruza o "buraco" da elipse pequena, e a região tem dois pedaços: $0\le x\le1-\sqrt{1-\frac{y^2}4}$ (à esquerda do buraco) e $1+\sqrt{1-\frac{y^2}4}\le x\le\sqrt{4-\frac{y^2}4}$ (à direita). **Para $2\le y\le4$**, só $0\le x\le\sqrt{4-\frac{y^2}4}$.`,
        r`**(a) Resultado:** $$I=\int_0^2\left[\int_0^{1-\sqrt{1-y^2/4}}f\,dx+\int_{1+\sqrt{1-y^2/4}}^{\sqrt{4-y^2/4}}f\,dx\right]dy+\int_2^4\int_0^{\sqrt{4-y^2/4}}f\,dx\,dy.$$`,
        r`**(b) Elipse grande em polares.** $\frac{\rho^2\cos^2t}4+\frac{\rho^2\sin^2t}{16}=1\Rightarrow\rho^2\left(4\cos^2t+\sin^2t\right)=16\Rightarrow\rho=\dfrac{4}{\sqrt{1+3\cos^2t}}$ (usando $\sin^2t=1-\cos^2t$).`,
        r`**(b) Elipse pequena em polares.** Abrindo: $x^2-2x+\frac{y^2}4=0\Rightarrow\rho^2\left(\cos^2t+\frac{\sin^2t}4\right)=2\rho\cos t\Rightarrow\rho=\dfrac{8\cos t}{4\cos^2t+\sin^2t}=\dfrac{8\cos t}{1+3\cos^2t}$.`,
        r`**(b) Ordem.** Cada semirreta da origem, com $0\le t\le\frac\pi2$, sai da elipse pequena e entra na grande. Dá para conferir que a pequena vem antes: $\frac{8c}{1+3c^2}\le\frac4{\sqrt{1+3c^2}}\iff2c\le\sqrt{1+3c^2}\iff c^2\le1$. ✓ Não esqueça o jacobiano $\rho$: $$I=\int_0^{\pi/2}\int_{\frac{8\cos t}{1+3\cos^2t}}^{\frac{4}{\sqrt{1+3\cos^2t}}}f(\rho\cos t,\rho\sin t)\,\rho\,d\rho\,dt.$$`,
      ],
      r`(a) $I=\int_0^2\Big[\int_0^{1-\sqrt{1-y^2/4}}f\,dx+\int_{1+\sqrt{1-y^2/4}}^{\sqrt{4-y^2/4}}f\,dx\Big]dy+\int_2^4\int_0^{\sqrt{4-y^2/4}}f\,dx\,dy$. (b) $I=\int_0^{\pi/2}\int_{8\cos t/(1+3\cos^2t)}^{4/\sqrt{1+3\cos^2t}}f(\rho\cos t,\rho\sin t)\,\rho\,d\rho\,dt$.`,
      { solutionPlot: region2023_1_q1 },
    ),
    q(
      "Questão 2",
      r`Calcule a integral dupla efetuando uma mudança de variáveis apropriadas $$\iint_Re^{x+y}(x-y)^2\,dA,$$ onde $R$ é a região limitada pelo quadrado $|x+1|+|y+1|=1$.`,
      [
        r`**Que quadrado é esse.** $|X|+|Y|\le1$ é um quadrado "em pé" (um losango) com vértices em $(\pm1,0)$ e $(0,\pm1)$. Com $X=x+1$ e $Y=y+1$, o nosso está centrado em $(-1,-1)$, com lados nas direções diagonais.`,
        r`**As variáveis certas.** Os lados são retas com $x+y$ ou $x-y$ constante, e o integrando também usa essas expressões. Tome $u=x+y$ e $v=x-y$.`,
        r`**Limites.** $|X|+|Y|\le1$ equivale a $|X+Y|\le1$ e $|X-Y|\le1$. Aqui $X+Y=u+2$ e $X-Y=v$. Então $-1\le u+2\le1$, ou seja, $-3\le u\le-1$, e $-1\le v\le1$. Um retângulo!`,
        r`**Jacobiano.** $\left|\dfrac{\partial(u,v)}{\partial(x,y)}\right|=\left|\begin{vmatrix}1&1\\1&-1\end{vmatrix}\right|=2$, então $dA=\frac12\,du\,dv$.`,
        r`**A integral se separa:** $$\frac12\int_{-3}^{-1}e^u\,du\int_{-1}^1v^2\,dv=\frac12\left(e^{-1}-e^{-3}\right)\cdot\frac23=\frac{e^{-1}-e^{-3}}{3}\approx0{,}106.$$`,
      ],
      r`$\dfrac{e^{-1}-e^{-3}}{3}$`,
    ),
    q(
      "Questão 3",
      r`Calcule o volume do sólido $V$ dado por: $$V=\left\{(x,y,z)\in\mathbb R^3\mid x^2+y^2+z^2\ge1,\ x^2+y^2+(z-1)^2\le1\right\}.$$`,
      [
        r`**Que sólido é esse.** É a bola de raio 1 centrada em $(0,0,1)$, **tirando** o que está dentro da bola de raio 1 centrada na origem.`,
        r`**Em esféricas.** $\rho\ge1$ (fora da primeira) e $\rho^2\le2\rho\cos\varphi\Rightarrow\rho\le2\cos\varphi$ (dentro da segunda). Só sobra algo se $1\le2\cos\varphi$, ou seja, $\varphi\le\frac\pi3$.`,
        r`**Montando:** $$V=\int_0^{2\pi}\int_0^{\pi/3}\int_1^{2\cos\varphi}\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta=\frac{2\pi}3\int_0^{\pi/3}\left(8\cos^3\varphi-1\right)\sin\varphi\,d\varphi.$$`,
        r`**Integrando** com $u=\cos\varphi$: $\int8\cos^3\varphi\sin\varphi\,d\varphi=-2\cos^4\varphi$, que de $0$ a $\frac\pi3$ dá $2-\frac2{16}=\frac{15}8$. E $\int_0^{\pi/3}\sin\varphi\,d\varphi=\frac12$. Diferença: $\frac{15}8-\frac48=\frac{11}8$.`,
        r`**Volume:** $V=\frac{2\pi}3\cdot\frac{11}8=\dfrac{11\pi}{12}$.`,
        r`**Conferência por geometria.** A interseção das duas bolas é uma lente formada por duas calotas de altura $\frac12$: $2\cdot\frac{\pi h^2(3R-h)}3=2\cdot\frac{\pi\cdot\frac14\cdot\frac52}{3}=\frac{5\pi}{12}$. Bola inteira menos lente: $\frac{4\pi}3-\frac{5\pi}{12}=\frac{11\pi}{12}$. ✓`,
      ],
      r`$\dfrac{11\pi}{12}$`,
    ),
    q(
      "Questão 4",
      r`Calcule a integral de linha do campo vetorial $$\int_C\left(e^{-x}+y^2\right)dx+\left(e^{-y}+x^2\right)dy$$ onde o contorno $C$ consiste de um pedaço de curva de equação $y=\cos x$, com ponto inicial $\left(-\frac\pi2,0\right)$ e ponto final $\left(\frac\pi2,0\right)$.`,
      [
        r`**Separando o que é fácil.** $e^{-x}dx+e^{-y}dy$ é o gradiente de $-e^{-x}-e^{-y}$: só importam as pontas. Sobra $y^2dx+x^2dy$, que precisa de conta.`,
        r`**Parte conservativa.** $\left[-e^{-x}-e^{-y}\right]$ de $\left(-\frac\pi2,0\right)$ a $\left(\frac\pi2,0\right)$: $\left(-e^{-\pi/2}-1\right)-\left(-e^{\pi/2}-1\right)=e^{\pi/2}-e^{-\pi/2}$.`,
        r`**Parte restante, direto.** Na curva, $y=\cos x$ e $dy=-\sin x\,dx$: $\displaystyle\int_{-\pi/2}^{\pi/2}\left(\cos^2x-x^2\sin x\right)dx$. O termo $x^2\sin x$ é **ímpar** e integra a zero num intervalo simétrico. E $\int_{-\pi/2}^{\pi/2}\cos^2x\,dx=\frac\pi2$.`,
        r`**Confirmando com Green** (outro caminho, para quem preferir). Feche $C$ com o segmento $S$ do eixo $x$, de $\left(\frac\pi2,0\right)$ a $\left(-\frac\pi2,0\right)$. Isso contorna a região $D$ sob o arco no sentido **horário** (o arco vai da esquerda para a direita por cima). Rotacional: $2x-2y$. Então $\oint=-\iint_D(2x-2y)\,dA=2\iint_Dy\,dA=2\int_{-\pi/2}^{\pi/2}\frac{\cos^2x}2dx=\frac\pi2$ (o $\iint x$ some por simetria).`,
        r`**O segmento.** Em $S$, $y=0$ e $dy=0$: $\int_{\pi/2}^{-\pi/2}e^{-x}dx=e^{-\pi/2}-e^{\pi/2}$. Logo $\int_C=\frac\pi2-\left(e^{-\pi/2}-e^{\pi/2}\right)$, o mesmo resultado.`,
        r`**Total:** $\dfrac\pi2+e^{\pi/2}-e^{-\pi/2}=\dfrac\pi2+2\sinh\dfrac\pi2\approx6{,}17$.`,
      ],
      r`$\dfrac{\pi}{2}+e^{\pi/2}-e^{-\pi/2}$`,
      { solutionPlot: arch2023_1_q4 },
    ),
    q(
      "Questão 5",
      r`Seja $\Gamma$ o contorno do triângulo equilátero com vértices $A(0,2)$, $B(1,-1)$ e o terceiro vértice $C$ localizado como apresentado na figura. Considerando $\Gamma$ orientado no sentido anti-horário, calcule $$I=\int_\Gamma\left(-\frac{4y}{x^2+y^2}-3y\right)dx+\left(\frac{4x}{x^2+y^2}+2x\right)dy$$`,
      [
        r`**Separando.** $F=4\cdot\underbrace{\frac{(-y,\ x)}{x^2+y^2}}_{\text{"campo do ângulo"}}+\underbrace{(-3y,\ 2x)}_{\text{suave}}$.`,
        r`**A origem está dentro do triângulo?** Isso decide tudo. O lado $AB$ cruza o eixo $x$ em $x=\frac23$, à direita da origem. Calculando $C$ (abaixo), os lados $AC$ e $BC$ passam à esquerda e abaixo da origem. A figura confirma: **a origem é interior**.`,
        r`**Onde está $C$.** $|AB|=\sqrt{1+9}=\sqrt{10}$. $C$ fica no ponto médio $\left(\frac12,\frac12\right)$ mais a altura $\frac{\sqrt3}2\sqrt{10}$ na direção perpendicular a $AB$, para a esquerda, $\frac{(-3,-1)}{\sqrt{10}}$: $C=\left(\frac12-\frac{3\sqrt3}2,\ \frac12-\frac{\sqrt3}2\right)\approx(-2{,}10;\ -0{,}37)$.`,
        r`**Parte singular.** $\frac{(-y,\,x)}{x^2+y^2}$ tem rotacional zero fora da origem e dá $2\pi$ em qualquer curva que dê uma volta anti-horária em torno dela. É o mesmo argumento de Green na região entre $\Gamma$ e um círculo pequeno. Com o fator 4: $4\cdot2\pi=8\pi$.`,
        r`**Parte suave.** Green direto: $\frac{\partial}{\partial x}(2x)-\frac{\partial}{\partial y}(-3y)=2+3=5$. Então a integral é $5\cdot\text{área}$. Triângulo equilátero de lado $\ell=\sqrt{10}$: área $\frac{\sqrt3}4\ell^2=\frac{5\sqrt3}2$. Contribuição: $\frac{25\sqrt3}2$.`,
        r`**Total:** $I=8\pi+\dfrac{25\sqrt3}{2}\approx46{,}78$.`,
      ],
      r`$I=8\pi+\dfrac{25\sqrt3}{2}$`,
      { statementPlot: triangle2023_1_q5 },
    ),
  ],
};
