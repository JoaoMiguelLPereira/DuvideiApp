import type { Exam, ExamQuestion } from "./types";

/**
 * Primeiras provas de Cálculo II da UFRJ de 2023.1 a 2024.2. Os enunciados são
 * os das provas; as resoluções são nossas. Ainda sem os PDFs oficiais.
 */
const r = String.raw;

const q = (
  statement: string,
  steps: string[],
  answer: string,
  extra: Partial<ExamQuestion> = {},
): ExamQuestion => ({ statement, steps, answer, ...extra });

export const c2_p1_2024_2: Exam = {
  slug: "p1-2024-2",
  title: "P1",
  semester: "2024.2",
  details: "Cálculo 2, Primeira Prova",
  questions: [
    q(
      r`Encontre a curva integral da EDO $$e^xy\frac{dy}{dx}=e^{-y}+e^{-2x-y}$$ que passa pela origem $(0,0)$.`,
      [
        r`Coloque $e^{-y}$ em evidência: $e^{-y}+e^{-2x-y}=e^{-y}\left(1+e^{-2x}\right)$. A equação fica separável.`,
        r`Separando: $ye^{y}\,dy=e^{-x}\left(1+e^{-2x}\right)dx=\left(e^{-x}+e^{-3x}\right)dx$.`,
        r`Lado esquerdo, por partes: $\displaystyle\int ye^y\,dy=ye^y-e^y=(y-1)e^y$.`,
        r`Lado direito: $\displaystyle\int\left(e^{-x}+e^{-3x}\right)dx=-e^{-x}-\frac{e^{-3x}}{3}$.`,
        r`Então $(y-1)e^y=-e^{-x}-\dfrac{e^{-3x}}{3}+C$.`,
        r`Pela origem: $(0-1)\cdot1=-1-\frac13+C$, logo $C=\frac13$.`,
      ],
      r`$(y-1)e^y=\dfrac13-e^{-x}-\dfrac{e^{-3x}}{3}$`,
    ),
    q(
      r`Resolva o Problema de Valor Inicial (PVI): $$y'(x)+3y(x)=1+e^{-2x}$$ com a condição inicial $y(0)=6$.`,
      [
        r`Linear de 1ª ordem com fator integrante $e^{3x}$: $\left(e^{3x}y\right)'=e^{3x}+e^{x}$.`,
        r`Integrando: $e^{3x}y=\dfrac{e^{3x}}{3}+e^x+C$.`,
        r`$y=\dfrac13+e^{-2x}+Ce^{-3x}$.`,
        r`$y(0)=\frac13+1+C=6$, então $C=\dfrac{14}{3}$.`,
      ],
      r`$y=\dfrac13+e^{-2x}+\dfrac{14}{3}e^{-3x}$`,
    ),
    q(
      r`Resolva a equação diferencial $$y''(x)+9y(x)=e^{2x}$$`,
      [
        r`**Homogênea:** $r^2+9=0$, $r=\pm3i$: $y_h=c_1\cos3x+c_2\sen3x$.`,
        r`**Particular:** tente $y_p=Ae^{2x}$ ($r=2$ não é raiz): $4A+9A=1$, então $A=\frac{1}{13}$.`,
      ],
      r`$y=c_1\cos3x+c_2\sen3x+\dfrac{e^{2x}}{13}$`,
    ),
    q(
      r`Suponha que temos um material que inicialmente tem $50$ mg e, após $2$ horas, perde-se $10\%$ da massa inicial. Determine:

a) Uma expressão para a massa restante em um instante $t$.

b) Qual é o tempo necessário para que a massa fique reduzida à metade?`,
      [
        r`**a)** Decaimento: $\dfrac{dm}{dt}=-km$, então $m(t)=50e^{-kt}$ (com $t$ em horas).`,
        r`Perder $10\%$ em $2$ h: $m(2)=45$, ou seja, $e^{-2k}=0{,}9$ e $k=-\dfrac{\ln0{,}9}{2}\approx0{,}0527$ por hora.`,
        r`$m(t)=50e^{-0{,}0527t}$ mg, que também se escreve $m(t)=50\,(0{,}9)^{t/2}$ mg.`,
        r`**b)** $m(t)=25$: $(0{,}9)^{t/2}=\frac12$, então $t=\dfrac{2\ln2}{\ln(10/9)}\approx\dfrac{1{,}386}{0{,}1054}\approx13{,}2$ horas.`,
      ],
      r`a) $m(t)=50(0{,}9)^{t/2}=50e^{-kt}$ mg, com $k=\frac{\ln(10/9)}{2}\approx0{,}0527$ por hora. b) $t=\frac{2\ln2}{\ln(10/9)}\approx13{,}2$ h.`,
    ),
  ],
};

