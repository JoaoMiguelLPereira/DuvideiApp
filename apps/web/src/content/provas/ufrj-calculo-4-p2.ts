import type { Exam, ExamQuestion } from "./types";

/**
 * Segundas provas de Cálculo IV da UFRJ (2024.1 a 2026.1): Laplace com
 * degrau e delta, problemas de contorno, séries de Fourier e EDPs (separação
 * de variáveis, calor e onda). Os enunciados são os das provas; as resoluções
 * são nossas. Ainda sem os PDFs oficiais.
 */
const r = String.raw;

const q = (
  label: string,
  statement: string,
  steps: string[],
  answer: string,
  extra: Partial<ExamQuestion> = {},
): ExamQuestion => ({ label, statement, steps, answer, ...extra });

export const c4_p2_2026_1: Exam = {
  slug: "p2-2026-1",
  title: "P2",
  semester: "2026.1",
  details: "Cálculo 4, Segunda Prova",
  questions: [
    q(
      "Questão 1",
      r`Considere o seguinte problema de valores de contorno: $$y''+\lambda y=0,\quad y(0)=0,\quad y'(L)=0.$$ Encontre todos os autovalores $\lambda\in\mathbb R$, $\lambda\ge0$ e as correspondentes autofunções.`,
      [
        r`**$\lambda=0$:** $y=A+Bx$. $y(0)=0$ dá $A=0$ e $y'(L)=B=0$: só a solução nula. $\lambda=0$ não é autovalor.`,
        r`**$\lambda=\mu^2>0$:** $y=A\cos\mu x+B\sen\mu x$. $y(0)=0$ dá $A=0$.`,
        r`$y'(L)=B\mu\cos(\mu L)=0$. Para $B\neq0$: $\cos(\mu L)=0$, ou seja, $\mu L=\dfrac{(2n-1)\pi}{2}$, $n=1,2,3,\dots$`,
        r`$\lambda_n=\left(\dfrac{(2n-1)\pi}{2L}\right)^2$ e $y_n(x)=\sen\!\left(\dfrac{(2n-1)\pi x}{2L}\right)$.`,
      ],
      r`$\lambda_n=\dfrac{(2n-1)^2\pi^2}{4L^2}$, com autofunções $y_n=\sen\dfrac{(2n-1)\pi x}{2L}$, $n\ge1$. $\lambda=0$ não é autovalor.`,
      {
        pitfalls: [r`Usar $\sen(\mu L)=0$ por costume: a condição é na derivada, então quem zera é o cosseno.`],
      },
    ),
    q(
      "Questão 2",
      r`Seja $f:[0,\pi]\to\mathbb R$ definida por $$f(x)=\begin{cases}-1, & 0\le x<\frac\pi2,\\ 3, & \frac\pi2\le x\le\pi.\end{cases}$$ (a) (1,5 pontos) Determine a série de Fourier de cossenos de $f$. (b) (1,0 pontos) Esboce o gráfico da série de Fourier obtida no intervalo $[-2\pi,2\pi]$.`,
      [
        r`**(a)** Série de cossenos em $[0,\pi]$: $a_n=\dfrac2\pi\displaystyle\int_0^\pi f(x)\cos nx\,dx$, e a série é $\dfrac{a_0}2+\sum a_n\cos nx$.`,
        r`$a_0=\dfrac2\pi\left(-\dfrac\pi2+3\cdot\dfrac\pi2\right)=2$, então o termo constante é $\dfrac{a_0}2=1$.`,
        r`Para $n\ge1$: $a_n=\dfrac2\pi\left[-\dfrac{\sen(n\pi/2)}{n}+3\cdot\dfrac{0-\sen(n\pi/2)}{n}\right]=-\dfrac{8\sen(n\pi/2)}{n\pi}$.`,
        r`$\sen(n\pi/2)$ vale $1,0,-1,0,\dots$: só os ímpares ficam. $$f(x)\sim1-\frac8\pi\left(\cos x-\frac{\cos3x}{3}+\frac{\cos5x}{5}-\cdots\right).$$`,
        r`Conferência em $x=0$: $1-\frac8\pi\cdot\frac\pi4=-1$ (usando $1-\frac13+\frac15-\dots=\frac\pi4$).`,
        r`**(b)** A série de cossenos representa a extensão **par** de $f$, com período $2\pi$. Em $[-2\pi,2\pi]$ ela vale $-1$ para $|x|<\frac\pi2$, $3$ para $\frac\pi2<|x|<\frac{3\pi}2$ e $-1$ para $\frac{3\pi}2<|x|\le2\pi$.`,
        r`Nos saltos $x=\pm\frac\pi2$ e $x=\pm\frac{3\pi}2$ a série vale a média, $\frac{-1+3}2=1$. Em $x=\pm\pi$ não há salto: vale $3$.`,
      ],
      r`(a) $f(x)\sim1-\dfrac8\pi\displaystyle\sum_{n=1}^\infty\frac{\sen(n\pi/2)}{n}\cos nx=1-\frac8\pi\left(\cos x-\frac{\cos3x}3+\frac{\cos5x}5-\cdots\right)$. (b) Degraus da extensão par: $-1$ em $|x|<\frac\pi2$, $3$ em $\frac\pi2<|x|<\frac{3\pi}2$, $-1$ até $\pm2\pi$; vale $1$ nos saltos.`,
      {
        pitfalls: [r`Esquecer que nos pontos de salto a série vale a média dos limites laterais, não o valor da função.`],
      },
    ),
    q(
      "Questão 3",
      r`Considere uma corda elástica de comprimento $L=\pi$, cujas extremidades estão fixas. O deslocamento $u(x,t)$ da corda é modelado pela equação de onda: $$u_{tt}=4u_{xx},\quad0<x<\pi,\quad t>0$$ As condições de contorno são dadas por: $$u(0,t)=0\quad\text{e}\quad u(\pi,t)=0,\quad t\ge0$$ Sabe-se que a corda parte do repouso, ou seja, sua velocidade inicial é nula em todos os pontos: $$u_t(x,0)=0,\quad0\le x\le\pi$$ E a sua posição inicial é dada pela seguinte função: $$u(x,0)=5\sin(2x)-3\sin(5x)+\sin(8x),\quad0\le x\le\pi$$ Utilizando o método de separação de variáveis e justificando todas as etapas, encontre a solução $u(x,t)$ que descreve o deslocamento da corda para qualquer instante $t>0$.`,
      [
        r`Tente $u=X(x)T(t)$: $XT''=4X''T$, logo $\dfrac{T''}{4T}=\dfrac{X''}{X}=-\lambda$ (constante, pois um lado só depende de $t$ e o outro só de $x$).`,
        r`Em $x$: $X''+\lambda X=0$ com $X(0)=X(\pi)=0$ (vem de $u(0,t)=u(\pi,t)=0$ com $T\not\equiv0$). Os autovalores são $\lambda_n=n^2$, com $X_n=\sen nx$.`,
        r`Em $t$: $T''+4n^2T=0$, então $T_n=A_n\cos2nt+B_n\sen2nt$.`,
        r`Superpondo: $u=\displaystyle\sum_{n\ge1}(A_n\cos2nt+B_n\sen2nt)\sen nx$.`,
        r`$u_t(x,0)=\sum2nB_n\sen nx=0$ obriga $B_n=0$.`,
        r`$u(x,0)=\sum A_n\sen nx=5\sen2x-3\sen5x+\sen8x$: comparando, $A_2=5$, $A_5=-3$, $A_8=1$ e os outros são $0$ (não precisa integrar).`,
        r`$u(x,t)=5\cos(4t)\sen(2x)-3\cos(10t)\sen(5x)+\cos(16t)\sen(8x)$.`,
      ],
      r`$u(x,t)=5\cos(4t)\sen(2x)-3\cos(10t)\sen(5x)+\cos(16t)\sen(8x)$.`,
      {
        takeaway: r`Quando a condição inicial já é soma de senos, os coeficientes saem por comparação; a frequência no tempo é $c\cdot n$ (aqui $c=2$).`,
      },
    ),
    q(
      "Questão 4",
      r`Considere a equação em derivadas parciais: $$\frac{\partial u}{\partial t}=x\frac{\partial u}{\partial x}+u$$ Encontre todas as soluções não-nulas $u$ da forma $u(x,t)=X(x)T(t)$.`,
      [
        r`Substituindo: $XT'=xX'T+XT$. Dividindo por $XT$: $\dfrac{T'}{T}=\dfrac{xX'}{X}+1$.`,
        r`O lado esquerdo só depende de $t$ e o direito só de $x$: os dois são uma constante $k$.`,
        r`$T'=kT\Rightarrow T=C_1e^{kt}$.`,
        r`$xX'=(k-1)X\Rightarrow\dfrac{X'}{X}=\dfrac{k-1}{x}\Rightarrow X=C_2|x|^{k-1}$ (para $x\neq0$).`,
        r`$u(x,t)=C\,|x|^{k-1}e^{kt}$, com $k\in\mathbb R$ e $C\neq0$. Conferindo: $u_t=ku$ e $xu_x+u=(k-1)u+u=ku$.`,
      ],
      r`$u(x,t)=C\,|x|^{k-1}e^{kt}$, com $k\in\mathbb R$ qualquer e $C\neq0$.`,
    ),
  ],
};

