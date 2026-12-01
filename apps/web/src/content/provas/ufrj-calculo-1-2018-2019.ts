import type { Exam, ExamQuestion } from "./types";

/**
 * Provas de Cálculo I (MAC118) de 2018.2 e 2019.1, publicadas pelo Instituto
 * de Matemática da UFRJ. Enunciados da prova; resoluções nossas.
 */
const r = String.raw;
const PAPERS = "https://arquimedes.nce.ufrj.br/calculo1/papers/";

const q = (
  statement: string,
  steps: string[],
  answer: string,
  extra: Partial<ExamQuestion> = {},
): ExamQuestion => ({ statement, steps, answer, ...extra });

export const pf_2019_1: Exam = {
  slug: "pf-2019-1",
  title: "PF",
  semester: "2019.1",
  details: "Prova Final, Escola Politécnica e Escola de Química, 02/07/2019",
  source: `${PAPERS}PF-Gabarito-2019-1.pdf`,
  questions: [
    q(
      r`Calcule:

(a) $\displaystyle\lim_{x\to0}\frac{1-\sqrt{1-x^2}}{x}$

(b) $\displaystyle\int_{-1}^{1}\frac{1}{\left(\sqrt{(x+1)^2+4}\right)^3}\,dx$

(c) $\dfrac{d}{dx}\tan\!\left(x^{4/3}\ln x\right)$`,
      [
        r`**(a)** Multiplicando em cima e embaixo pelo conjugado: $\dfrac{1-(1-x^2)}{x\left(1+\sqrt{1-x^2}\right)}=\dfrac{x}{1+\sqrt{1-x^2}}\to\dfrac02=0$.`,
        r`**(b)** Substituição trigonométrica: $x+1=2\tan\theta$, $dx=2\sec^2\theta\,d\theta$ e $\sqrt{(x+1)^2+4}=2\sec\theta$. Os limites viram $\theta=0$ e $\theta=\frac\pi4$.`,
        r`A integral fica $\displaystyle\int_0^{\pi/4}\frac{2\sec^2\theta}{8\sec^3\theta}\,d\theta=\frac14\int_0^{\pi/4}\cos\theta\,d\theta=\frac14\sen\frac\pi4=\frac{\sqrt2}{8}$.`,
        r`**(c)** Cadeia e produto: a derivada de fora é $\sec^2\!\left(x^{4/3}\ln x\right)$ e a de dentro é $\frac43x^{1/3}\ln x+x^{4/3}\cdot\frac1x=x^{1/3}\left(\frac43\ln x+1\right)$.`,
      ],
      r`(a) $0$; (b) $\dfrac{\sqrt2}{8}$; (c) $x^{1/3}\left(\frac43\ln x+1\right)\sec^2\!\left(x^{4/3}\ln x\right)$`,
      { points: "2 pontos" },
    ),
    q(
      r`Seja $f:\mathbb R\setminus\{0\}\to\mathbb R$ uma função duas vezes diferenciável em seu domínio e tal que:

- $\displaystyle\lim_{x\to-\infty}f(x)=\infty$, $\displaystyle\lim_{x\to\infty}f(x)=-1$, $\displaystyle\lim_{x\to0^-}f(x)=\infty$ e $\displaystyle\lim_{x\to0^+}f(x)=-\infty$;
- $f'(x)<0$ em $(-\infty,-1)\cup(1,\infty)$, $f'(x)>0$ em $(-1,0)\cup(0,1)$, $f'(-1)=0$ e $f'(1)=0$;
- $f''(x)<0$ em $(-\infty,-2)\cup(0,2)$, $f''(x)>0$ em $(-2,0)\cup(2,\infty)$, $f''(-2)=0$ e $f''(2)=0$;
- $f(-1)=-1$ e $f(1)=2$.

(a) Faça um esboço do gráfico de $f$, indicando claramente: regiões de crescimento e decrescimento; pontos extremos relativos; pontos extremos absolutos; assíntotas; concavidade do gráfico; pontos de inflexão.

(b) A função $f$ tem quantas raízes em $(-\infty,0)$? E em $(0,2]$? (Se não houver informação suficiente para se determinar a quantidade exata de raízes, indique quais são as quantidades possíveis.) Justifique.`,
      [
        r`**Crescimento:** decresce em $(-\infty,-1)$ e em $(1,\infty)$; cresce em $(-1,0)$ e em $(0,1)$.`,
        r`**Extremos relativos:** mínimo relativo em $(-1,-1)$ ($f'$ troca de $-$ para $+$) e máximo relativo em $(1,2)$ ($f'$ troca de $+$ para $-$).`,
        r`**Extremos absolutos:** não há. Perto de $0$ pela esquerda $f\to+\infty$, e pela direita $f\to-\infty$.`,
        r`**Assíntotas:** vertical $x=0$; horizontal $y=-1$ quando $x\to+\infty$ (quando $x\to-\infty$, $f\to\infty$ e não há horizontal).`,
        r`**Concavidade:** para baixo em $(-\infty,-2)$ e em $(0,2)$; para cima em $(-2,0)$ e em $(2,\infty)$. Inflexões em $x=-2$ e $x=2$ (em $x=0$ a função nem está definida).`,
        r`**(b) Em $(-\infty,0)$:** em $(-\infty,-1)$, $f$ desce de $+\infty$ até $-1$: pelo Teorema do Valor Intermediário há uma raiz, e só uma porque $f$ é estritamente decrescente ali. Em $(-1,0)$, $f$ sobe de $-1$ até $+\infty$: mais exatamente uma. Total: **2 raízes**.`,
        r`**Em $(0,2]$:** em $(0,1)$, $f$ sobe de $-\infty$ até $2$: exatamente uma raiz. Depois, em $(1,\infty)$, $f$ desce de $2$ até $-1$, então cruza o zero exatamente uma vez, mas não dá para saber se antes ou depois de $x=2$. Total: **1 ou 2 raízes**.`,
      ],
      r`Mín. relativo $(-1,-1)$, máx. relativo $(1,2)$, sem extremos absolutos, assíntotas $x=0$ e $y=-1$, inflexões em $x=\pm2$; 2 raízes em $(-\infty,0)$ e 1 ou 2 em $(0,2]$`,
      { points: "2,5 pontos" },
    ),
    q(
      r`Um copo na forma de um cone é produzido cortando-se um setor circular de um disco de raio $1$ (a prova mostra o disco com um setor recortado e o cone formado ao juntar as bordas do corte).

(a) Escreva o volume do copo como função do raio $r$ da base do copo.

(b) Determine o maior volume possível deste copo.`,
      [
        r`**(a)** O raio do disco vira a geratriz do cone: $1$. Com raio da base $r$ e altura $h$, Pitágoras dá $h=\sqrt{1-r^2}$, com $0\le r\le1$.`,
        r`$V(r)=\dfrac13\pi r^2h=\dfrac\pi3\,r^2\sqrt{1-r^2}$.`,
        r`**(b)** $V'(r)=\dfrac\pi3\left(2r\sqrt{1-r^2}-\dfrac{r^3}{\sqrt{1-r^2}}\right)=\dfrac{\pi\,r\,(2-3r^2)}{3\sqrt{1-r^2}}$.`,
        r`Dentro de $(0,1)$, $V'=0$ só em $r=\sqrt{2/3}$. Nas pontas, $V(0)=V(1)=0$.`,
        r`$V\!\left(\sqrt{2/3}\right)=\dfrac\pi3\cdot\dfrac23\cdot\sqrt{\dfrac13}=\dfrac{2\pi}{9\sqrt3}=\dfrac{2\pi\sqrt3}{27}$.`,
      ],
      r`(a) $V(r)=\dfrac\pi3r^2\sqrt{1-r^2}$; (b) máximo $\dfrac{2\pi\sqrt3}{27}$, com $r=\sqrt{2/3}$`,
      { points: "1,5 ponto" },
    ),
    q(
      r`Determine as equações das duas retas que passam pelo ponto $(3,1)$ e que são tangentes à curva $y=x^2-4$.`,
      [
        r`O ponto $(3,1)$ não está na parábola ($3^2-4=5$), então a tangência é em outro ponto $(a,\,a^2-4)$.`,
        r`A tangente ali é $y=a^2-4+2a(x-a)$. Exigindo que passe por $(3,1)$: $1=a^2-4+2a(3-a)$, isto é, $a^2-6a+5=0$.`,
        r`$a=1$: tangente em $(1,-3)$ com inclinação $2$: $y=2x-5$.`,
        r`$a=5$: tangente em $(5,21)$ com inclinação $10$: $y=10x-29$.`,
      ],
      r`$y=2x-5$ e $y=10x-29$`,
      { points: "2 pontos" },
    ),
    q(
      r`Determine a área da região limitada compreendida entre as curvas $y=4x^3-10x^2-6x+1$ e $y=2x^2+10x+1$.`,
      [
        r`Diferença: $(4x^3-10x^2-6x+1)-(2x^2+10x+1)=4x^3-12x^2-16x=4x(x+1)(x-4)$.`,
        r`As curvas se cruzam em $x=-1$, $0$ e $4$. A diferença é positiva em $(-1,0)$ e negativa em $(0,4)$.`,
        r`Primitiva da diferença: $F(x)=x^4-4x^3-8x^2$. Temos $F(-1)=-3$, $F(0)=0$ e $F(4)=-128$.`,
        r`Área $=\big(F(0)-F(-1)\big)-\big(F(4)-F(0)\big)=3+128$.`,
      ],
      r`Área $=131$`,
      {
        points: "2 pontos",
        solutionPlot: {
          alt: "Uma cúbica e uma parábola que se cruzam em x = −1, 0 e 4; a região entre elas está pintada.",
          caption: "Entre $-1$ e $0$ a cúbica fica por cima; entre $0$ e $4$, a parábola.",
          x: [-2, 5],
          y: [-30, 80],
          curves: [
            { f: (x) => 4 * x ** 3 - 10 * x * x - 6 * x + 1, label: "cúbica", color: 1 },
            { f: (x) => 2 * x * x + 10 * x + 1, label: "parábola", color: 2 },
          ],
          area: {
            top: (x) => Math.max(4 * x ** 3 - 10 * x * x - 6 * x + 1, 2 * x * x + 10 * x + 1),
            bottom: (x) => Math.min(4 * x ** 3 - 10 * x * x - 6 * x + 1, 2 * x * x + 10 * x + 1),
            from: -1,
            to: 4,
          },
        },
      },
    ),
  ],
};

