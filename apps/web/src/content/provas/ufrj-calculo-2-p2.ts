import type { Exam, ExamQuestion } from "./types";

/**
 * Segundas provas de Cálculo II da UFRJ (2024.2 a 2026.1). Os enunciados são
 * os das provas; as resoluções são nossas. Ainda sem os PDFs oficiais.
 */
const r = String.raw;

const q = (
  statement: string,
  steps: string[],
  answer: string,
  extra: Partial<ExamQuestion> = {},
): ExamQuestion => ({ statement, steps, answer, ...extra });

export const c2_p2_2026_1: Exam = {
  slug: "p2-2026-1",
  title: "P2",
  semester: "2026.1",
  details: "Cálculo 2, Segunda Prova",
  questions: [
    q(
      r`Uma formiga se desloca sobre uma curva no plano, com trajetória dada por: $$r(t)=\left(t,\ \frac23t^{3/2}\right),\quad t\in[0,4]$$ onde $t$ é dado em segundos e as coordenadas em centímetros.

a) Determine a posição da formiga nos instantes $t=0$ e $t=4$.

b) Calcule o vetor velocidade e sua norma.

c) Determine a distância percorrida pela formiga entre $t=0$ e $t=4$.`,
      [
        r`**a)** $r(0)=(0,0)$ e $r(4)=\left(4,\ \frac23\cdot4^{3/2}\right)=\left(4,\ \frac23\cdot8\right)=\left(4,\ \frac{16}{3}\right)$.`,
        r`**b)** $v(t)=r'(t)=\left(1,\ t^{1/2}\right)$ e $|v(t)|=\sqrt{1+t}$ cm/s.`,
        r`**c)** Distância percorrida é o comprimento do arco: $\displaystyle\int_0^4\sqrt{1+t}\,dt=\left[\frac23(1+t)^{3/2}\right]_0^4=\frac23\left(5\sqrt5-1\right)$.`,
        r`Numericamente: $\frac23(11{,}18-1)\approx6{,}79$ cm.`,
      ],
      r`a) $(0,0)$ e $\left(4,\frac{16}{3}\right)$. b) $v=\left(1,\sqrt t\right)$, $|v|=\sqrt{1+t}$. c) $\frac23\left(5\sqrt5-1\right)\approx6{,}79$ cm.`,
    ),
    q(
      r`Sejam $\ell_1$ e $\ell_2$ duas retas em $\mathbb R^3$ que passam pelo ponto $(3,3,4)$ e cujos vetores direção são $\vec v_1=(2,2,3)$ e $\vec v_2=(-1,2,0)$, respectivamente.

a) Determine a equação do plano $\pi$ gerado pelas retas $\ell_1$ e $\ell_2$.

b) Encontre as equações paramétricas da reta $\ell$ que intersecta ortogonalmente o plano $\pi$ em $(3,3,4)$.`,
      [
        r`**a)** O vetor normal do plano é perpendicular às duas direções: $\vec v_1\times\vec v_2=(2\cdot0-3\cdot2,\ 3\cdot(-1)-2\cdot0,\ 2\cdot2-2\cdot(-1))=(-6,-3,6)$, ou, simplificando, $\vec n=(2,1,-2)$.`,
        r`Pelo ponto $(3,3,4)$: $2(x-3)+(y-3)-2(z-4)=0$, ou seja, $2x+y-2z=1$.`,
        r`Conferindo: $\vec n\cdot\vec v_1=4+2-6=0$ e $\vec n\cdot\vec v_2=-2+2+0=0$. ✓`,
        r`**b)** Ortogonal ao plano quer dizer na direção da normal $(2,1,-2)$.`,
      ],
      r`a) $2x+y-2z=1$. b) $x=3+2\lambda$, $y=3+\lambda$, $z=4-2\lambda$.`,
    ),
    q(
      r`Dada a superfície quádrica de equação $x^2+y^2-2x+4y-z+5=0$, responda os itens a seguir.

a) Encontre as curvas de interseção da superfície com os planos $z=z_0$, para $z_0$ qualquer.

b) Encontre as curvas de interseção da superfície com os planos $x=1$ e $y=-2$.

c) Identifique e esboce a quádrica.`,
      [
        r`Completando quadrados: $(x-1)^2-1+(y+2)^2-4+5=z$, ou seja, $z=(x-1)^2+(y+2)^2$.`,
        r`**a)** Em $z=z_0$: $(x-1)^2+(y+2)^2=z_0$. Para $z_0>0$, circunferência de centro $(1,-2)$ e raio $\sqrt{z_0}$; para $z_0=0$, só o ponto $(1,-2,0)$; para $z_0<0$, vazio.`,
        r`**b)** Em $x=1$: $z=(y+2)^2$, uma parábola com vértice em $(1,-2,0)$, abrindo para cima. Em $y=-2$: $z=(x-1)^2$, outra parábola com o mesmo vértice.`,
        r`**c)** Cortes horizontais circulares e cortes verticais parabólicos: é um **paraboloide circular** (de revolução), com vértice em $(1,-2,0)$, eixo paralelo ao eixo $z$ e aberto para cima.`,
      ],
      r`$z=(x-1)^2+(y+2)^2$: a) círculos de raio $\sqrt{z_0}$ (ponto se $z_0=0$, vazio se $z_0<0$). b) Parábolas $z=(y+2)^2$ e $z=(x-1)^2$. c) Paraboloide circular com vértice em $(1,-2,0)$, aberto para cima.`,
      { points: "2,5 pontos" },
    ),
    q(
      r`Considere o hiperboloide de 1 folha $x^2+y^2-z^2=2$ e responda aos itens a seguir.

a) Mostre que o ponto $P=(1,1,0)$ pertence ao hiperboloide.

b) Seja $a\in\mathbb R$ um número real. Parametrize a reta $\ell$ que passa por $P$ e tem direção dada pelo vetor $\vec v=(1,-1,a)$.

c) Encontre $a$ de modo que a reta $\ell$ da alínea anterior esteja **toda** contida no hiperboloide.`,
      [
        r`**a)** $1^2+1^2-0^2=2$. ✓`,
        r`**b)** $\ell(\lambda)=(1+\lambda,\ 1-\lambda,\ a\lambda)$, $\lambda\in\mathbb R$.`,
        r`**c)** Substituindo: $(1+\lambda)^2+(1-\lambda)^2-a^2\lambda^2=2+2\lambda^2-a^2\lambda^2$.`,
        r`Para dar $2$ para **todo** $\lambda$: $(2-a^2)\lambda^2=0$ sempre, ou seja, $a^2=2$.`,
        r`$a=\pm\sqrt2$. São as duas retas do hiperboloide que passam por $P$: o hiperboloide de uma folha é uma superfície **regrada**.`,
      ],
      r`a) $1+1-0=2$. b) $\ell(\lambda)=(1+\lambda,1-\lambda,a\lambda)$. c) $a=\pm\sqrt2$.`,
      { points: "2,5 pontos" },
    ),
  ],
};