export const c4_p2_2025_2: Exam = {
  slug: "p2-2025-2",
  title: "P2",
  semester: "2025.2",
  details: "Cálculo 4, Segunda Prova",
  questions: [
    q(
      "Questão 1",
      r`Determine todos os valores de $\lambda\in\mathbb R$ (e todas as soluções correspondentes), para os quais existem soluções não-nulas do problema de valor de contorno: $$y''+\lambda y=0,\qquad y'(0)=0,\qquad y'(\pi)=0$$`,
      [
        r`**$\lambda=-\mu^2<0$:** $y=A\cosh\mu x+B\senh\mu x$. $y'(0)=B\mu=0\Rightarrow B=0$; $y'(\pi)=A\mu\senh\mu\pi=0\Rightarrow A=0$. Nada.`,
        r`**$\lambda=0$:** $y=A+Bx$, $y'=B=0$. Sobra $y=A$: as constantes são solução. $\lambda_0=0$, $y_0=1$.`,
        r`**$\lambda=\mu^2>0$:** $y=A\cos\mu x+B\sen\mu x$. $y'(0)=B\mu=0\Rightarrow B=0$.`,
        r`$y'(\pi)=-A\mu\sen\mu\pi=0$ com $A\neq0$: $\sen\mu\pi=0$, $\mu=n$. $\lambda_n=n^2$, $y_n=\cos nx$.`,
      ],
      r`$\lambda_n=n^2$, $n=0,1,2,\dots$, com soluções $y_n=C\cos nx$ (para $n=0$, as constantes). Não há autovalores negativos.`,
      { pitfalls: [r`Esquecer $\lambda=0$: com condições nas derivadas, a constante é solução não nula.`] },
    ),
    q(
      "Questão 2",
      r`Seja $f(x)$ uma função periódica de período $2M$ definida por $$f(x)=\begin{cases}M+x, & \text{se } -M\le x\le0\\ M-x, & \text{se } 0\le x\le M\end{cases}$$ 1. Determine a expansão em série de Fourier de $f(x)$. 2. Usando o Teorema de Fourier e calculando a série obtida no item anterior em $x=0$, mostre que $$\sum_{k=1}^{\infty}\frac{1}{(2k-1)^2}=\frac{\pi^2}{8}$$`,
      [
        r`**1.** $f(x)=M-|x|$ é **par**: só há cossenos, $a_n=\dfrac2M\displaystyle\int_0^M(M-x)\cos\frac{n\pi x}M\,dx$.`,
        r`$a_0=\dfrac2M\cdot\dfrac{M^2}2=M$, então o termo constante é $\dfrac{a_0}2=\dfrac M2$.`,
        r`Para $n\ge1$, $\int_0^MM\cos\frac{n\pi x}{M}dx=0$ e $\int_0^Mx\cos\frac{n\pi x}M dx=\dfrac{M^2}{n^2\pi^2}\big((-1)^n-1\big)$ (por partes).`,
        r`$a_n=\dfrac{2M}{n^2\pi^2}\big(1-(-1)^n\big)$: vale $\dfrac{4M}{n^2\pi^2}$ para $n$ ímpar e $0$ para $n$ par.`,
        r`$$f(x)=\frac M2+\frac{4M}{\pi^2}\sum_{k=1}^{\infty}\frac{1}{(2k-1)^2}\cos\frac{(2k-1)\pi x}{M}.$$`,
        r`**2.** $f$ é contínua em $x=0$, então pelo Teorema de Fourier a série vale $f(0)=M$ ali: $M=\dfrac M2+\dfrac{4M}{\pi^2}\displaystyle\sum\frac1{(2k-1)^2}$.`,
        r`Isolando: $\displaystyle\sum_{k=1}^\infty\frac1{(2k-1)^2}=\frac M2\cdot\frac{\pi^2}{4M}=\frac{\pi^2}8$.`,
      ],
      r`1. $f(x)=\dfrac M2+\dfrac{4M}{\pi^2}\displaystyle\sum_{k=1}^\infty\frac{\cos\frac{(2k-1)\pi x}{M}}{(2k-1)^2}$. 2. Em $x=0$: $M=\frac M2+\frac{4M}{\pi^2}\sum\frac1{(2k-1)^2}$, logo a soma é $\frac{\pi^2}8$.`,
    ),
    q(
      "Questão 3",
      r`Considere o seguinte problema de valor inicial e de contorno para a equação do calor: $$\begin{cases}u_t=2u_{xx}, & 0<x<4,\ t>0,\\ u(0,t)=20, & t>0,\\ u(4,t)=10, & t>0,\\ u(x,0)=20-\frac52x+\sin(2\pi x), & 0<x<4.\end{cases}$$ 1. Determine a distribuição de temperatura estado estacionário $v(x)$. 2. Defina $w(x,t)=u(x,t)-v(x)$. Mostre que $w(x,t)$ satisfaz um problema de valor inicial e de contorno com condições de contorno homogêneas e determine este novo problema. 3. Usando o método de separação de variáveis, determine a solução $w(x,t)$ do problema formulado no item b) e, consequentemente, a solução $u(x,t)$ do problema original.`,
      [
        r`**1.** Estacionário: $v''=0$, $v(0)=20$, $v(4)=10$. Reta: $v(x)=20-\dfrac52x$.`,
        r`**2.** $w_t=u_t$ e $w_{xx}=u_{xx}$ (pois $v''=0$), então $w_t=2w_{xx}$. Nas pontas: $w(0,t)=20-20=0$ e $w(4,t)=10-10=0$.`,
        r`Condição inicial: $w(x,0)=u(x,0)-v(x)=\sen(2\pi x)$. O problema é $w_t=2w_{xx}$, $w(0,t)=w(4,t)=0$, $w(x,0)=\sen2\pi x$.`,
        r`**3.** Separando $w=X(x)T(t)$ com $X(0)=X(4)=0$: $X_n=\sen\dfrac{n\pi x}4$ e $T_n=e^{-2(n\pi/4)^2t}$. Então $w=\sum b_ne^{-n^2\pi^2t/8}\sen\frac{n\pi x}4$.`,
        r`$\sen(2\pi x)=\sen\dfrac{8\pi x}4$: só $n=8$, com $b_8=1$. O expoente é $\dfrac{64\pi^2}{8}=8\pi^2$.`,
        r`$w=e^{-8\pi^2t}\sen(2\pi x)$ e $u=v+w=20-\dfrac52x+e^{-8\pi^2t}\sen(2\pi x)$.`,
      ],
      r`1. $v(x)=20-\frac52x$. 2. $w_t=2w_{xx}$, $w(0,t)=w(4,t)=0$, $w(x,0)=\sen2\pi x$. 3. $w=e^{-8\pi^2t}\sen2\pi x$ e $u(x,t)=20-\frac52x+e^{-8\pi^2t}\sen(2\pi x)$.`,
    ),
    q(
      "Questão 4",
      r`Encontre todas as soluções não nulas $u$ da forma $u(x,y)=X(x)Y(y)$ da equação: $$u_x+u_y=(x^2-y^2)u$$`,
      [
        r`Substituindo: $X'Y+XY'=(x^2-y^2)XY$. Dividindo por $XY$: $\dfrac{X'}X-x^2=-\dfrac{Y'}Y-y^2$.`,
        r`Um lado só depende de $x$ e o outro só de $y$: ambos valem uma constante $k$.`,
        r`$X'=(x^2+k)X\Rightarrow X=C_1e^{x^3/3+kx}$.`,
        r`$Y'=-(y^2+k)Y\Rightarrow Y=C_2e^{-y^3/3-ky}$.`,
        r`$u=Ce^{\frac{x^3-y^3}3+k(x-y)}$. Conferindo: $u_x+u_y=(x^2+k-y^2-k)u=(x^2-y^2)u$.`,
      ],
      r`$u(x,y)=C\,e^{\frac{x^3-y^3}{3}+k(x-y)}$, com $k\in\mathbb R$ e $C\neq0$.`,
    ),
  ],
};