export const c2_p1_2024_1: Exam = {
  slug: "p1-2024-1",
  title: "P1",
  semester: "2024.1",
  details: "Cálculo 2, Primeira Prova",
  questions: [
    q(
      r`Considere a equação diferencial $$(*)\quad\frac{x'(t)}{2+\cos t}+[x(t)]^2=0$$

a) Ache a solução geral da equação.

b) Ache $\displaystyle\lim_{t\to+\infty}x(t)$, onde $x(t)$ é uma solução de $(*)$.`,
      [
        r`**a)** Isolando: $x'=-(2+\cos t)\,x^2$. Separável: para $x\ne0$, $-\dfrac{dx}{x^2}=(2+\cos t)\,dt$.`,
        r`Integrando: $\dfrac1x=2t+\sen t+C$, ou seja, $x(t)=\dfrac{1}{2t+\sen t+C}$. Além disso, $x\equiv0$ também é solução (foi perdida ao dividir por $x^2$).`,
        r`**b)** Como $\sen t$ fica entre $-1$ e $1$, o denominador $2t+\sen t+C\ge2t-1+C\to+\infty$.`,
        r`Então $x(t)\to0$. A solução nula também tem limite $0$.`,
      ],
      r`a) $x(t)=\dfrac{1}{2t+\sen t+C}$ (e $x\equiv0$). b) $\displaystyle\lim_{t\to\infty}x(t)=0$.`,
    ),
    q(
      r`Considere o problema de valor inicial $$(**)\quad\begin{cases}y''+2y'+2y=6t\\y(0)=1\\y'(0)=0\end{cases}$$

a) Ache a solução de $(**)$.

b) Seja $C$ uma curva no espaço $\mathbb R^3$ parametrizada por $C:\ r(t)=(t,\ y(t),\ t)$, $t\in\mathbb R$, onde $y=y(t)$ é a solução da equação $(**)$. Ache a equação da reta tangente à curva $C$ no ponto $(0,1,0)$.`,
      [
        r`**a)** Homogênea: $r^2+2r+2=0$, $r=-1\pm i$: $y_h=e^{-t}(c_1\cos t+c_2\sen t)$.`,
        r`Particular: $y_p=At+B$ dá $2A+2(At+B)=6t$, então $A=3$ e $B=-3$: $y_p=3t-3$.`,
        r`$y(0)=c_1-3=1$, então $c_1=4$. Derivando, $y'(0)=-c_1+c_2+3=0$, então $c_2=1$.`,
        r`$y=e^{-t}(4\cos t+\sen t)+3t-3$.`,
        r`**b)** O ponto $(0,1,0)$ é $r(0)$, pois $y(0)=1$. Tangente: $r'(t)=(1,\ y'(t),\ 1)$ e $r'(0)=(1,\ 0,\ 1)$, já que $y'(0)=0$.`,
        r`Reta tangente: $(0,1,0)+\lambda(1,0,1)$.`,
      ],
      r`a) $y=e^{-t}(4\cos t+\sen t)+3t-3$. b) $(x,y,z)=(\lambda,\ 1,\ \lambda)$, $\lambda\in\mathbb R$.`,
    ),
    q(
      r`Sejam $x=x(t)$, $y=y(t)$ e $z=z(t)$ soluções de: $$\begin{cases}x'=y\\y=z'\\z''+2z'+z=0\end{cases}$$ Considere a curva no espaço $\mathbb R^3$, $C$, com parametrização dada por $C:\ r(t)=(x(t),y(t),z(t))$, que passa por $P_0=(2,-1,1)=r(0)$. Ache o comprimento dessa curva começando do ponto $P_0$ e terminando no ponto $$P=\left(1+\frac1e,\ -\frac1e,\ \frac1e\right)$$`,
      [
        r`**Primeiro z.** $r^2+2r+1=0$, raiz dupla $-1$: $z=(c_1+c_2t)e^{-t}$. Com $z(0)=1$: $c_1=1$.`,
        r`**Depois y, que é z'.** $y=(c_2-c_1-c_2t)e^{-t}$; $y(0)=c_2-1=-1$, então $c_2=0$. Logo $z=e^{-t}$ e $y=-e^{-t}$.`,
        r`**Por fim x.** Como $x'=y=-e^{-t}$, $x=e^{-t}+K$; $x(0)=1+K=2$, então $K=1$.`,
        r`Curva: $r(t)=\left(1+e^{-t},\ -e^{-t},\ e^{-t}\right)$. O ponto $P$ é $r(1)$.`,
        r`$r'(t)=\left(-e^{-t},\ e^{-t},\ -e^{-t}\right)$ e $|r'(t)|=\sqrt3\,e^{-t}$.`,
        r`Comprimento: $\displaystyle\int_0^1\sqrt3\,e^{-t}dt=\sqrt3\left(1-\frac1e\right)\approx1{,}09$. (A curva é um segmento de reta: a distância de $P_0$ a $P$ dá o mesmo.)`,
      ],
      r`$L=\sqrt3\left(1-\dfrac1e\right)\approx1{,}09$`,
    ),
    q(
      r`Seja $\pi$ o plano de equação: $$\pi:\ x-y+2z+7=0$$ Considere a reta que passa por $A=(3,2,1)$ e $B=(1,2,3)$. Ache o ponto de interseção de $r$ com $\pi$.`,
      [
        r`Direção da reta: $B-A=(-2,0,2)$. Parametrização: $r(\lambda)=(3-2\lambda,\ 2,\ 1+2\lambda)$.`,
        r`No plano: $(3-2\lambda)-2+2(1+2\lambda)+7=0$, ou seja, $10+2\lambda=0$ e $\lambda=-5$.`,
        r`Ponto: $(3+10,\ 2,\ 1-10)=(13,\ 2,\ -9)$. Conferindo: $13-2-18+7=0$. ✓`,
      ],
      r`$(13,\ 2,\ -9)$`,
    ),
  ],
};

