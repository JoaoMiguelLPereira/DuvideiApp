import type { Plot } from "@/content/aulas/types";

import type { Exam, ExamQuestion } from "./types";

/**
 * Primeiras provas de Cálculo III da UFRJ (2025.1, 2025.2, 2026.1 e 2026.2).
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

// ---------------------------------------------------------------- 2026.2

const region2026_2_q1: Plot = {
  alt: "Região entre a parábola deitada x = y² − 1 (à esquerda) e a reta x = 3y/2 (à direita), com y de 0 a 2. Ela começa no segmento de x = −1 a x = 0 sobre o eixo x e termina no ponto (3, 2), onde a reta encontra a parábola.",
  caption: "A região das duas integrais juntas: à esquerda a parábola x = y² − 1, à direita a reta x = 3y/2",
  x: [-1.5, 3.5],
  y: [-0.6, 2.7],
  curves: [
    { f: between(-1, 3, (x) => Math.sqrt(x + 1)), label: "y = √(x + 1)", color: 1 },
    { f: between(0, 3, (x) => (2 * x) / 3), label: "y = 2x/3", color: 2 },
  ],
  area: {
    top: (x) => Math.sqrt(x + 1),
    bottom: (x) => (x <= 0 ? 0 : (2 * x) / 3),
    from: -1,
    to: 3,
  },
  guides: [{ x: 0 }],
  points: [
    { x: -1, y: 0, label: "(−1, 0)" },
    { x: 3, y: 2, label: "(3, 2)" },
  ],
};

const region2026_2_q2: Plot = {
  alt: "No primeiro quadrante, o arco do círculo de raio √(3/2) e o arco da elipse x² + y²/3 = 1, que se cruzam no ponto (√3/2, √3/2), sobre a reta y = x. Abaixo da reta, o círculo fica por fora da elipse; acima dela, a elipse fica por fora do círculo. A região Ω são as duas 'lúnulas' entre as curvas: uma encostada no eixo x e outra encostada no eixo y.",
  caption: "Ω = o que fica entre as duas curvas: abaixo de y = x (círculo por fora) e acima de y = x (elipse por fora)",
  x: [-0.3, 2.85],
  y: [-0.2, 1.9],
  curves: [{ f: (x) => x, label: "y = x", color: 3, dashed: true }],
  paths: [
    { at: ellipse(0, 0, Math.sqrt(1.5), Math.sqrt(1.5)), t: [0, Math.PI / 2], color: 1 },
    { at: ellipse(0, 0, 1, Math.sqrt(3)), t: [0, Math.PI / 2], color: 2 },
  ],
  points: [
    { x: Math.sqrt(3) / 2, y: Math.sqrt(3) / 2, label: "(√3/2, √3/2)" },
    { x: 1.12, y: 0.25, label: "Ω" },
    { x: 0.25, y: 1.42, label: "Ω" },
    { x: Math.sqrt(1.5), y: 0, label: "C" },
    { x: 0, y: Math.sqrt(3), label: "E" },
  ],
  hideLegend: true,
};

const rose2026_2_q4: Plot = {
  alt: "Rosácea de três pétalas r = cos 3θ: uma pétala apontando para a direita, sobre o eixo x, e duas outras apontando para cima-esquerda (ângulo 120°) e baixo-esquerda (240°). A pétala de cima-esquerda, inteira no 2º quadrante, está destacada.",
  caption: "r = cos 3θ: a pétala destacada (θ de π/2 a 5π/6) é o trecho no 2º quadrante",
  x: [-1.65, 1.65],
  y: [-1.1, 1.1],
  curves: [{ f: nothing, label: "C", color: 1 }],
  paths: [
    { at: polar((t) => Math.cos(3 * t)), t: [0, Math.PI], color: 3 },
    { at: polar((t) => Math.cos(3 * t)), t: [Math.PI / 2, (5 * Math.PI) / 6], color: 1 },
    { at: segment(-1.5, 0, 1.5, 0), t: [0, 1], color: 3 },
    { at: segment(0, -1, 0, 1), t: [0, 1], color: 3 },
  ],
  hideLegend: true,
};

export const c3_p1_2026_2: Exam = {
  slug: "p1-2026-2",
  title: "P1",
  semester: "2026.2",
  details: "Cálculo 3, Primeira Prova",
  questions: [
    q(
      "Questão 1",
      r`Calcule: $$I=\int_{-1}^{0}\int_{0}^{\sqrt{x+1}}\frac{e^y}{2y+1}\,dy\,dx+\int_{0}^{3}\int_{2x/3}^{\sqrt{x+1}}\frac{e^y}{2y+1}\,dy\,dx$$`,
      [
        r`**Por que não dá para integrar como está.** A primeira integral pede $\int\frac{e^y}{2y+1}dy$, que não tem primitiva elementar. Quando isso acontece numa integral dupla, o recado da prova é quase sempre: **troque a ordem de integração**.`,
        r`**Desenhando a primeira parte.** $-1\le x\le0$ e $0\le y\le\sqrt{x+1}$: a região fica entre o eixo $x$ ($y=0$) e a curva $y=\sqrt{x+1}$, que é a parábola deitada $x=y^2-1$ (eleve ao quadrado: $y^2=x+1$).`,
        r`**Desenhando a segunda parte.** $0\le x\le3$ e $\dfrac{2x}3\le y\le\sqrt{x+1}$: entre a reta $y=\frac{2x}3$ (ou $x=\frac{3y}2$) e a mesma parábola. Onde elas se encontram? $\frac{2x}3=\sqrt{x+1}\Rightarrow\frac{4x^2}9=x+1\Rightarrow4x^2-9x-9=0\Rightarrow x=3$ (a outra raiz, $-\frac34$, é negativa). Em $x=3$, $y=2$.`,
        r`**Juntando.** As duas partes se encaixam (a reta $x=0$ é só a costura) e formam uma região só, com $y$ indo de $0$ a $2$. Para cada $y$ fixo, andando na horizontal, entra-se pela parábola e sai-se pela reta: $$y^2-1\le x\le\frac{3y}{2},\qquad0\le y\le2.$$ (Veja o gráfico.)`,
        r`**Integral com a ordem trocada.** $$I=\int_0^2\int_{y^2-1}^{3y/2}\frac{e^y}{2y+1}\,dx\,dy=\int_0^2\frac{e^y}{2y+1}\left(\frac{3y}2-y^2+1\right)dy.$$ Agora a integral de dentro é em $x$, e $\frac{e^y}{2y+1}$ é constante para ela: só multiplica o comprimento do intervalo.`,
        r`**O truque que a prova esconde.** Fatore o comprimento: $\frac{3y}2-y^2+1=-\left(y^2-\frac32y-1\right)=-(y-2)\left(y+\frac12\right)=\dfrac{(2-y)(2y+1)}{2}$. O fator $2y+1$ **cancela** com o denominador! Sobra $$I=\frac12\int_0^2(2-y)\,e^y\,dy.$$`,
        r`**Por partes** ($u=2-y$, $dv=e^ydy$, $du=-dy$, $v=e^y$): $\int(2-y)e^ydy=(2-y)e^y+\int e^ydy=(3-y)e^y$. Conferindo: a derivada de $(3-y)e^y$ é $-e^y+(3-y)e^y=(2-y)e^y$. ✓`,
        r`**Limites:** $\big[(3-y)e^y\big]_0^2=e^2-3$. Então $I=\dfrac{e^2-3}{2}\approx2{,}19$.`,
      ],
      r`$I=\dfrac{e^2-3}{2}$`,
      {
        solutionPlot: region2026_2_q1,
        understand: r`São **duas integrais duplas somadas**, com o mesmo integrando $\frac{e^y}{2y+1}$. Cada uma descreve um pedaço do plano. A prova quer que você perceba que os dois pedaços juntos formam **uma região só**, e que nessa região a conta fica fácil se você integrar em $x$ primeiro.

**O que você precisa saber antes:** (1) como desenhar a região a partir dos limites de uma integral dupla; (2) como trocar a ordem de integração ($dy\,dx\to dx\,dy$); (3) integração por partes.`,
        hint: r`Não tente integrar $\frac{e^y}{2y+1}$ em $y$: não tem primitiva. **Desenhe as duas regiões, junte numa só e troque a ordem para $dx\,dy$.** Depois fatore o comprimento do intervalo em $x$: aparece um $2y+1$ que cancela.`,
        pitfalls: [
          r`Tentar resolver $\int\frac{e^y}{2y+1}dy$ na marra (substituição, partes...). Não existe primitiva elementar: é o sinal para trocar a ordem.`,
          r`Trocar a ordem **sem desenhar**. Os limites novos saem do desenho, não de "inverter as letras".`,
          r`Esquecer que $y=\sqrt{x+1}$ é a parábola **deitada** $x=y^2-1$ (só a metade de cima, porque a raiz é $\ge0$).`,
          r`Errar o sinal no "por partes": $\int(2-y)e^ydy=(2-y)e^y+\int e^ydy$ (o $du=-dy$ vira $+$).`,
        ],
        takeaway: r`**Integrando sem primitiva numa integral dupla? Troque a ordem.** Receita: (1) desenhe a região a partir dos limites; (2) escolha a outra variável para ficar "por fora" e leia os novos limites no desenho, com retas paralelas ao eixo; (3) faça a integral de dentro (geralmente fica fácil) e procure algo que **cancele**. Duas integrais somadas com o mesmo integrando quase sempre viram uma só depois da troca.`,
      },
    ),
    q(
      "Questão 2",
      r`Considere o círculo $C:x^2+y^2=\frac32$ e a elipse $E:x^2+\frac{y^2}{3}=1$.

**(a)** Mostre que a interseção entre $C$ e $E$ no primeiro quadrante pertence à reta $y=x$.

**(b)** Esboce a região $$\Omega=\left\{(x,y)\in\mathbb R^2\mid x\ge0,\ y\ge0,\ \left(x^2+\frac{y^2}3-1\right)\left(x^2+y^2-\frac32\right)\le0\right\}$$

**(c)** Calcule a área de $\Omega$.`,
      [
        r`**(a) Resolvendo o sistema.** Da elipse, $x^2=1-\frac{y^2}3$. Substituindo no círculo: $1-\frac{y^2}3+y^2=\frac32\Rightarrow\frac{2y^2}3=\frac12\Rightarrow y^2=\frac34$. Voltando: $x^2=1-\frac14=\frac34$. No 1º quadrante, $x=y=\frac{\sqrt3}2$: o ponto está na reta $y=x$. ✓`,
        r`**(b) Lendo a desigualdade.** Um produto de dois números é $\le0$ quando eles têm **sinais opostos** (ou um é zero). O primeiro fator é negativo dentro da elipse e positivo fora; o segundo, negativo dentro do círculo e positivo fora. Então $\Omega$ = pontos **dentro de uma curva e fora da outra**: a região entre as duas.`,
        r`**(b) Quem está por fora onde.** No eixo $x$: o círculo chega a $\sqrt{3/2}\approx1{,}22$ e a elipse a $1$, então ali o círculo está por fora. No eixo $y$: a elipse chega a $\sqrt3\approx1{,}73$ e o círculo a $1{,}22$, então a elipse está por fora. Elas trocam de posição no cruzamento, em $y=x$. O esboço tem duas "lúnulas": uma encostada no eixo $x$ (abaixo de $y=x$) e outra no eixo $y$ (acima). Veja o gráfico.`,
        r`**(c) Por que polares.** As duas curvas são centradas na origem e o ponto de troca é o ângulo $\theta=\frac\pi4$. Em polares, a área entre duas curvas $r=r_1(\theta)$ e $r=r_2(\theta)$ é $\displaystyle\int\frac12\left(r_2^2-r_1^2\right)d\theta$ (área de um setor: $\frac12r^2d\theta$). Só precisamos de $r^2$ de cada curva.`,
        r`**(c) As curvas em polares.** Círculo: $r^2=\frac32$. Elipse: $r^2\cos^2\theta+\frac{r^2\sin^2\theta}{3}=1\Rightarrow r^2=\dfrac{3}{3\cos^2\theta+\sin^2\theta}=\dfrac{3}{1+2\cos^2\theta}$.`,
        r`**(c) A integral da elipse.** Precisamos de $\displaystyle\int\frac{3\,d\theta}{1+2\cos^2\theta}$. Divida em cima e embaixo por $\cos^2\theta$: $\displaystyle\int\frac{3\sec^2\theta\,d\theta}{\sec^2\theta+2}=\int\frac{3\sec^2\theta\,d\theta}{\tan^2\theta+3}$. Com $u=\tan\theta$, $du=\sec^2\theta\,d\theta$: $\displaystyle\int\frac{3\,du}{u^2+3}=\sqrt3\arctan\frac{u}{\sqrt3}$.`,
        r`**(c) Valores.** De $0$ a $\frac\pi4$ ($u$ de $0$ a $1$): $\sqrt3\arctan\frac1{\sqrt3}=\sqrt3\cdot\frac\pi6$. De $\frac\pi4$ a $\frac\pi2$ ($u$ de $1$ a $\infty$): $\sqrt3\left(\frac\pi2-\frac\pi6\right)=\sqrt3\cdot\frac\pi3$.`,
        r`**(c) Lúnula de baixo** ($0\le\theta\le\frac\pi4$, círculo por fora): $A_1=\frac12\left[\frac32\cdot\frac\pi4-\frac{\sqrt3\pi}6\right]=\frac{3\pi}{16}-\frac{\sqrt3\pi}{12}\approx0{,}136$.`,
        r`**(c) Lúnula de cima** ($\frac\pi4\le\theta\le\frac\pi2$, elipse por fora): $A_2=\frac12\left[\frac{\sqrt3\pi}3-\frac32\cdot\frac\pi4\right]=\frac{\sqrt3\pi}6-\frac{3\pi}{16}\approx0{,}318$.`,
        r`**(c) Somando:** os $\frac{3\pi}{16}$ se cancelam e $A=\frac{\sqrt3\pi}6-\frac{\sqrt3\pi}{12}=\dfrac{\sqrt3\,\pi}{12}\approx0{,}45$.`,
      ],
      r`(a) O ponto de encontro é $\left(\frac{\sqrt3}2,\frac{\sqrt3}2\right)$, sobre $y=x$. (b) Duas lúnulas entre as curvas. (c) Área $=\dfrac{\sqrt3\,\pi}{12}$.`,
      {
        solutionPlot: region2026_2_q2,
        understand: r`Temos um **círculo** (raio $\sqrt{3/2}$) e uma **elipse** (mais alta do que larga), os dois centrados na origem. (a) pede o ponto onde eles se cruzam; (b) pede para entender uma região escrita como "produto $\le0$"; (c) pede a área dessa região.

**O que você precisa saber antes:** resolver sistema por substituição; regra de sinais de um produto; área em coordenadas polares, $A=\frac12\int r^2\,d\theta$.`,
        hint: r`Produto $\le0$ significa **sinais opostos**: dentro de uma curva e fora da outra. As curvas trocam de posição em $\theta=\frac\pi4$. Use polares: área $=\frac12\int\left(r_{\text{fora}}^2-r_{\text{dentro}}^2\right)d\theta$, separando em $[0,\frac\pi4]$ e $[\frac\pi4,\frac\pi2]$.`,
        pitfalls: [
          r`Achar que $\Omega$ é "dentro das duas" ou "dentro de uma só". Produto $\le0$ = **exatamente uma** das expressões é negativa.`,
          r`Usar a mesma curva por fora no quadrante inteiro. Abaixo de $y=x$ o círculo está por fora; acima, a elipse.`,
          r`Escrever a área polar como $\int r\,d\theta$. O certo é $\frac12\int r^2\,d\theta$ (área de setor).`,
          r`Travar em $\int\frac{d\theta}{1+2\cos^2\theta}$. O truque é dividir por $\cos^2\theta$ e substituir $u=\tan\theta$.`,
        ],
        takeaway: r`**Região "entre duas curvas centradas na origem" → polares.** Receita: (1) ache onde as curvas se cruzam (isso dá os ângulos que separam os pedaços); (2) em cada pedaço, veja qual curva está por fora; (3) some $\frac12\int\left(r_{\text{fora}}^2-r_{\text{dentro}}^2\right)d\theta$. Para elipse, escreva $r^2=\frac{1}{\cos^2\theta/a^2+\sin^2\theta/b^2}$ e integre com $u=\tan\theta$.`,
      },
    ),
    q(
      "Questão 3",
      r`Seja $\Omega\subset\mathbb R^2$ a região contida no primeiro quadrante delimitada pelas curvas $x^2+y^2=2$, $x^2+y^2=12$, $yx^{-2}=1$ e $y=0$. Determine o valor da integral $$I=\iint_\Omega\frac{x^2+2y^2}{x^3}\,d\Omega$$`,
      [
        r`**Ler as curvas como "níveis".** As fronteiras são $x^2+y^2=2$ e $x^2+y^2=12$ (mesma expressão, valores diferentes) e $\frac{y}{x^2}=1$ e $y=0$, que é $\frac y{x^2}=0$. Isso pede a mudança $$u=x^2+y^2,\qquad v=\frac{y}{x^2}.$$ Na região, $2\le u\le12$ e $0\le v\le1$: um **retângulo** no plano $uv$.`,
        r`**O jacobiano.** $\dfrac{\partial(u,v)}{\partial(x,y)}=\begin{vmatrix}2x&2y\\-\frac{2y}{x^3}&\frac1{x^2}\end{vmatrix}=\frac{2x}{x^2}+\frac{4y^2}{x^3}=\frac{2x^2+4y^2}{x^3}=\frac{2\left(x^2+2y^2\right)}{x^3}.$`,
        r`**A surpresa.** O integrando é exatamente metade do jacobiano: $\dfrac{x^2+2y^2}{x^3}=\dfrac12\cdot\dfrac{\partial(u,v)}{\partial(x,y)}$. Foi por isso que a prova escolheu esse integrando.`,
        r`**Trocando a área.** $d\Omega=dx\,dy=\left|\dfrac{\partial(x,y)}{\partial(u,v)}\right|du\,dv$, e esse jacobiano é o **inverso** do que calculamos. Então integrando $\times\,dx\,dy=\frac12\cdot\frac{\partial(u,v)}{\partial(x,y)}\cdot\frac{\partial(x,y)}{\partial(u,v)}\,du\,dv=\frac12\,du\,dv$ (tudo positivo, pois $x>0$).`,
        r`**Conta final:** $I=\displaystyle\int_0^1\int_2^{12}\frac12\,du\,dv=\frac12\cdot10\cdot1=5.$`,
        r`**Por que a mudança é válida.** Em cada parábola $y=vx^2$ (com $v$ fixo), $u=x^2+v^2x^4$ só cresce com $x>0$: cada par $(u,v)$ vem de um único ponto. A transformação é injetora na região.`,
      ],
      r`$I=5$`,
      {
        understand: r`A região tem **quatro fronteiras curvas** (dois círculos e duas "parábolas", já que $y=0$ é o caso $\frac{y}{x^2}=0$). Em $x$ e $y$ ela é horrível de descrever; a prova quer uma **mudança de variáveis** que a transforme num retângulo.

**O que você precisa saber antes:** mudança de variáveis em integral dupla, $dx\,dy=\left|\frac{\partial(x,y)}{\partial(u,v)}\right|du\,dv$, e o fato de que esse jacobiano é o **inverso** de $\frac{\partial(u,v)}{\partial(x,y)}$.`,
        hint: r`Chame de $u$ e $v$ as expressões que aparecem nas fronteiras: $u=x^2+y^2$ e $v=\frac{y}{x^2}$. A região vira $2\le u\le12$, $0\le v\le1$. Calcule $\frac{\partial(u,v)}{\partial(x,y)}$ e compare com o integrando.`,
        pitfalls: [
          r`Tentar polares: o círculo fica bom, mas a parábola $y=x^2$ não. Quando as fronteiras vêm em pares "mesma expressão = constante", a mudança é $u,v$ = essas expressões.`,
          r`Multiplicar pelo jacobiano errado. Você calcula $\frac{\partial(u,v)}{\partial(x,y)}$ (fácil), mas o $dx\,dy$ pede o **inverso** dele.`,
          r`Ler $yx^{-2}=1$ como $y=x^{-2}$. É $\frac{y}{x^2}=1$, ou seja, $y=x^2$.`,
        ],
        takeaway: r`**Fronteiras do tipo $g(x,y)=a$, $g(x,y)=b$, $h(x,y)=c$, $h(x,y)=d$? Faça $u=g$, $v=h$.** A região vira um retângulo. Calcule $J=\frac{\partial(u,v)}{\partial(x,y)}$ (derivar é mais fácil que inverter) e use $dx\,dy=\frac{du\,dv}{|J|}$. Se o integrando for múltiplo de $J$, a integral vira só a área do retângulo.`,
      },
    ),
    q(
      "Questão 4",
      r`Considere a curva $C$ no plano cartesiano dada pela equação $$\left(x^2+y^2+3x\right)\left(x^2+y^2\right)=4x^3$$

**(a)** Encontre a equação de $C$ em coordenadas polares (Dica: use a relação $4\cos^3\theta-3\cos\theta-\cos(3\theta)=0$).

**(b)** Calcule a integral de linha da função $f(x,y)=\sqrt{\dfrac{x^2+y^2}{9-8x^2-8y^2}}$ sobre o trecho de $C$ localizado no $2^\circ$ quadrante.`,
      [
        r`**(a) Substituindo.** Com $x=r\cos\theta$ e $x^2+y^2=r^2$: $\left(r^2+3r\cos\theta\right)r^2=4r^3\cos^3\theta$, ou seja, $r^3\left(r+3\cos\theta\right)=4r^3\cos^3\theta$.`,
        r`**(a) Dividindo por $r^3$** (a origem, $r=0$, já está na curva): $r=4\cos^3\theta-3\cos\theta$. Pela dica, isso é $\cos3\theta$: $$C:\ r=\cos3\theta,$$ uma **rosácea de três pétalas**.`,
        r`**(b) Qual trecho está no 2º quadrante.** As pétalas ficam onde $\cos3\theta\ge0$, centradas em $\theta=0,\ \frac{2\pi}3,\ \frac{4\pi}3$. A pétala centrada em $\frac{2\pi}3$ vai de $\theta=\frac\pi2$ a $\theta=\frac{5\pi}6$ (onde $3\theta$ vai de $\frac{3\pi}2$ a $\frac{5\pi}2$ e o cosseno é $\ge0$). Ela está **inteira** no 2º quadrante.`,
        r`**(b) Elemento de arco em polares.** Para $r=r(\theta)$: $ds=\sqrt{r^2+\left(\frac{dr}{d\theta}\right)^2}\,d\theta$. Aqui $r'=-3\sin3\theta$, então $ds=\sqrt{\cos^23\theta+9\sin^23\theta}\,d\theta=\sqrt{1+8\sin^23\theta}\,d\theta$.`,
        r`**(b) A função em polares.** $f=\sqrt{\dfrac{r^2}{9-8r^2}}=\dfrac{r}{\sqrt{9-8r^2}}$. Na curva, $9-8\cos^23\theta=1+8\left(1-\cos^23\theta\right)=1+8\sin^23\theta$. **É a mesma raiz do $ds$!**`,
        r`**(b) Simplificando:** $f\,ds=\dfrac{\cos3\theta}{\sqrt{1+8\sin^23\theta}}\cdot\sqrt{1+8\sin^23\theta}\,d\theta=\cos3\theta\,d\theta$.`,
        r`**(b) Integrando:** $\displaystyle\int_{\pi/2}^{5\pi/6}\cos3\theta\,d\theta=\left[\frac{\sin3\theta}3\right]_{\pi/2}^{5\pi/6}=\frac{\sin\frac{5\pi}2-\sin\frac{3\pi}2}{3}=\frac{1-(-1)}3=\frac23.$ Positivo, como deve ser: a integral de linha escalar de uma $f\ge0$ não pode dar negativa.`,
      ],
      r`(a) $r=\cos3\theta$. (b) $\displaystyle\int_Cf\,ds=\frac23$.`,
      {
        solutionPlot: rose2026_2_q4,
        understand: r`A curva vem numa equação cartesiana feia. (a) pede para passá-la para polares (a dica entrega a identidade do $\cos3\theta$). (b) pede uma **integral de linha de função escalar** (o "$\int f\,ds$", que soma $f$ ao longo do comprimento da curva) só no pedaço do 2º quadrante.

**O que você precisa saber antes:** $x=r\cos\theta$, $x^2+y^2=r^2$; o formato das rosáceas $r=\cos(n\theta)$; e o elemento de arco em polares, $ds=\sqrt{r^2+(r')^2}\,d\theta$.`,
        hint: r`Em polares a curva é $r=\cos3\theta$. No 2º quadrante está a pétala inteira de $\theta=\frac\pi2$ a $\frac{5\pi}6$. Escreva $f$ e $ds$ em $\theta$: as duas raízes são iguais e se cancelam.`,
        pitfalls: [
          r`Confundir $\int_Cf\,ds$ (função escalar, usa o comprimento $ds$) com $\int_C\vec F\cdot d\vec r$ (campo vetorial). Aqui é o primeiro.`,
          r`Usar $ds=r\,d\theta$. Isso só vale para círculo ($r$ constante). Em geral, $ds=\sqrt{r^2+(r')^2}\,d\theta$.`,
          r`Pegar os limites errados da pétala. Teste: no meio da pétala ($\theta=\frac{2\pi}3$) $r=\cos2\pi=1$, o máximo; nas pontas, $r=0$.`,
          r`Dar resposta negativa. Se $f\ge0$, $\int_Cf\,ds\ge0$ sempre: é uma soma de coisas positivas.`,
        ],
        takeaway: r`**Integral de linha escalar numa curva polar:** $\int_Cf\,ds=\int_{\theta_1}^{\theta_2}f\big(r\cos\theta,r\sin\theta\big)\sqrt{r^2+(r')^2}\,d\theta$. Em prova, a função quase sempre é escolhida para **cancelar a raiz do $ds$**: se aparecer uma raiz feia, procure a mesma raiz no $f$. Para achar a pétala de $r=\cos(n\theta)$, procure onde $r=0$ dos dois lados do ângulo onde $r$ é máximo.`,
      },
    ),
  ],
};

// ---------------------------------------------------------------- 2026.1

const region2026_1_q1: Plot = {
  alt: "Metade esquerda do disco de raio 2 centrado na origem, sem a metade esquerda do disco de raio 1 centrado em (0, 1). Esse buraco fica encostado no eixo y, entre y = 0 e y = 2.",
  caption: "A região: meio disco de raio 2 (x ≤ 0) menos o meio disco x² + (y − 1)² ≤ 1",
  x: [-4.2, 2.7],
  y: [-2.3, 2.3],
  curves: [{ f: nothing, label: "fronteira", color: 1 }],
  paths: [
    { at: ellipse(0, 0, 2, 2), t: [Math.PI / 2, (3 * Math.PI) / 2], color: 1 },
    { at: ellipse(0, 1, 1, 1), t: [Math.PI / 2, (3 * Math.PI) / 2], color: 2 },
    { at: segment(0, -2, 0, 2), t: [0, 1], color: 3 },
  ],
  points: [
    { x: -1.4, y: -0.6, label: "região" },
    { x: -1, y: 1, label: "(−1, 1)" },
    { x: 0, y: 2, label: "(0, 2)" },
    { x: 0, y: -2, label: "(0, −2)" },
  ],
  hideLegend: true,
};

export const c3_p1_2026_1: Exam = {
  slug: "p1-2026-1",
  title: "P1",
  semester: "2026.1",
  details: "Cálculo 3, Primeira Prova",
  questions: [
    q(
      "Questão 1",
      r`**a.** Troque a ordem de integração da integral dupla: $$I=\int_{-2}^{0}\left(\int_{-\sqrt{4-y^2}}^{0}f(x,y)\,dx\right)dy+\int_{0}^{2}\left(\int_{-\sqrt{4-y^2}}^{-\sqrt{2y-y^2}}f(x,y)\,dx\right)dy$$

**b.** Usando mudança polar, determine o valor da integral para $f(x,y)=\sqrt{x^2+y^2}$.`,
      [
        r`**Identificando as curvas.** $x=-\sqrt{4-y^2}$ é a metade esquerda do círculo $x^2+y^2=4$. E $x=-\sqrt{2y-y^2}$ é a metade esquerda de $x^2+y^2=2y$, ou seja, $x^2+(y-1)^2=1$: círculo de raio $1$ centrado em $(0,1)$.`,
        r`**Desenhando.** Parte 1 ($-2\le y\le0$): do círculo grande até o eixo $y$, um quarto de disco no 3º quadrante. Parte 2 ($0\le y\le2$): do círculo grande até o círculo pequeno. Juntas: **o meio disco esquerdo de raio 2, sem o meio disco esquerdo do círculo pequeno** (veja o gráfico).`,
        r`**(a) Fatiando na vertical.** Agora $x$ fica por fora, de $-2$ a $0$. O círculo pequeno só ocupa $-1\le x\le0$, então há dois casos.`,
        r`**(a) Para $-2\le x\le-1$:** a reta vertical só encontra o círculo grande: $-\sqrt{4-x^2}\le y\le\sqrt{4-x^2}$.`,
        r`**(a) Para $-1\le x\le0$:** a vertical atravessa o buraco. Resolvendo $x^2+(y-1)^2=1$: $y=1\pm\sqrt{1-x^2}$. A região fica **abaixo** do buraco, $-\sqrt{4-x^2}\le y\le1-\sqrt{1-x^2}$, e **acima** dele, $1+\sqrt{1-x^2}\le y\le\sqrt{4-x^2}$.`,
        r`**(a) Resultado:** $$I=\int_{-2}^{-1}\int_{-\sqrt{4-x^2}}^{\sqrt{4-x^2}}f\,dy\,dx+\int_{-1}^{0}\left[\int_{-\sqrt{4-x^2}}^{1-\sqrt{1-x^2}}f\,dy+\int_{1+\sqrt{1-x^2}}^{\sqrt{4-x^2}}f\,dy\right]dx$$`,
        r`**(b) As curvas em polares.** Círculo grande: $r=2$. Círculo pequeno: $r^2=2r\sin\theta\Rightarrow r=2\sin\theta$. O meio disco esquerdo é $\frac\pi2\le\theta\le\frac{3\pi}2$. A metade esquerda do círculo pequeno corresponde a $\frac\pi2\le\theta\le\pi$ (em $\theta>\pi$, $\sin\theta<0$ e o círculo pequeno não aparece).`,
        r`**(b) Limites.** Para $\frac\pi2\le\theta\le\pi$: $2\sin\theta\le r\le2$ (sai do buraco e vai até o círculo grande). Para $\pi\le\theta\le\frac{3\pi}2$: $0\le r\le2$. E $f\,dA=r\cdot r\,dr\,d\theta=r^2\,dr\,d\theta$ (não esqueça o $r$ do jacobiano!).`,
        r`**(b) Primeiro pedaço:** $\displaystyle\int_{\pi/2}^{\pi}\frac{8-8\sin^3\theta}{3}\,d\theta=\frac83\left[\frac\pi2-\int_{\pi/2}^{\pi}\sin^3\theta\,d\theta\right]$. Com $\sin^3=(1-\cos^2)\sin$: $\int\sin^3\theta\,d\theta=-\cos\theta+\frac{\cos^3\theta}3$, que de $\frac\pi2$ a $\pi$ dá $\left(1-\frac13\right)-0=\frac23$. Fica $\frac83\left(\frac\pi2-\frac23\right)=\frac{4\pi}3-\frac{16}9$.`,
        r`**(b) Segundo pedaço:** $\displaystyle\int_{\pi}^{3\pi/2}\int_0^2r^2\,dr\,d\theta=\frac83\cdot\frac\pi2=\frac{4\pi}3$.`,
        r`**(b) Total:** $I=\dfrac{8\pi}3-\dfrac{16}9\approx6{,}60$.`,
      ],
      r`(a) Com $x$ por fora: $\int_{-2}^{-1}\int_{-\sqrt{4-x^2}}^{\sqrt{4-x^2}}f\,dy\,dx+\int_{-1}^{0}\Big[\int_{-\sqrt{4-x^2}}^{1-\sqrt{1-x^2}}f\,dy+\int_{1+\sqrt{1-x^2}}^{\sqrt{4-x^2}}f\,dy\Big]dx$. (b) $I=\dfrac{8\pi}3-\dfrac{16}9$.`,
      { solutionPlot: region2026_1_q1 },
    ),
    q(
      "Questão 2",
      r`Calcule a integral dupla $$\iint_\Omega\left(1-y^4\right)\frac{y}{x^9}\,d\Omega$$ sobre o domínio $\Omega$, localizado no $2^\circ$ quadrante e limitado pelas curvas $x^2+y^2=1$, $2x^2+y^2=1$, $y=x^2$ e $y=2x^2$.`,
      [
        r`**Procurando as famílias de curvas.** As parábolas são $\frac{y}{x^2}=1$ e $\frac y{x^2}=2$. As outras duas são $cx^2+y^2=1$ com $c=1$ e $c=2$; isolando $c$: $\frac{1-y^2}{x^2}=1$ e $=2$. Então $$v=\frac{y}{x^2},\qquad w=\frac{1-y^2}{x^2},\qquad1\le v\le2,\quad1\le w\le2.$$`,
        r`**Por que esse par ajuda com o integrando.** $1-y^4=(1-y^2)(1+y^2)$, então $\left(1-y^4\right)\dfrac{y}{x^9}=\underbrace{\frac{y}{x^2}}_{v}\cdot\underbrace{\frac{1-y^2}{x^2}}_{w}\cdot\frac{1+y^2}{x^5}$. Sobra um pedaço $\frac{1+y^2}{x^5}$, que deve vir do jacobiano.`,
        r`**O jacobiano.** $v_x=-\frac{2y}{x^3}$, $v_y=\frac1{x^2}$, $w_x=-\frac{2(1-y^2)}{x^3}$, $w_y=-\frac{2y}{x^2}$. Então $\dfrac{\partial(v,w)}{\partial(x,y)}=v_xw_y-v_yw_x=\frac{4y^2}{x^5}+\frac{2(1-y^2)}{x^5}=\frac{2\left(1+y^2\right)}{x^5}.$ Era o pedaço que sobrou!`,
        r`**Cuidado com o sinal.** No 2º quadrante $x<0$, então $x^5<0$ e o jacobiano é negativo. Na troca de variáveis entra o **módulo**: $\left|\frac{\partial(v,w)}{\partial(x,y)}\right|=-\frac{2(1+y^2)}{x^5}$. Logo $\dfrac{1+y^2}{x^5}=-\dfrac12\left|\dfrac{\partial(v,w)}{\partial(x,y)}\right|$.`,
        r`**Montando.** $dx\,dy=\left|\frac{\partial(x,y)}{\partial(v,w)}\right|dv\,dw$, o inverso do módulo acima. O integrando vezes $dx\,dy$ vira $v\,w\cdot\left(-\frac12\right)dv\,dw$: $$I=-\frac12\int_1^2\int_1^2v\,w\,dv\,dw.$$`,
        r`**Conta:** $\int_1^2v\,dv=\frac{4-1}2=\frac32$, e o mesmo para $w$. $I=-\frac12\cdot\frac32\cdot\frac32=-\dfrac98.$`,
        r`**Sinal faz sentido?** No 2º quadrante, $y>0$ e, dentro do círculo unitário, $1-y^4>0$, mas $x^9<0$. O integrando é negativo em toda a região, então $I<0$. ✓`,
      ],
      r`$I=-\dfrac98$`,
      { points: "2,5 pontos" },
    ),
    q(
      "Questão 3",
      r`Sejam $C$ o trecho da curva plana $x^2+y^2=1$ com $y\ge0$, orientado no sentido de crescimento de $x$, e $$F(x,y)=\left(\frac{-y}{9x^2+4y^2},\ \frac{x}{9x^2+4y^2}+\frac{x^2}{2}\right)$$ campo vetorial. Calcule a integral de linha $\int_CF\cdot dr$ usando o Teorema de Green.`,
      [
        r`**O rotacional.** Escreva $F=G+H$, com $G=\dfrac{(-y,\,x)}{9x^2+4y^2}$ e $H=\left(0,\frac{x^2}2\right)$. Para $G$, com $D=9x^2+4y^2$: $\dfrac{\partial}{\partial x}\dfrac xD=\dfrac{D-18x^2}{D^2}=\dfrac{4y^2-9x^2}{D^2}$ e $\dfrac{\partial}{\partial y}\dfrac{-y}{D}=\dfrac{-D+8y^2}{D^2}=\dfrac{4y^2-9x^2}{D^2}$. A diferença é $0$. Para $H$: $\frac{\partial}{\partial x}\frac{x^2}2=x$. Então $\dfrac{\partial Q}{\partial x}-\dfrac{\partial P}{\partial y}=x$.`,
        r`**O problema da origem.** $G$ não existe em $(0,0)$. Fechar $C$ com o segmento do eixo $x$ de $(1,0)$ a $(-1,0)$ passaria pela origem, e Green não vale. A saída clássica: **contornar a origem por uma curva onde $G$ fique simples**. Como o denominador é $9x^2+4y^2$, use a meia elipse $9x^2+4y^2=1$ (onde $D=1$).`,
        r`**A região de Green.** $R$ = meio disco superior de raio 1 **menos** a meia elipse $9x^2+4y^2\le1$, $y\ge0$. Em $R$, $F$ é suave. A fronteira de $R$, no sentido anti-horário, tem quatro pedaços: o arco do círculo de $(1,0)$ a $(-1,0)$ (que é $-C$); o segmento de $(-1,0)$ a $(-\frac13,0)$; a meia elipse de $(-\frac13,0)$ por cima até $(\frac13,0)$ (chame de $E$); e o segmento de $(\frac13,0)$ a $(1,0)$.`,
        r`**Green em $R$:** $-\int_CF\cdot dr+\int_{\text{segmentos}}F\cdot dr+\int_EF\cdot dr=\iint_Rx\,dA=0$. A integral dupla é zero porque $R$ é simétrica em relação ao eixo $y$ e $x$ é ímpar.`,
        r`**Segmentos.** Neles $y=0$ e $dy=0$, então $F\cdot dr=P\,dx=\dfrac{-0}{9x^2}dx=0$. Somem. Sobra $\int_CF\cdot dr=\int_EF\cdot dr$: trocamos o círculo pela elipse, onde a conta é fácil.`,
        r`**Na elipse.** Parametrize $x=\frac13\cos t$, $y=\frac12\sin t$, então $D=1$. A parte $G$: $-y\,dx+x\,dy=\left(\frac12\sin t\cdot\frac13\sin t+\frac13\cos t\cdot\frac12\cos t\right)dt=\frac16\,dt$. A parte $H$: $\frac{x^2}2dy=\frac{\cos^2t}{18}\cdot\frac{\cos t}2dt=\frac{\cos^3t}{36}dt$.`,
        r`**Sentido de $E$.** Ela vai de $(-\frac13,0)$ por cima até $(\frac13,0)$, ou seja, $t$ de $\pi$ até $0$ (sentido horário, o mesmo de $C$). Parte $G$: $\int_\pi^0\frac16dt=-\frac\pi6$. Parte $H$: $\int_\pi^0\frac{\cos^3t}{36}dt=0$ (o cosseno ao cubo é ímpar em torno de $\frac\pi2$).`,
        r`**Resultado:** $\displaystyle\int_CF\cdot dr=-\frac\pi6$. O sinal negativo vem da orientação: $C$ anda no sentido horário em volta da origem.`,
      ],
      r`$\displaystyle\int_CF\cdot dr=-\frac{\pi}{6}$`,
      { points: "2,5 pontos" },
    ),
    q(
      "Questão 4",
      r`Determine o volume do sólido $W$: $$W=\left\{(x,y,z)\in\mathbb R^3\mid x^2+y^2+z^2\le1;\ x^2+y^2+(z-1)^2\le1;\ x^2+y^2+\left(z-\frac1{\sqrt3}\right)^2\ge\frac13\right\}$$`,
      [
        r`**O que é $W$.** As duas primeiras condições dão a "lente" comum a duas bolas de raio 1, centradas em $(0,0,0)$ e $(0,0,1)$. A terceira **tira** de dentro da lente uma bola de raio $\frac1{\sqrt3}$ centrada em $(0,0,\frac1{\sqrt3})$, que passa pela origem.`,
        r`**Por que esféricas a partir da origem.** As três esferas passam pela origem (ou estão centradas nela). Em coordenadas esféricas ($\rho$, $\varphi$ a partir do eixo $z$), cada uma vira uma fórmula simples para $\rho$.`,
        r`**As três esferas.** $x^2+y^2+z^2\le1\Rightarrow\rho\le1$. $\ x^2+y^2+(z-1)^2\le1\Rightarrow\rho^2-2\rho\cos\varphi\le0\Rightarrow\rho\le2\cos\varphi$. $\ x^2+y^2+\left(z-\frac1{\sqrt3}\right)^2\ge\frac13\Rightarrow\rho^2-\frac{2}{\sqrt3}\rho\cos\varphi\ge0\Rightarrow\rho\ge\frac{2}{\sqrt3}\cos\varphi$.`,
        r`**Então** $\dfrac{2}{\sqrt3}\cos\varphi\le\rho\le\min(1,\,2\cos\varphi)$. Falta ver, para cada $\varphi$, qual é o mínimo e quando o intervalo é não vazio.`,
        r`**Quem é o teto.** $1\le2\cos\varphi\iff\varphi\le\frac\pi3$. Então o teto é $\rho=1$ para $\varphi\le\frac\pi3$ e $\rho=2\cos\varphi$ para $\frac\pi3\le\varphi\le\frac\pi2$ (depois de $\frac\pi2$, $\cos\varphi<0$ e não há nada).`,
        r`**Quando sobra algo.** Com teto 1: $\frac2{\sqrt3}\cos\varphi\le1\iff\cos\varphi\le\frac{\sqrt3}2\iff\varphi\ge\frac\pi6$. Para $\varphi<\frac\pi6$, a bola retirada cobre tudo. Com teto $2\cos\varphi$: $\frac{2}{\sqrt3}\cos\varphi\le2\cos\varphi$ sempre. Logo $$V=2\pi\left[\int_{\pi/6}^{\pi/3}\int_{\frac2{\sqrt3}\cos\varphi}^{1}\rho^2\sin\varphi\,d\rho\,d\varphi+\int_{\pi/3}^{\pi/2}\int_{\frac2{\sqrt3}\cos\varphi}^{2\cos\varphi}\rho^2\sin\varphi\,d\rho\,d\varphi\right].$$`,
        r`**Primeira parte.** Integrando em $\rho$: $\frac13\left(1-\frac{8}{3\sqrt3}\cos^3\varphi\right)\sin\varphi$. Usamos $\int_{\pi/6}^{\pi/3}\sin\varphi\,d\varphi=\frac{\sqrt3-1}2$ e $\int\cos^3\varphi\sin\varphi\,d\varphi=-\frac{\cos^4\varphi}4$, que dá $\frac14\left(\frac9{16}-\frac1{16}\right)=\frac18$. Resultado: $\frac13\left[\frac{\sqrt3-1}2-\frac{1}{3\sqrt3}\right]$.`,
        r`**Segunda parte.** Em $\rho$: $\frac13\left(8-\frac{8}{3\sqrt3}\right)\cos^3\varphi\sin\varphi$. E $\int_{\pi/3}^{\pi/2}\cos^3\varphi\sin\varphi\,d\varphi=\frac{\cos^4(\pi/3)}{4}=\frac1{64}$. Resultado: $\frac1{24}\left(1-\frac1{3\sqrt3}\right)$.`,
        r`**Somando** (use $\frac1{\sqrt3}=\frac{\sqrt3}3$): $\frac{\sqrt3-1}6-\frac{1}{9\sqrt3}+\frac1{24}-\frac{1}{72\sqrt3}=\frac{\sqrt3-1}{6}+\frac1{24}-\frac{\sqrt3}{24}=\frac{3\sqrt3-3}{24}=\frac{\sqrt3-1}8$.`,
        r`**Volume:** $V=2\pi\cdot\dfrac{\sqrt3-1}8=\dfrac{\pi\left(\sqrt3-1\right)}4\approx0{,}575$. Conferência de ordem de grandeza: a lente inteira tem volume $\frac{5\pi}{12}\approx1{,}31$, e tiramos boa parte da bolinha (volume total $\approx0{,}81$). Faz sentido.`,
      ],
      r`$V=\dfrac{\pi\left(\sqrt3-1\right)}{4}$`,
    ),
  ],
};

// ---------------------------------------------------------------- 2025.2

const region2025_2_q1: Plot = {
  alt: "Região sob o gráfico de y = sen x, de x = 0 a x = π/2, acima do eixo x. A curva vai de (0, 0) até (π/2, 1).",
  caption: "Região de integração: 0 ≤ y ≤ sen x, com 0 ≤ x ≤ π/2",
  x: [-0.3, 2.1],
  y: [-0.3, 1.3],
  curves: [{ f: between(0, Math.PI / 2, Math.sin), label: "y = sen x  (x = arcsen y)", color: 1 }],
  area: { top: Math.sin, bottom: () => 0, from: 0, to: Math.PI / 2 },
  guides: [{ x: Math.PI / 2 }],
  points: [{ x: Math.PI / 2, y: 1, label: "(π/2, 1)" }],
};

export const c3_p1_2025_2: Exam = {
  slug: "p1-2025-2",
  title: "P1",
  semester: "2025.2",
  details: "Cálculo 3, Primeira Prova",
  questions: [
    q(
      "Questão 1",
      r`Considere a seguinte integral dupla $$I=\int_0^1\left(\int_{\arcsin(y)}^{\pi/2}(\cos(x))^3\,dx\right)dy$$

(a) Esboce a região de integração no plano $(x,y)$.

(b) Reescreva a integral trocando a ordem de integração.

(c) Calcule o valor da integral.`,
      [
        r`**(a) Lendo os limites.** $0\le y\le1$ e $\arcsin y\le x\le\frac\pi2$. A curva $x=\arcsin y$ é o mesmo que $y=\sin x$ (com $0\le x\le\frac\pi2$). Estar à **direita** dela ($x\ge\arcsin y$) é estar **abaixo** do gráfico de $\sin$, porque o seno é crescente ali: $y\le\sin x$.`,
        r`**(a) A região:** o pedaço sob $y=\sin x$, de $x=0$ a $x=\frac\pi2$, acima do eixo $x$ (veja o gráfico).`,
        r`**(b) Trocando a ordem.** Agora $x$ por fora, de $0$ a $\frac\pi2$, e $y$ de baixo ($0$) até a curva ($\sin x$): $$I=\int_0^{\pi/2}\int_0^{\sin x}\cos^3x\,dy\,dx.$$`,
        r`**(c) Integral de dentro.** $\cos^3x$ não depende de $y$: $\int_0^{\sin x}\cos^3x\,dy=\sin x\cos^3x$. Por isso valeu trocar a ordem: apareceu o $\sin x$ que faltava para a substituição.`,
        r`**(c) Substituição** $u=\cos x$, $du=-\sin x\,dx$: $\displaystyle\int_0^{\pi/2}\sin x\cos^3x\,dx=\left[-\frac{\cos^4x}{4}\right]_0^{\pi/2}=0-\left(-\frac14\right)=\frac14.$`,
      ],
      r`(b) $I=\displaystyle\int_0^{\pi/2}\int_0^{\sin x}\cos^3x\,dy\,dx$. (c) $I=\dfrac14$.`,
      { solutionPlot: region2025_2_q1 },
    ),
    q(
      "Questão 2",
      r`Calcule o volume do sólido $W$ limitado superiormente pelo paraboloide elíptico $z=6-x^2-4y^2$ e inferiormente pelo cone elíptico $z=\sqrt{x^2+4y^2}$.`,
      [
        r`**Por que não polares comuns.** Tudo depende de $x^2+4y^2$, não de $x^2+y^2$. Use **polares elípticas**: $x=r\cos\theta$, $y=\frac r2\sin\theta$. Aí $x^2+4y^2=r^2\cos^2\theta+r^2\sin^2\theta=r^2$.`,
        r`**Jacobiano.** $\dfrac{\partial(x,y)}{\partial(r,\theta)}=\begin{vmatrix}\cos\theta&-r\sin\theta\\\frac12\sin\theta&\frac r2\cos\theta\end{vmatrix}=\frac r2$. Então $dA=\frac r2\,dr\,d\theta$.`,
        r`**As superfícies viram** teto $z=6-r^2$ e chão $z=r$. Elas se encontram quando $6-r^2=r$, ou seja, $r^2+r-6=0\Rightarrow r=2$ (a raiz $-3$ não serve). A sombra do sólido no plano $xy$ é $r\le2$: a elipse $x^2+4y^2\le4$.`,
        r`**Volume = altura integrada na sombra:** $$V=\int_0^{2\pi}\int_0^2\left[(6-r^2)-r\right]\frac r2\,dr\,d\theta=\pi\int_0^2\left(6r-r^3-r^2\right)dr.$$`,
        r`**Conta:** $\left[3r^2-\frac{r^4}4-\frac{r^3}3\right]_0^2=12-4-\frac83=\frac{16}3$. Então $V=\dfrac{16\pi}3$.`,
      ],
      r`$V=\dfrac{16\pi}{3}$`,
    ),
    q(
      "Questão 3",
      r`Calcule a integral da função $f(x,y,z)=\dfrac{1}{\sqrt{x^2+y^2+z^2}}$ sobre o domínio $V$ localizado dentro do cone $z^2=3(x^2+y^2)$ entre as esferas $x^2+y^2+(z-1)^2=1$ e $x^2+y^2+(z-3)^2=9$.`,
      [
        r`**Por que esféricas.** A função é $\frac1\rho$, o cone é um ângulo fixo e as duas esferas passam pela origem. Tudo fica simples em $(\rho,\varphi,\theta)$.`,
        r`**O cone.** $z=\sqrt3\sqrt{x^2+y^2}\Rightarrow\rho\cos\varphi=\sqrt3\rho\sin\varphi\Rightarrow\tan\varphi=\frac1{\sqrt3}\Rightarrow\varphi=\frac\pi6$. "Dentro do cone" (perto do eixo $z$, com $z>0$, onde estão as esferas) é $0\le\varphi\le\frac\pi6$.`,
        r`**As esferas.** $x^2+y^2+(z-1)^2=1\Rightarrow\rho^2=2\rho\cos\varphi\Rightarrow\rho=2\cos\varphi$. Do mesmo jeito, $x^2+y^2+(z-3)^2=9\Rightarrow\rho=6\cos\varphi$. A esfera pequena fica dentro da grande (as duas tocam a origem), então "entre elas" é $2\cos\varphi\le\rho\le6\cos\varphi$.`,
        r`**Montando.** $dV=\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta$ e $f=\frac1\rho$, então o integrando vira $\rho\sin\varphi$: $$I=\int_0^{2\pi}\int_0^{\pi/6}\int_{2\cos\varphi}^{6\cos\varphi}\rho\sin\varphi\,d\rho\,d\varphi\,d\theta.$$`,
        r`**Em $\rho$:** $\frac{36\cos^2\varphi-4\cos^2\varphi}{2}=16\cos^2\varphi$. **Em $\varphi$**, com $u=\cos\varphi$: $\displaystyle\int_0^{\pi/6}16\cos^2\varphi\sin\varphi\,d\varphi=16\left[-\frac{\cos^3\varphi}3\right]_0^{\pi/6}=\frac{16}3\left(1-\frac{3\sqrt3}8\right)$.`,
        r`**Em $\theta$** (multiplica por $2\pi$): $I=\dfrac{32\pi}3\left(1-\dfrac{3\sqrt3}8\right)=\dfrac{32\pi}3-4\sqrt3\,\pi=\dfrac{4\pi\left(8-3\sqrt3\right)}3\approx11{,}75$.`,
      ],
      r`$I=\dfrac{4\pi\left(8-3\sqrt3\right)}{3}$`,
    ),
    q(
      "Questão 4",
      r`Calcule a integral de linha da função vetorial $\vec F(x,y)=\left(x,\ \dfrac{x^2}2+\sin\!\left(\sin\left(y^2\right)\right)\right)$ sobre a curva $C$ dada pelo gráfico da função $y=\sin x$ no intervalo $0\le x\le2\pi$, orientada no sentido do crescimento de $x$.`,
      [
        r`**O termo assustador.** $\sin(\sin(y^2))$ não tem primitiva elementar. Mas ele só depende de $y$ e está na componente $dy$, então é um **gradiente**: $(0,g(y))=\nabla G(y)$, com $G'=g$. Não precisamos saber quem é $G$.`,
        r`**Separando o campo.** $\vec F=\underbrace{\left(x,\ \sin(\sin y^2)\right)}_{\nabla\left(\frac{x^2}{2}+G(y)\right)}+\underbrace{\left(0,\ \frac{x^2}2\right)}_{\text{sobra}}$. A primeira parte é conservativa; só a sobra exige conta.`,
        r`**Parte conservativa** (teorema fundamental das integrais de linha): só importam as pontas. A curva vai de $(0,\sin0)=(0,0)$ a $(2\pi,\sin2\pi)=(2\pi,0)$: $\left[\frac{x^2}2+G(y)\right]_{(0,0)}^{(2\pi,0)}=2\pi^2+G(0)-G(0)=2\pi^2$. O $G$ some!`,
        r`**A sobra.** $\displaystyle\int_C\frac{x^2}2\,dy$. Na curva, $y=\sin x$, então $dy=\cos x\,dx$: $\displaystyle\int_0^{2\pi}\frac{x^2}2\cos x\,dx$.`,
        r`**Por partes duas vezes:** $\int x^2\cos x\,dx=x^2\sin x+2x\cos x-2\sin x$ (derive para conferir). De $0$ a $2\pi$: $(0+4\pi-0)-0=4\pi$. Com o $\frac12$: $2\pi$.`,
        r`**Total:** $\displaystyle\int_C\vec F\cdot d\vec r=2\pi^2+2\pi$.`,
      ],
      r`$\displaystyle\int_C\vec F\cdot d\vec r=2\pi^2+2\pi$`,
    ),
  ],
};

// ---------------------------------------------------------------- 2025.1

const region2025_1_q1: Plot = {
  alt: "Região no primeiro quadrante sob a curva y = 1 − √x, que vai de (0, 1) até (1, 0). Vista ao contrário, é a região à esquerda da parábola x = (1 − y)².",
  caption: "Região: 0 ≤ y ≤ 1 − √x, ou seja, 0 ≤ x ≤ (1 − y)²",
  x: [-0.3, 1.6],
  y: [-0.15, 1.12],
  curves: [{ f: between(0, 1, (x) => 1 - Math.sqrt(x)), label: "y = 1 − √x", color: 1 }],
  area: { top: (x) => 1 - Math.sqrt(x), bottom: () => 0, from: 0, to: 1 },
  points: [
    { x: 0, y: 1, label: "(0, 1)" },
    { x: 1, y: 0, label: "(1, 0)" },
  ],
};

export const c3_p1_2025_1: Exam = {
  slug: "p1-2025-1",
  title: "P1",
  semester: "2025.1",
  details: "Cálculo 3, Primeira Prova",
  questions: [
    q(
      "Questão 1",
      r`Calcule a integral dupla $$\int_0^1\left(\int_0^{1-\sqrt x}\cos\left((y-1)^3\right)dy\right)dx$$`,
      [
        r`**O sinal de alerta.** $\int\cos\left((y-1)^3\right)dy$ não tem primitiva elementar. Como na maioria dessas questões, a saída é **trocar a ordem**: integrando primeiro em $x$, deve aparecer o fator que falta para uma substituição.`,
        r`**A região.** $0\le x\le1$ e $0\le y\le1-\sqrt x$. A curva $y=1-\sqrt x$ liga $(0,1)$ a $(1,0)$. Isolando $x$: $\sqrt x=1-y\Rightarrow x=(1-y)^2$ (vale porque $1-y\ge0$). Estar abaixo da curva é o mesmo que $x\le(1-y)^2$.`,
        r`**Ordem trocada.** $y$ de $0$ a $1$; para cada $y$, $x$ de $0$ a $(1-y)^2$: $$I=\int_0^1\int_0^{(1-y)^2}\cos\left((y-1)^3\right)dx\,dy=\int_0^1(1-y)^2\cos\left((y-1)^3\right)dy.$$ A integral em $x$ só multiplicou pelo comprimento $(1-y)^2$.`,
        r`**Substituição.** $u=(y-1)^3\Rightarrow du=3(y-1)^2dy=3(1-y)^2dy$ (o quadrado não liga para o sinal). Exatamente o fator que apareceu! Limites: $y=0\Rightarrow u=-1$; $y=1\Rightarrow u=0$.`,
        r`**Conta:** $I=\dfrac13\displaystyle\int_{-1}^0\cos u\,du=\frac13\left[\sin u\right]_{-1}^0=\frac13\left(0-\sin(-1)\right)=\frac{\sin1}3\approx0{,}28$.`,
      ],
      r`$I=\dfrac{\sin 1}{3}$`,
      { solutionPlot: region2025_1_q1 },
    ),
    q(
      "Questão 2",
      r`Calcule o volume do sólido $\Omega$ limitado pelo plano $z=0$, pelo paraboloide elíptico $z=4-\dfrac{x^2}4-\dfrac{y^2}9$ e pelos cilindros $\dfrac{x^2}4+\dfrac{y^2}9=1$ e $\dfrac{x^2}4+\dfrac{y^2}9=2$.`,
      [
        r`**Coordenadas que combinam.** Tudo depende de $\frac{x^2}4+\frac{y^2}9$. Use **polares elípticas**: $x=2r\cos\theta$, $y=3r\sin\theta$, que dão $\frac{x^2}4+\frac{y^2}9=r^2$.`,
        r`**Jacobiano.** $\begin{vmatrix}2\cos\theta&-2r\sin\theta\\3\sin\theta&3r\cos\theta\end{vmatrix}=6r$. Então $dA=6r\,dr\,d\theta$. É o "$r$" das polares, vezes o produto dos semieixos, $2\cdot3$.`,
        r`**A sombra.** Entre os cilindros: $1\le r^2\le2$, ou seja, $1\le r\le\sqrt2$, com $\theta$ de $0$ a $2\pi$. O teto é $z=4-r^2$, positivo em toda a sombra ($r^2\le2<4$), e o chão é $z=0$.`,
        r`**Volume:** $V=\displaystyle\int_0^{2\pi}\int_1^{\sqrt2}(4-r^2)\,6r\,dr\,d\theta=12\pi\left[2r^2-\frac{r^4}4\right]_1^{\sqrt2}$.`,
        r`**Conta:** em $\sqrt2$: $4-1=3$; em $1$: $2-\frac14=\frac74$. Diferença: $\frac54$. $V=12\pi\cdot\frac54=15\pi$.`,
      ],
      r`$V=15\pi$`,
    ),
    q(
      "Questão 3",
      r`Calcule a integral de linha escalar $$\int_\gamma e^x\,y\,ds$$ onde $\gamma$ é a parte da curva $x=\ln(y)$ entre os pontos $(0,1)$ e $(1,e)$.`,
      [
        r`**Escolher o parâmetro.** A curva já vem como $x$ em função de $y$, então use $y$ como parâmetro: $\gamma(y)=(\ln y,\ y)$, com $1\le y\le e$ (em $(0,1)$, $y=1$; em $(1,e)$, $y=e$).`,
        r`**Elemento de arco.** $ds=\sqrt{\left(\frac{dx}{dy}\right)^2+1}\,dy=\sqrt{\frac1{y^2}+1}\,dy=\frac{\sqrt{1+y^2}}{y}\,dy$ (com $y>0$).`,
        r`**A função na curva.** $e^x=e^{\ln y}=y$, então $e^x\,y=y^2$.`,
        r`**Juntando:** $y^2\cdot\dfrac{\sqrt{1+y^2}}y=y\sqrt{1+y^2}$. $$\int_\gamma e^xy\,ds=\int_1^ey\sqrt{1+y^2}\,dy.$$`,
        r`**Substituição** $u=1+y^2$, $du=2y\,dy$: $\displaystyle\int y\sqrt{1+y^2}\,dy=\frac13\left(1+y^2\right)^{3/2}$. De $1$ a $e$: $\dfrac{\left(1+e^2\right)^{3/2}-2^{3/2}}{3}$.`,
        r`**Lembrete.** Integral de linha **escalar** não depende do sentido de percurso: tanto faz ir de $(0,1)$ a $(1,e)$ ou o contrário.`,
      ],
      r`$\dfrac{\left(1+e^2\right)^{3/2}-2\sqrt2}{3}$`,
    ),
    q(
      "Questão 4",
      r`Considere $C$ a curva dada por $x=2\sin(t)$, $y=2\cos(t)$, com $t\in[0,\pi]$. Calcule $$\int_C\left(x^2\ln(x+1)+6xy^2-y\right)dx+\left(\frac1{y+3}+(6y+1)x^2\right)dy.$$`,
      [
        r`**Que curva é essa.** $x^2+y^2=4$: círculo de raio 2. Em $t=0$ estamos em $(0,2)$; em $t=\frac\pi2$, em $(2,0)$; em $t=\pi$, em $(0,-2)$. É a **metade direita** do círculo, percorrida de cima para baixo (sentido **horário**).`,
        r`**Por que Green.** Parametrizar daria $\int\ln(2\sin t+1)\cdots$, um pesadelo. Mas veja o rotacional: com $P=x^2\ln(x+1)+6xy^2-y$ e $Q=\frac1{y+3}+(6y+1)x^2$, $$\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}=2x(6y+1)-(12xy-1)=2x+1.$$ Os termos feios somem: o $\ln$ só depende de $x$ e está em $P$; o $\frac1{y+3}$ só depende de $y$ e está em $Q$.`,
        r`**Fechando a curva.** Junte o segmento $S$ do eixo $y$, de $(0,-2)$ a $(0,2)$. $C+S$ contorna o meio disco direito $D$ no sentido **horário**, então Green entra com sinal de menos: $$\oint_{C+S}=-\iint_D(2x+1)\,dA.$$`,
        r`**A integral dupla** (polares, $-\frac\pi2\le\theta\le\frac\pi2$, $0\le r\le2$): $\iint_Dx\,dA=\int_{-\pi/2}^{\pi/2}\cos\theta\,d\theta\int_0^2r^2dr=2\cdot\frac83=\frac{16}3$. E $\iint_D1\,dA=$ área do meio disco $=2\pi$. Então $\iint_D(2x+1)\,dA=\frac{32}3+2\pi$.`,
        r`**O segmento.** Em $S$, $x=0$ e $dx=0$: sobra $\displaystyle\int_{-2}^{2}\frac{dy}{y+3}=\ln5-\ln1=\ln5$.`,
        r`**Isolando $C$:** $\int_C=\oint_{C+S}-\int_S=-\left(\frac{32}3+2\pi\right)-\ln5$.`,
        r`**Atenção aos sinais.** Os erros mais comuns aqui são esquecer que o sentido é horário (Green dá o sinal trocado) e somar a integral do segmento em vez de subtrair.`,
      ],
      r`$-\dfrac{32}{3}-2\pi-\ln5$`,
    ),
  ],
};