export const c4_p2_2025_1: Exam = {
  slug: "p2-2025-1",
  title: "P2",
  semester: "2025.1",
  details: "Cálculo 4, Segunda Prova",
  questions: [
    q(
      "Questão 1",
      r`Resolva o seguinte problema de valor inicial: $$\begin{cases}y''(t)-4y'(t)+5y(t)=g(t)\\ y(0)=0,\ y'(0)=0\end{cases}$$ Onde $$g(t)=\begin{cases}0, & \text{se } 0\le t\le3\\ 7, & \text{se } t\ge3\end{cases}$$`,
      [
        r`$g(t)=7u_3(t)$, então $G(s)=\dfrac{7e^{-3s}}s$. Com condições nulas: $(s^2-4s+5)Y=G$.`,
        r`$Y=7e^{-3s}H(s)$ com $H(s)=\dfrac1{s\,[(s-2)^2+1]}$ (completando quadrado: $s^2-4s+5=(s-2)^2+1$).`,
        r`Frações parciais: $H=\dfrac As+\dfrac{Bs+C}{s^2-4s+5}$. $A=\frac15$; comparando $s^2$: $B=-\frac15$; comparando $s$: $-4A+C=0$, $C=\frac45$.`,
        r`$H=\dfrac15\left[\dfrac1s-\dfrac{s-2}{(s-2)^2+1}+\dfrac{2}{(s-2)^2+1}\right]\to h(t)=\dfrac15\left[1-e^{2t}\cos t+2e^{2t}\sen t\right]$.`,
        r`Com o deslocamento: $y(t)=\dfrac75u_3(t)\left[1-e^{2(t-3)}\cos(t-3)+2e^{2(t-3)}\sen(t-3)\right]$.`,
      ],
      r`$y(t)=\dfrac75\,u_3(t)\left[1-e^{2(t-3)}\cos(t-3)+2e^{2(t-3)}\sen(t-3)\right]$.`,
    ),
    q(
      "Questão 2",
      r`Determine todo os autovalores $\lambda\in\mathbb R$, e todas as autofunções correspondentes, para quais existem soluções não-nulas do problema de valores de contorno da derivada. $$y''+\lambda y=0$$ Com $$y'(0)=0,\qquad y'(3\pi)=0$$`,
      [
        r`**$\lambda<0$:** com $\lambda=-\mu^2$, $y=A\cosh\mu x+B\senh\mu x$; $y'(0)=0$ dá $B=0$ e $y'(3\pi)=A\mu\senh3\mu\pi=0$ dá $A=0$. Nada.`,
        r`**$\lambda=0$:** $y=A+Bx$ e $y'=B=0$: as constantes servem. $\lambda_0=0$, $y_0=1$.`,
        r`**$\lambda=\mu^2>0$:** $y=A\cos\mu x+B\sen\mu x$, $y'(0)=0\Rightarrow B=0$, e $y'(3\pi)=-A\mu\sen(3\pi\mu)=0$.`,
        r`$\sen(3\pi\mu)=0\iff3\mu=n$, ou seja, $\mu=\dfrac n3$. $\lambda_n=\dfrac{n^2}9$ e $y_n=\cos\dfrac{nx}3$.`,
      ],
      r`$\lambda_n=\dfrac{n^2}{9}$, $n=0,1,2,\dots$, com autofunções $y_n=\cos\dfrac{nx}{3}$ ($y_0=1$).`,
    ),
    q(
      "Questão 3",
      r`Seja $f(x)=\pi-x$ para $0<x<\pi$. 1. Determine a série de senos $S(x)$ da função $f$. 2. Seja $S:\mathbb R\to\mathbb R$ a série obtida no item (a). Determine $S(x)$ e esboce o gráfico da função $y=S(x)$ no intervalo $[-3\pi,3\pi]$.`,
      [
        r`**1.** $b_n=\dfrac2\pi\displaystyle\int_0^\pi(\pi-x)\sen nx\,dx$.`,
        r`$\int_0^\pi\pi\sen nx\,dx=\dfrac{\pi(1-(-1)^n)}n$ e $\int_0^\pi x\sen nx\,dx=\dfrac{\pi(-1)^{n+1}}n$ (por partes).`,
        r`A diferença é $\dfrac\pi n\big[1-(-1)^n+(-1)^n\big]=\dfrac\pi n$, então $b_n=\dfrac2n$. $$S(x)=\sum_{n=1}^\infty\frac{2}{n}\sen nx.$$`,
        r`**2.** $S$ é a extensão **ímpar** de $f$, com período $2\pi$. Em $(-\pi,0)$ ela vale $-f(-x)=-\pi-x$; somando $2\pi$ a $x$, isso é a mesma reta $\pi-x$ continuada. Em todo intervalo $(2k\pi,2(k+1)\pi)$: $S(x)=\pi-(x-2k\pi)$.`,
        r`Em $x=\pi$ os dois lados dão $0$: não há salto. Nos múltiplos de $2\pi$ a função pula de $-\pi$ para $\pi$, e a série vale a média, $S(2k\pi)=0$.`,
        r`Gráfico em $[-3\pi,3\pi]$: uma "serra" de retas com inclinação $-1$, descendo de $\pi$ a $-\pi$ em cada intervalo $(-2\pi,0)$ e $(0,2\pi)$, mais os pedaços $[-3\pi,-2\pi)$ (de $0$ a $-\pi$) e $(2\pi,3\pi]$ (de $\pi$ a $0$); pontos em $0$ nos saltos $x=-2\pi,0,2\pi$.`,
      ],
      r`1. $S(x)=\displaystyle\sum_{n=1}^\infty\frac2n\sen nx$. 2. $S(x)=\pi-(x-2k\pi)$ para $2k\pi<x<2(k+1)\pi$ e $S(2k\pi)=0$: dente de serra de período $2\pi$.`,
      {
        pitfalls: [r`Achar que há salto em $x=\pi$: a extensão ímpar de $\pi-x$ chega a $0$ dos dois lados.`],
      },
    ),
    q(
      "Questão 4",
      r`Usando o método de separação de variáveis, resolva a seguinte EDP: $$\begin{cases}\dfrac{\partial^2u}{\partial x^2}=\dfrac{\partial u}{\partial t}\\ u(0,t)=u(2,t)=0, & t>0\\ u(x,0)=x, & 0<x<2\end{cases}$$`,
      [
        r`Com $u=X(x)T(t)$: $\dfrac{X''}X=\dfrac{T'}T=-\lambda$, com $X(0)=X(2)=0$.`,
        r`Autovalores: $\lambda_n=\left(\dfrac{n\pi}2\right)^2$, $X_n=\sen\dfrac{n\pi x}2$; e $T_n=e^{-n^2\pi^2t/4}$.`,
        r`$u=\displaystyle\sum_{n\ge1}b_ne^{-n^2\pi^2t/4}\sen\frac{n\pi x}2$, com $b_n=\dfrac22\displaystyle\int_0^2x\sen\frac{n\pi x}2\,dx$.`,
        r`Por partes: $\displaystyle\int_0^2x\sen\frac{n\pi x}{2}dx=\left[-\frac{2x}{n\pi}\cos\frac{n\pi x}2\right]_0^2+\frac2{n\pi}\int_0^2\cos\frac{n\pi x}2dx=-\frac{4(-1)^n}{n\pi}+0$.`,
        r`$b_n=\dfrac{4(-1)^{n+1}}{n\pi}$.`,
      ],
      r`$u(x,t)=\dfrac4\pi\displaystyle\sum_{n=1}^\infty\frac{(-1)^{n+1}}{n}e^{-n^2\pi^2t/4}\sen\frac{n\pi x}{2}$.`,
    ),
  ],
};

