import type { Exam, ExamQuestion } from "./types";

/**
 * Provas finais de Cálculo IV da UFRJ (2024.1 a 2026.1): a matéria inteira,
 * de séries a EDPs. Os enunciados são os das provas; as resoluções são nossas.
 * Ainda sem os PDFs oficiais.
 */
const r = String.raw;

const q = (
  label: string,
  statement: string,
  steps: string[],
  answer: string,
  extra: Partial<ExamQuestion> = {},
): ExamQuestion => ({ label, statement, steps, answer, ...extra });

export const c4_pf_2026_1: Exam = {
  slug: "pf-2026-1",
  title: "PF",
  semester: "2026.1",
  details: "Cálculo 4, Prova Final",
  questions: [
    q(
      "Questão 1",
      r`Verifique se as séries numéricas abaixo convergem ou divergem. Justifique cuidadosamente sua resposta, indicando o critério de convergência utilizado. 1. $\displaystyle\sum_{n=1}^{\infty}\frac{2+\operatorname{sen}(n)}{5n2^n+n^3}$ 2. $\displaystyle\sum_{n=1}^{\infty}\frac{3^nn!}{(n+2)!-(n+1)!}$`,
      [
        r`**1.** Como $-1\le\sen n\le1$, o numerador fica entre $1$ e $3$: os termos são positivos e $\dfrac{2+\sen n}{5n2^n+n^3}\le\dfrac{3}{5n2^n}\le\dfrac35\left(\dfrac12\right)^n$.`,
        r`$\sum\frac35(\frac12)^n$ é geométrica de razão $\frac12$: converge. Pelo **critério da comparação**, a série converge.`,
        r`**2.** Simplifique o denominador: $(n+2)!-(n+1)!=(n+1)!\,[(n+2)-1]=(n+1)!\,(n+1)$.`,
        r`O termo fica $\dfrac{3^nn!}{(n+1)!\,(n+1)}=\dfrac{3^n}{(n+1)^2}$, que tende a $\infty$.`,
        r`Pelo **teste do termo geral** (o termo não vai a zero), a série diverge.`,
      ],
      r`1. Converge, por comparação com a geométrica $\frac35(\frac12)^n$. 2. Diverge: o termo é $\frac{3^n}{(n+1)^2}\to\infty$.`,
      { pitfalls: [r`No item 2, partir para a razão sem simplificar o fatorial do denominador.`] },
    ),
    q(
      "Questão 2",
      r`Considere a equação diferencial: $$(1-x^2)y''-xy'+4y=0$$ (a) Mostre que $x=0$ é ponto ordinário da equação. (b) Determine a cota inferior para o raio de convergência da solução da equação. (c) Encontre a relação de recorrência da solução em séries em torno deste ponto.`,
      [
        r`**(a)** Forma padrão: $P=-\dfrac{x}{1-x^2}$ e $Q=\dfrac{4}{1-x^2}$. Em $x=0$ o denominador vale $1$: $P$ e $Q$ são analíticos, ponto **ordinário**.`,
        r`**(b)** Os singulares são $x=\pm1$, a distância $1$ de $0$. Então $R\ge1$.`,
        r`**(c)** Com $y=\sum a_nx^n$: $y''\to(n+2)(n+1)a_{n+2}$, $-x^2y''\to-n(n-1)a_n$, $-xy'\to-na_n$, $4y\to4a_n$.`,
        r`$(n+2)(n+1)a_{n+2}+(4-n^2)a_n=0$. Como $n^2-4=(n-2)(n+2)$: $$a_{n+2}=\frac{n-2}{n+1}\,a_n,\quad n\ge0.$$`,
        r`Curiosidade: $a_2=-2a_0$ e $a_4=0$, então a solução par é o polinômio $a_0(1-2x^2)$ (Chebyshev de grau 2).`,
      ],
      r`(a) $1-x^2\neq0$ em $x=0$. (b) $R\ge1$. (c) $a_{n+2}=\dfrac{n-2}{n+1}a_n$.`,
    ),
    q(
      "Questão 3",
      r`Considere a função $f:[-\pi,\pi]\to\mathbb R$ definida por $$f(x)=|x|,$$ e considere sua extensão periódica de período $2\pi$. 1. Determine os coeficientes de Fourier da função e escreva explicitamente a expressão da série de Fourier. 2. Utilize a série obtida para calcular a soma da série numérica $\displaystyle\sum_{k=1}^{\infty}\frac{1}{(2k-1)^2}$.`,
      [
        r`**1.** $|x|$ é par: $b_n=0$. $a_0=\dfrac2\pi\displaystyle\int_0^\pi x\,dx=\pi$.`,
        r`$a_n=\dfrac2\pi\displaystyle\int_0^\pi x\cos nx\,dx=\dfrac2\pi\cdot\dfrac{(-1)^n-1}{n^2}$: vale $-\dfrac{4}{\pi n^2}$ para $n$ ímpar e $0$ para $n$ par.`,
        r`$$|x|=\frac\pi2-\frac4\pi\sum_{k=1}^{\infty}\frac{\cos(2k-1)x}{(2k-1)^2},\quad-\pi\le x\le\pi.$$`,
        r`**2.** A extensão é contínua, então a série vale $f$ em todo ponto. Em $x=0$: $0=\dfrac\pi2-\dfrac4\pi\displaystyle\sum\frac1{(2k-1)^2}$.`,
        r`$\displaystyle\sum_{k=1}^\infty\frac1{(2k-1)^2}=\frac\pi2\cdot\frac\pi4=\frac{\pi^2}8$.`,
      ],
      r`1. $a_0=\pi$, $a_n=-\frac4{\pi n^2}$ ($n$ ímpar), $a_n=0$ ($n$ par), $b_n=0$: $|x|=\frac\pi2-\frac4\pi\sum\frac{\cos(2k-1)x}{(2k-1)^2}$. 2. $\frac{\pi^2}{8}$.`,
    ),
    q(
      "Questão 4",
      r`A função $u(x,y)$ satisfaz a equação de Laplace em um domínio retangular $R=\{(x,y)\in\mathbb R^2\mid0\le x\le\pi,0\le y\le\pi\}$: $$u_{xx}+u_{yy}=0,$$ sujeita às seguintes condições de contorno: $$u(x,0)=0,\quad u(x,\pi)=0,$$ $$u(0,y)=0,\quad u(\pi,y)=\frac12\operatorname{sen}(3y)+\frac12\operatorname{sen}(y).$$ Utilizando o método de separação de variáveis e justificando todas as etapas, encontre a solução $u(x,y)$ para este problema.`,
      [
        r`Com $u=X(x)Y(y)$: $X''Y+XY''=0$, logo $\dfrac{X''}X=-\dfrac{Y''}Y=\lambda$.`,
        r`As condições homogêneas estão em $y$: $Y''+\lambda Y=0$, $Y(0)=Y(\pi)=0$. Autovalores $\lambda=n^2$, $Y_n=\sen ny$.`,
        r`Em $x$: $X''-n^2X=0$ com $X(0)=0$ (de $u(0,y)=0$), então $X_n=\senh nx$.`,
        r`$u=\displaystyle\sum_{n\ge1}c_n\senh(nx)\sen(ny)$. Em $x=\pi$: $\sum c_n\senh(n\pi)\sen ny=\frac12\sen3y+\frac12\sen y$.`,
        r`Comparando: $c_1\senh\pi=\frac12$ e $c_3\senh3\pi=\frac12$; os outros são $0$.`,
      ],
      r`$u(x,y)=\dfrac{\senh x}{2\senh\pi}\sen y+\dfrac{\senh3x}{2\senh3\pi}\sen3y$.`,
      { pitfalls: [r`Usar $\cosh nx$: com $u(0,y)=0$ só o $\senh$ zera em $x=0$.`] },
    ),
  ],
};

