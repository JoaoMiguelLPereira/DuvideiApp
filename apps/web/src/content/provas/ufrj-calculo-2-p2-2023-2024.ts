import type { Exam, ExamQuestion } from "./types";

/**
 * Segundas provas de Cálculo II da UFRJ (2023.1 a 2024.1). Os enunciados são
 * os das provas; as resoluções são nossas. Ainda sem os PDFs oficiais.
 */
const r = String.raw;

const q = (
  label: string,
  statement: string,
  steps: string[],
  answer: string,
  extra: Partial<ExamQuestion> = {},
): ExamQuestion => ({ label, statement, steps, answer, ...extra });

export const c2_p2_2024_1: Exam = {
  slug: "p2-2024-1",
  title: "P2",
  semester: "2024.1",
  details: "Cálculo 2, Segunda Prova",
  questions: [
    q(
      "Questão 1",
      r`Considere a função $$z=f(x,y)=\begin{cases}\dfrac{2xy^2}{x^2+y^2}, & \text{se } (x,y)\neq(0,0)\\[2mm] 0, & \text{se } (x,y)=(0,0)\end{cases}$$ Justifique o fato desta função ser contínua em $\mathbb R^2$.`,
      [
        r`**Fora da origem:** $f$ é um quociente de polinômios com denominador $x^2+y^2\neq0$, então é contínua.`,
        r`**Na origem:** como $y^2\le x^2+y^2$, temos $\dfrac{y^2}{x^2+y^2}\le1$ e daí $|f(x,y)|=2|x|\cdot\dfrac{y^2}{x^2+y^2}\le2|x|$.`,
        r`Quando $(x,y)\to(0,0)$, $2|x|\to0$; pelo confronto, $\displaystyle\lim_{(x,y)\to(0,0)}f(x,y)=0=f(0,0)$.`,
      ],
      r`$f$ é contínua fora da origem (quociente de polinômios) e na origem, porque $|f(x,y)|\le2|x|\to0=f(0,0)$. Logo é contínua em $\mathbb R^2$.`,
    ),
    q(
      "Questão 2",
      r`Seja $S$ a esfera de centro em $(0,0,0)$ e raio $1$. Seja $C$ uma curva inteiramente contida na superfície $S$ e parametrizada por $\gamma(t)=(x(t),y(t),z(t))$, $t\in\mathbb R$. Explique porque é correto afirmar que, se $f(x,y,z)=x^2+y^2+z^2$, então $\dfrac{d}{dt}(f\circ\gamma)(t)=0$ para todo $t\in\mathbb R$.`,
      [
        r`$f(x,y,z)=x^2+y^2+z^2$ é o quadrado da distância à origem, e na esfera $S$ essa distância é $1$.`,
        r`Como $\gamma(t)\in S$ para todo $t$: $(f\circ\gamma)(t)=x(t)^2+y(t)^2+z(t)^2=1$ para todo $t$.`,
        r`Uma função constante tem derivada zero: $\dfrac{d}{dt}(f\circ\gamma)(t)=0$.`,
        r`Pela regra da cadeia dá o mesmo: $\nabla f(\gamma(t))\cdot\gamma'(t)=2\gamma(t)\cdot\gamma'(t)$, que é a derivada de $|\gamma(t)|^2=1$, ou seja, $0$. Geometricamente, $\gamma'$ é tangente à esfera e $\nabla f$ é normal a ela.`,
      ],
      r`Na esfera, $f(\gamma(t))=x^2+y^2+z^2=1$ para todo $t$; a composta é constante, então sua derivada é $0$.`,
    ),
    q(
      "Questão 3",
      r`Um morro tem a forma do gráfico de $z=f(x,y)=560-x^2-y^2$. Um esquiador deseja descer este morro a partir do ponto $(6,2,520)$. Qual a direção e sentido que deverá seguir para descer de forma mais íngreme possível?`,
      [
        r`O ponto está no morro: $560-36-4=520$. ✓`,
        r`$\nabla f=(-2x,-2y)$, e em $(6,2)$: $\nabla f(6,2)=(-12,-4)$.`,
        r`O gradiente aponta para onde $f$ **sobe** mais rápido; para descer o mais íngreme possível, vá no sentido oposto: $-\nabla f(6,2)=(12,4)$.`,
        r`Normalizando: $\dfrac{(12,4)}{\sqrt{160}}=\left(\dfrac{3}{\sqrt{10}},\dfrac{1}{\sqrt{10}}\right)$, ou seja, a direção de $(3,1)$, se afastando do topo $(0,0)$.`,
      ],
      r`Sentido de $-\nabla f(6,2)=(12,4)$, isto é, do vetor unitário $\left(\frac{3}{\sqrt{10}},\frac{1}{\sqrt{10}}\right)$.`,
    ),
    q(
      "Questão 4, item a",
      r`Faça o esboço do domínio $D=\{(x,y)\in\mathbb R^2:\ -3\le x+y\le3,\ -3\le x-y\le3\}$.`,
      [
        r`As retas $x+y=\pm3$ e $x-y=\pm3$ limitam $D$. A região fica entre as duas primeiras **e** entre as duas últimas.`,
        r`Cruzando as retas: $x+y=3$ e $x-y=3$ dão $(3,0)$; $x+y=3$ e $x-y=-3$ dão $(0,3)$; do mesmo jeito saem $(-3,0)$ e $(0,-3)$.`,
        r`$D$ é o quadrado (com o interior e as bordas) de vértices $(3,0)$, $(0,3)$, $(-3,0)$ e $(0,-3)$: um quadrado "girado" $45^\circ$, que também se escreve $|x|+|y|\le3$.`,
      ],
      r`O quadrado fechado de vértices $(\pm3,0)$ e $(0,\pm3)$, ou seja, $|x|+|y|\le3$.`,
      {
        solutionPlot: {
          alt: "Quadrado girado 45 graus com vértices em (3,0), (0,3), (−3,0) e (0,−3), pintado por dentro.",
          caption: "$D$: entre $x+y=\\pm3$ e entre $x-y=\\pm3$.",
          x: [-4.5, 4.5],
          y: [-4.5, 4.5],
          curves: [
            { f: (x) => 3 - x, label: "x + y = 3", color: 1, dashed: true },
            { f: (x) => -3 - x, label: "x + y = −3", color: 1, dashed: true },
            { f: (x) => x - 3, label: "x − y = 3", color: 2, dashed: true },
            { f: (x) => x + 3, label: "x − y = −3", color: 2, dashed: true },
          ],
          area: {
            top: (x) => 3 - Math.abs(x),
            bottom: (x) => Math.abs(x) - 3,
            from: -3,
            to: 3,
          },
          points: [
            { x: 3, y: 0 },
            { x: 0, y: 3 },
            { x: -3, y: 0 },
            { x: 0, y: -3 },
          ],
        },
      },
    ),
  ],
};

