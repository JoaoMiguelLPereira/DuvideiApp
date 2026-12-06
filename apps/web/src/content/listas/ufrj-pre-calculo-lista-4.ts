import type { ExamQuestion } from "@/content/provas";

import type { ProblemSet } from ".";

/**
 * Lista 4 de Pré-Cálculo da UFRJ. Os enunciados são os da lista; as
 * resoluções são nossas.
 */
const r = String.raw;

const q = (
  statement: string,
  steps: string[],
  answer: string,
  extra: Partial<ExamQuestion> = {},
): ExamQuestion => ({ statement, steps, answer, ...extra });

export const preCalculoLista4: ProblemSet = {
  slug: "lista-4",
  title: "Lista 4",
  summary: "Máximos e mínimos de polinômios e funções racionais",
  questions: [
    q(
      r`Um polinômio de grau $3$ na forma $ax^3+bx^2+cx+d$ pode ter valores de máximo, ou de mínimo, local nos argumentos: $$x=\frac{-b\pm\sqrt{b^2-3ac}}{3a}$$ Essa fórmula (que NÃO é a Fórmula de Bhaskara) é obtida através da função derivada do polinômio. Utilize essa fórmula para calcular os valores máximos e mínimos locais e esboçar os gráficos dos polinômios abaixo:

a) $p(x)=x^3-3x$

b) $p(x)=x^3-3x^2-9x$

c) $p(x)=x^3+3x^2-9x+1$`,
      [
        r`Com $a>0$, a cúbica vem de $-\infty$, sobe até um máximo local, desce até um mínimo local e sobe para $+\infty$. Então o **menor** dos dois pontos da fórmula é o máximo local e o **maior** é o mínimo local.`,
        r`**a)** $a=1$, $b=0$, $c=-3$: $x=\dfrac{0\pm\sqrt{0+9}}{3}=\pm1$. Máximo local em $x=-1$: $p(-1)=-1+3=2$. Mínimo local em $x=1$: $p(1)=1-3=-2$.`,
        r`Esboço de (a): raízes em $x(x^2-3)=0$, ou seja, $0$ e $\pm\sqrt3\approx\pm1{,}73$. O gráfico é simétrico em relação à origem (função ímpar).`,
        r`**b)** $a=1$, $b=-3$, $c=-9$: $x=\dfrac{3\pm\sqrt{9+27}}{3}=\dfrac{3\pm6}{3}$, ou seja, $x=-1$ e $x=3$. Máximo local: $p(-1)=-1-3+9=5$. Mínimo local: $p(3)=27-27-27=-27$.`,
        r`Esboço de (b): raízes em $x(x^2-3x-9)=0$: $0$ e $\dfrac{3\pm3\sqrt5}{2}$, cerca de $-1{,}85$ e $4{,}85$.`,
        r`**c)** $a=1$, $b=3$, $c=-9$: $x=\dfrac{-3\pm\sqrt{9+27}}{3}=\dfrac{-3\pm6}{3}$, ou seja, $x=-3$ e $x=1$. Máximo local: $p(-3)=-27+27+27+1=28$. Mínimo local: $p(1)=1+3-9+1=-4$.`,
        r`Esboço de (c): corta o eixo $y$ em $p(0)=1$; como o máximo é positivo e o mínimo negativo, a curva corta o eixo $x$ três vezes (uma antes de $-3$, uma entre $-3$ e $1$, uma depois de $1$).`,
      ],
      r`a) Máximo local $2$ em $x=-1$; mínimo local $-2$ em $x=1$. b) Máximo local $5$ em $x=-1$; mínimo local $-27$ em $x=3$. c) Máximo local $28$ em $x=-3$; mínimo local $-4$ em $x=1$.`,
      {
        solutionPlot: {
          alt: "As três cúbicas: a) x³ − 3x com máximo 2 em −1 e mínimo −2 em 1; b) x³ − 3x² − 9x com máximo 5 em −1 e mínimo −27 em 3; c) x³ + 3x² − 9x + 1 com máximo 28 em −3 e mínimo −4 em 1.",
          caption: "a) x³ − 3x, b) x³ − 3x² − 9x e c) x³ + 3x² − 9x + 1, com os extremos locais",
          x: [-5, 5.5],
          y: [-32, 32],
          curves: [
            { f: (x) => x ** 3 - 3 * x, label: "a) x³ − 3x", color: 1 },
            { f: (x) => x ** 3 - 3 * x ** 2 - 9 * x, label: "b) x³ − 3x² − 9x", color: 2 },
            { f: (x) => x ** 3 + 3 * x ** 2 - 9 * x + 1, label: "c) x³ + 3x² − 9x + 1", color: 3 },
          ],
          points: [
            { x: -1, y: 2 },
            { x: 1, y: -2 },
            { x: -1, y: 5 },
            { x: 3, y: -27 },
            { x: -3, y: 28 },
            { x: 1, y: -4 },
          ],
        },
      },
    ),
    q(
      r`Existe material para fazer um reservatório cilíndrico de tal forma que a soma da altura, $h$, com o raio, $r$, é igual a $10$ metros. Escreva o volume em função da altura $h$ e calcule as dimensões para que se obtenha o volume máximo. Calcule esse volume em litros.`,
      [
        r`Volume do cilindro: $V=\pi r^2h$. Com $r=10-h$: $V(h)=\pi(10-h)^2h=\pi\left(h^3-20h^2+100h\right)$, para $0<h<10$.`,
        r`É uma cúbica: dá para usar a fórmula da questão 1, com $a=1$, $b=-20$, $c=100$ (o fator $\pi$ não muda onde fica o máximo): $h=\dfrac{20\pm\sqrt{400-300}}{3}=\dfrac{20\pm10}{3}$.`,
        r`$h=10$ dá $r=0$ e volume zero (é o mínimo local). O máximo é em $h=\dfrac{10}{3}\approx3{,}33\ \text{m}$, com $r=10-\dfrac{10}{3}=\dfrac{20}{3}\approx6{,}67\ \text{m}$.`,
        r`$V_{\text{máx}}=\pi\left(\dfrac{20}{3}\right)^2\dfrac{10}{3}=\pi\cdot\dfrac{400}{9}\cdot\dfrac{10}{3}=\dfrac{4000\pi}{27}\approx465{,}4\ \text{m}^3$.`,
        r`Em litros ($1\ \text{m}^3=1000$ litros): cerca de $465\,400$ litros.`,
      ],
      r`$V(h)=\pi(10-h)^2h$. Máximo com $h=\frac{10}{3}\ \text{m}$ e $r=\frac{20}{3}\ \text{m}$: $V=\frac{4000\pi}{27}\approx465{,}4\ \text{m}^3$, cerca de $465\,400$ litros.`,
    ),
    q(
      r`Considere o polinômio $p(x)=x^2+x-6$. Calcule o valor da soma $p\left(\tfrac23\right)+p\left(\tfrac35\right)$. Utilize a forma fatorada de $p(x)$ e veja se é mais fácil calcular com ela.`,
      [
        r`Fatorando (raízes $2$ e $-3$): $p(x)=(x+3)(x-2)$.`,
        r`$p\left(\tfrac23\right)=\left(\tfrac23+3\right)\left(\tfrac23-2\right)=\tfrac{11}{3}\cdot\left(-\tfrac43\right)=-\tfrac{44}{9}$.`,
        r`$p\left(\tfrac35\right)=\left(\tfrac35+3\right)\left(\tfrac35-2\right)=\tfrac{18}{5}\cdot\left(-\tfrac75\right)=-\tfrac{126}{25}$.`,
        r`Soma: $-\dfrac{44}{9}-\dfrac{126}{25}=-\dfrac{44\cdot25+126\cdot9}{225}=-\dfrac{1100+1134}{225}=-\dfrac{2234}{225}\approx-9{,}93$.`,
        r`A forma fatorada ajuda: cada valor vira um produto de duas frações simples, sem precisar elevar fração ao quadrado.`,
      ],
      r`$p\left(\frac23\right)+p\left(\frac35\right)=-\dfrac{44}{9}-\dfrac{126}{25}=-\dfrac{2234}{225}\approx-9{,}93$.`,
    ),
    q(
      r`Considere o polinômio $p(x)=x^3-6x^2+11x-6$. Calcule o valor do produto $p\left(\tfrac13\right)p\left(-\tfrac13\right)$. Sabendo que $p(3)=0$, utilize também a forma fatorada.`,
      [
        r`Dividindo por $(x-3)$: $p(x)=(x-3)(x^2-3x+2)=(x-3)(x-1)(x-2)$.`,
        r`$p\left(\tfrac13\right)=\left(\tfrac13-1\right)\left(\tfrac13-2\right)\left(\tfrac13-3\right)=\left(-\tfrac23\right)\left(-\tfrac53\right)\left(-\tfrac83\right)=-\tfrac{80}{27}$.`,
        r`$p\left(-\tfrac13\right)=\left(-\tfrac43\right)\left(-\tfrac73\right)\left(-\tfrac{10}{3}\right)=-\tfrac{280}{27}$.`,
        r`Produto: $\left(-\dfrac{80}{27}\right)\left(-\dfrac{280}{27}\right)=\dfrac{22400}{729}\approx30{,}7$.`,
      ],
      r`$p(x)=(x-1)(x-2)(x-3)$ e $p\left(\frac13\right)p\left(-\frac13\right)=\left(-\frac{80}{27}\right)\left(-\frac{280}{27}\right)=\dfrac{22400}{729}\approx30{,}7$.`,
    ),
    q(
      r`$p(x)=2x^3-x^2-2x+1$ é tal que $p(1)=0$. Classifique em verdadeira ou falsa:

(I) $p\left(\tfrac{133}{265}\right)>0$

(II) $p\left(-\tfrac{357}{358}\right)>0$`,
      [
        r`Agrupando: $p(x)=x^2(2x-1)-(2x-1)=(2x-1)(x^2-1)=(2x-1)(x-1)(x+1)$. Raízes: $-1$, $\tfrac12$ e $1$.`,
        r`Coeficiente líder positivo e raízes simples: $p<0$ para $x<-1$; $p>0$ entre $-1$ e $\tfrac12$; $p<0$ entre $\tfrac12$ e $1$; $p>0$ para $x>1$.`,
        r`**(I) Falsa.** $\dfrac{133}{265}$ é um pouquinho maior que $\dfrac12$, porque $2\cdot133=266>265$, e é menor que $1$. Está entre $\tfrac12$ e $1$, onde $p<0$.`,
        r`**(II) Verdadeira.** $-\dfrac{357}{358}$ está entre $-1$ e $0$ (é $-1+\tfrac{1}{358}$), então está entre $-1$ e $\tfrac12$, onde $p>0$.`,
        r`Não foi preciso fazer nenhuma conta com as frações: bastou saber entre quais raízes cada número está.`,
      ],
      r`(I) Falsa: $\frac{133}{265}\in\left(\frac12,1\right)$, onde $p<0$. (II) Verdadeira: $-\frac{357}{358}\in\left(-1,\frac12\right)$, onde $p>0$.`,
    ),
    q(
      r`Faça o gráfico do polinômio $p(x)=-x^2-x+6$ detalhando:

a) as suas raízes

b) a sua intersecção com o eixo vertical

c) as suas tendências quando $x$ é muito grande positivo e negativo

d) os intervalos onde $p(x)$ é positivo e onde é negativo`,
      [
        r`**a)** $p(x)=-(x^2+x-6)=-(x+3)(x-2)$. Raízes: $-3$ e $2$.`,
        r`**b)** $p(0)=6$: corta o eixo vertical em $(0,6)$.`,
        r`**c)** O coeficiente de $x^2$ é negativo: parábola com concavidade para baixo. $p(x)\to-\infty$ tanto para $x\to+\infty$ quanto para $x\to-\infty$.`,
        r`**d)** Concavidade para baixo: $p>0$ entre as raízes, $-3<x<2$, e $p<0$ para $x<-3$ ou $x>2$.`,
        r`O vértice fica no meio das raízes, $x=-\tfrac12$, com $p\left(-\tfrac12\right)=-\tfrac14+\tfrac12+6=6{,}25$: é o ponto mais alto.`,
      ],
      r`a) $-3$ e $2$. b) $(0,6)$. c) $p\to-\infty$ nos dois lados. d) Positivo em $(-3,2)$, negativo em $x<-3$ e $x>2$; vértice em $\left(-\frac12;\ 6{,}25\right)$.`,
      {
        solutionPlot: {
          alt: "Parábola com concavidade para baixo, raízes em −3 e 2, cortando o eixo y em 6 e com vértice em (−0,5; 6,25).",
          caption: "p(x) = −x² − x + 6 = −(x + 3)(x − 2)",
          x: [-5, 4],
          y: [-8, 8],
          curves: [{ f: (x) => -x * x - x + 6, label: "p(x)", color: 1 }],
          points: [
            { x: -3, y: 0 },
            { x: 2, y: 0 },
            { x: 0, y: 6 },
            { x: -0.5, y: 6.25 },
          ],
          hideLegend: true,
        },
      },
    ),
    q(
      r`Faça o gráfico do polinômio $p(x)=\left(x^2-1\right)\left(x^2-4\right)$ detalhando:

a) as raízes

b) a intersecção com o eixo vertical

c) as tendências quando $x$ é muito grande positivo e negativo

d) os intervalos onde $p(x)$ é positivo e onde é negativo

e) o seu valor de máximo local`,
      [
        r`**a)** $p(x)=(x-1)(x+1)(x-2)(x+2)$. Raízes: $-2$, $-1$, $1$ e $2$.`,
        r`**b)** $p(0)=(-1)(-4)=4$: corta o eixo vertical em $(0,4)$.`,
        r`**c)** Expandindo, o termo de maior grau é $x^4$, com coeficiente positivo: $p\to+\infty$ quando $x\to\pm\infty$.`,
        r`**d)** Raízes simples, então o sinal alterna em cada uma. Começando positivo à direita de $2$: $p>0$ para $|x|>2$; $p<0$ para $1<|x|<2$; $p>0$ para $|x|<1$.`,
        r`**e)** $p$ só depende de $x^2$ (é par). Com $u=x^2\ge0$: $p=(u-1)(u-4)=u^2-5u+4$, uma parábola em $u$ com mínimo em $u=\tfrac52$ (valor $-\tfrac94$) e que **decresce** de $u=0$ até $u=\tfrac52$.`,
        r`Então, saindo de $x=0$ para qualquer lado, $u=x^2$ cresce e $p$ diminui: $x=0$ é um máximo local, com valor $p(0)=4$. Os mínimos locais ficam em $x=\pm\sqrt{5/2}\approx\pm1{,}58$, com valor $-\tfrac94$.`,
      ],
      r`a) $\pm1$ e $\pm2$. b) $(0,4)$. c) $p\to+\infty$ nos dois lados. d) Positivo para $|x|<1$ e $|x|>2$; negativo para $1<|x|<2$. e) Máximo local $4$, em $x=0$ (mínimos $-\frac94$ em $x=\pm\sqrt{5/2}$).`,
      {
        solutionPlot: {
          alt: "Gráfico em forma de W, simétrico, de (x² − 1)(x² − 4): raízes em −2, −1, 1 e 2, máximo local 4 em x = 0 e mínimos −2,25 perto de x = ±1,58.",
          caption: "p(x) = (x² − 1)(x² − 4)",
          x: [-2.6, 2.6],
          y: [-3, 6],
          curves: [{ f: (x) => (x * x - 1) * (x * x - 4), label: "p(x)", color: 1 }],
          points: [
            { x: -2, y: 0 },
            { x: -1, y: 0 },
            { x: 1, y: 0 },
            { x: 2, y: 0 },
            { x: 0, y: 4 },
            { x: -Math.sqrt(2.5), y: -2.25 },
            { x: Math.sqrt(2.5), y: -2.25 },
          ],
          hideLegend: true,
        },
      },
    ),
    q(
      r`Faça o gráfico da função racional $h(x)=\dfrac{x^2-3x+2}{x}$ detalhando:

a) os valores onde ela não está definida

b) as suas raízes

c) a intersecção com o eixo vertical

d) as tendências quando $x$ é muito grande positivo e negativo

e) os intervalos onde $h(x)$ tem valores positivos e onde tem negativos

f) as tendências quando $x$ tende a seus pontos singulares

g) os intervalos onde ela possui valores de mínimo e de máximo locais`,
      [
        r`**a)** O denominador zera em $x=0$: $h$ não está definida aí.`,
        r`**b)** Raízes do numerador: $x^2-3x+2=(x-1)(x-2)$, então $h(x)=0$ em $x=1$ e $x=2$.`,
        r`**c)** O eixo vertical é $x=0$, onde $h$ não existe: **não há** intersecção com o eixo vertical.`,
        r`**d)** Dividindo: $h(x)=x-3+\dfrac2x$. Para $|x|$ grande, $\dfrac2x\to0$ e $h(x)\approx x-3$: $h\to+\infty$ quando $x\to+\infty$ e $h\to-\infty$ quando $x\to-\infty$, colado na reta $y=x-3$ (assíntota oblíqua).`,
        r`**e)** Sinal de $\dfrac{(x-1)(x-2)}{x}$: para $x<0$, numerador positivo e denominador negativo, $h<0$. Entre $0$ e $1$, $h>0$. Entre $1$ e $2$, $h<0$. Para $x>2$, $h>0$.`,
        r`**f)** Perto de $x=0$, o numerador vale perto de $2$. Pela direita ($x\to0^+$) o denominador é positivo e pequeno: $h\to+\infty$. Pela esquerda ($x\to0^-$): $h\to-\infty$. A reta $x=0$ é assíntota vertical.`,
        r`**g)** Use $h(x)=\left(x+\dfrac2x\right)-3$. Para $x>0$, $x+\dfrac2x\ge2\sqrt2$ (desigualdade das médias), com igualdade só em $x=\sqrt2$: mínimo local em $x=\sqrt2$, com $h(\sqrt2)=2\sqrt2-3\approx-0{,}17$. $h$ decresce em $(0,\sqrt2)$ e cresce em $(\sqrt2,+\infty)$.`,
        r`Para $x<0$, o mesmo argumento com $-x$ dá $x+\dfrac2x\le-2\sqrt2$: máximo local em $x=-\sqrt2$, com $h(-\sqrt2)=-2\sqrt2-3\approx-5{,}83$. $h$ cresce em $(-\infty,-\sqrt2)$ e decresce em $(-\sqrt2,0)$.`,
      ],
      r`a) $x=0$. b) $1$ e $2$. c) Não corta o eixo vertical. d) $h\approx x-3$ para $|x|$ grande. e) Negativa em $x<0$ e $1<x<2$; positiva em $0<x<1$ e $x>2$. f) $h\to+\infty$ em $0^+$ e $-\infty$ em $0^-$. g) Máximo local $-3-2\sqrt2$ em $x=-\sqrt2$; mínimo local $2\sqrt2-3$ em $x=\sqrt2$.`,
      {
        solutionPlot: {
          alt: "Gráfico de (x² − 3x + 2)/x com assíntota vertical em x = 0 e assíntota oblíqua y = x − 3 tracejada; à esquerda, um máximo local perto de (−1,41; −5,83); à direita, raízes em 1 e 2 e um mínimo local perto de (1,41; −0,17).",
          caption: "h(x) = (x² − 3x + 2)/x e a assíntota y = x − 3",
          x: [-6, 6],
          y: [-12, 8],
          curves: [
            { f: (x) => (x * x - 3 * x + 2) / x, label: "h(x)", color: 1 },
            { f: (x) => x - 3, label: "y = x − 3", color: 2, dashed: true },
          ],
          guides: [{ x: 0 }],
          points: [
            { x: 1, y: 0 },
            { x: 2, y: 0 },
            { x: Math.SQRT2, y: 2 * Math.SQRT2 - 3 },
            { x: -Math.SQRT2, y: -2 * Math.SQRT2 - 3 },
          ],
        },
      },
    ),
    q(
      r`Faça o gráfico da função racional $h(x)=\dfrac{x^3-2x^2-11x+12}{x-4}$, sabendo que $h(1)=0$, e inclua seus pontos de máximo e de mínimo locais.`,
      [
        r`$h(1)=0$ diz que $x=1$ é raiz do numerador. Dividindo o numerador por $(x-1)$: $x^3-2x^2-11x+12=(x-1)(x^2-x-12)=(x-1)(x-4)(x+3)$.`,
        r`O fator $(x-4)$ aparece em cima e embaixo. Para $x\ne4$: $h(x)=(x-1)(x+3)=x^2+2x-3$.`,
        r`Ou seja, o gráfico é uma **parábola com um furo** em $x=4$, onde $h$ não está definida. O furo fica no ponto $(4,\,21)$, porque $4^2+8-3=21$. Não há assíntota vertical.`,
        r`Raízes: $1$ e $-3$. Corta o eixo $y$ em $h(0)=-3$. Concavidade para cima.`,
        r`Vértice no meio das raízes, $x=-1$: $h(-1)=1-2-3=-4$. É o **mínimo local** (e global). Como é uma parábola para cima, **não há máximo local**.`,
      ],
      r`$h(x)=x^2+2x-3$ para $x\ne4$: parábola com furo em $(4,21)$, raízes $-3$ e $1$, mínimo local $-4$ em $x=-1$ e nenhum máximo local.`,
      {
        solutionPlot: {
          alt: "Parábola x² + 2x − 3 com concavidade para cima, raízes em −3 e 1, mínimo em (−1, −4) e uma bolinha aberta no ponto (4, 21), onde a função não está definida.",
          caption: "h(x) = (x − 1)(x + 3), com furo em x = 4",
          x: [-5, 5],
          y: [-6, 26],
          curves: [{ f: (x) => x * x + 2 * x - 3, label: "h(x)", color: 1 }],
          points: [
            { x: -3, y: 0 },
            { x: 1, y: 0 },
            { x: -1, y: -4, label: "mín." },
            { x: 4, y: 21, open: true },
          ],
          hideLegend: true,
        },
      },
    ),
  ],
};