/** Questões que caíram iguais em 2023.1 e 2023.2 (as quatro se repetem). */
const curvaConePlano = q(
  r`Seja $S$ a superfície dada pela equação $x^2+y^2=z^2$. A curva $C$ é dada pela interseção entre $S$ e o plano definido por $x+z=2$.

a) Encontre uma parametrização para $C$.

b) Encontre um ponto em $C$ cujo vetor tangente é horizontal, ou seja, ortogonal ao vetor $\hat k=(0,0,1)$.`,
  [
    r`**a)** Do plano, $z=2-x$. No cone: $x^2+y^2=(2-x)^2=4-4x+x^2$, então $y^2=4-4x$ e $x=1-\dfrac{y^2}{4}$.`,
    r`Tomando $y=t$ como parâmetro: $x=1-\frac{t^2}{4}$ e $z=2-x=1+\frac{t^2}{4}$. A curva é uma parábola.`,
    r`$r(t)=\left(1-\dfrac{t^2}{4},\ t,\ 1+\dfrac{t^2}{4}\right)$, $t\in\mathbb R$.`,
    r`**b)** $r'(t)=\left(-\dfrac t2,\ 1,\ \dfrac t2\right)$. Ortogonal a $\hat k$: a componente $z$ é zero, $\frac t2=0$, ou seja, $t=0$.`,
    r`O ponto é $r(0)=(1,\ 0,\ 1)$, com tangente $(0,1,0)$, de fato horizontal.`,
  ],
  r`a) $r(t)=\left(1-\frac{t^2}{4},\ t,\ 1+\frac{t^2}{4}\right)$. b) $(1,\ 0,\ 1)$.`,
);

const linearEOscilador = q(
  r`a) Encontre a solução da EDO: $$ty'+y=2t\sen(2t),\quad t>0$$

b) Considere um sistema oscilatório descrito pelo problema de valor inicial: $$x''(t)+x(t)=e^{2t},\qquad x(0)=0,\quad x'(0)=\frac{12}{5}$$ Determine a solução $x(t)$.`,
  [
    r`**a)** O lado esquerdo já é uma derivada de produto: $ty'+y=(ty)'$. Então $(ty)'=2t\sen2t$.`,
    r`Por partes ($u=t$, $dv=2\sen2t\,dt$, $v=-\cos2t$): $\displaystyle\int2t\sen2t\,dt=-t\cos2t+\int\cos2t\,dt=-t\cos2t+\frac{\sen2t}{2}$.`,
    r`$ty=-t\cos2t+\dfrac{\sen2t}{2}+C$, logo $y=-\cos2t+\dfrac{\sen2t}{2t}+\dfrac Ct$.`,
    r`**b)** Homogênea: $x_h=c_1\cos t+c_2\sen t$. Particular: $x_p=Ae^{2t}$ dá $4A+A=1$, $A=\frac15$.`,
    r`$x(0)=c_1+\frac15=0$, então $c_1=-\frac15$. $x'(0)=c_2+\frac25=\frac{12}{5}$, então $c_2=2$.`,
  ],
  r`a) $y=-\cos2t+\dfrac{\sen2t}{2t}+\dfrac Ct$. b) $x(t)=-\dfrac{\cos t}{5}+2\sen t+\dfrac{e^{2t}}{5}$.`,
);