export const c2_p2_2023_2: Exam = {
  slug: "p2-2023-2",
  title: "P2",
  semester: "2023.2",
  details: "Cálculo 2, Segunda Prova",
  questions: [
    q(
      "Questão 1",
      r`Seja $f(x,y)$ uma função diferenciável em $(1,2)$ tal que $f(1,2)=7$. Sabe-se também os valores das derivadas direcionais $D_uf(1,2)=11$ e $D_vf(1,2)=-2$, onde $u=\left(\frac35,\frac45\right)$ e $v=\left(\frac45,-\frac35\right)$.

(a) Calcule $\nabla f(1,2)$.

(b) Ache a equação do plano tangente ao gráfico de $f$ no ponto $(1,2,7)$.

(c) Qual o valor máximo que uma derivada direcional de $f$ no ponto $(1,2)$, avaliada em um vetor unitário pode assumir.`,
      [
        r`**(a)** Como $f$ é diferenciável, $D_uf=\nabla f\cdot u$. Com $\nabla f(1,2)=(a,b)$: $\frac35a+\frac45b=11$ e $\frac45a-\frac35b=-2$, ou seja, $3a+4b=55$ e $4a-3b=-10$.`,
        r`Multiplicando a primeira por $3$ e a segunda por $4$ e somando: $25a=125$, então $a=5$ e $b=\frac{55-15}{4}=10$.`,
        r`**(b)** $z=f(1,2)+f_x(1,2)(x-1)+f_y(1,2)(y-2)=7+5(x-1)+10(y-2)$, ou seja, $z=5x+10y-18$.`,
        r`**(c)** A maior derivada direcional é a norma do gradiente, na direção dele: $|\nabla f(1,2)|=\sqrt{25+100}=\sqrt{125}=5\sqrt5$.`,
      ],
      r`(a) $\nabla f(1,2)=(5,10)$. (b) $z=5x+10y-18$. (c) $5\sqrt5$.`,
    ),
    q(
      "Questão 2",
      r`Temos uma taça, cujo topo é descrito por uma superfície de revolução, onde a altura $h$ se relaciona com o raio $r$, via $h=cr^3$, para alguma constante $c$. Temos que o volume é dado pela expressão abaixo: $$V(r,h)=\frac{3\pi r^2h}{5},\qquad h=cr^3$$ Enchemos a taça com vinho suavemente, de modo que o volume, a altura e o raio do topo do líquido variam com o tempo $t$.

a) Usando que $h=cr^3$, encontre uma relação entre a taxa de variação da altura $h'(t)$, com a taxa de variação do raio $r'(t)$, em termos de $r(t)$, $h(t)$ e da constante $c$.

b) Sabendo que enchemos a taça a uma taxa de volume constante igual a $\frac{\pi}{4}\ \text{cm}^3/\text{s}$ e que no instante em que a altura é $0{,}5$ cm, medimos a taxa de variação da altura em $1$ cm/s, determine o raio naquele instante e, consequentemente o valor da constante $c$ que descreve o formato da taça.`,
      [
        r`**a)** Derivando $h(t)=c\,r(t)^3$ em $t$: $h'(t)=3c\,r(t)^2\,r'(t)$.`,
        r`Como $c\,r^3=h$, dá para escrever também $h'=\dfrac{3h}{r}\,r'$, ou seja, $r'=\dfrac{r}{3h}\,h'$.`,
        r`**b)** Pela regra da cadeia: $V'=\dfrac{3\pi}{5}\left(2r\,r'\,h+r^2h'\right)$.`,
        r`Pelo item a, $2r\,r'\,h=2r\cdot\dfrac{r\,h'}{3h}\cdot h=\dfrac23r^2h'$. Então $V'=\dfrac{3\pi}{5}\cdot\dfrac53r^2h'=\pi r^2h'$.`,
        r`No instante pedido, $V'=\frac{\pi}{4}$ e $h'=1$: $\pi r^2=\frac{\pi}{4}$, então $r=\frac12$ cm.`,
        r`E $c=\dfrac{h}{r^3}=\dfrac{0{,}5}{1/8}=4$.`,
      ],
      r`a) $h'(t)=3c\,r(t)^2\,r'(t)$ $\left(=\frac{3h}{r}r'\right)$. b) $r=\frac12$ cm e $c=4$.`,
    ),
    q(
      "Questão 3",
      r`Encontre e classifique os pontos críticos da função: $$f(x,y)=\cos(x)+y^2.$$`,
      [
        r`$\nabla f=(-\sen x,\ 2y)=(0,0)$ quando $\sen x=0$ e $y=0$: os pontos críticos são $(k\pi,0)$, $k\in\mathbb Z$.`,
        r`Derivadas de segunda ordem: $f_{xx}=-\cos x$, $f_{yy}=2$, $f_{xy}=0$. Então $\det H=-2\cos x$.`,
        r`**k par**, $x=2n\pi$: $\cos x=1$, $\det H=-2<0$, **ponto de sela**.`,
        r`**k ímpar**, $x=(2n+1)\pi$: $\cos x=-1$, $\det H=2>0$ e $f_{xx}=1>0$, **mínimo local**, com $f=-1$ (que é o menor valor possível de $f$, então é mínimo global também).`,
      ],
      r`Pontos críticos $(k\pi,0)$: selas em $(2n\pi,0)$ e mínimos (valor $-1$) em $((2n+1)\pi,0)$, $n\in\mathbb Z$.`,
    ),
    q(
      "Questão 4",
      r`Determine os valores extremos absolutos de $f(x,y)=e^{x^2+y^2}$ na região $$D=\{(x,y)\mid x^2+y^2+xy\le1\}.$$`,
      [
        r`$D$ é fechado e limitado (uma elipse com o interior) e $f$ é contínua, então os extremos absolutos existem.`,
        r`**Interior:** $\nabla f=e^{x^2+y^2}(2x,2y)=0$ só em $(0,0)$, com $f=1$.`,
        r`**Fronteira** $g=x^2+y^2+xy=1$, por Lagrange: $2x=\lambda(2x+y)$ e $2y=\lambda(2y+x)$. Cruzando: $2x(2y+x)=2y(2x+y)$, ou seja, $x^2=y^2$.`,
        r`$y=x$: $3x^2=1$, pontos $\pm\left(\frac{1}{\sqrt3},\frac{1}{\sqrt3}\right)$, com $x^2+y^2=\frac23$ e $f=e^{2/3}$.`,
        r`$y=-x$: $x^2=1$, pontos $(1,-1)$ e $(-1,1)$, com $x^2+y^2=2$ e $f=e^2$.`,
        r`Comparando $1$, $e^{2/3}$ e $e^2$: mínimo $1$ e máximo $e^2$.`,
      ],
      r`Mínimo absoluto $1$, em $(0,0)$; máximo absoluto $e^2$, em $(1,-1)$ e $(-1,1)$.`,
    ),
  ],
};