export const c4_p2_2024_2: Exam = {
  slug: "p2-2024-2",
  title: "P2",
  semester: "2024.2",
  details: "Cálculo 4, Segunda Prova",
  questions: [
    q(
      "Questão 1",
      r`Determine todos os valores $\lambda$ para os quais o seguinte problema de EDO com condições de contorno tem ao menos uma solução não trivial. (justifique as etapas da sua solução) $$\begin{cases}y''(x)-4\lambda y(x)=0\\ y(0)=0,\ y(1)=0\end{cases}$$`,
      [
        r`**$\lambda>0$:** $4\lambda=\mu^2$, $y=Ae^{\mu x}+Be^{-\mu x}$ (ou $\cosh$, $\senh$). $y(0)=0$ e $y(1)=0$ dão só $A=B=0$, pois $\senh\mu\neq0$.`,
        r`**$\lambda=0$:** $y=A+Bx$, com $y(0)=y(1)=0$: $A=B=0$.`,
        r`**$\lambda<0$:** $4\lambda=-\mu^2$, $y=A\cos\mu x+B\sen\mu x$. $y(0)=0\Rightarrow A=0$; $y(1)=B\sen\mu=0\Rightarrow\mu=n\pi$.`,
        r`$-4\lambda=n^2\pi^2\Rightarrow\lambda_n=-\dfrac{n^2\pi^2}4$, com $y_n=\sen n\pi x$.`,
      ],
      r`$\lambda_n=-\dfrac{n^2\pi^2}{4}$, $n=1,2,3,\dots$, com soluções $y_n=\sen(n\pi x)$.`,
      { pitfalls: [r`O sinal: aqui a equação é $y''-4\lambda y=0$, então os autovalores saem **negativos**.`] },
    ),
    q(
      "Questão 3",
      r`Aplique a separação de variáveis na equação diferencial parcial (EDP) de primeira ordem e indique sua solução $u(x,y)$ $$u_x+u_y=2(x+y)u,\quad x>0,\ y>0$$`,
      [
        r`Com $u=X(x)Y(y)$: $X'Y+XY'=2(x+y)XY$, então $\dfrac{X'}X-2x=-\left(\dfrac{Y'}Y-2y\right)=k$.`,
        r`$X'=(2x+k)X\Rightarrow X=C_1e^{x^2+kx}$.`,
        r`$Y'=(2y-k)Y\Rightarrow Y=C_2e^{y^2-ky}$.`,
        r`$u=Ce^{x^2+y^2+k(x-y)}$. Conferindo: $u_x+u_y=(2x+k+2y-k)u=2(x+y)u$.`,
      ],
      r`$u(x,y)=C\,e^{x^2+y^2+k(x-y)}$, com $k\in\mathbb R$ e $C$ constante.`,
    ),
    q(
      "Questão 4",
      r`Considere o seguinte problema de valor inicial e contorno $$\begin{cases}u_{tt}=a^2u_{xx}, & 0<x<L,\ t>0\\ u(0,t)=u(L,t)=0, & t>0\\ u(x,0)=f(x)\\ u_t(x,0)=0, & 0\le x\le L\end{cases}$$ cuja solução é dada por $u(x,t)=\displaystyle\sum_{n=1}^{+\infty}c_n\cos\!\left(\frac{n\pi a}{L}t\right)\sin\!\left(\frac{n\pi}{L}x\right)$. Considere uma corda vibrante de comprimento $L=10$ que satisfaz a equação da onda com $a=2$. Suponha que as extremidades da corda estão fixas e que a corda é colocada em movimento sem velocidade inicial e, partindo da posição inicial, $$f(x)=-3\sin(2\pi x)+15\sin(6\pi x)$$ Encontre o deslocamento $u(x,t)$ da corda, justificando sua resposta.`,
      [
        r`Com $L=10$ e $a=2$: $u=\displaystyle\sum c_n\cos\frac{n\pi t}{5}\sen\frac{n\pi x}{10}$.`,
        r`Em $t=0$: $\sum c_n\sen\frac{n\pi x}{10}=-3\sen(2\pi x)+15\sen(6\pi x)$.`,
        r`$\sen(2\pi x)=\sen\frac{20\pi x}{10}$ ($n=20$) e $\sen(6\pi x)=\sen\frac{60\pi x}{10}$ ($n=60$). Logo $c_{20}=-3$, $c_{60}=15$ e os outros são $0$.`,
        r`As frequências: $\frac{20\pi}5=4\pi$ e $\frac{60\pi}5=12\pi$.`,
      ],
      r`$u(x,t)=-3\cos(4\pi t)\sen(2\pi x)+15\cos(12\pi t)\sen(6\pi x)$.`,
      { pitfalls: [r`Ler $\sen(2\pi x)$ como o modo $n=2$: com $L=10$ o modo é $\sen\frac{n\pi x}{10}$, então é $n=20$.`] },
    ),
  ],
};

