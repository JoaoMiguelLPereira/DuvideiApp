import type { Plot } from "@/content/aulas/types";

import type { Exam, ExamQuestion } from "./types";

/**
 * Primeiras provas de Cálculo III da UFRJ de 2022 (2022.1 e 2022.2). Os
 * enunciados são os das provas; as resoluções são nossas, bem detalhadas:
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

/** f só no intervalo [from, to]: fora dele não desenha. */
const between = (from: number, to: number, f: (x: number) => number) => (x: number) =>
  x >= from && x <= to ? f(x) : NaN;

const S3 = Math.sqrt(3);
const S32 = Math.sqrt(1.5);

const sector2022_2_q5: Plot = {
  alt: "Setor circular de raio √3 entre o eixo x e a reta y = x: abaixo da reta y = x (de x = 0 a √(3/2)) e abaixo do arco do círculo x² + y² = 3 (de x = √(3/2) a √3).",
  caption: "D: o setor do disco de raio √3 entre θ = 0 e θ = π/4",
  x: [-0.4, 2.4],
  y: [-0.2, 1.67],
  curves: [
    { f: between(0, S32, (x) => x), label: "y = x", color: 1 },
    { f: between(S32, S3, (x) => Math.sqrt(Math.max(0, 3 - x * x))), label: "y = √(3 − x²)", color: 2 },
  ],
  area: {
    top: (x) => (x <= S32 ? x : Math.sqrt(Math.max(0, 3 - x * x))),
    bottom: () => 0,
    from: 0,
    to: S3,
  },
  guides: [{ x: S32 }],
  points: [
    { x: S32, y: S32, label: "(√(3/2), √(3/2))" },
    { x: S3, y: 0, label: "√3" },
  ],
};

const region2022_1_q1: Plot = {
  alt: "Região entre a curva x = 2cos(2y) (que vai de (2, 0) a (0, π/4)), a reta horizontal y = π/4 e a reta vertical x = 2.",
  caption: "Região: acima de y = ½·arccos(x/2), abaixo de y = π/4, com 0 ≤ x ≤ 2",
  x: [-0.5, 2.6],
  y: [-0.15, 1.0],
  curves: [
    { f: between(0, 2, (x) => 0.5 * Math.acos(x / 2)), label: "y = ½ arccos(x/2)", color: 1 },
    { f: between(0, 2, () => Math.PI / 4), label: "y = π/4", color: 2 },
  ],
  area: { top: () => Math.PI / 4, bottom: (x) => 0.5 * Math.acos(Math.min(1, x / 2)), from: 0, to: 2 },
  guides: [{ x: 2 }],
  points: [
    { x: 0, y: Math.PI / 4, label: "(0, π/4)" },
    { x: 2, y: 0, label: "(2, 0)" },
  ],
};

const region2022_1_q2: Plot = {
  alt: "No terceiro quadrante, perto de x = −1,2 e y = −0,5: o quadrilátero curvo entre as cúbicas y = 1 + x³ e y = 2 + x³ e as retas y = x/5 e y = x/2, que passam pela origem.",
  caption: "Ω: entre as cúbicas y = 1 + x³ e y = 2 + x³ e as retas y = x/5 e y = x/2 (3º quadrante)",
  x: [-2, 0.4],
  y: [-1.2, 0.4],
  curves: [
    { f: between(-2, 0.4, (x) => 1 + x ** 3), label: "y = 1 + x³", color: 1 },
    { f: between(-2, 0.4, (x) => 2 + x ** 3), label: "y = 2 + x³", color: 2 },
    { f: between(-2, 0.4, (x) => x / 5), label: "y = x/5", color: 3, dashed: true },
    { f: between(-2, 0.4, (x) => x / 2), label: "y = x/2", color: 3, dashed: true },
  ],
  area: {
    top: (x) => Math.min(2 + x ** 3, x / 5),
    bottom: (x) => Math.max(1 + x ** 3, x / 2),
    from: -1.392,
    to: -1.068,
  },
};