export const c4_pf_2025_2: Exam = {
  slug: "pf-2025-2",
  title: "PF",
  semester: "2025.2",
  details: "Cálculo 4, Prova Final",
  questions: [
    q(
      "Questão 1",
      r`Considere a função $f(x)$ definida pela série de potências $$f(x)=\sum_{n=1}^{\infty}\frac{(n!)^2}{4^n(2n)!}x^{2n+1}$$ 1. Calcule o raio de convergência da série que define $f(x)$. 2. Calcule $f^{(5)}(0)$ e $f^{(6)}(0)$.`,
      [
        r`**1.** Razão: $\dfrac{((n+1)!)^2}{4^{n+1}(2n+2)!}\cdot\dfrac{4^n(2n)!}{(n!)^2}|x|^2=\dfrac{(n+1)^2}{4(2n+2)(2n+1)}|x|^2\to\dfrac{|x|^2}{16}$.`,
        r`Converge para $\frac{|x|^2}{16}<1$, isto é, $|x|<4$. Raio $R=4$.`,
        r`**2.** $f^{(k)}(0)=k!\cdot(\text{coeficiente de }x^k)$. Para $x^5$: $2n+1=5$, $n=2$, coeficiente $\dfrac{(2!)^2}{16\cdot4!}=\dfrac4{384}=\dfrac1{96}$.`,
        r`$f^{(5)}(0)=\dfrac{120}{96}=\dfrac54$.`,
        r`Só aparecem potências ímpares: o coeficiente de $x^6$ é $0$, então $f^{(6)}(0)=0$.`,
      ],
      r`1. $R=4$. 2. $f^{(5)}(0)=\frac54$ e $f^{(6)}(0)=0$.`,
    ),
    q(
      "Questão 2",
      r`Dada a função $$f(x)=\begin{cases}x, & 0\le x<1,\\ 1, & 1\le x<2.\end{cases}$$ 1. Encontre a série de Fourier em senos de período $4$ de $f$. 2. Esboce o gráfico da função para a qual a série converge no intervalo $[-6,6]$.`,
      [
        r`**1.** Período $4$ significa $L=2$: $b_n=\dfrac22\displaystyle\int_0^2f(x)\sen\frac{n\pi x}2dx$. Escreva $k=\frac{n\pi}2$.`,
        r`$\displaystyle\int_0^1x\sen kx\,dx=-\frac{\cos k}{k}+\frac{\sen k}{k^2}$ e $\displaystyle\int_1^2\sen kx\,dx=\frac{\cos k-\cos2k}{k}$.`,
        r`Somando: $b_n=\dfrac{\sen k}{k^2}-\dfrac{\cos2k}{k}=\dfrac{4\sen(n\pi/2)}{n^2\pi^2}+\dfrac{2(-1)^{n+1}}{n\pi}$.`,
        r`$$S(x)=\sum_{n=1}^\infty\left[\frac{4\sen(n\pi/2)}{n^2\pi^2}+\frac{2(-1)^{n+1}}{n\pi}\right]\sen\frac{n\pi x}{2}.$$`,
        r`**2.** A série converge para a extensão **ímpar** de $f$ com período $4$: $x$ em $(-1,1)$, $1$ em $[1,2)$, $-1$ em $(-2,-1]$.`,
        r`Em $x=\pm2$ há salto de $1$ para $-1$: a série vale $0$. Em $x=\pm1$ não há salto. Em $[-6,6]$ esse desenho se repete centrado em $x=-4$, $0$ e $4$, com valor $0$ em $x=\pm2$ e $\pm6$.`,
      ],
      r`1. $b_n=\frac{4\sen(n\pi/2)}{n^2\pi^2}+\frac{2(-1)^{n+1}}{n\pi}$ e $S(x)=\sum b_n\sen\frac{n\pi x}2$. 2. Extensão ímpar de período $4$: $x$ em $|x|<1$, $\pm1$ em $1\le|x|<2$, e $0$ nos saltos $x=\pm2,\pm6$.`,
    ),
    q(
      "Questão 3",
      r`Considere um sistema massa-mola com amortecimento, inicialmente em repouso, modelado pela equação diferencial abaixo. No instante $t=\pi$, o sistema recebe uma força impulsiva unitária, representada pela função delta de Dirac $\delta(t-\pi)$. Resolva o seguinte problema de valor inicial usando a transformada de Laplace: $$\begin{cases}y''+2y'+2y=\pi\delta(t-\pi),\\ y(0)=0,\\ y'(0)=0.\end{cases}$$`,
      [
        r`$\mathcal L\{\delta(t-\pi)\}=e^{-\pi s}$. Com condições nulas: $(s^2+2s+2)Y=\pi e^{-\pi s}$.`,
        r`Completando quadrado: $Y=\pi e^{-\pi s}\dfrac{1}{(s+1)^2+1}$, e $\dfrac1{(s+1)^2+1}\to e^{-t}\sen t$.`,
        r`Com o deslocamento: $y=\pi\,u_\pi(t)\,e^{-(t-\pi)}\sen(t-\pi)$.`,
        r`Como $\sen(t-\pi)=-\sen t$: $y=-\pi\,u_\pi(t)\,e^{-(t-\pi)}\sen t$. Antes de $t=\pi$ a massa fica parada.`,
      ],
      r`$y(t)=\pi\,u_\pi(t)\,e^{-(t-\pi)}\sen(t-\pi)=-\pi\,u_\pi(t)\,e^{\pi-t}\sen t$.`,
    ),
    q(
      "Questão 4",
      r`Usando o método de separação de variáveis e justificando todas as etapas, determine a solução do problema: $$\begin{cases}u_{xx}=u_{tt}, & 0<x<2,\ t>0,\\ u(0,t)=0,\ u(2,t)=0, & t\ge0,\\ u(x,0)=0,\ u_t(x,0)=\operatorname{sen}(\pi x)+\operatorname{sen}(3\pi x), & 0\le x\le2.\end{cases}$$`,
      [
        r`Com $u=X(x)T(t)$: $\dfrac{X''}X=\dfrac{T''}T=-\lambda$, com $X(0)=X(2)=0$: $X_n=\sen\dfrac{n\pi x}2$, $\lambda_n=\left(\dfrac{n\pi}2\right)^2$.`,
        r`$T_n=A_n\cos\dfrac{n\pi t}2+B_n\sen\dfrac{n\pi t}2$. Como $u(x,0)=0$, $A_n=0$.`,
        r`$u_t(x,0)=\displaystyle\sum B_n\frac{n\pi}2\sen\frac{n\pi x}2=\sen\pi x+\sen3\pi x$.`,
        r`$\sen\pi x$ é o modo $n=2$: $B_2\pi=1$, $B_2=\frac1\pi$. $\sen3\pi x$ é o modo $n=6$: $3\pi B_6=1$, $B_6=\frac1{3\pi}$.`,
      ],
      r`$u(x,t)=\dfrac1\pi\sen(\pi t)\sen(\pi x)+\dfrac1{3\pi}\sen(3\pi t)\sen(3\pi x)$.`,
      { pitfalls: [r`Esquecer de dividir pela frequência: a velocidade inicial dá $B_n\cdot\frac{n\pi}2$, não $B_n$.`] },
    ),
  ],
};