export const p2_2019_1: Exam = {
  slug: "p2-2019-1",
  title: "P2",
  semester: "2019.1",
  details: "Segunda Prova, Escola Politécnica e Escola de Química, 17/06/2019",
  source: `${PAPERS}P2-Gabarito-2019-1.pdf`,
  questions: [
    q(
      r`Seja $\mathcal D$ a região limitada do plano, compreendida entre a parábola $y=1-x^2$ e o eixo $x$. Considere um trapézio isósceles contido em $\mathcal D$ com as seguintes propriedades:

- a base maior é o segmento $[-1,1]$ do eixo $x$;
- os vértices da base menor também estão situados no gráfico da parábola.

Qual é a maior área possível que este trapézio pode ter?`,
      [
        r`Chame de $(x,\,1-x^2)$ o vértice da direita da base menor, com $0\le x\le1$. A base menor mede $2x$, a maior mede $2$ e a altura é $1-x^2$.`,
        r`$A(x)=\dfrac{(2+2x)(1-x^2)}{2}=(1+x)(1-x^2)=-x^3-x^2+x+1$.`,
        r`$A'(x)=-3x^2-2x+1=-(3x-1)(x+1)$. Em $[0,1]$ o único zero é $x=\frac13$.`,
        r`Comparando: $A(0)=1$, $A(1)=0$ e $A\!\left(\frac13\right)=\frac43\cdot\frac89=\frac{32}{27}$.`,
      ],
      r`$\dfrac{32}{27}$, com a base menor em $x=\pm\frac13$`,
      {
        points: "1,5 ponto",
        solutionPlot: {
          alt: "A parábola y = 1 − x² sobre o eixo x, com o trapézio de maior área: base maior de −1 a 1 e base menor de −1/3 a 1/3.",
          caption: "O trapézio de área máxima.",
          x: [-1.4, 1.4],
          y: [-0.3, 1.3],
          curves: [{ f: (x) => 1 - x * x, label: "y = 1 − x²", color: 1 }],
          area: {
            top: (x) => (Math.abs(x) <= 1 / 3 ? 8 / 9 : (8 / 9) * ((1 - Math.abs(x)) / (2 / 3))),
            bottom: () => 0,
            from: -1,
            to: 1,
          },
          points: [
            { x: -1 / 3, y: 8 / 9 },
            { x: 1 / 3, y: 8 / 9 },
          ],
        },
      },
    ),
    q(
      r`Calcule as seguintes integrais:

(a) $\displaystyle\int_1^{\sqrt e}\frac{\cos(\pi\ln x)}{x}\,dx$

(b) $\displaystyle\int x^3\sen(x^2)\,dx$

(c) $\displaystyle\int\frac{1}{x^2-4x+3}\,dx$`,
      [
        r`**(a)** Com $u=\pi\ln x$, $du=\frac\pi x\,dx$; os limites viram $0$ e $\frac\pi2$. Fica $\dfrac1\pi\displaystyle\int_0^{\pi/2}\cos u\,du=\dfrac1\pi$.`,
        r`**(b)** Com $t=x^2$, $dt=2x\,dx$: $\displaystyle\int x^3\sen(x^2)dx=\frac12\int t\sen t\,dt$.`,
        r`Por partes: $\displaystyle\int t\sen t\,dt=-t\cos t+\sen t$. Voltando: $\dfrac12\left(\sen(x^2)-x^2\cos(x^2)\right)+C$.`,
        r`**(c)** $x^2-4x+3=(x-1)(x-3)$ e $\dfrac{1}{(x-1)(x-3)}=\dfrac{1/2}{x-3}-\dfrac{1/2}{x-1}$.`,
        r`Integrando: $\dfrac12\ln|x-3|-\dfrac12\ln|x-1|+C$.`,
      ],
      r`(a) $\dfrac1\pi$; (b) $\dfrac12\left(\sen x^2-x^2\cos x^2\right)+C$; (c) $\dfrac12\ln\left|\dfrac{x-3}{x-1}\right|+C$`,
      { points: "2,5 pontos" },
    ),
    q(
      r`Seja $\mathcal R$ a região limitada do plano, que é delimitada pelos gráficos das curvas $y=x^3$ e $y=x$, consideradas para valores $x\ge0$.

(a) Esboce a região $\mathcal R$, indicando os pontos de interseção das curvas.

(b) Calcule o volume do sólido obtido ao girar a região $\mathcal R$ em torno da reta $y=1$.`,
      [
        r`**(a)** $x^3=x$ com $x\ge0$ dá $x=0$ e $x=1$: pontos $(0,0)$ e $(1,1)$. Entre eles, $x\ge x^3$.`,
        r`**(b)** O eixo é $y=1$, acima da região. A distância até $y=1$ é $1-x^3$ para a curva de baixo (raio de fora) e $1-x$ para a de cima (raio de dentro).`,
        r`$V=\pi\displaystyle\int_0^1\left[(1-x^3)^2-(1-x)^2\right]dx=\pi\int_0^1\left(x^6-2x^3-x^2+2x\right)dx$.`,
        r`$=\pi\left(\frac17-\frac12-\frac13+1\right)=\frac{13\pi}{42}$.`,
      ],
      r`$V=\dfrac{13\pi}{42}$`,
      {
        points: "2 pontos",
        solutionPlot: {
          alt: "As curvas y = x e y = x³ entre 0 e 1, com a região entre elas pintada, e a reta y = 1 tracejada.",
          caption: "A região gira em torno da reta $y=1$.",
          x: [-0.3, 1.5],
          y: [-0.3, 1.5],
          curves: [
            { f: (x) => x, label: "y = x", color: 1 },
            { f: (x) => x ** 3, label: "y = x³", color: 2 },
            { f: () => 1, label: "y = 1", color: 3, dashed: true },
          ],
          area: { top: (x) => x, bottom: (x) => x ** 3, from: 0, to: 1 },
          points: [{ x: 1, y: 1, label: "(1, 1)" }],
        },
      },
    ),
    q(
      r`(a) Determine se a integral $\displaystyle\int_0^{+\infty}\frac{dx}{\sqrt{x^3+5x^2+1}}$ converge ou diverge, justificando sua resposta.

(b) Calcule o valor de $\displaystyle\int_0^{+\infty}\frac{1}{x^2+2x+2}\,dx$.`,
      [
        r`**(a)** De $0$ a $1$ o integrando é contínuo: esse pedaço é finito.`,
        r`Para $x\ge1$: $\dfrac{1}{\sqrt{x^3+5x^2+1}}\le\dfrac{1}{\sqrt{x^3}}=\dfrac1{x^{3/2}}$, e $\displaystyle\int_1^\infty\frac{dx}{x^{3/2}}$ converge ($p=\frac32>1$). Por comparação, a integral **converge**.`,
        r`**(b)** Completando o quadrado: $x^2+2x+2=(x+1)^2+1$. A primitiva é $\operatorname{arctg}(x+1)$.`,
        r`$\displaystyle\lim_{b\to\infty}\left[\operatorname{arctg}(b+1)-\operatorname{arctg}1\right]=\frac\pi2-\frac\pi4=\frac\pi4$.`,
      ],
      r`(a) Converge; (b) $\dfrac\pi4$`,
      { points: "2 pontos" },
    ),
    q(
      r`Considere as funções $f(x)=\displaystyle\int_0^{x^2}e^{1-t^2}\,dt$ e $g(x)=\displaystyle\int_0^{x+2\pi}\sen(t)\,dt$. Determine o valor de $\displaystyle\lim_{x\to0}\frac{f(x)}{g(x)}$.`,
      [
        r`Em $x=0$: $f(0)=\int_0^0=0$ e $g(0)=\int_0^{2\pi}\sen t\,dt=0$. É uma indeterminação $\frac00$.`,
        r`Pelo Teorema Fundamental do Cálculo: $f'(x)=e^{1-x^4}\cdot2x$ e $g'(x)=\sen(x+2\pi)=\sen x$.`,
        r`L'Hôpital: $\displaystyle\lim_{x\to0}\frac{2x\,e^{1-x^4}}{\sen x}=2e\cdot\lim_{x\to0}\frac{x}{\sen x}=2e$.`,
      ],
      r`$2e$`,
      { points: "2 pontos" },
    ),
  ],
};