export const c2_p2_2025_2: Exam = {
  slug: "p2-2025-2",
  title: "P2",
  semester: "2025.2",
  details: "Cálculo 2, Segunda Prova",
  questions: [
    q(
      r`a) Determine a equação cartesiana do plano $\Pi_0$ passando pelo ponto $(1,5,1)$ e perpendicular aos planos $$\Pi_1:\ 2x+y-2z=2,\qquad\Pi_2:\ x+3z=4$$

b) Dê a parametrização da reta que passa pelo ponto $(1,5,1)$ e é perpendicular ao plano $\Pi_0$ do item (a).`,
      [
        r`**a)** $\Pi_0$ perpendicular a $\Pi_1$ e a $\Pi_2$ quer dizer que as normais $\vec n_1=(2,1,-2)$ e $\vec n_2=(1,0,3)$ ficam **dentro** de $\Pi_0$. A normal de $\Pi_0$ é perpendicular às duas.`,
        r`$\vec n_0=\vec n_1\times\vec n_2=(1\cdot3-(-2)\cdot0,\ (-2)\cdot1-2\cdot3,\ 2\cdot0-1\cdot1)=(3,-8,-1)$.`,
        r`Pelo ponto $(1,5,1)$: $3(x-1)-8(y-5)-(z-1)=0$, ou seja, $3x-8y-z+38=0$.`,
        r`Conferindo: $\vec n_0\cdot\vec n_1=6-8+2=0$, $\vec n_0\cdot\vec n_2=3-3=0$ e o ponto dá $3-40-1+38=0$. ✓`,
        r`**b)** Perpendicular a $\Pi_0$: direção $\vec n_0=(3,-8,-1)$.`,
      ],
      r`a) $3x-8y-z+38=0$. b) $(x,y,z)=(1+3\lambda,\ 5-8\lambda,\ 1-\lambda)$.`,
    ),
    q(
      r`Considere a curva parametrizada $$\gamma(t)=\left(\frac12\cos t,\ \frac12\sen t,\ t\right),\quad t\in[0,2\pi].$$

a) Encontre o vetor tangente à curva e calcule sua norma.

b) Determine os valores do parâmetro $t$ para os quais a curva está situada fora da esfera unitária, isto é, fora da região $x^2+y^2+z^2\le1$.

c) Determine o comprimento do arco da curva que está situado fora da esfera unitária.`,
      [
        r`**a)** $\gamma'(t)=\left(-\frac12\sen t,\ \frac12\cos t,\ 1\right)$ e $|\gamma'(t)|=\sqrt{\frac14+1}=\dfrac{\sqrt5}{2}$, constante.`,
        r`**b)** $x^2+y^2+z^2=\frac14+t^2$. Fora da esfera: $\frac14+t^2>1$, ou seja, $t^2>\frac34$. Como $t\ge0$: $t>\frac{\sqrt3}{2}$.`,
        r`**c)** Com velocidade constante, comprimento é velocidade vezes duração: $\dfrac{\sqrt5}{2}\left(2\pi-\dfrac{\sqrt3}{2}\right)$.`,
        r`Numericamente: $1{,}118\cdot(6{,}283-0{,}866)\approx6{,}06$.`,
      ],
      r`a) $\gamma'=\left(-\frac12\sen t,\frac12\cos t,1\right)$, $|\gamma'|=\frac{\sqrt5}{2}$. b) $\frac{\sqrt3}{2}<t\le2\pi$. c) $\frac{\sqrt5}{2}\left(2\pi-\frac{\sqrt3}{2}\right)\approx6{,}06$.`,
    ),
    q(
      r`Use cortes (interseção com planos) para esboçar e identificar a superfície quádrica $2x^2=2y^2+43z^2$.`,
      [
        r`Dividindo por $2$: $x^2=y^2+\dfrac{43}{2}z^2$. Todos os termos são de grau $2$ e não há constante: é um cone com vértice na origem.`,
        r`**Cortes x igual a k:** $y^2+\frac{43}{2}z^2=k^2$, elipses que crescem com $|k|$ (e só a origem em $k=0$). O eixo do cone é o eixo $x$.`,
        r`**Corte z igual a 0:** $x^2=y^2$, as retas $x=\pm y$.`,
        r`**Corte y igual a 0:** $x^2=\frac{43}{2}z^2$, as retas $x=\pm\sqrt{43/2}\,z$.`,
      ],
      r`Cone elíptico com vértice na origem e eixo no eixo $x$: seções $x=k$ são elipses $y^2+\frac{43}{2}z^2=k^2$; os cortes $y=0$ e $z=0$ são pares de retas.`,
    ),
    q(
      r`Considere as superfícies dadas por $$S_1:\ 20z=4x^2-5y^2\qquad S_2:\ 4x^2+5y^2=20$$ Encontre uma parametrização para a curva de interseção entre $S_1$ e $S_2$.`,
      [
        r`$S_2$ é o cilindro elíptico $\dfrac{x^2}{5}+\dfrac{y^2}{4}=1$: tome $x=\sqrt5\cos t$ e $y=2\sen t$.`,
        r`Em $S_1$: $z=\dfrac{4x^2-5y^2}{20}=\dfrac{20\cos^2t-20\sen^2t}{20}=\cos^2t-\sen^2t=\cos2t$.`,
      ],
      r`$r(t)=\left(\sqrt5\cos t,\ 2\sen t,\ \cos2t\right)$, $t\in[0,2\pi]$`,
    ),
  ],
};