export const c2_p2_2023_1: Exam = {
  slug: "p2-2023-1",
  title: "P2",
  semester: "2023.1",
  details: "Cálculo 2, Segunda Prova",
  questions: [
    q(
      "Questão 1",
      r`Seja a função $$f(x,y)=\begin{cases}\dfrac{x^2y}{x^2+y^2}, & \text{se } (x,y)\neq(0,0)\\[2mm] 0, & \text{se } (x,y)=(0,0)\end{cases}$$

a) Encontre o domínio de continuidade de $f$.

b) Calcule $D_uf(0,0)$, a derivada direcional de $f$ com relação ao vetor unitário $u=(a,b)$.

c) Verifique que $D_uf(0,0)\neq\nabla f(0,0)\cdot u$, onde $u=\left(1/\sqrt2,\ 1/\sqrt2\right)$.`,
      [
        r`**a)** Fora da origem, é quociente de polinômios com denominador não nulo. Na origem, $|f(x,y)|=|y|\cdot\dfrac{x^2}{x^2+y^2}\le|y|\to0=f(0,0)$. Logo $f$ é contínua em todo $\mathbb R^2$.`,
        r`**b)** Pela definição: $D_uf(0,0)=\displaystyle\lim_{t\to0}\frac{f(ta,tb)-f(0,0)}{t}=\lim_{t\to0}\frac{1}{t}\cdot\frac{t^3a^2b}{t^2(a^2+b^2)}=\frac{a^2b}{a^2+b^2}=a^2b$, pois $a^2+b^2=1$.`,
        r`**c)** As parciais na origem: $f(x,0)=0$ e $f(0,y)=0$, então $f_x(0,0)=f_y(0,0)=0$ e $\nabla f(0,0)=(0,0)$.`,
        r`Com $u=\left(\frac{1}{\sqrt2},\frac{1}{\sqrt2}\right)$: $D_uf(0,0)=\frac12\cdot\frac{1}{\sqrt2}=\frac{\sqrt2}{4}$, mas $\nabla f(0,0)\cdot u=0$.`,
        r`Como $\frac{\sqrt2}{4}\neq0$, a fórmula $D_uf=\nabla f\cdot u$ falha: $f$ é contínua e tem todas as derivadas direcionais na origem, mas **não é diferenciável** lá.`,
      ],
      r`a) Todo $\mathbb R^2$. b) $D_uf(0,0)=a^2b$. c) $D_uf(0,0)=\frac{\sqrt2}{4}\neq0=\nabla f(0,0)\cdot u$.`,
    ),
    q(
      "Questão 2",
      r`Seja a função $f(x,y,z)=5x^2-3xy+xyz$:

1. Determine a taxa de variação da função no ponto $P=(3,4,5)$ na direção de $v=(1,1,-1)$.

2. Em que direção $f$ varia mais rapidamente em $P$?

3. Qual a taxa máxima de variação da $f$ em $P$?`,
      [
        r`$\nabla f=(10x-3y+yz,\ -3x+xz,\ xy)$. Em $P$: $\nabla f(3,4,5)=(30-12+20,\ -9+15,\ 12)=(38,6,12)$.`,
        r`**1.** $v$ não é unitário: $u=\dfrac{(1,1,-1)}{\sqrt3}$. Então $D_uf(P)=\dfrac{38+6-12}{\sqrt3}=\dfrac{32}{\sqrt3}=\dfrac{32\sqrt3}{3}$.`,
        r`**2.** Na direção do gradiente, $(38,6,12)$, ou unitário: $\dfrac{(38,6,12)}{2\sqrt{406}}=\dfrac{(19,3,6)}{\sqrt{406}}$.`,
        r`**3.** A taxa máxima é $|\nabla f(P)|=\sqrt{38^2+6^2+12^2}=\sqrt{1624}=2\sqrt{406}\approx40{,}3$.`,
      ],
      r`1. $\frac{32\sqrt3}{3}\approx18{,}5$. 2. Direção de $\nabla f(P)=(38,6,12)$. 3. $2\sqrt{406}\approx40{,}3$.`,
    ),
    q(
      "Questão 3",
      r`Usando a aproximação linear local no ponto $(4,0,1)$ da função $$f(x,y,z)=\sqrt{x^2+4y^2+9z^2}$$ calcule o valor aproximado de $f(3{,}8,\ -0{,}1,\ 1{,}1)$.`,
      [
        r`$f(4,0,1)=\sqrt{16+0+9}=5$.`,
        r`$\nabla f=\dfrac{(x,\ 4y,\ 9z)}{\sqrt{x^2+4y^2+9z^2}}$, e em $(4,0,1)$: $\nabla f=\left(\frac45,\ 0,\ \frac95\right)$.`,
        r`Os acréscimos: $\Delta x=-0{,}2$, $\Delta y=-0{,}1$, $\Delta z=0{,}1$.`,
        r`$L=5+\frac45(-0{,}2)+0\cdot(-0{,}1)+\frac95(0{,}1)=5-0{,}16+0{,}18=5{,}02$.`,
      ],
      r`$f(3{,}8;\,-0{,}1;\,1{,}1)\approx5{,}02$.`,
    ),
    q(
      "Questão 4",
      r`Seja $D=\{(x,y)\in\mathbb R^2\mid x^2+y^2\le3\}$. Seja $f:D\to\mathbb R$ a função $f(x,y)=x^2y$. A função possui pontos de máximo e mínimo global em $D$? Justifique. Caso a resposta seja positiva, encontre-os.`,
      [
        r`**Sim:** $f$ é contínua (polinômio) e $D$ é fechado e limitado; pelo teorema de Weierstrass, $f$ atinge máximo e mínimo globais em $D$.`,
        r`**Interior:** $\nabla f=(2xy,\ x^2)=0$ exige $x=0$; nesses pontos $f=0$.`,
        r`**Fronteira** $x^2+y^2=3$, por Lagrange: $2xy=2\lambda x$ e $x^2=2\lambda y$. Se $x=0$: $y=\pm\sqrt3$ e $f=0$. Se $x\neq0$: $\lambda=y$, então $x^2=2y^2$.`,
        r`Na fronteira: $3y^2=3$, $y=\pm1$ e $x=\pm\sqrt2$. Para $y=1$: $f=2$; para $y=-1$: $f=-2$.`,
        r`Comparando $0$, $2$ e $-2$.`,
      ],
      r`Sim. Máximo global $2$, em $(\pm\sqrt2,1)$; mínimo global $-2$, em $(\pm\sqrt2,-1)$.`,
    ),
  ],
};