export const p1_2019_1: Exam = {
  slug: "p1-2019-1",
  title: "P1",
  semester: "2019.1",
  details: "Primeira Prova Unificada",
  source: `${PAPERS}P1-Calculo1-2019-1-Gabarito.pdf`,
  questions: [
    q(
      r`Calcule ou justifique caso não exista, cada um dos limites abaixo:

(a) $\displaystyle\lim_{x\to+\infty}(1+x^2)\,e^{-x^2}$

(b) $\displaystyle\lim_{x\to-\infty}\left(\sqrt{x^2+3}-\sqrt{x^2-3x+3}\right)$

(c) $\displaystyle\lim_{x\to+\infty}\frac{x^3\cos(x)}{3x^4+2x^2-10}$`,
      [
        r`**(a)** É $\dfrac{1+x^2}{e^{x^2}}$, do tipo $\frac\infty\infty$. L'Hôpital: $\dfrac{2x}{2xe^{x^2}}=\dfrac{1}{e^{x^2}}\to0$.`,
        r`**(b)** Conjugado: $\dfrac{(x^2+3)-(x^2-3x+3)}{\sqrt{x^2+3}+\sqrt{x^2-3x+3}}=\dfrac{3x}{\sqrt{x^2+3}+\sqrt{x^2-3x+3}}$.`,
        r`Para $x<0$, $\sqrt{x^2}=|x|=-x$. Dividindo em cima e embaixo por $-x$: $\dfrac{-3}{\sqrt{1+3/x^2}+\sqrt{1-3/x+3/x^2}}\to\dfrac{-3}{2}$.`,
        r`**(c)** Dividindo por $x^3$: $\dfrac{\cos x}{3x+2/x-10/x^3}$. Como $|\cos x|\le1$ e o denominador vai a $+\infty$, pelo Teorema do Confronto o limite é $0$.`,
      ],
      r`(a) $0$; (b) $-\dfrac32$; (c) $0$`,
    ),
    q(
      r`Sabendo-se que a reta tangente no ponto $P_0$ sobre a curva $y^2+y=2x$ faz um ângulo de $30^\circ$ com o eixo $x$, determine as coordenadas de $P_0$.`,
      [
        r`Derivando implicitamente: $(2y+1)\,y'=2$, ou seja, $y'=\dfrac{2}{2y+1}$.`,
        r`Ângulo de $30^\circ$ com o eixo $x$: inclinação $\tan30^\circ=\dfrac{1}{\sqrt3}$.`,
        r`$\dfrac{2}{2y_0+1}=\dfrac1{\sqrt3}$ dá $2y_0+1=2\sqrt3$, isto é, $y_0=\sqrt3-\frac12$.`,
        r`Da curva: $2x_0=y_0^2+y_0=y_0(y_0+1)=\left(\sqrt3-\frac12\right)\left(\sqrt3+\frac12\right)=3-\frac14=\frac{11}4$.`,
      ],
      r`$P_0=\left(\dfrac{11}{8},\ \sqrt3-\dfrac12\right)$`,
    ),
    q(
      r`Seja $f:\mathbb R\to\mathbb R$ a função definida por $f(x)=x^2e^{-x}$.

(a) Encontre as assíntotas verticais e horizontais caso existam.

(b) Encontre os intervalos onde a função é crescente e onde é decrescente.

(c) Encontre os valores de máximo e mínimo locais.

(d) Encontre os intervalos de concavidade e os pontos de inflexão.

(e) Use as informações acima para fazer um esboço do gráfico de $f$.`,
      [
        r`**(a)** Contínua em $\mathbb R$: sem assíntota vertical. $\dfrac{x^2}{e^x}\to0$ quando $x\to+\infty$ (L'Hôpital duas vezes): assíntota $y=0$ à direita. Quando $x\to-\infty$, $f\to+\infty$.`,
        r`**(b)** $f'(x)=(2x-x^2)e^{-x}=x(2-x)e^{-x}$. Cresce em $(0,2)$; decresce em $(-\infty,0)$ e em $(2,\infty)$.`,
        r`**(c)** Mínimo local $f(0)=0$ e máximo local $f(2)=4e^{-2}$.`,
        r`**(d)** $f''(x)=(x^2-4x+2)e^{-x}$, que zera em $x=2\pm\sqrt2$. Para cima em $(-\infty,2-\sqrt2)$ e $(2+\sqrt2,\infty)$; para baixo entre eles. Inflexões em $x=2\pm\sqrt2$.`,
      ],
      r`Assíntota $y=0$ (à direita); mín. local $0$ em $x=0$; máx. local $4e^{-2}$ em $x=2$; inflexões em $x=2\pm\sqrt2$`,
      {
        solutionPlot: {
          alt: "Curva y = x² e^(−x): desce até zero na origem, sobe até um máximo em x = 2 e depois se aproxima do eixo x.",
          caption: "Esboço de $f(x)=x^2e^{-x}$.",
          x: [-1, 8],
          y: [-0.2, 1.2],
          curves: [{ f: (x) => x * x * Math.exp(-x), label: "f", color: 1 }],
          points: [
            { x: 0, y: 0, label: "mín" },
            { x: 2, y: 4 * Math.exp(-2), label: "máx" },
            { x: 2 - Math.SQRT2, y: (2 - Math.SQRT2) ** 2 * Math.exp(Math.SQRT2 - 2) },
            { x: 2 + Math.SQRT2, y: (2 + Math.SQRT2) ** 2 * Math.exp(-2 - Math.SQRT2) },
          ],
        },
      },
    ),
    q(
      r`Uma partícula se move sobre a elipse $\dfrac{x^2}{4}+\dfrac{y^2}{2}=1$ ($x$ e $y$ medidos em metros) deslocando-se no sentido anti-horário. No instante $t_0$ em que ela passa pelo ponto $P=\left(1,\sqrt{3/2}\right)$, sua coordenada $x$ decresce a uma taxa de $3\ \text{m/s}$. Quão rápido está variando a distância da partícula à origem $(0,0)$ nesse instante $t_0$?`,
      [
        r`Derivando a elipse no tempo: $\dfrac{x\,x'}{2}+y\,y'=0$. Com $x=1$, $x'=-3$ e $y=\sqrt{3/2}$: $y'=\dfrac{3/2}{\sqrt{3/2}}=\sqrt{\dfrac32}$.`,
        r`Distância à origem: $D=\sqrt{x^2+y^2}$, logo $D'=\dfrac{x\,x'+y\,y'}{D}$.`,
        r`No ponto: $x\,x'+y\,y'=-3+\frac32=-\frac32$ e $D=\sqrt{1+\frac32}=\sqrt{\frac52}$.`,
        r`$D'=-\dfrac{3/2}{\sqrt{5/2}}=-\dfrac{3}{\sqrt{10}}=-\dfrac{3\sqrt{10}}{10}$: a distância diminui.`,
      ],
      r`$D'(t_0)=-\dfrac{3\sqrt{10}}{10}\ \text{m/s}$ (a distância está diminuindo)`,
    ),
    q(
      r`Considere a função $f:\mathbb R\to\mathbb R$ definida por $$f(x)=\begin{cases}a, & x=0\\[2pt] \dfrac{\sen(x)\,\sqrt[3]{x-2}}{x}, & x\ne0.\end{cases}$$

(a) Determine o valor de $a\in\mathbb R$ para que $f$ seja contínua em $x=0$.

(b) Use a definição de derivada para mostrar que $f$ não é derivável em $x=2$.`,
      [
        r`**(a)** $\displaystyle\lim_{x\to0}\frac{\sen x}{x}\cdot\sqrt[3]{x-2}=1\cdot\sqrt[3]{-2}=-\sqrt[3]2$. Contínua exige $a=-\sqrt[3]2$.`,
        r`**(b)** $f(2)=0$. O quociente de Newton em $2$ é $\dfrac{f(x)-0}{x-2}=\dfrac{\sen x}{x}\cdot\dfrac{\sqrt[3]{x-2}}{x-2}=\dfrac{\sen x}{x}\cdot\dfrac{1}{(x-2)^{2/3}}$.`,
        r`Quando $x\to2$, $\dfrac{\sen x}{x}\to\dfrac{\sen2}{2}>0$ e $\dfrac{1}{(x-2)^{2/3}}\to+\infty$. O limite é $+\infty$: não existe derivada em $2$.`,
      ],
      r`(a) $a=-\sqrt[3]{2}$; (b) o quociente de Newton vai a $+\infty$, então $f'(2)$ não existe`,
    ),
  ],
};