export const c3_p1_2022_2: Exam = {
  slug: "p1-2022-2",
  title: "P1",
  semester: "2022.2",
  details: "Cálculo 3, Primeira Prova (questões 2 a 5)",
  questions: [
    q(
      "Questão 2",
      r`Considere o campo vetorial dado por $F(x,y)=\left(2xy-\sen(x),\ x^2+3x-e^y\right)$ e seja $C$ uma curva fechada simples que limita uma região $D$ cuja área é $5\,cm^2$. Suponha que $C$ seja percorrida com orientação positiva e apenas uma vez. Calcule a integral de linha $$\oint_CF\cdot ds$$`,
      [
        r`**Por que Green.** Não sabemos **qual** é a curva, só a área que ela cerca. A única ferramenta que transforma "integral numa curva fechada" em "algo sobre a região" é o Teorema de Green: $\oint_CP\,dx+Q\,dy=\iint_D\left(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)dA$. Vale aqui porque $F$ é suave no plano todo e $C$ é fechada, simples e positiva.`,
        r`**O rotacional.** $P=2xy-\sen x$ e $Q=x^2+3x-e^y$. Então $\frac{\partial Q}{\partial x}=2x+3$ e $\frac{\partial P}{\partial y}=2x$. A diferença é $3$: **constante**! Os termos complicados ($\sen x$ e $e^y$) não contam, porque cada um só depende da "própria" variável.`,
        r`**Conta:** $\oint_CF\cdot ds=\iint_D3\,dA=3\cdot\text{área}(D)=3\cdot5=15$.`,
        r`**Moral.** Quando o rotacional é constante, a integral numa curva fechada é essa constante vezes a área cercada, seja qual for o formato da curva.`,
      ],
      r`$15$`,
    ),
    q(
      "Questão 3",
      r`Calcule a integral $$\int_CF\cdot dr$$ onde $$F(x,y)=\left(ye^{xy}+\cos x\right)\mathbf i+\left(xe^{xy}+\frac{1}{y^2+1}\right)\mathbf j$$ e $C$ é a porção da curva $y=\sen x$ de $x=0$ até $x=\frac\pi2$.`,
      [
        r`**Primeiro teste: é conservativo?** $\frac{\partial Q}{\partial x}=e^{xy}+xye^{xy}$ e $\frac{\partial P}{\partial y}=e^{xy}+xye^{xy}$. São iguais, e $F$ está definido no plano todo (simplesmente conexo). Então **$F$ é conservativo**, e basta achar um potencial e avaliar nas pontas.`,
        r`**Achando o potencial.** Integre $P$ em $x$: $\varphi=e^{xy}+\sen x+g(y)$. Derive em $y$: $\varphi_y=xe^{xy}+g'(y)$. Para bater com $Q$, precisa $g'(y)=\frac1{1+y^2}$, logo $g=\arctan y$. Resultado: $$\varphi(x,y)=e^{xy}+\sen x+\arctan y.$$`,
        r`**As pontas.** Em $x=0$: $y=\sen0=0$, ponto $(0,0)$. Em $x=\frac\pi2$: $y=1$, ponto $\left(\frac\pi2,1\right)$.`,
        r`**Avaliando:** $\varphi\left(\frac\pi2,1\right)=e^{\pi/2}+1+\frac\pi4$ e $\varphi(0,0)=1+0+0=1$. Diferença: $e^{\pi/2}+\frac\pi4\approx5{,}60$.`,
        r`**Por que não parametrizar.** Daria $\int\left(\sen x\,e^{x\sen x}+\cdots\right)dx$, uma conta horrível. Sempre teste se o campo é conservativo antes!`,
      ],
      r`$e^{\pi/2}+\dfrac{\pi}{4}$`,
    ),
    q(
      "Questão 4",
      r`Calcule $$\mathscr I=5\iint_D\cos\left[(x+2y)^2+(3y-x)^2\right]dx\,dy$$ onde $D=\left\{(x,y)\in\mathbb R^2\ \middle|\ (x+2y)^2+(3y-x)^2\le\frac{9\pi}2\right\}$. Dica: faça a mudança de variável $u=x+2y$, $v=3y-x$.`,
      [
        r`**Com a dica.** $u=x+2y$, $v=3y-x$. O integrando vira $\cos\left(u^2+v^2\right)$, e a região vira $u^2+v^2\le\frac{9\pi}2$: um **disco** no plano $uv$, de raio $R=\sqrt{9\pi/2}$.`,
        r`**Jacobiano.** $\dfrac{\partial(u,v)}{\partial(x,y)}=\begin{vmatrix}1&2\\-1&3\end{vmatrix}=3+2=5$. Então $dx\,dy=\dfrac15\,du\,dv$. O $5$ na frente da integral foi colocado para cancelar isso!`,
        r`**Integral no plano $uv$:** $\mathscr I=5\cdot\dfrac15\displaystyle\iint_{u^2+v^2\le R^2}\cos\left(u^2+v^2\right)du\,dv$.`,
        r`**Polares** ($u=\rho\cos\theta$, $v=\rho\sin\theta$, $du\,dv=\rho\,d\rho\,d\theta$): $\displaystyle\int_0^{2\pi}\int_0^R\cos\left(\rho^2\right)\rho\,d\rho\,d\theta$. O $\rho$ do jacobiano é exatamente o que a substituição $w=\rho^2$ precisa.`,
        r`**Conta:** $\displaystyle\int_0^R\cos(\rho^2)\rho\,d\rho=\frac12\sen\left(R^2\right)=\frac12\sen\frac{9\pi}2=\frac12\cdot1$ (pois $\frac{9\pi}2=4\pi+\frac\pi2$). Vezes $2\pi$: $\mathscr I=\pi$.`,
      ],
      r`$\mathscr I=\pi$`,
    ),
    q(
      "Questão 5",
      r`Dada a integral dupla $$\mathscr I=\iint_Df(x,y)\,dx\,dy=\int_0^{\sqrt{3/2}}\int_0^xf(x,y)\,dy\,dx+\int_{\sqrt{3/2}}^{\sqrt3}\int_0^{\sqrt{3-x^2}}f(x,y)\,dy\,dx$$

a. Esboce a região $D$.

b. Expresse a soma das integrais do segundo membro da igualdade como uma única integral na qual a ordem de integração esteja invertida.

c. Calcule a integral dupla $\mathscr I$ para a função $f(x,y)=e^{x^2+y^2}$.`,
      [
        r`**a. Primeira parte.** $0\le x\le\sqrt{3/2}$ e $0\le y\le x$: triângulo sob a reta $y=x$.`,
        r`**a. Segunda parte.** $\sqrt{3/2}\le x\le\sqrt3$ e $0\le y\le\sqrt{3-x^2}$: sob o arco do círculo $x^2+y^2=3$ (raio $\sqrt3$).`,
        r`**a. A costura.** Em $x=\sqrt{3/2}$, a reta e o círculo se encontram: $y=x$ e $x^2+y^2=3$ dão $2x^2=3$. Juntas, as partes formam o **setor circular** de raio $\sqrt3$ entre o eixo $x$ ($\theta=0$) e a reta $y=x$ ($\theta=\frac\pi4$). Veja o gráfico.`,
        r`**b. Fatiando na horizontal.** $y$ vai de $0$ até a altura do canto, $\sqrt{3/2}$. Para cada $y$, $x$ começa na reta ($x=y$) e termina no círculo ($x=\sqrt{3-y^2}$). Uma integral só: $$\mathscr I=\int_0^{\sqrt{3/2}}\int_y^{\sqrt{3-y^2}}f(x,y)\,dx\,dy.$$`,
        r`**c. Por que polares.** $e^{x^2+y^2}$ não tem primitiva elementar em $x$ nem em $y$, mas em polares vira $e^{r^2}$, e o $r$ do jacobiano permite a substituição $u=r^2$. A região é um setor: $0\le r\le\sqrt3$, $0\le\theta\le\frac\pi4$.`,
        r`**c. Conta:** $\displaystyle\int_0^{\pi/4}\int_0^{\sqrt3}e^{r^2}r\,dr\,d\theta=\frac\pi4\cdot\left[\frac{e^{r^2}}2\right]_0^{\sqrt3}=\frac\pi4\cdot\frac{e^3-1}{2}=\frac{\pi\left(e^3-1\right)}8\approx7{,}50$.`,
      ],
      r`(a) Setor de raio $\sqrt3$ entre $\theta=0$ e $\theta=\frac\pi4$. (b) $\int_0^{\sqrt{3/2}}\int_y^{\sqrt{3-y^2}}f\,dx\,dy$. (c) $\mathscr I=\dfrac{\pi\left(e^3-1\right)}{8}$.`,
      { solutionPlot: sector2022_2_q5 },
    ),
  ],
};