export const c2_p2_2025_1: Exam = {
  slug: "p2-2025-1",
  title: "P2",
  semester: "2025.1",
  details: "Cálculo 2, Segunda Prova",
  questions: [
    q(
      r`Considere a equação diferencial $y''+y'-6y=2e^{-2t}$.

a) Ache a solução geral da equação diferencial.

b) Se $y(0)=1$, então encontre $y'(0)$ de modo a garantir que $\displaystyle\lim_{t\to+\infty}y(t)=0$.`,
      [
        r`**a)** Característica: $r^2+r-6=(r+3)(r-2)$, raízes $2$ e $-3$: $y_h=c_1e^{2t}+c_2e^{-3t}$.`,
        r`Particular: $y_p=Ae^{-2t}$ ($-2$ não é raiz): $4A-2A-6A=-4A=2$, então $A=-\frac12$.`,
        r`$y=c_1e^{2t}+c_2e^{-3t}-\dfrac12e^{-2t}$.`,
        r`**b)** Os termos $e^{-3t}$ e $e^{-2t}$ vão a zero, mas $e^{2t}$ explode: o limite só é $0$ se $c_1=0$.`,
        r`$y(0)=c_2-\frac12=1$, então $c_2=\frac32$. Daí $y'(0)=-3c_2+1=-\frac92+1=-\frac72$.`,
      ],
      r`a) $y=c_1e^{2t}+c_2e^{-3t}-\frac12e^{-2t}$. b) $y'(0)=-\dfrac72$.`,
    ),
    q(
      r`Considere a curva parametrizada por $$\gamma(t)=\left(-\sen t+t\cos t,\ \cos t+t\sen t,\ at^2\right),\quad t\in[0,2\pi].$$ Sabendo que o comprimento total desta curva é $6\pi^2$, ache o valor de $a$.`,
      [
        r`Derivando: $\gamma'(t)=\left(-\cos t+\cos t-t\sen t,\ -\sen t+\sen t+t\cos t,\ 2at\right)=\left(-t\sen t,\ t\cos t,\ 2at\right)$.`,
        r`$|\gamma'(t)|=\sqrt{t^2+4a^2t^2}=t\sqrt{1+4a^2}$ (para $t\ge0$).`,
        r`Comprimento: $\sqrt{1+4a^2}\displaystyle\int_0^{2\pi}t\,dt=\sqrt{1+4a^2}\cdot2\pi^2$.`,
        r`$2\pi^2\sqrt{1+4a^2}=6\pi^2$: $\sqrt{1+4a^2}=3$, então $4a^2=8$ e $a^2=2$.`,
      ],
      r`$a=\pm\sqrt2$`,
    ),
    q(
      r`Considere os pontos $A=(1,0,1)$, $B=(1,2,3)$ e $C=(2,2,2)$ no espaço euclidiano.

a) Dê uma equação paramétrica da reta $r$ que passa por $A$ e $B$.

b) Calcule a área do triângulo $ABC$.

c) Dê uma equação cartesiana para o plano $\pi$ que passa por $A$, $B$ e $C$.`,
      [
        r`**a)** $\vec{AB}=(0,2,2)$: $r(\lambda)=(1,\ 2\lambda,\ 1+2\lambda)$.`,
        r`**b)** $\vec{AC}=(1,2,1)$. $\vec{AB}\times\vec{AC}=(2\cdot1-2\cdot2,\ 2\cdot1-0\cdot1,\ 0\cdot2-2\cdot1)=(-2,2,-2)$, de módulo $2\sqrt3$.`,
        r`Área do triângulo: metade do módulo, $\sqrt3$.`,
        r`**c)** Normal $(-2,2,-2)\parallel(1,-1,1)$. Pelo ponto $A$: $x-y+z=1-0+1=2$.`,
        r`Conferindo com $B$: $1-2+3=2$ ✓; com $C$: $2-2+2=2$ ✓.`,
      ],
      r`a) $(x,y,z)=(1,\ 2\lambda,\ 1+2\lambda)$. b) Área $=\sqrt3$. c) $x-y+z=2$.`,
    ),
    q(
      r`Considere a superfície $S$ de equação dada por $$-2x^2+y^2-z^2-2z-2=0$$

a) Identifique a superfície, isto é, dê o seu nome.

b) Parametrize a curva $C$ que é a interseção entre $S$ e o plano $y=\sqrt2$.

c) Dê uma equação paramétrica da reta tangente à curva $C$ no ponto $\left(-\frac{1}{\sqrt2},\ \sqrt2,\ -1\right)$.`,
      [
        r`**a)** Completando quadrado em $z$: $-(z^2+2z)=-(z+1)^2+1$. Fica $y^2-2x^2-(z+1)^2=1$.`,
        r`Um termo positivo e dois negativos, igualado a $1$: **hiperboloide de duas folhas**, com eixo paralelo ao eixo $y$ e centro em $(0,0,-1)$.`,
        r`**b)** Em $y=\sqrt2$: $2-2x^2-(z+1)^2=1$, ou seja, $2x^2+(z+1)^2=1$, uma elipse. Parametrização: $x=\frac{1}{\sqrt2}\cos t$, $z=-1+\sen t$.`,
        r`$C:\ r(t)=\left(\frac{1}{\sqrt2}\cos t,\ \sqrt2,\ -1+\sen t\right)$, $t\in[0,2\pi]$.`,
        r`**c)** O ponto pedido tem $\cos t=-1$ e $\sen t=0$: $t=\pi$. $r'(t)=\left(-\frac{1}{\sqrt2}\sen t,\ 0,\ \cos t\right)$ e $r'(\pi)=(0,0,-1)$.`,
        r`Reta tangente: $\left(-\frac{1}{\sqrt2},\ \sqrt2,\ -1\right)+\lambda(0,0,1)$, uma reta vertical.`,
      ],
      r`a) Hiperboloide de duas folhas, $y^2-2x^2-(z+1)^2=1$. b) $r(t)=\left(\frac{\cos t}{\sqrt2},\ \sqrt2,\ -1+\sen t\right)$. c) $\left(-\frac{1}{\sqrt2},\ \sqrt2,\ -1+\lambda\right)$, $\lambda\in\mathbb R$.`,
    ),
  ],
};