export const p2_2018_2: Exam = {
  slug: "p2-2018-2",
  title: "P2",
  semester: "2018.2",
  details: "Segunda Prova Unificada, 13/11/2018",
  source: `${PAPERS}Segunda_prova_2018_2.pdf`,
  questions: [
    q(
      r`Responda às perguntas abaixo.

(I) Seja $f$ uma função derivável no seu domínio e tal que $f(1)=2$ e $f'(1)=3$. Determine um valor aproximado para $f(x)$, sendo $x=0{,}9$, usando a aproximação linear da função $f$ em $a=1$.

(II) Se $f(1)=12$, $f'$ é contínua e $\displaystyle\int_1^4f'(x)\,dx=17$, quanto vale $f(4)$?

(III) Seja $\mathcal R$ a região do plano $xy$ limitada pela parábola $y=x^2$ e pelo gráfico de $y=\sqrt x$. Escreva (mas não calcule!) a integral que representa o volume do sólido obtido rotacionando-se $\mathcal R$ ao redor do eixo $x$.

(IV) Seja $f(x)=\displaystyle\int_1^{3x^2}\frac{\sen(t)}{t}\,dt$. Quanto vale $\displaystyle\lim_{x\to0}\frac{f'(x)}{x}$?

(V) A integral $\dfrac{\pi b^2}{a^2}\displaystyle\int_{-a}^{a}\left(a^2-x^2\right)dx$ representa o volume de um sólido de revolução. Descreva o sólido.`,
      [
        r`**(I)** $f(0{,}9)\approx f(1)+f'(1)(0{,}9-1)=2-0{,}3=1{,}7$.`,
        r`**(II)** Pelo Teorema Fundamental, $\int_1^4f'=f(4)-f(1)$. Então $f(4)=12+17=29$.`,
        r`**(III)** As curvas se cruzam em $x=0$ e $x=1$, e ali $\sqrt x\ge x^2$. Arruelas: $V=\pi\displaystyle\int_0^1\left[(\sqrt x)^2-(x^2)^2\right]dx=\pi\int_0^1\left(x-x^4\right)dx$.`,
        r`**(IV)** $f'(x)=\dfrac{\sen(3x^2)}{3x^2}\cdot6x=\dfrac{2\sen(3x^2)}{x}$. Então $\dfrac{f'(x)}{x}=\dfrac{2\sen(3x^2)}{x^2}=6\cdot\dfrac{\sen(3x^2)}{3x^2}\to6$.`,
        r`**(V)** O integrando é $\pi\left(\frac ba\sqrt{a^2-x^2}\right)^2$: discos de raio $\frac ba\sqrt{a^2-x^2}$. É a metade de cima da elipse $\frac{x^2}{a^2}+\frac{y^2}{b^2}=1$ girando em torno do eixo $x$: um **elipsoide** de semieixos $a$, $b$ e $b$.`,
      ],
      r`(I) $1{,}7$; (II) $29$; (III) $\pi\displaystyle\int_0^1(x-x^4)\,dx$; (IV) $6$; (V) elipsoide de revolução de semieixos $a$, $b$, $b$`,
      { points: "3,5 pontos" },
    ),
    q(
      r`Um comerciante deseja produzir uma ampulheta para venda em sua loja. A ampulheta será composta de dois cones idênticos, unidos pelo vértice. O comerciante planeja construir a ampulheta de vidro e em seguida fechar as bases com uma tampa de metal. Ele também planeja que a área superficial da ampulheta, excetuando-se as tampas de metal, seja de $A\ \text{cm}^2$. Qual deve ser o raio da tampa para que a ampulheta possa marcar o maior intervalo de tempo possível?

**Dica:** a área lateral de um cone de raio $r$ e altura $h$ é dada por $\pi r\sqrt{r^2+h^2}$.`,
      [
        r`O tempo marcado é proporcional ao volume de um cone, $V=\frac13\pi r^2h$. A restrição é a área de vidro dos dois cones: $2\pi r\sqrt{r^2+h^2}=A$.`,
        r`Da restrição: $h^2=\dfrac{A^2}{4\pi^2r^2}-r^2$. Maximizar $V$ é o mesmo que maximizar $V^2=\dfrac{\pi^2r^4h^2}{9}=\dfrac19\left(\dfrac{A^2r^2}{4}-\pi^2r^6\right)$.`,
        r`Derivando em $r$: $\dfrac{A^2r}{2}-6\pi^2r^5=0$, isto é, $r^4=\dfrac{A^2}{12\pi^2}$, ou seja, $r^2=\dfrac{A}{2\sqrt3\,\pi}$.`,
        r`É máximo: $V^2$ vale $0$ em $r=0$ e na ponta em que $h=0$, e é positivo no meio. Nesse ponto, $h=\sqrt2\,r$.`,
      ],
      r`$r=\sqrt{\dfrac{A}{2\sqrt3\,\pi}}$ (e então $h=\sqrt2\,r$)`,
      { points: "2,5 pontos" },
    ),
    q(
      r`Calcule as integrais abaixo:

(a) $\displaystyle\int_0^\infty e^{-\sqrt x}\,dx$

(b) $\displaystyle\int\frac{1}{x^2+x-6}\,dx$`,
      [
        r`**(a)** Com $u=\sqrt x$, $x=u^2$ e $dx=2u\,du$: $\displaystyle\int_0^\infty2u\,e^{-u}\,du$.`,
        r`Por partes, $\int2ue^{-u}du=-2ue^{-u}-2e^{-u}$. De $0$ a $\infty$: $0-(-2)=2$.`,
        r`**(b)** $x^2+x-6=(x-2)(x+3)$ e $\dfrac{1}{(x-2)(x+3)}=\dfrac15\left(\dfrac{1}{x-2}-\dfrac{1}{x+3}\right)$.`,
      ],
      r`(a) $2$; (b) $\dfrac15\ln\left|\dfrac{x-2}{x+3}\right|+C$`,
      { points: "2 pontos" },
    ),
    q(
      r`Seja $\mathcal R$ a região compreendida entre os gráficos das funções $f(x)=\dfrac{x^2}{3}-1$, $g(x)=-x^2+3$ e $h(x)=3x-7$.

(a) Esboce a região $\mathcal R$, explicitando quais são os pontos de interseção entre as curvas.

(b) Escreva (mas não calcule!) integrais que representem a área de $\mathcal R$.`,
      [
        r`$f=g$: $\frac{x^2}3-1=-x^2+3$ dá $x^2=3$: pontos $(\pm\sqrt3,0)$.`,
        r`$g=h$: $x^2+3x-10=0$, com $x=2$ ou $x=-5$: pontos $(2,-1)$ e $(-5,-22)$.`,
        r`$f=h$: $x^2-9x+18=0$, com $x=3$ ou $x=6$: pontos $(3,2)$ e $(6,11)$.`,
        r`A região limitada pelas três curvas tem vértices $(\sqrt3,0)$, $(2,-1)$ e $(3,2)$. Por cima está sempre $f$; por baixo, $g$ até $x=2$ e depois $h$.`,
        r`Área $=\displaystyle\int_{\sqrt3}^{2}\big(f(x)-g(x)\big)dx+\int_2^3\big(f(x)-h(x)\big)dx$ (que dá cerca de $0{,}79$).`,
      ],
      r`Área $=\displaystyle\int_{\sqrt3}^{2}\left(\tfrac43x^2-4\right)dx+\int_2^3\left(\tfrac{x^2}{3}-3x+6\right)dx$`,
      {
        points: "2 pontos",
        solutionPlot: {
          alt: "Duas parábolas e uma reta; a região limitada pelas três, com vértices em (√3, 0), (2, −1) e (3, 2), está pintada.",
          caption: "A região fica entre $x=\\sqrt3$ e $x=3$.",
          x: [-3, 5],
          y: [-4, 5],
          curves: [
            { f: (x) => (x * x) / 3 - 1, label: "f", color: 1 },
            { f: (x) => -x * x + 3, label: "g", color: 2 },
            { f: (x) => 3 * x - 7, label: "h", color: 3 },
          ],
          area: {
            top: (x) => (x * x) / 3 - 1,
            bottom: (x) => (x <= 2 ? -x * x + 3 : 3 * x - 7),
            from: Math.sqrt(3),
            to: 3,
          },
          points: [
            { x: Math.sqrt(3), y: 0, label: "(√3, 0)" },
            { x: 2, y: -1, label: "(2, −1)" },
            { x: 3, y: 2, label: "(3, 2)" },
          ],
        },
      },
    ),
  ],
};