export const c4_pf_2025_1: Exam = {
  slug: "pf-2025-1",
  title: "PF",
  semester: "2025.1",
  details: "Cálculo 4, Prova Final",
  questions: [
    q(
      "Questão 1",
      r`Diga se as séries abaixo convergem (condicionalmente ou absolutamente) ou divergem: 1. $\displaystyle\sum_{n=1}^{\infty}\left(\sqrt{1+n^{3/2}}-n^{3/4}\right)$ 2. $\displaystyle\sum_{n=1}^{\infty}\frac{1}{n\left(1+\ln(n)^2\right)}$ 3. $\displaystyle\sum_{n=1}^{\infty}\sin^2\!\left(\frac{1}{\sqrt[3]{n^2}}\right)$`,
      [
        r`**1.** Racionalize: $\sqrt{1+n^{3/2}}-n^{3/4}=\dfrac{1}{\sqrt{1+n^{3/2}}+n^{3/4}}\sim\dfrac{1}{2n^{3/4}}$.`,
        r`Comparação no limite com $\frac1{n^{3/4}}$ ($p=\frac34\le1$): **diverge**.`,
        r`**2.** Teste da integral: $\displaystyle\int_1^\infty\frac{dx}{x(1+\ln^2x)}=\big[\arctan(\ln x)\big]_1^\infty=\frac\pi2$, finita.`,
        r`Termos positivos e integral finita: **converge** (absolutamente).`,
        r`**3.** Para $u\to0$, $\sen u\sim u$, então $\sen^2\!\left(n^{-2/3}\right)\sim n^{-4/3}$.`,
        r`$p=\frac43>1$: pela comparação no limite, **converge** (absolutamente, termos positivos).`,
      ],
      r`1. Diverge (se comporta como $\frac1{2n^{3/4}}$). 2. Converge absolutamente (integral dá $\frac\pi2$). 3. Converge absolutamente (se comporta como $\frac1{n^{4/3}}$).`,
    ),
    q(
      "Questão 2",
      r`Considere a série $f(x)=\displaystyle\sum_{n=1}^{\infty}a_n(x+1)^n$ da função $$f(x)=x^{11}+5x^6-x^5+\cos(2\pi x)$$ 1. Determine os coeficientes $a_0$, $a_1$ e $a_3$. 2. Determine os coeficientes $a_n$ do resto $R_{10}=\displaystyle\sum_{n=11}^{\infty}a_n(x+1)^n$. 3. Determine o raio de convergência da série.`,
      [
        r`É a série de Taylor em torno de $x=-1$ (a soma deve começar em $n=0$, já que a questão pede $a_0$). Faça $t=x+1$, ou seja, $x=t-1$.`,
        r`Note que $\cos(2\pi x)=\cos(2\pi t-2\pi)=\cos(2\pi t)$, que só tem potências pares de $t$.`,
        r`**1.** $a_0=f(-1)=-1+5+1+1=6$.`,
        r`$a_1$: coeficiente de $t$ em $(t-1)^{11}+5(t-1)^6-(t-1)^5$: $11-30-5=-24$ (o cosseno não tem termo em $t$).`,
        r`$a_3$: $\binom{11}{3}(-1)^8+5\binom63(-1)^3-\binom53(-1)^2=165-100-10=55$ (o cosseno não tem $t^3$).`,
        r`**2.** Para $n\ge11$, os polinômios só contribuem com $t^{11}$ (vindo de $x^{11}$, coeficiente $1$). O cosseno contribui com $\dfrac{(-1)^k(2\pi)^{2k}}{(2k)!}t^{2k}$.`,
        r`Então $a_{11}=1$, $a_n=0$ para $n$ ímpar $\ge13$, e $a_{2k}=\dfrac{(-1)^k(2\pi)^{2k}}{(2k)!}$ para $2k\ge12$.`,
        r`**3.** Polinômio mais cosseno: a série converge em toda a reta. $R=\infty$.`,
      ],
      r`1. $a_0=6$, $a_1=-24$, $a_3=55$. 2. $a_{11}=1$; $a_{2k}=\frac{(-1)^k(2\pi)^{2k}}{(2k)!}$ para $2k\ge12$; $a_n=0$ para $n$ ímpar $\ge13$. 3. $R=\infty$.`,
      { hint: r`Troque $x$ por $t-1$ e expanda; o cosseno vira $\cos(2\pi t)$.` },
    ),
    q(
      "Questão 3",
      r`Resolva o seguinte problema de valor inicial $$\begin{cases}y''(t)-4y'(t)+4y(t)=(h*g)(t)\\ y(0)=0,\ y'(0)=1\end{cases}$$ Onde $h(t)=e^{-2t}$ e $g(t)=u_1(t)$.`,
      [
        r`Convolução vira produto: $\mathcal L\{h*g\}=\dfrac{1}{s+2}\cdot\dfrac{e^{-s}}{s}$.`,
        r`Lado esquerdo: $s^2Y-1-4sY+4Y=(s-2)^2Y-1$. Logo $Y=\dfrac{1}{(s-2)^2}+e^{-s}K(s)$, com $K(s)=\dfrac{1}{s(s+2)(s-2)^2}$.`,
        r`Frações parciais: $K=\dfrac As+\dfrac B{s+2}+\dfrac C{s-2}+\dfrac D{(s-2)^2}$, com $A=\frac18$, $B=-\frac1{32}$, $D=\frac18$ e $C=-A-B=-\frac3{32}$.`,
        r`$k(t)=\dfrac18-\dfrac{e^{-2t}}{32}-\dfrac{3e^{2t}}{32}+\dfrac{te^{2t}}8$.`,
        r`$y=te^{2t}+u_1(t)\,k(t-1)$.`,
      ],
      r`$y(t)=te^{2t}+u_1(t)\left[\dfrac18-\dfrac{e^{-2(t-1)}}{32}-\dfrac{3e^{2(t-1)}}{32}+\dfrac{(t-1)e^{2(t-1)}}{8}\right]$.`,
    ),
    q(
      "Questão 4",
      r`Usando o método de separação de variáveis, resolva a seguinte EDP: $$\begin{cases}\dfrac{\partial^2u}{\partial x^2}=\dfrac{\partial u}{\partial t}\\ \dfrac{\partial u}{\partial x}(0,t)=\dfrac{\partial u}{\partial x}(4,t)=0, & t>0\\ u(x,0)=x-2, & 0<x<4\end{cases}$$`,
      [
        r`Com $u=XT$: $X''+\lambda X=0$, $X'(0)=X'(4)=0$. Autovalores $\lambda_n=\left(\frac{n\pi}4\right)^2$, $n\ge0$, com $X_n=\cos\frac{n\pi x}4$ (inclui a constante).`,
        r`$T_n=e^{-n^2\pi^2t/16}$, então $u=\dfrac{a_0}2+\displaystyle\sum_{n\ge1}a_ne^{-n^2\pi^2t/16}\cos\frac{n\pi x}4$.`,
        r`$a_0=\dfrac24\displaystyle\int_0^4(x-2)dx=0$.`,
        r`$a_n=\dfrac24\displaystyle\int_0^4(x-2)\cos\frac{n\pi x}4dx=\frac12\cdot\frac{16}{n^2\pi^2}\big((-1)^n-1\big)$: vale $-\dfrac{16}{n^2\pi^2}$ para $n$ ímpar e $0$ para $n$ par.`,
        r`Conferência em $t=0$, $x=0$: $-\frac{16}{\pi^2}\cdot\frac{\pi^2}8=-2$.`,
      ],
      r`$u(x,t)=-\dfrac{16}{\pi^2}\displaystyle\sum_{k=1}^\infty\frac{1}{(2k-1)^2}e^{-(2k-1)^2\pi^2t/16}\cos\frac{(2k-1)\pi x}{4}$.`,
      { pitfalls: [r`Com condição na derivada (extremos isolados) a série é de **cossenos**, não de senos.`] },
    ),
  ],
};

