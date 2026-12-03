import type { Plot } from "@/content/aulas/types";

import type { Exam, ExamQuestion } from "./types";

/**
 * Segundas provas de Cálculo III da UFRJ (integrais de superfície, Stokes e
 * Gauss). Os enunciados são os das provas; as resoluções são nossas, bem
 * detalhadas: cada passo diz o que fazer e por quê. Ainda sem os PDFs oficiais.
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
const TAU = 2 * Math.PI;

const spiral2025_2_q1: Plot = {
  alt: "Círculo de raio 2π centrado na origem. De dentro dele, a espiral r = 2π − θ sai de (2π, 0), dá uma volta no sentido anti-horário e chega na origem; o segmento do eixo x de 0 a 2π fecha a figura. A região S_xy, sombreada na prova, fica entre a espiral e o círculo.",
  caption: "Projeção S_xy: entre a espiral r = 2π − θ (projeção de Γ₁) e o círculo r = 2π (Γ₂); Γ₃ projeta no eixo x",
  x: [-9.5, 9.5],
  y: [-6.6, 6.6],
  curves: [{ f: nothing, label: "curvas", color: 1 }],
  paths: [
    { at: (t) => [TAU * Math.cos(t), TAU * Math.sin(t)], t: [0, TAU], color: 1 },
    { at: (t) => [(TAU - t) * Math.cos(t), (TAU - t) * Math.sin(t)], t: [0, TAU], color: 2 },
    { at: (t) => [t, 0], t: [0, TAU], color: 3 },
  ],
  points: [
    { x: TAU, y: 0, label: "2π" },
    { x: 0, y: 0, label: "O" },
    { x: -3.5, y: 4.4, label: "S_xy" },
  ],
  hideLegend: true,
};

// ---------------------------------------------------------------- 2026.1

export const c3_p2_2026_1: Exam = {
  slug: "p2-2026-1",
  title: "P2",
  semester: "2026.1",
  details: "Cálculo 3, Segunda Prova",
  questions: [
    q(
      "Questão 1",
      r`Calcule a integral de superfície da função escalar $\displaystyle\iint_S\sqrt z\,dS$, onde a superfície $S$ é a parte do paraboloide $z=\frac12+\frac{x^2}2+\frac{y^2}2$ tal que $1\le z\le5$.`,
      [
        r`**Receita para gráficos.** Se $S$ é $z=g(x,y)$ sobre uma região $D$ do plano, então $dS=\sqrt{1+g_x^2+g_y^2}\,dA$. Aqui $g_x=x$ e $g_y=y$, então $dS=\sqrt{1+x^2+y^2}\,dA$.`,
        r`**Em polares** tudo depende de $r^2=x^2+y^2$: $z=\frac{1+r^2}2$ e $dS=\sqrt{1+r^2}\,r\,dr\,d\theta$.`,
        r`**A sombra $D$.** $1\le\frac{1+r^2}2\le5\iff1\le r^2\le9\iff1\le r\le3$: um anel.`,
        r`**O integrando simplifica.** $\sqrt z\cdot\sqrt{1+r^2}=\sqrt{\frac{1+r^2}2}\cdot\sqrt{1+r^2}=\frac{1+r^2}{\sqrt2}$. Sumiu a raiz! Isso costuma ser sinal de que a escolha de $f$ foi feita para casar com o $dS$.`,
        r`**Conta:** $\displaystyle\int_0^{2\pi}\int_1^3\frac{1+r^2}{\sqrt2}\,r\,dr\,d\theta=\frac{2\pi}{\sqrt2}\left[\frac{r^2}2+\frac{r^4}4\right]_1^3=\sqrt2\,\pi\,(4+20)=24\sqrt2\,\pi\approx106{,}6$.`,
      ],
      r`$24\sqrt2\,\pi$`,
    ),
    q(
      "Questão 2",
      r`Usando o teorema de Stokes, calcule a integral do campo vetorial $$F(x,y,z)=(x-y+z,\ x+y-z,\ -x+y+z)$$ sobre o contorno plano $\Gamma$, com vértices $A(0,0,1)$, $B(2,0,0)$ e $C(0,3,0)$, fechado e orientado no sentido $A\to B\to C\to A$.`,
      [
        r`**Stokes.** $\oint_\Gamma F\cdot dr=\iint_S(\nabla\times F)\cdot d\vec S$, com $S$ qualquer superfície com borda $\Gamma$. A mais simples é o próprio **triângulo** $ABC$ (é plano).`,
        r`**Rotacional.** $\nabla\times F=\left(\frac{\partial R}{\partial y}-\frac{\partial Q}{\partial z},\ \frac{\partial P}{\partial z}-\frac{\partial R}{\partial x},\ \frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)=(1+1,\ 1+1,\ 1+1)=(2,2,2)$: **constante**.`,
        r`**O vetor área do triângulo.** Para um triângulo percorrido $A\to B\to C$, o vetor $\frac12\,\overrightarrow{AB}\times\overrightarrow{AC}$ tem módulo igual à área e aponta no sentido dado pela regra da mão direita (o sentido que Stokes exige). $\overrightarrow{AB}=(2,0,-1)$, $\overrightarrow{AC}=(0,3,-1)$ e $\overrightarrow{AB}\times\overrightarrow{AC}=(3,\,2,\,6)$.`,
        r`**Fluxo de um campo constante** por uma superfície plana: rotacional $\cdot$ vetor área. $(2,2,2)\cdot\frac12(3,2,6)=\frac12(6+4+12)=11$.`,
        r`**Conferência do sentido.** A normal $(3,2,6)$ aponta "para fora" da origem (componentes positivas). Olhando de fora, $A\to B\to C$ gira no sentido anti-horário, coerente com a mão direita.`,
      ],
      r`$\oint_\Gamma F\cdot dr=11$`,
    ),
    q(
      "Questão 3",
      r`Calcule a integral de linha do campo vetorial $$F(x,y,z)=\left(ye^{xy}\sin z+2xz\ln\left(1+y^2\right),\ xe^{xy}\sin z+\frac{2x^2zy}{1+y^2},\ e^{xy}\cos z+x^2\ln\left(1+y^2\right)\right)$$ sobre a curva $C$ definida na forma paramétrica por $$\gamma(t)=\left(1+t+\frac15\sin(4\pi t),\ \frac45+t+\frac15\cos(4\pi t),\ 1+t\right),\quad0\le t\le1.$$`,
      [
        r`**Olhe o campo antes da curva.** A curva é horrível de parametrizar na integral. O campo tem cara de gradiente: aparecem $e^{xy}\sin z$ e $x^2z\ln(1+y^2)$ "derivados" em cada componente.`,
        r`**Chute do potencial.** $\varphi=e^{xy}\sin z+x^2z\ln\left(1+y^2\right)$. Conferindo: $\varphi_x=ye^{xy}\sin z+2xz\ln(1+y^2)$ ✓; $\varphi_y=xe^{xy}\sin z+x^2z\frac{2y}{1+y^2}$ ✓; $\varphi_z=e^{xy}\cos z+x^2\ln(1+y^2)$ ✓.`,
        r`**Então só importam as pontas.** $\gamma(0)=\left(1,\ \frac45+\frac15,\ 1\right)=(1,1,1)$ e $\gamma(1)=\left(2+\frac15\sin4\pi,\ \frac45+1+\frac15\cos4\pi,\ 2\right)=(2,2,2)$.`,
        r`**Avaliando:** $\varphi(2,2,2)=e^4\sin2+8\ln5$ e $\varphi(1,1,1)=e\sin1+\ln2$.`,
        r`**Lição.** As "voltinhas" de $\frac15\sin(4\pi t)$ na curva são só distração: num campo conservativo, o caminho não importa.`,
      ],
      r`$e^4\sin 2+8\ln5-e\sin1-\ln2\approx59{,}5$`,
    ),
    q(
      "Questão 4",
      r`Usando o teorema de Gauss, calcule o fluxo do campo vetorial $F(x,y,z)=\left(x,\ y,\ \dfrac{1}{x^2+y^2}\right)$ através da parte $S$ da superfície do elipsoide $\frac{x^2}{100}+\frac{y^2}{100}+z^2=1$, tal que $-\frac{\sqrt{99}}{10}\le z\le\frac{\sqrt{99}}{10}$, orientada com normal apontada para fora.`,
      [
        r`**O que é $S$.** O elipsoide sem as duas "tampinhas" de cima e de baixo. Em $z=\pm h$, com $h=\frac{\sqrt{99}}{10}$, o corte é $x^2+y^2=100\left(1-\frac{99}{100}\right)=1$: círculos de raio $1$. $S$ é uma "faixa" aberta, e Gauss exige superfície fechada: vamos **fechá-la** com os discos $D_\pm$ de raio 1 em $z=\pm h$.`,
        r`**O problema do eixo $z$.** A terceira componente, $\frac1{x^2+y^2}$, explode no eixo $z$, que atravessa o sólido. Então separe $F=\underbrace{(x,y,0)}_{F_1}+\underbrace{\left(0,0,\tfrac1{x^2+y^2}\right)}_{F_2}$ e trate cada parte.`,
        r`**$F_1$ com Gauss.** $\nabla\cdot F_1=2$. Nos discos, a normal é $\pm\hat k$ e $F_1\cdot\hat k=0$: fluxo zero. Então $\text{fluxo}_S(F_1)=2\cdot\text{Vol}$, onde Vol é o volume do elipsoide entre $z=-h$ e $z=h$.`,
        r`**O volume.** A fatia na altura $z$ é um disco de área $100\pi(1-z^2)$: $\displaystyle\text{Vol}=\int_{-h}^h100\pi(1-z^2)\,dz=200\pi\left(h-\frac{h^3}3\right)=200\pi h\left(1-\frac{0{,}99}3\right)=134\pi h$.`,
        r`**$F_2$ também com Gauss, contornando o eixo.** $\nabla\cdot F_2=\frac{\partial}{\partial z}\frac1{x^2+y^2}=0$. Tire do sólido um cilindro fininho $x^2+y^2<\varepsilon^2$ em volta do eixo. No que sobra, Gauss vale e dá $0$. A fronteira tem: $S$; os anéis $\varepsilon\le r\le1$ em cima e embaixo; e a parede do cilindrinho.`,
        r`**Os pedaços de $F_2$.** Na parede, a normal é horizontal e $F_2$ é vertical: fluxo zero. No anel de cima (normal $+\hat k$) o fluxo é $\iint\frac{dA}{r^2}$; no de baixo (normal $-\hat k$), o mesmo valor com sinal trocado. Eles se cancelam. Logo $\text{fluxo}_S(F_2)=0$.`,
        r`**Total:** $\text{fluxo}=2\cdot134\pi h=268\pi\cdot\frac{\sqrt{99}}{10}=\dfrac{134\sqrt{99}}{5}\pi=\dfrac{402\sqrt{11}}{5}\pi\approx837{,}7$.`,
      ],
      r`$\dfrac{134\sqrt{99}}{5}\,\pi=\dfrac{402\sqrt{11}}{5}\,\pi$`,
    ),
  ],
};

// ---------------------------------------------------------------- 2025.2

export const c3_p2_2025_2: Exam = {
  slug: "p2-2025-2",
  title: "P2",
  semester: "2025.2",
  details: "Cálculo 3, Segunda Prova",
  questions: [
    q(
      "Questão 1",
      r`Calcule o valor da integral $$\int_Sz\,dS$$ onde $S$ é a parte da superfície da semiesfera $z=\sqrt{4\pi^2-x^2-y^2}$ que fica entre as curvas $\Gamma_1(t)=\left((2\pi-t)\cos t,\ (2\pi-t)\sin t,\ \sqrt{4\pi t-t^2}\right)$, $0\le t\le2\pi$, $\Gamma_2(t)=(2\pi\cos t,\ 2\pi\sin t,\ 0)$, $0\le t\le2\pi$, e $\Gamma_3(t)=\left(t,\ 0,\ \sqrt{4\pi^2-t^2}\right)$, $0\le t\le2\pi$, ou seja, sua projeção $S_{xy}$ no plano $XOY$ é apresentada na figura.`,
      [
        r`**Lendo as curvas pela sombra.** $\Gamma_2$ é o equador (círculo de raio $2\pi$ em $z=0$). $\Gamma_1$ projeta em $r=2\pi-\theta$: uma **espiral** que sai de $(2\pi,0)$ e chega à origem dando uma volta. (Ela está mesmo na esfera: $z^2=4\pi^2-(2\pi-t)^2=4\pi t-t^2$ ✓.) $\Gamma_3$ é o meridiano sobre o eixo $x$. $S_{xy}$ é a região **entre a espiral e o círculo**: $2\pi-\theta\le r\le2\pi$, $0\le\theta\le2\pi$.`,
        r`**O truque da esfera.** Na esfera de raio $R$, $z=\sqrt{R^2-r^2}$ e $dS=\sqrt{1+z_x^2+z_y^2}\,dA=\dfrac{R}{z}\,dA$ (faça a conta: $1+\frac{x^2+y^2}{z^2}=\frac{R^2}{z^2}$). Então $z\,dS=R\,dA$: **o $z$ cancela**!`,
        r`**A integral vira uma área.** $\displaystyle\int_Sz\,dS=R\cdot\text{área}(S_{xy})=2\pi\cdot\text{área}(S_{xy})$.`,
        r`**A área em polares.** $\displaystyle\int_0^{2\pi}\frac12\left[(2\pi)^2-(2\pi-\theta)^2\right]d\theta=\frac12\left[8\pi^3-\int_0^{2\pi}(2\pi-\theta)^2d\theta\right]=\frac12\left[8\pi^3-\frac{8\pi^3}3\right]=\frac{8\pi^3}3$.`,
        r`**Resultado:** $2\pi\cdot\dfrac{8\pi^3}3=\dfrac{16\pi^4}3\approx519{,}5$.`,
      ],
      r`$\dfrac{16\pi^4}{3}$`,
      { statementPlot: spiral2025_2_q1 },
    ),
    q(
      "Questão 2",
      r`Seja a curva $C$ a interseção da parte do cilindro $x^2+(y-1)^2=1$, $x\ge0$ com o plano $y-z=0$, orientada no sentido de crescimento de $z$. Calcule a integral de linha $\int_CF\,ds$, onde $$F=\left(y^2z^3+y^3\cos(xy^3),\ xy+2xyz^3+3xy^2\cos(xy^3),\ z+3xy^2z^2\right).$$`,
      [
        r`**Procurando um gradiente escondido.** $y^2z^3$ e $y^3\cos(xy^3)$ são as derivadas em $x$ de $xy^2z^3$ e $\sin(xy^3)$. Seja $\varphi=xy^2z^3+\sin(xy^3)$: $\nabla\varphi=\left(y^2z^3+y^3\cos(xy^3),\ 2xyz^3+3xy^2\cos(xy^3),\ 3xy^2z^2\right)$.`,
        r`**O que sobra.** $F-\nabla\varphi=(0,\ xy,\ z)$. E $(0,0,z)=\nabla\frac{z^2}2$ também é gradiente. Então $F=\nabla\left(\varphi+\frac{z^2}2\right)+(0,\ xy,\ 0)$. Só o termo $xy\,dy$ exige conta.`,
        r`**A curva.** Cilindro: $x=\sin t$, $y=1-\cos t$; plano: $z=y$. $x\ge0$ dá $t\in[0,\pi]$. $z=1-\cos t$ cresce com $t$, então a orientação é $t$ de $0$ a $\pi$: de $(0,0,0)$ a $(0,2,2)$.`,
        r`**Parte gradiente:** $\left[xy^2z^3+\sin(xy^3)+\frac{z^2}2\right]_{(0,0,0)}^{(0,2,2)}=0+0+2=2$.`,
        r`**Parte $xy\,dy$.** $dy=\sin t\,dt$: $\displaystyle\int_0^\pi\sin t\,(1-\cos t)\sin t\,dt=\int_0^\pi\sin^2t\,dt-\int_0^\pi\sin^2t\cos t\,dt=\frac\pi2-\left[\frac{\sin^3t}3\right]_0^\pi=\frac\pi2$.`,
        r`**Total:** $2+\dfrac\pi2$.`,
      ],
      r`$2+\dfrac{\pi}{2}$`,
    ),
    q(
      "Questão 3",
      r`Seja $S$ a semiesfera com equação $z=\sqrt{1-x^2-y^2}$, orientada pelo vetor normal cuja componente $z$ é positiva. Determine o fluxo através de $S$ do campo vetorial $$F(x,y,z)=\left(e^{y^2}\cos(z)+x,\ e^{x^2}\sin(z)+y,\ z+1\right).$$`,
      [
        r`**Por que não direto.** Os termos $e^{y^2}\cos z$ e $e^{x^2}\sin z$ tornam a integral na semiesfera impossível de fazer na mão. Mas o **divergente** é simples: $\nabla\cdot F=1+1+1=3$ (cada termo feio não depende da variável em que é derivado).`,
        r`**Fechando a superfície.** Junte o disco $D$: $x^2+y^2\le1$, $z=0$, com normal para **baixo** ($-\hat k$), para que $S\cup D$ seja a fronteira da meia bola $B$ com normal **para fora**.`,
        r`**Gauss:** $\text{fluxo}_S+\text{fluxo}_D=\iiint_B3\,dV=3\cdot\frac23\pi=2\pi$.`,
        r`**O disco.** Em $z=0$, $F_z=0+1=1$ e $\hat n=-\hat k$: $\text{fluxo}_D=\iint_D(-1)\,dA=-\pi$.`,
        r`**Isolando:** $\text{fluxo}_S=2\pi-(-\pi)=3\pi$.`,
      ],
      r`$3\pi$`,
    ),
    q(
      "Questão 4",
      r`Encontre os valores de $A$, $B$ e $C$ de tal forma que o campo vetorial $$F(x,y,z)=\left(Ay^2\cos(xy^2)-6xz\sin(x^2z),\ 4xy\cos(xy^2)+Bz^2\cos(yz^2),\ Cx^2\sin(x^2z)-8yz\cos(yz^2)\right)$$ seja conservativo. Para estes valores $A$, $B$ e $C$ calcule $\displaystyle\int_{(0,0,0)}^{(1,1,1)}\vec F\,d\vec s$.`,
      [
        r`**Condição.** No $\mathbb R^3$ todo, $F$ é conservativo se, e só se, $\nabla\times F=\vec0$, ou seja, $P_y=Q_x$, $P_z=R_x$ e $Q_z=R_y$. Cada igualdade vai fixar uma constante.`,
        r`**$P_y=Q_x$.** $P_y=2Ay\cos(xy^2)-2Axy^3\sin(xy^2)$ e $Q_x=4y\cos(xy^2)-4xy^3\sin(xy^2)$. Logo $A=2$.`,
        r`**$P_z=R_x$.** $P_z=-6x\sin(x^2z)-6x^3z\cos(x^2z)$ e $R_x=2Cx\sin(x^2z)+2Cx^3z\cos(x^2z)$. Logo $C=-3$.`,
        r`**$Q_z=R_y$.** $Q_z=2Bz\cos(yz^2)-2Byz^3\sin(yz^2)$ e $R_y=-8z\cos(yz^2)+8yz^3\sin(yz^2)$. Logo $B=-4$.`,
        r`**Potencial.** Integrando $P$ em $x$: $2\sin(xy^2)+3\cos(x^2z)$. A parte $-4z^2\cos(yz^2)$ de $Q$ pede $-4\sin(yz^2)$. Então $\varphi=2\sin(xy^2)+3\cos(x^2z)-4\sin(yz^2)$. Conferindo $\varphi_z$: $-3x^2\sin(x^2z)-8yz\cos(yz^2)$, que é $R$ com $C=-3$ ✓.`,
        r`**Integral:** $\varphi(1,1,1)-\varphi(0,0,0)=(2\sin1+3\cos1-4\sin1)-(0+3-0)=3\cos1-2\sin1-3\approx-3{,}06$.`,
      ],
      r`$A=2$, $B=-4$, $C=-3$; a integral vale $3\cos1-2\sin1-3$.`,
    ),
  ],
};

// ---------------------------------------------------------------- 2025.1

export const c3_p2_2025_1: Exam = {
  slug: "p2-2025-1",
  title: "P2",
  semester: "2025.1",
  details: "Cálculo 3, Segunda Prova",
  questions: [
    q(
      "Questão 1",
      r`Seja $S$ a superfície da esfera $x^2+y^2+z^2=1$ localizada na porção interior do cone $z=a\sqrt{x^2+y^2}$, $a>0$.

(a) Calcule a área de $S$ em termos de $a$.

(b) Calcule o limite da área de $S$ quando $a\to0^+$.`,
      [
        r`**O cone em esféricas.** $\rho\cos\varphi=a\rho\sin\varphi\Rightarrow\tan\varphi=\frac1a$. Chame $\varphi_0=\arctan\frac1a$. "Interior do cone" (perto do eixo $z$) é $0\le\varphi\le\varphi_0$: $S$ é uma **calota** da esfera.`,
        r`**Elemento de área na esfera de raio 1:** $dS=\sin\varphi\,d\varphi\,d\theta$ (é o $\rho^2\sin\varphi$ com $\rho=1$).`,
        r`**(a) Área:** $\displaystyle\int_0^{2\pi}\int_0^{\varphi_0}\sin\varphi\,d\varphi\,d\theta=2\pi\left(1-\cos\varphi_0\right)$.`,
        r`**(a) Escrevendo em $a$.** Triângulo retângulo com cateto oposto $1$ e adjacente $a$: hipotenusa $\sqrt{1+a^2}$, então $\cos\varphi_0=\frac{a}{\sqrt{1+a^2}}$. $$\text{Área}=2\pi\left(1-\frac{a}{\sqrt{1+a^2}}\right).$$`,
        r`**(b)** Quando $a\to0^+$, $\frac{a}{\sqrt{1+a^2}}\to0$ e a área tende a $2\pi$. Faz sentido: o cone se "abre" até virar o plano $z=0$, e a calota vira a **semiesfera** de cima, de área $\frac12\cdot4\pi=2\pi$.`,
      ],
      r`(a) $2\pi\left(1-\dfrac{a}{\sqrt{1+a^2}}\right)$. (b) $2\pi$.`,
    ),
    q(
      "Questão 2",
      r`Utilizando o Teorema de Stokes, encontre o valor de $\int_C\vec F\cdot d\vec r$, onde $$\vec F=\left(\frac{-y}{x^2+y^2+z^2},\ \frac{x}{x^2+y^2+z^2},\ z^2\right)$$ e a curva $C$ é a interseção da parte superior da esfera $x^2+y^2+z^2=1$, $z\ge0$, com os planos $z=x$ e $z=-x$, orientada no sentido anti-horário quando é observada de qualquer ponto da parte positiva do eixo $z$.`,
      [
        r`**Que curva é essa.** Com $z\ge0$: o plano $z=x$ dá o pedaço com $x\ge0$ e o plano $z=-x$, o pedaço com $x\le0$. Juntos: $z=|x|$ sobre a esfera. Substituindo $z^2=x^2$: $2x^2+y^2=1$. A curva é fechada, sobe e desce como um "telhado", e sua sombra no plano $xy$ é a **elipse** $2x^2+y^2=1$.`,
        r`**Truque: limpar o campo na curva.** A integral de linha só usa $\vec F$ **sobre** $C$, e lá $x^2+y^2+z^2=1$. Então podemos trocar $\vec F$ por $\vec G=(-y,\ x,\ z^2)$, que coincide com ele na curva e não tem singularidade nenhuma.`,
        r`**Stokes com $\vec G$.** $\nabla\times\vec G=(0,\ 0,\ 1-(-1))=(0,0,2)$. Escolha como superfície o próprio "telhado" $z=|x|$ sobre a elipse, com normal para cima (o anti-horário visto de cima pede isso).`,
        r`**Fluxo de $(0,0,2)$.** Para um gráfico com normal para cima, $\iint(0,0,c)\cdot d\vec S=c\cdot\text{área da sombra}$. A elipse $\frac{x^2}{1/2}+y^2=1$ tem semieixos $\frac1{\sqrt2}$ e $1$, área $\frac{\pi}{\sqrt2}$. Fluxo: $2\cdot\frac{\pi}{\sqrt2}=\sqrt2\,\pi$.`,
        r`**Conferência direta.** $x=\frac{\cos t}{\sqrt2}$, $y=\sin t$: $-y\,dx+x\,dy=\frac{\sin^2t+\cos^2t}{\sqrt2}dt$, que dá $\frac{2\pi}{\sqrt2}=\sqrt2\pi$. E $z^2dz$ numa curva fechada dá $0$ (é um gradiente). ✓`,
      ],
      r`$\sqrt2\,\pi$`,
    ),
    q(
      "Questão 3",
      r`Considere uma curva suave $\gamma\subset\mathbb R^3$ qualquer que conecta o ponto $A=(1,-1,-1)$ ao ponto $B=(1,1,1)$. Calcule o trabalho $\int_\gamma\vec F\cdot d\vec r$ do campo vetorial $$\vec F(x,y,z)=\left(yze^{xyz},\ xze^{xyz}+y^2,\ xye^{xyz}\right)$$`,
      [
        r`**"Curva qualquer" é a dica.** Se a resposta não pode depender da curva, o campo deve ser **conservativo**. Vamos achar o potencial.`,
        r`**Potencial.** $\nabla\left(e^{xyz}\right)=\left(yze^{xyz},\ xze^{xyz},\ xye^{xyz}\right)$. Sobra $y^2$ na segunda componente, que é $\frac{\partial}{\partial y}\frac{y^3}3$. Então $\varphi=e^{xyz}+\frac{y^3}3$.`,
        r`**Avaliando.** Em $B=(1,1,1)$: $xyz=1$, $\varphi=e+\frac13$. Em $A=(1,-1,-1)$: $xyz=1$ também, $\varphi=e-\frac13$.`,
        r`**Trabalho:** $\left(e+\frac13\right)-\left(e-\frac13\right)=\frac23$. A parte exponencial se cancela porque $xyz$ vale $1$ nas duas pontas.`,
      ],
      r`$\dfrac{2}{3}$`,
    ),
    q(
      "Questão 4",
      r`Considere a região no primeiro octante (isto é, $x,y,z\ge0$) definida por $$Q=\left\{(x,y,z)\mid0\le z\le\sqrt{x^2+y^2},\ 1\le x^2+y^2+z^2\le4\right\}$$ Seja $\Sigma$ a superfície definida como a parte da fronteira de $Q$ sem o pedaço que pertence ao plano $y=0$. Calcule o fluxo $\iint_\Sigma\vec F\cdot d\vec S$ do campo vetorial $\vec F=\left(x+y^2,\ y+z,\ x^2+z\right)$ através da superfície $\Sigma$ orientada com normal apontando para fora de $Q$.`,
      [
        r`**Estratégia.** $\Sigma$ é a fronteira de $Q$ **menos** uma face (a do plano $y=0$). Gauss dá o fluxo pela fronteira inteira; depois subtraímos o da face que falta: $\text{fluxo}_\Sigma=\iiint_Q\nabla\cdot\vec F\,dV-\text{fluxo}_{y=0}$.`,
        r`**Divergente:** $\nabla\cdot\vec F=1+1+1=3$.`,
        r`**$Q$ em esféricas.** $z\le\sqrt{x^2+y^2}$ é estar **abaixo** do cone de $45^\circ$: $\frac\pi4\le\varphi\le\frac\pi2$. Mais $1\le\rho\le2$ e, no primeiro octante, $0\le\theta\le\frac\pi2$. $\text{Vol}=\frac\pi2\cdot\left[-\cos\varphi\right]_{\pi/4}^{\pi/2}\cdot\frac{8-1}3=\frac\pi2\cdot\frac{\sqrt2}2\cdot\frac73=\frac{7\sqrt2\,\pi}{12}$. Então $\iiint3\,dV=\frac{7\sqrt2\,\pi}4$.`,
        r`**A face no plano $y=0$.** Nela: $x\ge0$, $0\le z\le x$ e $1\le x^2+z^2\le4$. É um pedaço de anel no plano $xz$, entre os ângulos $0$ e $\frac\pi4$ medidos a partir do eixo $x$. A normal para fora de $Q$ é $-\hat j$ (o sólido está em $y\ge0$).`,
        r`**Fluxo nessa face.** $\vec F\cdot(-\hat j)=-(y+z)=-z$ (pois $y=0$). Em polares no plano $xz$ ($z=s\sin\alpha$): $-\displaystyle\int_0^{\pi/4}\int_1^2s\sin\alpha\cdot s\,ds\,d\alpha=-\frac73\left(1-\frac{\sqrt2}2\right)$.`,
        r`**Isolando:** $\text{fluxo}_\Sigma=\frac{7\sqrt2\,\pi}4+\frac73\left(1-\frac{\sqrt2}2\right)=\frac{7\sqrt2\,\pi}4+\frac73-\frac{7\sqrt2}6\approx8{,}11$.`,
      ],
      r`$\dfrac{7\sqrt2\,\pi}{4}+\dfrac{7}{3}-\dfrac{7\sqrt2}{6}$`,
    ),
  ],
};

// ---------------------------------------------------------------- 2024.1

export const c3_p2_2024_1: Exam = {
  slug: "p2-2024-1",
  title: "P2",
  semester: "2024.1",
  details: "Cálculo 3, Segunda Prova",
  questions: [
    q(
      "Questão 1",
      r`Calcule a área da superfície dada pela equação $x=1-y^2$ com $0\le y\le1$, que está entre os planos $z=0$ e $z=y$.`,
      [
        r`**Que superfície.** $x=1-y^2$ não depende de $z$: é um **cilindro parabólico** (uma "parede" curva em pé). Como $x$ é função de $(y,z)$, use $y$ e $z$ como parâmetros.`,
        r`**Elemento de área.** Para $x=g(y,z)$: $dS=\sqrt{1+g_y^2+g_z^2}\,dy\,dz=\sqrt{1+4y^2}\,dy\,dz$.`,
        r`**A região de parâmetros.** $0\le y\le1$ e, entre os planos, $0\le z\le y$.`,
        r`**Área:** $\displaystyle\int_0^1\int_0^y\sqrt{1+4y^2}\,dz\,dy=\int_0^1y\sqrt{1+4y^2}\,dy$. Integrar primeiro em $z$ fez aparecer o $y$ que a substituição $u=1+4y^2$ precisa.`,
        r`**Conta** ($du=8y\,dy$): $\left[\frac{(1+4y^2)^{3/2}}{12}\right]_0^1=\dfrac{5\sqrt5-1}{12}\approx0{,}85$.`,
      ],
      r`$\dfrac{5\sqrt5-1}{12}$`,
    ),
    q(
      "Questão 2",
      r`Sejam $P(x,y,z)=-\alpha\left(x^2y+\frac{y^2}2x\right)$, $Q(x,y,z)=\frac{x^3}3+\frac12yx^2$ e $R(x,y,z)=2z$, onde $\alpha\in\mathbb R$ é uma constante.

(a) Determine o valor de $\alpha$ de modo que $\int_CF\cdot dr$ seja independente do caminho de integração, onde $F=P\mathbf i+Q\mathbf j+R\mathbf k$.

(b) Calcule $\int_CF\cdot dr$, com o parâmetro $\alpha$ obtido na primeira parte, onde $C$ é uma curva com ponto inicial $A=(0,0,0)$ e ponto final $B=(1,1,1)$.`,
      [
        r`**(a) Independência do caminho = campo conservativo.** No $\mathbb R^3$ todo, isso equivale a $\nabla\times F=\vec0$.`,
        r`**(a) As condições com $z$.** $P$ e $Q$ não dependem de $z$, e $R=2z$ não depende de $x$ nem de $y$: $P_z=R_x=0$ e $Q_z=R_y=0$. Automático.`,
        r`**(a) A condição que importa.** $P_y=-\alpha\left(x^2+xy\right)$ e $Q_x=x^2+xy$. Iguais se, e só se, $-\alpha=1$, ou seja, $\alpha=-1$.`,
        r`**(b) Potencial com $\alpha=-1$.** $P=x^2y+\frac{xy^2}2$. Integrando em $x$: $\frac{x^3y}3+\frac{x^2y^2}4$. Derivando em $y$: $\frac{x^3}3+\frac{x^2y}2=Q$ ✓. Somando a parte de $R$: $\varphi=\frac{x^3y}3+\frac{x^2y^2}4+z^2$.`,
        r`**(b) Valor:** $\varphi(1,1,1)-\varphi(0,0,0)=\frac13+\frac14+1=\dfrac{19}{12}$.`,
      ],
      r`(a) $\alpha=-1$. (b) $\dfrac{19}{12}$.`,
    ),
    q(
      "Questão 3",
      r`Use o Teorema de Stokes para calcular $\int_CF\,ds$, onde $F=(yz-y+1,\ xz+x+1,\ xy)$ e $C$ é uma curva parametrizada por $\sigma(t)=(t\cos t,\ t\sin t,\ t^2)$, $0\le t\le\frac{3\pi}2$.`,
      [
        r`**Onde a curva mora.** $x^2+y^2=t^2=z$: ela está no **paraboloide** $z=x^2+y^2$. Vista de cima, é a espiral $r=\theta$, de $\theta=0$ (origem) até $\theta=\frac{3\pi}2$, onde chega a $P=\left(0,-\frac{3\pi}2,\frac{9\pi^2}4\right)$.`,
        r`**Rotacional.** $\nabla\times F=\left(x-x,\ y-y,\ (z+1)-(z-1)\right)=(0,0,2)$.`,
        r`**A curva não é fechada.** Para usar Stokes, feche-a com o caminho $L$ de volta, **no paraboloide**: o meridiano $x=0$, $y=-s$, $z=s^2$, com $s$ de $\frac{3\pi}2$ até $0$. $C+L$ cerca o pedaço $S$ do paraboloide cuja sombra é $\{0\le\theta\le\frac{3\pi}2,\ 0\le r\le\theta\}$.`,
        r`**Orientação.** Na espiral, $\theta$ cresce (giro anti-horário visto de cima) e a região fica à esquerda: normal para cima. Para gráfico com normal para cima, $\iint(0,0,2)\cdot d\vec S=2\cdot\text{área da sombra}$, e a sombra tem área $\int_0^{3\pi/2}\frac12\theta^2d\theta=\frac{(3\pi/2)^3}6=\frac{9\pi^3}{16}$. Então $\oint_{C+L}=\frac{9\pi^3}8$.`,
        r`**O caminho $L$.** Com $x=0$: $F=(yz-y+1,\ 1,\ 0)$ e $dr=(0,dy,dz)$, logo $F\cdot dr=dy$. $y$ vai de $-\frac{3\pi}2$ a $0$: $\int_L=\frac{3\pi}2$.`,
        r`**Isolando:** $\int_C=\frac{9\pi^3}8-\frac{3\pi}2\approx30{,}2$.`,
        r`**Conferência por outro caminho.** $F=\nabla(xyz+x+y)+(-y,x,0)$. O gradiente dá $\varphi(P)-\varphi(0)=-\frac{3\pi}2$. E $\int(-y\,dx+x\,dy)=\int r^2d\theta=\int_0^{3\pi/2}t^2dt=\frac{9\pi^3}8$. Mesmo resultado ✓.`,
      ],
      r`$\dfrac{9\pi^3}{8}-\dfrac{3\pi}{2}$`,
    ),
    q(
      "Questão 4",
      r`Calcule o fluxo do campo vetorial $$F(x,y,z)=\left(3xz+2xz,\ \cos(xy)+(1+3y)z,\ 1-z^2\right)$$ através da superfície $S$ do sólido $W$ definido por $W=\left\{(x,y,z)\in\mathbb R^3:1\le x^2+y^2+z^2\le9\right\}$, com orientação normal exterior.`,
      [
        r`**Gauss.** $S$ é a fronteira de uma **casca esférica** (duas esferas, de raios 1 e 3). Com a normal exterior do sólido (para fora na esfera grande, para dentro na pequena), Gauss vale: $\text{fluxo}=\iiint_W\nabla\cdot F\,dV$.`,
        r`**Divergente.** $\frac{\partial}{\partial x}(5xz)=5z$; $\frac{\partial}{\partial y}\left(\cos(xy)+(1+3y)z\right)=-x\sin(xy)+3z$; $\frac{\partial}{\partial z}(1-z^2)=-2z$. Total: $\nabla\cdot F=6z-x\sin(xy)$.`,
        r`**Simetria faz o trabalho.** A casca é simétrica em relação a todos os planos coordenados. $6z$ é **ímpar** em $z$: integral zero. $x\sin(xy)$ é **ímpar** em $y$ (trocar $y$ por $-y$ troca o sinal): integral zero.`,
        r`**Resultado:** fluxo $=0$, sem nenhuma conta de integral.`,
        r`**Observação.** Resolvemos com o campo como aparece no enunciado, $3xz+2xz$. Qualquer termo da forma $(\text{constante})\cdot xz$ na primeira componente dá divergente proporcional a $z$, que também integra a zero.`,
      ],
      r`$0$`,
    ),
  ],
};

// ---------------------------------------------------------------- 2023.1

export const c3_p2_2023_1: Exam = {
  slug: "p2-2023-1",
  title: "P2",
  semester: "2023.1",
  details: "Cálculo 3, Segunda Prova",
  questions: [
    q(
      "Questão 1",
      r`Seja $S$ o pedaço do cone $z=\sqrt{x^2+y^2}$, acima do plano $z=1$ e embaixo do plano $x+2z=3$. Calcule a área da superfície $S$.`,
      [
        r`**Elemento de área do cone.** $z=\sqrt{x^2+y^2}$: $z_x=\frac xr$, $z_y=\frac yr$, então $1+z_x^2+z_y^2=2$ e $dS=\sqrt2\,dA$. **No cone, área = $\sqrt2\times$ área da sombra.** Basta achar a sombra.`,
        r`**Condição de cima.** $x+2z\le3$ com $z=\sqrt{x^2+y^2}$: $2\sqrt{x^2+y^2}\le3-x$. Elevando ao quadrado (com $3-x>0$): $4x^2+4y^2\le9-6x+x^2\iff3x^2+6x+4y^2\le9\iff3(x+1)^2+4y^2\le12\iff\frac{(x+1)^2}4+\frac{y^2}3\le1$. Uma **elipse** de centro $(-1,0)$ e semieixos $2$ e $\sqrt3$.`,
        r`**Condição de baixo.** $z\ge1\iff x^2+y^2\ge1$: fora do disco unitário.`,
        r`**O disco está dentro da elipse?** No círculo $r=1$, temos $z=1$ e $x+2z=x+2\le3$ (pois $x\le1$). ✓ A sombra é a elipse **menos** o disco.`,
        r`**Área da sombra:** $\pi\cdot2\cdot\sqrt3-\pi\cdot1^2=\left(2\sqrt3-1\right)\pi$.`,
        r`**Área de $S$:** $\sqrt2\left(2\sqrt3-1\right)\pi\approx10{,}95$.`,
      ],
      r`$\sqrt2\left(2\sqrt3-1\right)\pi$`,
    ),
    q(
      "Questão 2",
      r`Utilize o teorema de Stokes para calcular $\int_c\vec F\cdot d\vec r$, onde $F(x,y,z)=\left(e^z+\frac53y^3,\ e^z-\frac53x^3,\ 2xz+2yz\right)$ e $c$ é a curva dada pela intersecção do cilindro $x^2+y^2=1$ e o plano $x+y+z=1$. Oriente a curva de forma que sua projeção no plano cartesiano $xy$ esteja orientada no sentido anti-horário.`,
      [
        r`**Superfície.** A mais simples com borda $c$ é o pedaço do **plano** $z=1-x-y$ dentro do cilindro, ou seja, sobre o disco $x^2+y^2\le1$. A projeção anti-horária pede normal para cima.`,
        r`**Rotacional.** $\nabla\times F=\left(R_y-Q_z,\ P_z-R_x,\ Q_x-P_y\right)=\left(2z-e^z,\ e^z-2z,\ -5x^2-5y^2\right)$.`,
        r`**Vetor normal do plano.** Para $z=g(x,y)$ com normal para cima, $d\vec S=(-g_x,-g_y,1)\,dA=(1,1,1)\,dA$.`,
        r`**O produto escalar simplifica.** $(\nabla\times F)\cdot(1,1,1)=(2z-e^z)+(e^z-2z)-5(x^2+y^2)=-5r^2$. Os termos com $e^z$ se cancelam!`,
        r`**Integral no disco:** $\displaystyle\int_0^{2\pi}\int_0^1-5r^2\,r\,dr\,d\theta=-5\cdot2\pi\cdot\frac14=-\frac{5\pi}2$.`,
      ],
      r`$-\dfrac{5\pi}{2}$`,
    ),
    q(
      "Questão 3",
      r`Utilize o teorema de Gauss para calcular $\iint_S\vec F\cdot\vec n\,dS$, onde $F(x,y,z)=\left(x^3+xy^2,\ x^2y+y^3,\ xy\right)$ e $S$ é a fronteira da região $D$ dada por $D=\left\{(x,y,z)\in\mathbb R^3\mid x^2+y^2\le R^2\ \text{e}\ -h\le z\le h\right\}$, sendo $R$ e $h$ constantes positivas. Considere o vetor $\vec n$ apontando para dentro da região $D$.`,
      [
        r`**Divergente.** $\frac{\partial}{\partial x}(x^3+xy^2)=3x^2+y^2$; $\frac{\partial}{\partial y}(x^2y+y^3)=x^2+3y^2$; $\frac{\partial}{\partial z}(xy)=0$. Total: $4\left(x^2+y^2\right)=4r^2$.`,
        r`**Gauss (normal para fora):** $\displaystyle\iiint_D4r^2\,dV=\int_{-h}^{h}\int_0^{2\pi}\int_0^R4r^2\cdot r\,dr\,d\theta\,dz=2h\cdot2\pi\cdot R^4=4\pi hR^4$.`,
        r`**Atenção à orientação!** O enunciado pede a normal **para dentro**. Isso troca o sinal: fluxo $=-4\pi hR^4$.`,
      ],
      r`$-4\pi hR^4$`,
    ),
    q(
      "Questão 4",
      r`Considere o campo vetorial $F(x,y,z)=\left(ye^z+z,\ xe^z-\frac23,\ xye^z+x\right)$ e a curva $c$ obtida como a intersecção da parte da superfície $y=x^2-1$ onde $y<0$ com o plano $x+z=1$, orientada no sentido de crescimento de $z$. Calcule a integral de linha $\int_cF\cdot dr$.`,
      [
        r`**Antes de parametrizar, teste o campo.** $\nabla\left(xye^z\right)=\left(ye^z,\ xe^z,\ xye^z\right)$. O que sobra é $\left(z,\ -\frac23,\ x\right)$. E $(z,0,x)=\nabla(xz)$, enquanto $\left(0,-\frac23,0\right)=\nabla\left(-\frac{2y}3\right)$.`,
        r`**Potencial.** $F=\nabla\varphi$ com $\varphi=xye^z+xz-\frac{2y}3$. O campo é conservativo: só importam as pontas da curva.`,
        r`**As pontas.** Na curva, $y=x^2-1<0$ exige $-1<x<1$, e $z=1-x$. As pontas são os limites $x=\pm1$, onde $y=0$: $(1,0,0)$, com $z=0$, e $(-1,0,2)$, com $z=2$. "Crescimento de $z$" significa ir de $(1,0,0)$ até $(-1,0,2)$.`,
        r`**Avaliando:** $\varphi(-1,0,2)=0+(-1)(2)-0=-2$ e $\varphi(1,0,0)=0$. Integral: $-2-0=-2$.`,
        r`**Cuidado com o sentido.** Se você percorresse de $x=-1$ para $x=1$ (o sentido "natural" da parábola), daria $+2$. A orientação pela coordenada $z$ é a que vale.`,
      ],
      r`$-2$`,
    ),
  ],
};