export const c2_p1_2023_2: Exam = {
  slug: "p1-2023-2",
  title: "P1",
  semester: "2023.2",
  details: "Cálculo 2, Primeira Prova",
  questions: [
    curvaConePlano,
    linearEOscilador,
    q(
      r`Sejam duas curvas $C_1$ e $C_2$ parametrizadas respectivamente por $$r_1(t)=(2\cos t,\ 2\sen t,\ b),\ t\in[0,2\pi]\qquad r_2(s)=(s,\ s,\ s^2),\ s>0$$

a) Calcule o valor de $b$ para que $C_1$ e $C_2$ possuam uma interseção.

b) Encontre o ângulo entre as curvas na interseção.`,
      [
        r`**a)** Igualando: $2\cos t=s$, $2\sen t=s$ e $b=s^2$. Das duas primeiras, $\cos t=\sen t$; como $s>0$, $t=\frac\pi4$ e $s=2\cos\frac\pi4=\sqrt2$.`,
        r`Então $b=s^2=2$, e o ponto de interseção é $(\sqrt2,\ \sqrt2,\ 2)$.`,
        r`**b)** O ângulo entre as curvas é o ângulo entre os vetores tangentes. $r_1'(t)=(-2\sen t,\ 2\cos t,\ 0)$, em $t=\frac\pi4$: $(-\sqrt2,\ \sqrt2,\ 0)$.`,
        r`$r_2'(s)=(1,\ 1,\ 2s)$, em $s=\sqrt2$: $(1,\ 1,\ 2\sqrt2)$.`,
        r`Produto escalar: $-\sqrt2+\sqrt2+0=0$. As tangentes são perpendiculares.`,
      ],
      r`a) $b=2$ (interseção em $(\sqrt2,\sqrt2,2)$). b) $\dfrac\pi2$ ($90^\circ$).`,
    ),
    q(
      r`Seja $C$ a curva de interseção da esfera $x^2+y^2+z^2=4$ com o plano $x+z=0$, situada no semi-espaço $y\ge0$. Seja $\phi$ a reta tangente à curva $C$ no ponto $(1,\ \sqrt2,\ -1)$. Encontre o ponto onde $\phi$ intersepta o plano de coordenadas $xy$.`,
      [
        r`A tangente a $C$ é perpendicular às normais das duas superfícies no ponto: $\nabla(x^2+y^2+z^2)\propto(1,\sqrt2,-1)$ e a normal do plano $(1,0,1)$.`,
        r`Direção: $(1,\sqrt2,-1)\times(1,0,1)=(\sqrt2,\ -2,\ -\sqrt2)$, ou, dividindo por $-\sqrt2$, $(-1,\ \sqrt2,\ 1)$.`,
        r`Reta: $\phi(\lambda)=(1-\lambda,\ \sqrt2+\sqrt2\lambda,\ -1+\lambda)$.`,
        r`Plano $xy$ é $z=0$: $\lambda=1$. Ponto: $(0,\ 2\sqrt2,\ 0)$.`,
        r`Conferindo por parametrização: $C$ é $(\sqrt2\cos\theta,\ 2\sen\theta,\ -\sqrt2\cos\theta)$, o ponto é $\theta=\frac\pi4$ e a tangente lá é $(-1,\ \sqrt2,\ 1)$. ✓`,
      ],
      r`$(0,\ 2\sqrt2,\ 0)$`,
    ),
  ],
};

export const c2_p1_2023_1: Exam = {
  slug: "p1-2023-1",
  title: "P1",
  semester: "2023.1",
  details: "Cálculo 2, Primeira Prova",
  // as quatro questões caíram iguais às de 2023.2
  questions: c2_p1_2023_2.questions,
};