export const c4_pf_2024_2: Exam = {
  slug: "pf-2024-2",
  title: "PF",
  semester: "2024.2",
  details: "Cálculo 4, Prova Final",
  questions: [
    q(
      "Questão 1",
      r`Considere a função $$f(x)=\sum_{n=0}^{\infty}\frac{3}{n+2}x^n$$ 1. Encontre o raio de convergência e o intervalo de convergência da série de potencias que define $f(x)$. 2. Encontre $f^{(6)}(0)$ (a derivada de ordem $6$ da função $f$ em $x=0$).`,
      [
        r`**1.** Razão: $\dfrac{n+2}{n+3}|x|\to|x|$. Raio $R=1$.`,
        r`Em $x=1$: $\sum\frac{3}{n+2}$ se comporta como a harmônica, diverge.`,
        r`Em $x=-1$: $\sum\frac{3(-1)^n}{n+2}$ é alternada com termos decrescentes a $0$: converge (Leibniz).`,
        r`Intervalo $[-1,1)$.`,
        r`**2.** $f^{(6)}(0)=6!\cdot a_6=720\cdot\dfrac38=270$.`,
      ],
      r`1. $R=1$ e intervalo $[-1,1)$. 2. $f^{(6)}(0)=270$.`,
    ),
    q(
      "Questão 2b",
      r`Considere a seguinte EDO, $$x^2y''+xy'+(x^2-4)y=0$$ 1. Determine as raízes da equação inicial da EDO.`,
      [
        r`(A equação pedida é a **indicial**.) Forma padrão: $P=\frac1x$ e $Q=\frac{x^2-4}{x^2}$, com $xP=1$ e $x^2Q=x^2-4$ analíticos: $x=0$ é singular regular.`,
        r`$p_0=1$ e $q_0=-4$: $r(r-1)+r-4=r^2-4=0$.`,
      ],
      r`$r^2-4=0$, raízes $r=2$ e $r=-2$.`,
    ),
    q(
      "Questão 3",
      r`Utilizando a transformada de Laplace, resolva o seguinte problema de valor inicial: $$\begin{cases}2y''-12y'+18y=2e^{3t}\\ y(0)=y_0\ \text{e}\ y'(0)=y_1\end{cases}$$`,
      [
        r`Dividindo por $2$: $y''-6y'+9y=e^{3t}$.`,
        r`Transformando: $s^2Y-sy_0-y_1-6(sY-y_0)+9Y=\dfrac1{s-3}$, ou seja, $(s-3)^2Y=y_0s+y_1-6y_0+\dfrac1{s-3}$.`,
        r`Escreva $y_0s+y_1-6y_0=y_0(s-3)+(y_1-3y_0)$. Então $Y=\dfrac{y_0}{s-3}+\dfrac{y_1-3y_0}{(s-3)^2}+\dfrac1{(s-3)^3}$.`,
        r`Voltando: $\frac1{(s-3)^k}\to\frac{t^{k-1}}{(k-1)!}e^{3t}$.`,
      ],
      r`$y(t)=e^{3t}\left[y_0+(y_1-3y_0)\,t+\dfrac{t^2}{2}\right]$.`,
    ),
  ],
};