export const c4_p2_2024_1: Exam = {
  slug: "p2-2024-1",
  title: "P2",
  semester: "2024.1",
  details: "Cálculo 4, Segunda Prova",
  questions: [
    q(
      "Questão 1",
      r`Resolva o seguinte problema de valor inicial $$\begin{cases}y''+y=\delta\!\left(t-\frac\pi2\right)-\delta(t-3\pi)\\ y(0)=2\\ y'(0)=0\end{cases}$$`,
      [
        r`$\mathcal L\{\delta(t-c)\}=e^{-cs}$. Transformando: $s^2Y-2s+Y=e^{-\pi s/2}-e^{-3\pi s}$.`,
        r`$Y=\dfrac{2s}{s^2+1}+\dfrac{e^{-\pi s/2}}{s^2+1}-\dfrac{e^{-3\pi s}}{s^2+1}$.`,
        r`Voltando: $y=2\cos t+u_{\pi/2}(t)\sen\!\left(t-\frac\pi2\right)-u_{3\pi}(t)\sen(t-3\pi)$.`,
        r`Simplificando: $\sen(t-\frac\pi2)=-\cos t$ e $\sen(t-3\pi)=-\sen t$.`,
        r`$y=2\cos t-u_{\pi/2}(t)\cos t+u_{3\pi}(t)\sen t$. Ou seja: $2\cos t$ até $\frac\pi2$, $\cos t$ entre $\frac\pi2$ e $3\pi$, e $\cos t+\sen t$ depois.`,
      ],
      r`$y(t)=2\cos t-u_{\pi/2}(t)\cos t+u_{3\pi}(t)\sen t$.`,
    ),
    q(
      "Questão 2",
      r`Determine todos os valores de $\lambda\in\mathbb R$ (e todas as soluções correspondentes), para os quais existem soluções não-nulas do problema de valor de contorno: $$\begin{cases}2y''(x)-\lambda y'(x)+y=0\\ y(0)=0,\ y(\pi)=0\end{cases}$$`,
      [
        r`Equação característica: $2r^2-\lambda r+1=0$, com discriminante $\lambda^2-8$.`,
        r`**$\lambda^2>8$:** raízes reais distintas, $y=Ae^{r_1x}+Be^{r_2x}$. $y(0)=0\Rightarrow B=-A$; $y(\pi)=A(e^{r_1\pi}-e^{r_2\pi})=0\Rightarrow A=0$.`,
        r`**$\lambda^2=8$:** raiz dupla $r=\frac\lambda4$, $y=(A+Bx)e^{rx}$. $A=0$ e $B\pi e^{r\pi}=0\Rightarrow B=0$.`,
        r`**$\lambda^2<8$:** $r=\frac\lambda4\pm i\omega$ com $\omega=\dfrac{\sqrt{8-\lambda^2}}{4}$, e $y=e^{\lambda x/4}(A\cos\omega x+B\sen\omega x)$. $y(0)=0\Rightarrow A=0$; $y(\pi)=0\Rightarrow\sen\omega\pi=0\Rightarrow\omega=n\in\{1,2,\dots\}$.`,
        r`Mas $\omega\le\dfrac{\sqrt8}4\approx0{,}71<1$: nenhum inteiro positivo serve ($\omega=n$ pediria $\lambda^2=8-16n^2<0$).`,
      ],
      r`Não existe nenhum $\lambda\in\mathbb R$: para todo $\lambda$ a única solução é $y\equiv0$.`,
      {
        pitfalls: [r`Achar autovalores sem checar que $\omega=\frac{\sqrt{8-\lambda^2}}{4}$ nunca chega a $1$.`],
      },
    ),
    q(
      "Questão 3",
      r`Considere a função $f:\mathbb R\to\mathbb R$ definida por $$f(x)=\begin{cases}x, & \text{se } 0\le x\le1\\ -1, & \text{se } -1<x<0\end{cases}\qquad f(x+2)=f(x)$$ a) Esboce o gráfico de $f(x)$ no intervalo $(-3,3]$. b) Encontre a série de Fourier $SF[f](x)$.`,
      [
        r`**a)** Período $2$: em cada $(2k-1,2k)$ vale $-1$ e em $[2k,2k+1]$ é a reta $x-2k$. Em $(-3,3]$: $-1$ em $(-3,-2)$, $(-1,0)$ e $(1,2)$; rampas de $0$ a $1$ em $[-2,-1]$, $[0,1]$ e $[2,3]$. Há saltos em todos os inteiros.`,
        r`**b)** Com $L=1$: $a_0=\displaystyle\int_{-1}^1f=-1+\frac12=-\frac12$, então o termo constante é $-\frac14$.`,
        r`$a_n=\displaystyle\int_{-1}^0-\cos n\pi x\,dx+\int_0^1x\cos n\pi x\,dx=0+\frac{(-1)^n-1}{n^2\pi^2}$.`,
        r`$b_n=\displaystyle\int_{-1}^0-\sen n\pi x\,dx+\int_0^1x\sen n\pi x\,dx=\frac{1-(-1)^n}{n\pi}+\frac{(-1)^{n+1}}{n\pi}=\frac{1-2(-1)^n}{n\pi}$.`,
        r`$$SF[f](x)=-\frac14+\sum_{n=1}^\infty\left[\frac{(-1)^n-1}{n^2\pi^2}\cos n\pi x+\frac{1-2(-1)^n}{n\pi}\sen n\pi x\right].$$`,
        r`Conferência em $x=0$ (salto de $-1$ para $0$): $-\frac14-\frac2{\pi^2}\cdot\frac{\pi^2}8=-\frac12$, a média.`,
      ],
      r`$SF[f](x)=-\dfrac14+\displaystyle\sum_{n=1}^\infty\left[\frac{(-1)^n-1}{n^2\pi^2}\cos n\pi x+\frac{1-2(-1)^n}{n\pi}\sen n\pi x\right]$ ($a_n=-\frac{2}{n^2\pi^2}$ e $b_n=\frac3{n\pi}$ para $n$ ímpar; $a_n=0$ e $b_n=-\frac1{n\pi}$ para $n$ par).`,
    ),
    q(
      "Questão 4",
      r`Para encontrar uma solução da equação do calor não homogênea $$(I)\begin{cases}u_{xx}=u_t+2, & 0<x<2,\ t>0\\ u(0,t)=3,\ u(3,t)=0\\ u(x,0)=2x-x^2, & 0<x<3,\end{cases}$$ é necessário considerar a solução $u(x,t)=v(x)+w(x,t)$ em que $v$ e $w$ são soluções dos problemas $(II)$ e $(III)$ abaixo, respectivamente: $$(II)\begin{cases}-v_{xx}=2, & 0<x<3\\ v(0)=3,\ v(3)=0,\end{cases}\qquad(III)\begin{cases}w_{xx}=w_t, & 0<x<3,\ t>0\\ w(0,t)=0,\ w(3,t)=0,\\ w(x,0)=2x-x^2-v(x), & 0<x<3.\end{cases}$$ A partir disso encontre uma solução $u(x,t)$ de $(I)$.`,
      [
        r`Observação: o enunciado traz $0<x<2$ na primeira linha, mas todo o resto usa o intervalo $(0,3)$. E a decomposição dada ($-v''=2$ com $w_t=w_{xx}$) corresponde a $u_t=u_{xx}+2$. Seguimos os problemas $(II)$ e $(III)$, como a questão pede.`,
        r`**$(II)$:** $v''=-2\Rightarrow v=-x^2+Cx+D$. $v(0)=3\Rightarrow D=3$; $v(3)=-9+3C+3=0\Rightarrow C=2$. Então $v=-x^2+2x+3$.`,
        r`**$(III)$:** $w(x,0)=2x-x^2-(-x^2+2x+3)=-3$, constante.`,
        r`Separando com $w(0,t)=w(3,t)=0$: $w=\displaystyle\sum b_ne^{-n^2\pi^2t/9}\sen\frac{n\pi x}3$, com $b_n=\dfrac23\displaystyle\int_0^3(-3)\sen\frac{n\pi x}3dx=-\frac{6(1-(-1)^n)}{n\pi}$.`,
        r`Só os ímpares ficam: $b_n=-\dfrac{12}{n\pi}$.`,
        r`$u=v+w=-x^2+2x+3-\dfrac{12}\pi\displaystyle\sum_{n\text{ ímpar}}\frac1ne^{-n^2\pi^2t/9}\sen\frac{n\pi x}3$.`,
      ],
      r`$u(x,t)=-x^2+2x+3-\dfrac{12}{\pi}\displaystyle\sum_{k=1}^\infty\frac{1}{2k-1}e^{-(2k-1)^2\pi^2t/9}\sen\frac{(2k-1)\pi x}{3}$.`,
    ),
  ],
};