export const p1_2018_2: Exam = {
  slug: "p1-2018-2",
  title: "P1",
  semester: "2018.2",
  details: "Primeira Prova Unificada, 27/09/2018",
  source: `${PAPERS}Primeira_Prova_2018_2.pdf`,
  questions: [
    q(
      r`(I) Considere $f:\mathbb R\to\mathbb R$ uma função derivável com $f(1)=4$ e $f(3)=8$, e considere as afirmações abaixo:

A) $f$ possui pelo menos uma raiz.

B) Para algum $c\in(1,3)$ vale que $f(c)=5$.

C) Para algum $c\in(1,3)$ vale que $f'(c)=2$.

Escolha a alternativa correta.`,
      [
        r`**A é falsa:** $f(x)=2x+2$ satisfaz tudo e nunca zera.`,
        r`**B é verdadeira:** $f$ é contínua e $5$ está entre $4$ e $8$ (Teorema do Valor Intermediário).`,
        r`**C é verdadeira:** pelo Teorema do Valor Médio, existe $c$ com $f'(c)=\dfrac{8-4}{3-1}=2$.`,
      ],
      r`(e) B e C são verdadeiras`,
      {
        label: "Questão 1, item I",
        points: "a questão 1 vale 2 pontos",
        options: ["Somente A é verdadeira", "Somente B é verdadeira", "Somente C é verdadeira", "A e B são verdadeiras", "B e C são verdadeiras", "Todas são verdadeiras", "Todas são falsas"],
      },
    ),
    q(
      r`(II) Considere as afirmações abaixo:

A) Se uma função é côncava para cima então ela é necessariamente crescente em todo seu domínio.

B) O gráfico de uma função pode interceptar o eixo vertical mais de uma vez.

Classifique-as como verdadeira ou falsa.`,
      [
        r`**A é falsa:** $y=x^2$ é côncava para cima e decresce em $(-\infty,0)$.`,
        r`**B é falsa:** o eixo vertical é a reta $x=0$, e uma função tem no máximo um valor $f(0)$.`,
      ],
      r`(a) Ambas são falsas`,
      {
        label: "Questão 1, item II",
        options: ["Ambas são falsas", "Ambas são verdadeiras", "A é falsa e B é verdadeira", "A é verdadeira e B é falsa"],
      },
    ),
    q(
      r`(III) Seja $f(x)$ uma função qualquer, e considere as afirmações abaixo:

A) A reta tangente a $f(x)$ em um dado ponto pode interceptar seu gráfico em outro ponto.

B) $f(x)$ possui reta tangente em todo ponto de seu gráfico.

Classifique-as como verdadeira ou falsa.`,
      [
        r`**A é verdadeira:** a tangente a $y=x^3$ em $x=1$ é $y=3x-2$, que volta a cortar a curva em $x=-2$.`,
        r`**B é falsa:** $y=|x|$ não tem reta tangente em $x=0$.`,
      ],
      r`(d) A é verdadeira e B é falsa`,
      {
        label: "Questão 1, item III",
        options: ["Ambas são falsas", "Ambas são verdadeiras", "A é falsa e B é verdadeira", "A é verdadeira e B é falsa"],
      },
    ),
    q(
      r`(IV) O limite $\displaystyle\lim_{x\to-\infty}\frac{ax^{2018}+b}{cx^{2018}+d}$ é igual a:`,
      [
        r`Dividindo em cima e embaixo por $x^{2018}$: $\dfrac{a+b/x^{2018}}{c+d/x^{2018}}\to\dfrac ac$ (com $c\ne0$).`,
      ],
      r`(a) $\dfrac ac$`,
      { label: "Questão 1, item IV", options: [r`$a/c$`, r`$b/d$`, r`$0$`, r`$-\infty$`, r`$+\infty$`] },
    ),
    q(
      r`Considere a função $f$ definida como $$f(x)=\begin{cases}\dfrac{|3x-1|-|3x+1|}{x}, & x>0\\[4pt] a, & x=0\\[2pt] \dfrac{\sen(ax)}{x}, & x<0.\end{cases}$$ Determine o valor de $a$ para que tenhamos $f$ contínua em $\mathbb R$.`,
      [
        r`Fora de $0$, as fórmulas já são contínuas (para $x>0$ o denominador não zera). Basta olhar $x=0$.`,
        r`Pela direita, perto de $0$: $3x-1<0$ e $3x+1>0$, então o numerador é $(1-3x)-(3x+1)=-6x$ e $f(x)=-6$.`,
        r`Pela esquerda: $\dfrac{\sen(ax)}{x}=a\cdot\dfrac{\sen(ax)}{ax}\to a$.`,
        r`Contínua exige $a=-6$ (limite pela direita) e também $f(0)=a$, o que fecha com o limite pela esquerda.`,
      ],
      r`$a=-6$`,
      { label: "Questão 2", points: "1,5 ponto" },
    ),
    q(
      r`(a) Calcule a derivada de $\exp\!\left(\dfrac{\sen(x^2)}{\sqrt x}\right)$, onde $\exp(y)$ denota a função $e^y$.

(b) Considere a função $f$ dada por $f(x)=x^2+\sqrt{x^3}+8\ln(x)$. Seja a função $g$ tal que seu valor em $x=2$ vale $4$ e sua derivada nesse mesmo valor vale $3$. Calcule $(f\circ g)'(2)$.`,
      [
        r`**(a)** A derivada de dentro, $\sen(x^2)\,x^{-1/2}$, pela regra do produto: $2x\cos(x^2)\,x^{-1/2}-\frac12\sen(x^2)\,x^{-3/2}$.`,
        r`Então a derivada é $\exp\!\left(\dfrac{\sen x^2}{\sqrt x}\right)\left(2\sqrt x\cos x^2-\dfrac{\sen x^2}{2x\sqrt x}\right)$.`,
        r`**(b)** Regra da cadeia: $(f\circ g)'(2)=f'(g(2))\,g'(2)=3f'(4)$.`,
        r`$f'(x)=2x+\frac32\sqrt x+\frac8x$, então $f'(4)=8+3+2=13$ e $(f\circ g)'(2)=39$.`,
      ],
      r`(a) $e^{\sen(x^2)/\sqrt x}\left(2\sqrt x\cos x^2-\dfrac{\sen x^2}{2x\sqrt x}\right)$; (b) $39$`,
      { label: "Questão 3", points: "2 pontos" },
    ),
    q(
      r`Considere a função $f(x)=xe^{-x}$, sendo suas derivadas primeira e segunda dadas, respectivamente, por $f'(x)=e^{-x}(1-x)$ e $f''(x)=e^{-x}(x-2)$. Siga o roteiro abaixo para esboçar um gráfico de $f$:

(I) Encontre as raízes de $f$.

(II) Encontre as assíntotas horizontais e verticais de $f$, caso existam.

(III) Identifique os intervalos onde $f$ é crescente e decrescente.

(IV) Encontre os pontos de máximo e mínimo locais de $f$, caso existam.

(V) Identifique os intervalos onde $f$ é côncava para cima ou para baixo, e encontre os seus pontos de inflexão, caso existam.

(VI) Com base nas informações acima, esboce um gráfico de $f$.`,
      [
        r`**(I)** $xe^{-x}=0$ só em $x=0$.`,
        r`**(II)** Sem assíntota vertical (contínua em $\mathbb R$). $\dfrac{x}{e^x}\to0$ quando $x\to+\infty$: assíntota $y=0$ à direita. Quando $x\to-\infty$, $f\to-\infty$.`,
        r`**(III)** O sinal de $f'$ é o de $1-x$: cresce em $(-\infty,1)$ e decresce em $(1,\infty)$.`,
        r`**(IV)** Máximo local (e global) em $x=1$: $f(1)=\frac1e$. Não há mínimo.`,
        r`**(V)** O sinal de $f''$ é o de $x-2$: para baixo em $(-\infty,2)$ e para cima em $(2,\infty)$. Inflexão em $\left(2,\frac{2}{e^2}\right)$.`,
      ],
      r`Raiz $x=0$; assíntota $y=0$ (à direita); máx. $\left(1,\frac1e\right)$; inflexão $\left(2,\frac2{e^2}\right)$`,
      {
        label: "Questão 4",
        points: "2,5 pontos",
        solutionPlot: {
          alt: "Curva y = x e^(−x): vem de menos infinito, passa pela origem, atinge o máximo em x = 1 e depois cai devagar em direção ao eixo x.",
          caption: "Esboço de $f(x)=xe^{-x}$.",
          x: [-1, 7],
          y: [-1, 0.6],
          curves: [{ f: (x) => x * Math.exp(-x), label: "f", color: 1 }],
          points: [
            { x: 1, y: 1 / Math.E, label: "máx" },
            { x: 2, y: 2 / Math.E ** 2, label: "inflexão" },
          ],
        },
      },
    ),
    q(
      r`Um caminhão despeja cimento sobre o solo, que se acumula em um monte da forma de um cone, cuja altura é igual ao raio da base. Se o volume de cimento aumenta a uma taxa de $10\ \text{m}^3/\text{s}$, a que razão aumenta a área da base do monte formado pelo cimento, quando sua altura é de $4\ \text{m}$?`,
      [
        r`Com $r=h$: $V=\frac13\pi h^3$ e a área da base é $B=\pi h^2$.`,
        r`$V'=\pi h^2h'$. Com $V'=10$ e $h=4$: $16\pi h'=10$, então $h'=\dfrac{5}{8\pi}$.`,
        r`$B'=2\pi h\,h'=8\pi\cdot\dfrac{5}{8\pi}=5$.`,
      ],
      r`$5\ \text{m}^2/\text{s}$`,
      { label: "Questão 5", points: "2 pontos" },
    ),
  ],
};