export const c4_pf_2024_1: Exam = {
  slug: "pf-2024-1",
  title: "PF",
  semester: "2024.1",
  details: "Cálculo 4, Prova Final",
  questions: [
    q(
      "Questão 1",
      r`Considere a Equação Diferencial Ordinária abaixo: $$x^2y''+\frac32xy'-2xy=0$$ a) Classifique cada número real como Ponto Ordinário, Ponto Singular Regular e Ponto Singular Irregular. b) Encontre as raízes da Equação Indicial para $x>0$.`,
      [
        r`**a)** O coeficiente de $y''$ é $x^2$, que só zera em $x=0$. Todo $x\neq0$ é **ponto ordinário**.`,
        r`Em $x=0$: $P=\dfrac{3}{2x}$ e $Q=-\dfrac2x$; $xP=\dfrac32$ e $x^2Q=-2x$ são analíticos: **singular regular**. Não há singular irregular.`,
        r`**b)** $p_0=\frac32$, $q_0=0$: $r(r-1)+\frac32r=r^2+\frac12r=0$.`,
      ],
      r`a) $x=0$ é singular regular; todos os outros reais são ordinários; nenhum é singular irregular. b) $r^2+\frac r2=0$, raízes $r=0$ e $r=-\frac12$.`,
    ),
    q(
      "Questão 2",
      r`Considere a função $f:\mathbb R-\{-2,2\}\to\mathbb R$ definida por $$f(x)=\frac{3x}{x^2-4}$$ Encontre a Série de Taylor de $f(x)$ em torno de $x=0$ e seu intervalo de convergência.`,
      [
        r`$f(x)=-\dfrac{3x}{4}\cdot\dfrac{1}{1-\frac{x^2}4}$.`,
        r`Geométrica: $\dfrac1{1-x^2/4}=\displaystyle\sum_{n\ge0}\frac{x^{2n}}{4^n}$ para $|x|<2$.`,
        r`$f(x)=-\displaystyle\sum_{n=0}^\infty\frac{3x^{2n+1}}{4^{n+1}}=-\frac34x-\frac3{16}x^3-\frac3{64}x^5-\cdots$`,
        r`Nos extremos $x=\pm2$, o módulo do termo é $\dfrac{3\cdot2^{2n+1}}{4^{n+1}}=\dfrac32$, que não vai a zero: diverge. Intervalo $(-2,2)$.`,
      ],
      r`$f(x)=-\displaystyle\sum_{n=0}^\infty\frac{3}{4^{n+1}}x^{2n+1}$, com intervalo de convergência $(-2,2)$.`,
    ),
    q(
      "Questão 3",
      r`Determine todos os valores de $\lambda$ (se existirem!) para os quais o seguinte problema de EDO com condições de contorno tem ao menos uma solução diferente de zero. $$\begin{cases}y''(x)+2y'(x)=\lambda y(x)\\ y(0)=0,\ y(1)=0\end{cases}$$`,
      [
        r`$y''+2y'-\lambda y=0$, característica $r^2+2r-\lambda=0$, $r=-1\pm\sqrt{1+\lambda}$.`,
        r`**$1+\lambda>0$:** raízes reais distintas, e $y(0)=y(1)=0$ só admite a solução nula.`,
        r`**$1+\lambda=0$:** $y=(A+Bx)e^{-x}$; $A=0$ e $Be^{-1}=0$: nula.`,
        r`**$1+\lambda<0$:** $r=-1\pm i\omega$ com $\omega=\sqrt{-1-\lambda}$, e $y=e^{-x}(A\cos\omega x+B\sen\omega x)$. $y(0)=0\Rightarrow A=0$; $y(1)=0\Rightarrow\sen\omega=0\Rightarrow\omega=n\pi$.`,
        r`$-1-\lambda=n^2\pi^2\Rightarrow\lambda_n=-1-n^2\pi^2$, com $y_n=e^{-x}\sen(n\pi x)$.`,
      ],
      r`$\lambda_n=-1-n^2\pi^2$, $n=1,2,3,\dots$, com soluções $y_n=e^{-x}\sen(n\pi x)$.`,
    ),
    q(
      "Questão 4",
      r`Encontre uma solução $u(x,t)$ para a equação diferencial parcial com valores de contorno $$u_{xx}=2u_t,\qquad u(0,t)=u(2,t)=0,\qquad u(x,0)=f(x)$$ Em que $f(x)=\begin{cases}-3, & \text{se } 0<x\le1\\ 3, & \text{se } 1<x<2\end{cases}$`,
      [
        r`Com $u=XT$: $\dfrac{X''}X=\dfrac{2T'}T=-\lambda$, $X(0)=X(2)=0$. Então $X_n=\sen\frac{n\pi x}2$, $\lambda_n=\frac{n^2\pi^2}4$ e $T_n=e^{-\lambda_nt/2}=e^{-n^2\pi^2t/8}$.`,
        r`$b_n=\displaystyle\int_0^2f(x)\sen\frac{n\pi x}2dx=-3\int_0^1\sen\frac{n\pi x}{2}dx+3\int_1^2\sen\frac{n\pi x}{2}dx$.`,
        r`Integrando: $b_n=\dfrac{6}{n\pi}\left[2\cos\frac{n\pi}2-1-(-1)^n\right]$.`,
        r`Para $n$ ímpar, $b_n=0$. Para $n=2m$: $b_{2m}=\dfrac{6}{m\pi}\big((-1)^m-1\big)$, que vale $-\dfrac{12}{m\pi}$ se $m$ é ímpar e $0$ se $m$ é par.`,
        r`Com $n=2m$: $\sen\frac{n\pi x}2=\sen(m\pi x)$ e $\frac{n^2\pi^2}8=\frac{m^2\pi^2}2$.`,
        r`Conferência: em $(0,1)$, $-\frac{12}\pi\left(\sen\pi x+\frac{\sen3\pi x}3+\cdots\right)=-\frac{12}\pi\cdot\frac\pi4=-3$.`,
      ],
      r`$u(x,t)=-\dfrac{12}{\pi}\displaystyle\sum_{k=1}^\infty\frac{1}{2k-1}e^{-(2k-1)^2\pi^2t/2}\sen\big((2k-1)\pi x\big)$.`,
    ),
  ],
};