export const c2_p2_2024_2: Exam = {
  slug: "p2-2024-2",
  title: "P2",
  semester: "2024.2",
  details: "Cálculo 2, Segunda Prova",
  questions: [
    q(
      r`Seja $C$ uma curva do espaço euclidiano dada pela interseção do cilindro $\dfrac{x^2}{4}+\dfrac{y^2}{9}=1$ com o plano $x+z=2$. Encontre uma parametrização de tal curva.`,
      [
        r`O cilindro é uma elipse em $x$ e $y$: $x=2\cos t$, $y=3\sen t$.`,
        r`Do plano: $z=2-x=2-2\cos t$.`,
      ],
      r`$r(t)=\left(2\cos t,\ 3\sen t,\ 2-2\cos t\right)$, $t\in[0,2\pi]$`,
    ),
    q(
      r`Encontre a equação cartesiana do plano $\Pi$ que contém o eixo $z$ e a reta $L$ de equações paramétricas: $x=t$, $y=t$, $z=t$, $t\in\mathbb R$.`,
      [
        r`As duas retas passam pela origem. O plano tem as direções $(0,0,1)$ (eixo $z$) e $(1,1,1)$ (reta $L$) e passa pela origem.`,
        r`Normal: $(0,0,1)\times(1,1,1)=(0\cdot1-1\cdot1,\ 1\cdot1-0\cdot1,\ 0)=(-1,1,0)$.`,
        r`Plano: $-x+y=0$, ou seja, $x=y$. Conferindo: o eixo $z$ tem $x=y=0$ e a reta $L$ tem $x=y=t$. ✓`,
      ],
      r`$x-y=0$`,
    ),
    q(
      r`Uma partícula se desloca no espaço euclidiano $\mathbb R^3$ e tem traço determinado pela função vetorial $$r(t)=(3\cos t,\ 3\sen t,\ 4t),\quad t\in\mathbb R$$ Determine a parametrização do deslocamento da partícula de modo que ela se mova com velocidade escalar unitária.`,
      [
        r`$r'(t)=(-3\sen t,\ 3\cos t,\ 4)$ e $|r'(t)|=\sqrt{9+16}=5$.`,
        r`Comprimento de arco a partir de $t=0$: $s=\displaystyle\int_0^t5\,du=5t$, então $t=\dfrac s5$.`,
        r`Substituindo: $r(s)=\left(3\cos\frac s5,\ 3\sen\frac s5,\ \frac{4s}{5}\right)$. Conferindo: $|r'(s)|=\frac15\cdot5=1$. ✓`,
      ],
      r`$r(s)=\left(3\cos\dfrac s5,\ 3\sen\dfrac s5,\ \dfrac{4s}{5}\right)$, $s\in\mathbb R$`,
    ),
    q(
      r`Identifique e esboce a figura após rotar o gráfico da equação $y^2=1+z^2$ em torno do eixo $z$.`,
      [
        r`No plano $yz$, $y^2-z^2=1$ é uma hipérbole com vértices em $y=\pm1$, que cruza o eixo $y$ e não o eixo $z$.`,
        r`Girando em torno do eixo $z$, a distância ao eixo, $|y|$, passa a ser $\sqrt{x^2+y^2}$: troque $y^2$ por $x^2+y^2$.`,
        r`Resultado: $x^2+y^2-z^2=1$. Os cortes $z=k$ são circunferências de raio $\sqrt{1+k^2}$ (a menor, de raio $1$, em $z=0$).`,
        r`É um **hiperboloide de uma folha** de revolução, com eixo $z$, com a "cintura" na circunferência $x^2+y^2=1$.`,
      ],
      r`$x^2+y^2-z^2=1$: hiperboloide de uma folha (de revolução) em torno do eixo $z$.`,
    ),
  ],
};