export const c3_p1_2022_1: Exam = {
  slug: "p1-2022-1",
  title: "P1",
  semester: "2022.1",
  details: "Cálculo 3, Primeira Prova",
  questions: [
    q(
      "Questão 1",
      r`Considere a integral $$I=\int_0^2\int_{\frac12\arccos\left(\frac x2\right)}^{\frac\pi4}\frac{1}{\sqrt{2+x}}\,dy\,dx$$

(1) Desenhe a região de integração. Justifique.

(2) Trocando a ordem de integração, calcule a integral $I$.`,
      [
        r`**(1) A curva de baixo.** $y=\frac12\arccos\frac x2$. Em $x=0$: $\arccos0=\frac\pi2$, então $y=\frac\pi4$. Em $x=2$: $\arccos1=0$, então $y=0$. Como o $\arccos$ é decrescente, a curva desce de $\left(0,\frac\pi4\right)$ até $(2,0)$.`,
        r`**(1) Invertendo a curva.** $2y=\arccos\frac x2\Rightarrow\frac x2=\cos2y\Rightarrow x=2\cos2y$, com $0\le y\le\frac\pi4$.`,
        r`**(1) A região.** Para cada $x\in[0,2]$, $y$ vai da curva até a reta $y=\frac\pi4$. É a região limitada pela curva $x=2\cos2y$, pela reta $y=\frac\pi4$ e pela reta $x=2$ (veja o gráfico). Em $x=0$, a "fatia" tem altura zero.`,
        r`**(2) Na horizontal.** Estar acima da curva: $y\ge\frac12\arccos\frac x2\iff\arccos\frac x2\le2y\iff\frac x2\ge\cos2y$ (a desigualdade vira porque o $\arccos$ é decrescente) $\iff x\ge2\cos2y$. Então $0\le y\le\frac\pi4$ e $2\cos2y\le x\le2$: $$I=\int_0^{\pi/4}\int_{2\cos2y}^{2}\frac{dx}{\sqrt{2+x}}\,dy.$$`,
        r`**(2) Integral em $x$:** $\displaystyle\int\frac{dx}{\sqrt{2+x}}=2\sqrt{2+x}$, que de $2\cos2y$ a $2$ dá $4-2\sqrt{2+2\cos2y}$.`,
        r`**(2) O truque trigonométrico.** $2+2\cos2y=2(1+\cos2y)=4\cos^2y$. Como $\cos y>0$ em $[0,\frac\pi4]$: $\sqrt{4\cos^2y}=2\cos y$. O integrando vira $4-4\cos y$.`,
        r`**(2) Final:** $\displaystyle\int_0^{\pi/4}(4-4\cos y)\,dy=\pi-4\sen\frac\pi4=\pi-2\sqrt2\approx0{,}313$.`,
      ],
      r`(1) Região entre $x=2\cos 2y$, $y=\frac\pi4$ e $x=2$. (2) $I=\pi-2\sqrt2$.`,
      { solutionPlot: region2022_1_q1 },
    ),
    q(
      "Questão 2",
      r`Considere a integral $$I=\iint_\Omega\left(\frac{3x^3}{y^2}-\frac1y\right)dx\,dy,$$ onde $\Omega$ é a região limitada pelas $y=1+x^3$, $y=2+x^3$, $y=\frac15x$ e $y=\frac12x$.

(1) Desenhe a região de integração. Justifique...

(2) Calcule a integral $I$. Justifique...`,
      [
        r`**(1) Onde as curvas se cruzam.** A reta $y=\frac x5$ encontra $y=1+x^3$ quando $x^3-\frac x5+1=0$. Para $x\ge0$ o lado esquerdo é sempre positivo (o mínimo, em $x\approx0{,}26$, vale $\approx0{,}97$), então a raiz é negativa: $x\approx-1{,}07$. Do mesmo jeito, os outros cantos ficam em $x\approx-1{,}17$, $-1{,}31$ e $-1{,}39$. **A região fica no 3º quadrante** ($x<0$ e $y<0$), perto de $(-1{,}2;\,-0{,}5)$.`,
        r`**(1) O formato.** É um "quadrilátero curvo": dois lados são arcos das cúbicas (uma é a outra subida de 1) e dois são as retas pela origem $y=\frac x5$ e $y=\frac x2$. Veja o gráfico.`,
        r`**(2) As novas variáveis.** As fronteiras são níveis de $u=y-x^3$ ($u=1$ e $u=2$) e de $v=\frac yx$ ($v=\frac15$ e $v=\frac12$). Em $(u,v)$, a região vira o retângulo $[1,2]\times\left[\frac15,\frac12\right]$.`,
        r`**(2) Jacobiano.** $\dfrac{\partial(u,v)}{\partial(x,y)}=\begin{vmatrix}-3x^2&1\\-\frac y{x^2}&\frac1x\end{vmatrix}=-3x+\frac y{x^2}=\frac{y-3x^3}{x^2}$.`,
        r`**(2) Ligando ao integrando.** $\frac{3x^3}{y^2}-\frac1y=\frac{3x^3-y}{y^2}=-\frac{y-3x^3}{x^2}\cdot\frac{x^2}{y^2}=-\frac{\partial(u,v)}{\partial(x,y)}\cdot\frac1{v^2}$.`,
        r`**(2) Sinal do jacobiano.** Na região, $x<0$, então $-3x^3>0$ e grande ($\approx4$), enquanto $y\approx-0{,}5$. Logo $y-3x^3>0$: o jacobiano é **positivo** e o módulo não troca o sinal.`,
        r`**(2) Montando.** $dx\,dy=\dfrac{du\,dv}{\partial(u,v)/\partial(x,y)}$, então o jacobiano cancela: $$I=-\int_{1/5}^{1/2}\int_1^2\frac{1}{v^2}\,du\,dv=-1\cdot\left[-\frac1v\right]_{1/5}^{1/2}=-(-2+5)=-3.$$`,
      ],
      r`$I=-3$`,
      { solutionPlot: region2022_1_q2 },
    ),
    q(
      "Questão 3",
      r`Calcule a integral $$I=\iiint_Wdx\,dy\,dz$$ onde $W$ é um sólido com fronteira dada por $\frac{x^2}{a^2}+\frac{y^2}{b^2}+\frac{z^2}{c^2}=1$, $a>0$, $b>0$ e $c>0$.`,
      [
        r`**O que é pedido.** A integral de $1$ sobre $W$ é o **volume** do elipsoide de semieixos $a$, $b$ e $c$.`,
        r`**Deformando o elipsoide numa esfera.** Tome $x=au$, $y=bv$, $z=cw$. A condição vira $u^2+v^2+w^2\le1$: a bola unitária $B$.`,
        r`**Jacobiano.** A matriz é diagonal, com $a$, $b$ e $c$: o determinante é $abc$. Então $dx\,dy\,dz=abc\,du\,dv\,dw$. Intuição: esticar por $a$, $b$ e $c$ multiplica volumes por $abc$.`,
        r`**Conta:** $I=abc\iiint_Bdu\,dv\,dw=abc\cdot\frac43\pi\cdot1^3=\dfrac43\pi abc$. Em esféricas, se quiser ver de onde vem o $\frac43\pi$: $\int_0^{2\pi}\int_0^\pi\int_0^1\rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta=2\pi\cdot2\cdot\frac13$.`,
        r`**Conferência.** Com $a=b=c=R$, sai $\frac43\pi R^3$, o volume da esfera. ✓`,
      ],
      r`$I=\dfrac{4}{3}\pi abc$`,
    ),
    q(
      "Questão 4",
      r`Calcule a integral $$L=\int_\gamma\left(2xe^{xy}+x^2ye^{xy}\right)dx+\left(x^2+x^3e^{xy}\right)dy$$ onde $\gamma$ é o pedaço da curva dada pela equação $y=4-x^2$, com $x\ge0$, $y\ge0$, orientada no sentido anti-horário. Justifique.`,
      [
        r`**Que curva.** O arco da parábola $y=4-x^2$ no 1º quadrante, de $(2,0)$ a $(0,4)$. "Anti-horário" (em volta da origem) é exatamente esse sentido: de $(2,0)$ subindo até $(0,4)$.`,
        r`**Reconhecendo uma derivada.** $2xe^{xy}+x^2ye^{xy}=\frac{\partial}{\partial x}\left(x^2e^{xy}\right)$ (regra do produto). E $\frac{\partial}{\partial y}\left(x^2e^{xy}\right)=x^3e^{xy}$, que é parte de $Q$. Sobra só o $x^2$ em $Q$.`,
        r`**Separando o campo.** $F=\nabla\left(x^2e^{xy}\right)+\left(0,\ x^2\right)$. A primeira parte é conservativa; a segunda é simples de integrar direto. (O campo inteiro **não** é conservativo: $\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}=2x\ne0$.)`,
        r`**Parte conservativa:** $\left[x^2e^{xy}\right]_{(2,0)}^{(0,4)}=0-4e^0=-4$.`,
        r`**Parte $x^2\,dy$.** Na curva, $dy=-2x\,dx$, e $x$ vai de $2$ a $0$: $\displaystyle\int_2^0x^2(-2x)\,dx=\int_0^22x^3\,dx=8$.`,
        r`**Total:** $L=-4+8=4$.`,
      ],
      r`$L=4$`,
    ),
  ],
};
