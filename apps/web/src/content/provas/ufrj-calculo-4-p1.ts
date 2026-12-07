import type { Exam, ExamQuestion } from "./types";

/**
 * Primeiras provas de Cálculo IV da UFRJ (2024.2 a 2026.1): séries, séries de
 * potências, Frobenius e transformada de Laplace. Os enunciados são os das
 * provas; as resoluções são nossas. Ainda sem os PDFs oficiais.
 */
const r = String.raw;

const q = (
  label: string,
  statement: string,
  steps: string[],
  answer: string,
  extra: Partial<ExamQuestion> = {},
): ExamQuestion => ({ label, statement, steps, answer, ...extra });

export const c4_p1_2026_1: Exam = {
  slug: "p1-2026-1",
  title: "P1",
  semester: "2026.1",
  details: "Cálculo 4, Primeira Prova",
  questions: [
    q(
      "Questão 1",
      r`Determine a convergência ou divergência de cada uma das séries: a) $\displaystyle\sum_{n=1}^{\infty}\ln\!\left(\frac{3n^3+1}{n^3+1}\right)$ b) $\displaystyle\sum_{n=1}^{\infty}(-1)^n\frac{n^2}{n^3+1/2}$`,
      [
        r`**a)** Olhe primeiro o termo geral: $\dfrac{3n^3+1}{n^3+1}\to3$, então $\ln\!\left(\dfrac{3n^3+1}{n^3+1}\right)\to\ln3\neq0$.`,
        r`Pelo teste do termo geral (teste da divergência), se $a_n\not\to0$ a série diverge.`,
        r`**b)** Série alternada com $b_n=\dfrac{n^2}{n^3+1/2}$. Temos $b_n\to0$, pois o grau de baixo é maior.`,
        r`$b_n$ é decrescente: com $f(x)=\dfrac{x^2}{x^3+1/2}$, $f'(x)=\dfrac{2x(x^3+\frac12)-3x^4}{(x^3+\frac12)^2}=\dfrac{x(1-x^3)}{(x^3+\frac12)^2}<0$ para $x>1$.`,
        r`Pelo critério de Leibniz, a série converge.`,
        r`Em módulo, $b_n\sim\dfrac1n$: $\displaystyle\lim\frac{b_n}{1/n}=\lim\frac{n^3}{n^3+1/2}=1$. Como $\sum\frac1n$ diverge, $\sum b_n$ também diverge (comparação no limite).`,
        r`Converge, mas não absolutamente: é **condicionalmente convergente**.`,
      ],
      r`a) Diverge, pois o termo geral tende a $\ln3\neq0$. b) Converge condicionalmente (Leibniz converge; em módulo se comporta como $\sum\frac1n$).`,
      { hint: r`Em (a), veja para onde vai o termo geral. Em (b), Leibniz para a alternada e comparação com $\frac1n$ para o módulo.` },
    ),
    q(
      "Questão 2",
      r`a) Considere a função $f(x)=\dfrac{x^2-3}{x-2}$. Represente $f$ por uma série de potências centrada em $x=0$. b) Determine o intervalo de convergência da série de potências $\displaystyle\sum_{n=1}^{\infty}\frac{n^2}{2^{3n}}(x+2)^n$.`,
      [
        r`**a)** Divida os polinômios: $x^2-3=(x-2)(x+2)+1$, então $f(x)=x+2+\dfrac{1}{x-2}$.`,
        r`Escreva a fração como geométrica: $\dfrac1{x-2}=-\dfrac12\cdot\dfrac{1}{1-\frac x2}=-\displaystyle\sum_{n=0}^{\infty}\frac{x^n}{2^{n+1}}$, válido para $|x|<2$.`,
        r`Somando: $f(x)=x+2-\displaystyle\sum_{n=0}^{\infty}\frac{x^n}{2^{n+1}}=\frac32+\frac34x-\sum_{n=2}^{\infty}\frac{x^n}{2^{n+1}}$.`,
        r`Conferência: $f(0)=\dfrac{-3}{-2}=\dfrac32$, igual ao termo constante.`,
        r`**b)** Como $2^{3n}=8^n$, a série é $\displaystyle\sum n^2\left(\frac{x+2}{8}\right)^n$.`,
        r`Teste da razão: $\dfrac{(n+1)^2}{n^2}\cdot\dfrac{|x+2|}{8}\to\dfrac{|x+2|}{8}<1\iff|x+2|<8\iff-10<x<6$.`,
        r`Nas pontas, $\frac{x+2}{8}=\pm1$ e o termo vira $n^2(\pm1)^n$, que não tende a $0$: diverge em $x=-10$ e em $x=6$.`,
      ],
      r`a) $f(x)=\frac32+\frac34x-\displaystyle\sum_{n=2}^{\infty}\frac{x^n}{2^{n+1}}$, para $|x|<2$. b) Intervalo de convergência $(-10,\,6)$, raio $8$.`,
      { hint: r`Em (a), divida os polinômios antes de usar a geométrica. Em (b), $2^{3n}=8^n$.` },
    ),
    q(
      "Questão 3",
      r`A equação diferencial de Laguerre é $$xy''+(1-x)y'+6y=0$$ a) Mostre que $x=0$ é um ponto singular regular dessa equação. b) Determine a equação indicial, suas raízes e a relação de recorrência. c) Mostre que a solução em série de potências da equação é de fato um polinômio.`,
      [
        r`**a)** Dividindo por $x$: $y''+P(x)y'+Q(x)y=0$ com $P=\dfrac{1-x}{x}$ e $Q=\dfrac6x$. Os dois explodem em $x=0$, então é ponto singular.`,
        r`$xP(x)=1-x$ e $x^2Q(x)=6x$ são polinômios (analíticos em $0$): o ponto é **singular regular**.`,
        r`**b)** Com $p_0=xP\big|_{0}=1$ e $q_0=x^2Q\big|_{0}=0$, a equação indicial é $r(r-1)+p_0r+q_0=r^2=0$: raiz dupla $r=0$.`,
        r`Com $y=\sum a_nx^{n+r}$: $xy''+y'$ dá $\sum(n+r)^2a_nx^{n+r-1}$ e $-xy'+6y$ dá $\sum(6-n-r)a_nx^{n+r}$.`,
        r`Igualando a zero o coeficiente de $x^{n+r}$: $(n+r+1)^2a_{n+1}+(6-n-r)a_n=0$. Com $r=0$: $$a_{n+1}=\frac{n-6}{(n+1)^2}\,a_n.$$`,
        r`**c)** Em $n=6$ o fator $n-6$ zera: $a_7=0$, e daí $a_8=a_9=\dots=0$. A série para no grau $6$.`,
        r`Com $a_0=1$: $a_1=-6$, $a_2=\frac{15}{2}$, $a_3=-\frac{10}{3}$, $a_4=\frac58$, $a_5=-\frac1{20}$, $a_6=\frac1{720}$.`,
        r`$y=1-6x+\frac{15}2x^2-\frac{10}3x^3+\frac58x^4-\frac1{20}x^5+\frac1{720}x^6$, um polinômio (o de Laguerre $L_6$).`,
      ],
      r`a) $xP=1-x$ e $x^2Q=6x$ são analíticos. b) $r^2=0$, raiz dupla $r=0$; $a_{n+1}=\frac{n-6}{(n+1)^2}a_n$. c) $a_7=0$ zera todos os seguintes: $y=1-6x+\frac{15}2x^2-\frac{10}3x^3+\frac58x^4-\frac1{20}x^5+\frac1{720}x^6$.`,
      {
        hint: r`Na recorrência, procure um $n$ que zere o numerador: a partir dele todos os coeficientes somem.`,
        takeaway: r`Recorrência com fator $(n-k)$ no numerador $\Rightarrow$ a série vira polinômio de grau $k$.`,
      },
    ),
    q(
      "Questão 4",
      r`1. Expresse a função $$g(t)=\begin{cases}0, & t<\frac12\\ 1, & \frac12\le t<1\\ t, & t\ge1\end{cases}$$ em termos da função degrau unitário $u_c(t)$. (0,7 pontos) 2. Utilize a transformada de Laplace para determinar a solução do seguinte problema de valor inicial: $$\begin{cases}y''+4y=g(t)\\ y(0)=0,\quad y'(0)=0\end{cases}$$ (Dica: use que $\dfrac{1}{s(s^2+4)}=\dfrac14\dfrac1s-\dfrac14\dfrac{s}{s^2+4}$ e $\dfrac{1}{s^2(s^2+4)}=\dfrac14\dfrac1{s^2}-\dfrac14\dfrac{1}{s^2+4}$.) (1,8 pontos)`,
      [
        r`**1.** Em $t=\frac12$ a função sobe de $0$ para $1$: $u_{1/2}(t)$. Em $t=1$ ela passa de $1$ para $t$, um acréscimo de $t-1$: $(t-1)u_1(t)$.`,
        r`$g(t)=u_{1/2}(t)+(t-1)u_1(t)$. Conferindo para $t\ge1$: $1+(t-1)=t$.`,
        r`**2.** $\mathcal L\{u_c(t)\}=\dfrac{e^{-cs}}s$ e $\mathcal L\{(t-1)u_1(t)\}=\dfrac{e^{-s}}{s^2}$, então $G(s)=\dfrac{e^{-s/2}}{s}+\dfrac{e^{-s}}{s^2}$.`,
        r`Com condições iniciais nulas: $(s^2+4)Y=G$, logo $Y=e^{-s/2}\dfrac{1}{s(s^2+4)}+e^{-s}\dfrac{1}{s^2(s^2+4)}$.`,
        r`Pela dica: $\dfrac1{s(s^2+4)}\to\dfrac{1-\cos2t}{4}$ e $\dfrac1{s^2(s^2+4)}\to\dfrac t4-\dfrac{\sen2t}{8}$.`,
        r`O fator $e^{-cs}$ desloca: $\mathcal L^{-1}\{e^{-cs}H(s)\}=u_c(t)h(t-c)$.`,
        r`$y(t)=u_{1/2}(t)\,\dfrac{1-\cos(2t-1)}{4}+u_1(t)\left[\dfrac{t-1}{4}-\dfrac{\sen(2t-2)}{8}\right]$.`,
      ],
      r`1. $g(t)=u_{1/2}(t)+(t-1)u_1(t)$. 2. $y(t)=u_{1/2}(t)\frac{1-\cos(2t-1)}{4}+u_1(t)\left[\frac{t-1}{4}-\frac{\sen(2t-2)}{8}\right]$.`,
      {
        pitfalls: [
          r`Escrever $t\,u_1(t)$ no lugar de $(t-1)u_1(t)$: o degrau acrescenta só a diferença entre o pedaço novo e o anterior.`,
          r`Esquecer de deslocar o $t$ na volta: $e^{-cs}H(s)$ vira $h(t-c)$, não $h(t)$.`,
        ],
      },
    ),
  ],
};

export const c4_p1_2025_2: Exam = {
  slug: "p1-2025-2",
  title: "P1",
  semester: "2025.2",
  details: "Cálculo 4, Primeira Prova",
  questions: [
    q(
      "Questão 1",
      r`1. Estude a convergência, convergência absoluta ou divergência de $\displaystyle\sum_{n=1}^{\infty}\frac{3^n\sin4n}{4^n}$. 2. Determine o raio de convergência da série de potências $\displaystyle\sum_{k=1}^{\infty}\frac{(2k+1)!}{(2k)!}x^{2k}$. 3. A série $\displaystyle\sum_{k=1}^{\infty}\frac{(-1)^kk^2}{(2k+1)(k+3)}$ é convergente ou divergente? Justifique.`,
      [
        r`**1.** O seno troca de sinal sem padrão, então olhe o módulo: $\left|\dfrac{3^n\sen4n}{4^n}\right|\le\left(\dfrac34\right)^n$.`,
        r`$\sum(3/4)^n$ é geométrica de razão $<1$, converge. Por comparação a série dos módulos converge: **absolutamente convergente**.`,
        r`**2.** Simplifique: $\dfrac{(2k+1)!}{(2k)!}=2k+1$. A série é $\sum(2k+1)x^{2k}$.`,
        r`Razão: $\dfrac{2k+3}{2k+1}|x|^2\to|x|^2<1\iff|x|<1$. Raio $R=1$.`,
        r`**3.** O módulo do termo é $\dfrac{k^2}{2k^2+7k+3}\to\dfrac12\neq0$.`,
        r`O termo geral não vai a zero (fica oscilando perto de $\pm\frac12$): a série **diverge**. Leibniz nem se aplica.`,
      ],
      r`1. Absolutamente convergente (módulo $\le(3/4)^n$). 2. $R=1$. 3. Diverge: o termo geral não tende a $0$.`,
      {
        pitfalls: [r`No item 3, aplicar Leibniz sem checar se o termo vai a zero.`],
      },
    ),
    q(
      "Questão 2",
      r`Considere a função $$f(x)=\int_0^x\frac{\cos2t-1}{t}\,dt$$ 1. Expresse $f(x)$ como uma série de Taylor centrada em $x=0$. 2. Calcule $f^{(8)}(0)$, isto é, a derivada de oitava ordem de $f(x)$ calculada em $0$.`,
      [
        r`**1.** $\cos u=\displaystyle\sum_{n\ge0}\frac{(-1)^nu^{2n}}{(2n)!}$. Com $u=2t$ e tirando o termo $n=0$: $\cos2t-1=\displaystyle\sum_{n\ge1}\frac{(-1)^n4^nt^{2n}}{(2n)!}$.`,
        r`Dividindo por $t$: $\dfrac{\cos2t-1}{t}=\displaystyle\sum_{n\ge1}\frac{(-1)^n4^nt^{2n-1}}{(2n)!}$ (sem problema em $t=0$).`,
        r`Integrando termo a termo de $0$ a $x$: $$f(x)=\sum_{n=1}^{\infty}\frac{(-1)^n4^n}{2n\,(2n)!}x^{2n}=-x^2+\frac{x^4}{6}-\frac{2x^6}{135}+\frac{x^8}{1260}-\cdots$$ válida para todo $x$.`,
        r`**2.** O coeficiente de $x^8$ é $\dfrac{f^{(8)}(0)}{8!}$. Pela série ($n=4$): $\dfrac{4^4}{8\cdot8!}$.`,
        r`$f^{(8)}(0)=8!\cdot\dfrac{256}{8\cdot8!}=\dfrac{256}{8}=32$.`,
      ],
      r`1. $f(x)=\displaystyle\sum_{n=1}^{\infty}\frac{(-1)^n4^n}{2n\,(2n)!}x^{2n}$, para todo $x$. 2. $f^{(8)}(0)=32$.`,
      {
        takeaway: r`Derivada alta na origem: ache o coeficiente $a_k$ na série e use $f^{(k)}(0)=k!\,a_k$.`,
      },
    ),
    q(
      "Questão 3",
      r`Considere a equação diferencial ordinária: $$x^2y''-xy'+xy=0$$ 1. Demonstre que $x=0$ é um ponto singular regular dessa equação. 2. Determine a relação de recorrência entre os coeficientes $c_n$ da solução em série de potências em torno de $x=0$ associada à maior das duas raízes da equação indicial. 3. Calcule os quatro primeiros coeficientes desta série quando $c_0=1$.`,
      [
        r`**1.** Na forma padrão, $P=-\dfrac1x$ e $Q=\dfrac1x$: singulares em $0$. Mas $xP=-1$ e $x^2Q=x$ são analíticos, então é **singular regular**.`,
        r`**2.** $p_0=-1$, $q_0=0$: $r(r-1)-r=r^2-2r=0$, raízes $r=0$ e $r=2$. A maior é $r=2$.`,
        r`Com $y=\sum c_nx^{n+r}$: $x^2y''-xy'$ dá $\sum(n+r)(n+r-2)c_nx^{n+r}$ e $xy=\sum c_{n-1}x^{n+r}$.`,
        r`Coeficiente de $x^{n+r}$: $(n+r)(n+r-2)c_n+c_{n-1}=0$. Com $r=2$: $(n+2)n\,c_n=-c_{n-1}$, ou seja, $$c_n=-\frac{c_{n-1}}{n(n+2)},\quad n\ge1.$$`,
        r`**3.** $c_0=1$, $c_1=-\dfrac{1}{1\cdot3}=-\dfrac13$, $c_2=-\dfrac{c_1}{2\cdot4}=\dfrac1{24}$, $c_3=-\dfrac{c_2}{3\cdot5}=-\dfrac1{360}$.`,
        r`A solução é $y_1=x^2\left(1-\dfrac x3+\dfrac{x^2}{24}-\dfrac{x^3}{360}+\cdots\right)$.`,
      ],
      r`1. $xP=-1$ e $x^2Q=x$ são analíticos. 2. Raízes $0$ e $2$; com $r=2$, $c_n=-\frac{c_{n-1}}{n(n+2)}$. 3. $c_0=1$, $c_1=-\frac13$, $c_2=\frac1{24}$, $c_3=-\frac1{360}$.`,
    ),
    q(
      "Questão 4",
      r`Utilize a transformada de Laplace para determinar a solução do seguinte problema de valor inicial $$\begin{cases}y''+y=g(t)\\ y(0)=0,\ y'(0)=1\end{cases}$$ Onde $g$ é a função $g(t)=\begin{cases}0 & \text{se } 0\le t\le1\\ e^{t-1} & \text{se } 1\le t\end{cases}$`,
      [
        r`$g(t)=u_1(t)e^{t-1}$, que é $e^t$ deslocada de $1$. Logo $G(s)=\dfrac{e^{-s}}{s-1}$.`,
        r`Transformando: $s^2Y-s\cdot0-1+Y=G$, então $Y=\dfrac1{s^2+1}+e^{-s}\dfrac{1}{(s-1)(s^2+1)}$.`,
        r`Frações parciais: $\dfrac1{(s-1)(s^2+1)}=\dfrac A{s-1}+\dfrac{Bs+C}{s^2+1}$. Em $s=1$: $A=\frac12$. Comparando $s^2$: $B=-\frac12$. Constante: $A-C=1$, $C=-\frac12$.`,
        r`$\dfrac1{(s-1)(s^2+1)}=\dfrac12\left[\dfrac1{s-1}-\dfrac{s}{s^2+1}-\dfrac1{s^2+1}\right]\to h(t)=\dfrac{e^t-\cos t-\sen t}{2}$.`,
        r`Com o deslocamento: $y(t)=\sen t+u_1(t)\,\dfrac{e^{t-1}-\cos(t-1)-\sen(t-1)}{2}$.`,
      ],
      r`$y(t)=\sen t+u_1(t)\,\dfrac{e^{t-1}-\cos(t-1)-\sen(t-1)}{2}$.`,
    ),
  ],
};

export const c4_p1_2025_1: Exam = {
  slug: "p1-2025-1",
  title: "P1",
  semester: "2025.1",
  details: "Cálculo 4, Primeira Prova",
  questions: [
    q(
      "Questão 1",
      r`Diga se as séries abaixo convergem (condicionalmente ou absolutamente) ou divergem: 1. $\displaystyle\sum_{n=0}^{\infty}\frac{(-1)^n\sqrt[3]{n^4}}{\sqrt[4]{n^3+1}}$ 2. $\displaystyle\sum_{n=2}^{\infty}\frac{(-1)^n\ln n}{n^3}$ 3. $\displaystyle\sum_{n=0}^{\infty}\frac{(-1)^n}{\sqrt{n+1}}$`,
      [
        r`**1.** Módulo: $\dfrac{n^{4/3}}{(n^3+1)^{1/4}}\sim\dfrac{n^{4/3}}{n^{3/4}}=n^{7/12}\to\infty$. O termo não vai a zero: **diverge**.`,
        r`**2.** Módulo: $\dfrac{\ln n}{n^3}$. Compare com $\dfrac1{n^2}$: $\dfrac{\ln n/n^3}{1/n^2}=\dfrac{\ln n}{n}\to0$, e $\sum\frac1{n^2}$ converge.`,
        r`Pela comparação no limite (caso limite $0$), $\sum\frac{\ln n}{n^3}$ converge: **absolutamente convergente**.`,
        r`**3.** $b_n=\dfrac1{\sqrt{n+1}}$ é decrescente e tende a $0$: converge por Leibniz.`,
        r`Em módulo é $\sum\frac1{\sqrt{n+1}}$, série $p$ com $p=\frac12\le1$: diverge. Então é **condicionalmente convergente**.`,
      ],
      r`1. Diverge (termo geral $\to\infty$ em módulo). 2. Converge absolutamente. 3. Converge condicionalmente.`,
      { hint: r`Compare os expoentes: no item 1, $\frac43>\frac34$; no 2, o $\ln n$ perde para qualquer potência de $n$.` },
    ),
    q(
      "Questão 2",
      r`Considere a série de Maclaurin $f(x)=\displaystyle\sum_{n=0}^{\infty}a_nx^n$ da função $$f(x)=\int_0^x\arctan\!\left(\frac12r^2\right)dr$$ 1. Determine os coeficientes da série. 2. Determine o raio de convergência $R$ da série. 3. Calcule o valor de $f^{(7)}(0)$.`,
      [
        r`**1.** $\arctan u=\displaystyle\sum_{n\ge0}\frac{(-1)^nu^{2n+1}}{2n+1}$ para $|u|\le1$. Com $u=\frac{r^2}2$: $\arctan\frac{r^2}2=\displaystyle\sum_{n\ge0}\frac{(-1)^nr^{4n+2}}{2^{2n+1}(2n+1)}$.`,
        r`Integrando de $0$ a $x$: $$f(x)=\sum_{n=0}^{\infty}\frac{(-1)^n\,x^{4n+3}}{2^{2n+1}(2n+1)(4n+3)}=\frac{x^3}{6}-\frac{x^7}{168}+\frac{x^{11}}{1760}-\cdots$$`,
        r`Os coeficientes: $a_{4n+3}=\dfrac{(-1)^n}{2^{2n+1}(2n+1)(4n+3)}$ e $a_k=0$ quando $k$ não é da forma $4n+3$.`,
        r`**2.** A série do arco-tangente converge para $|u|<1$: $\left|\dfrac{x^2}2\right|<1\iff|x|<\sqrt2$. Integrar não muda o raio: $R=\sqrt2$.`,
        r`**3.** $7=4\cdot1+3$, então $n=1$: $a_7=-\dfrac1{8\cdot3\cdot7}=-\dfrac1{168}$.`,
        r`$f^{(7)}(0)=7!\,a_7=-\dfrac{5040}{168}=-30$.`,
      ],
      r`1. $a_{4n+3}=\frac{(-1)^n}{2^{2n+1}(2n+1)(4n+3)}$ e os demais são $0$. 2. $R=\sqrt2$. 3. $f^{(7)}(0)=-30$.`,
    ),
    q(
      "Questão 3",
      r`Considere a equação diferencial: $$(1-x)y''(x)-xy'(x)-y(x)=1$$ 1. Mostre que o ponto $x=0$ é um ponto ordinário da equação diferencial e dê um valor mínimo para o raio de convergência da solução em série de potência em torno de $x=0$. 2. Determine a relação de recorrência geral para $n\ge1$. 3. Determine os quatro primeiros termos da solução geral.`,
      [
        r`**1.** Na forma padrão, $P=-\dfrac{x}{1-x}$ e $Q=-\dfrac1{1-x}$, analíticos em $x=0$ (o denominador vale $1$ ali): ponto **ordinário**.`,
        r`O único ponto singular é $x=1$, a distância $1$ da origem. Então o raio de convergência é pelo menos $1$.`,
        r`**2.** Com $y=\sum a_nx^n$: $(1-x)y''=\sum[(n+2)(n+1)a_{n+2}-(n+1)n\,a_{n+1}]x^n$ e $-xy'-y=-\sum(n+1)a_nx^n$.`,
        r`Coeficiente de $x^n$: $(n+2)(n+1)a_{n+2}-(n+1)n\,a_{n+1}-(n+1)a_n$, que deve dar $1$ para $n=0$ e $0$ para $n\ge1$.`,
        r`$n=0$: $2a_2-a_0=1$, logo $a_2=\dfrac{1+a_0}2$. Para $n\ge1$, dividindo por $n+1$: $$a_{n+2}=\frac{n\,a_{n+1}+a_n}{n+2}.$$`,
        r`**3.** $n=1$: $a_3=\dfrac{a_2+a_1}{3}=\dfrac{1+a_0+2a_1}{6}$.`,
        r`$y=a_0+a_1x+\dfrac{1+a_0}2x^2+\dfrac{1+a_0+2a_1}6x^3+\cdots$`,
        r`Conferência: $y=-1$ é solução ($0-0+1=1$), e de fato $a_0=-1$, $a_1=0$ zera todos os outros coeficientes.`,
      ],
      r`1. $x=0$ é ordinário; o singular mais próximo é $x=1$, então $R\ge1$. 2. $a_{n+2}=\frac{n\,a_{n+1}+a_n}{n+2}$ para $n\ge1$ (e $a_2=\frac{1+a_0}{2}$). 3. $y=a_0+a_1x+\frac{1+a_0}2x^2+\frac{1+a_0+2a_1}6x^3+\cdots$`,
      {
        pitfalls: [r`Esquecer o lado direito $=1$: ele só entra no coeficiente de $x^0$, mudando $a_2$.`],
      },
    ),
    q(
      "Questão 4",
      r`Usando a transformada de Laplace, resolva o problema de valor inicial $$\begin{cases}y''+4y=\sin t\\ y(0)=1,\ y'(0)=1\end{cases}$$`,
      [
        r`$s^2Y-s-1+4Y=\dfrac1{s^2+1}$, então $Y=\dfrac{s+1}{s^2+4}+\dfrac1{(s^2+1)(s^2+4)}$.`,
        r`$\dfrac{s+1}{s^2+4}=\dfrac{s}{s^2+4}+\dfrac12\cdot\dfrac2{s^2+4}\to\cos2t+\dfrac12\sen2t$.`,
        r`$\dfrac1{(s^2+1)(s^2+4)}=\dfrac13\left[\dfrac1{s^2+1}-\dfrac1{s^2+4}\right]\to\dfrac13\sen t-\dfrac16\sen2t$.`,
        r`Somando: $y=\cos2t+\left(\dfrac12-\dfrac16\right)\sen2t+\dfrac13\sen t=\cos2t+\dfrac13\sen2t+\dfrac13\sen t$.`,
        r`Conferência: $y(0)=1$ e $y'(0)=\frac23+\frac13=1$.`,
      ],
      r`$y(t)=\cos2t+\dfrac13\sen2t+\dfrac13\sen t$.`,
    ),
  ],
};

export const c4_p1_2024_2: Exam = {
  slug: "p1-2024-2",
  title: "P1",
  semester: "2024.2",
  details: "Cálculo 4, Primeira Prova",
  questions: [
    q(
      "Questão 1a",
      r`Estude a convergência ou a divergência de cada uma das séries a seguir. Em caso de convergência, classificar a mesma em condicional ou absoluta. $$\sum_{n=1}^{+\infty}\frac{1}{\sqrt{n\sqrt{n^3+1}}}$$`,
      [
        r`Para $n$ grande, $n\sqrt{n^3+1}\sim n\cdot n^{3/2}=n^{5/2}$, então o termo se comporta como $\dfrac1{n^{5/4}}$.`,
        r`Comparação no limite com $\frac1{n^{5/4}}$: $\displaystyle\lim\frac{n^{5/4}}{\sqrt{n\sqrt{n^3+1}}}=\lim\left(\frac{n^3}{n^3+1}\right)^{1/4}=1$.`,
        r`$\sum\frac1{n^{5/4}}$ é série $p$ com $p=\frac54>1$: converge. Os termos são positivos, então a convergência é **absoluta**.`,
      ],
      r`Converge absolutamente (o termo se comporta como $\frac1{n^{5/4}}$).`,
    ),
    q(
      "Questão 1b",
      r`Estude a convergência ou a divergência de cada uma das séries a seguir. Em caso de convergência, classificar a mesma em condicional ou absoluta. $$\sum_{n=1}^{+\infty}\frac{5^n(n!)^2}{(2n)!}$$`,
      [
        r`Fatoriais pedem o teste da razão: $\dfrac{a_{n+1}}{a_n}=\dfrac{5^{n+1}((n+1)!)^2}{(2n+2)!}\cdot\dfrac{(2n)!}{5^n(n!)^2}=\dfrac{5(n+1)^2}{(2n+2)(2n+1)}$.`,
        r`$\dfrac{5(n+1)^2}{(2n+2)(2n+1)}=\dfrac{5(n+1)}{2(2n+1)}\to\dfrac54>1$.`,
        r`Razão maior que $1$: a série **diverge**.`,
      ],
      r`Diverge: pelo teste da razão o limite é $\frac54>1$.`,
    ),
    q(
      "Questão 1c",
      r`Estude a convergência ou a divergência de cada uma das séries a seguir. Em caso de convergência, classificar a mesma em condicional ou absoluta. $$\sum_{n=2}^{+\infty}\frac{(-1)^n}{n[\ln(n)]^3}$$`,
      [
        r`Comece pelo módulo: $\sum\dfrac1{n(\ln n)^3}$. Use o teste da integral com $f(x)=\dfrac1{x(\ln x)^3}$, positiva e decrescente para $x\ge2$.`,
        r`Com $u=\ln x$: $\displaystyle\int_2^{\infty}\frac{dx}{x(\ln x)^3}=\int_{\ln2}^{\infty}\frac{du}{u^3}=\frac{1}{2(\ln2)^2}<\infty$.`,
        r`A série dos módulos converge, então a série é **absolutamente convergente** (não precisa de Leibniz).`,
      ],
      r`Converge absolutamente: $\int_2^\infty\frac{dx}{x(\ln x)^3}=\frac1{2(\ln2)^2}$ é finita.`,
      {
        pitfalls: [r`Parar em Leibniz e responder "condicional" sem testar o módulo.`],
      },
    ),
    q(
      "Questão 2",
      r`Dada a função definida por: $$f(x)=\ln\!\left(\frac{5x+1}{1-5x}\right)$$ Obtenha sua série de Taylor, em torno de $x_0=0$, e determine o raio de convergência.`,
      [
        r`Separe o logaritmo: $f(x)=\ln(1+5x)-\ln(1-5x)$.`,
        r`$\ln(1+u)=\displaystyle\sum_{n\ge1}\frac{(-1)^{n+1}u^n}{n}$ e $-\ln(1-u)=\displaystyle\sum_{n\ge1}\frac{u^n}{n}$, para $|u|<1$.`,
        r`Somando, os termos de grau par se cancelam e os ímpares dobram: $f(x)=2\displaystyle\sum_{n=0}^{\infty}\frac{(5x)^{2n+1}}{2n+1}=10x+\frac{250}{3}x^3+1250x^5+\cdots$`,
        r`Convergência: $|5x|<1\iff|x|<\frac15$. Raio $R=\frac15$.`,
      ],
      r`$f(x)=2\displaystyle\sum_{n=0}^{\infty}\frac{5^{2n+1}x^{2n+1}}{2n+1}$, com raio de convergência $R=\frac15$.`,
    ),
    q(
      "Questão 3",
      r`Dada a seguinte equação diferencial linear de segunda ordem $$(x^2-1)y''+3xy'+y=0$$ Faça o que se pede nos itens abaixo: a1) Mostre que $x_0=0$ é um ponto ordinário; a2) Essa equação tem pontos singulares? Se sim, diga quais e classifique-os. b) Determine a relação de recorrência (uma fórmula para os termos $a_n$) das soluções em série de potências, dessa equação, em torno de $x_0=0$.`,
      [
        r`**a1)** O coeficiente de $y''$ em $x=0$ vale $-1\neq0$, então $P=\dfrac{3x}{x^2-1}$ e $Q=\dfrac1{x^2-1}$ são analíticos ali: ponto **ordinário**.`,
        r`**a2)** Os singulares são onde $x^2-1=0$: $x=1$ e $x=-1$.`,
        r`Em $x=1$: $(x-1)P=\dfrac{3x}{x+1}$ e $(x-1)^2Q=\dfrac{x-1}{x+1}$, analíticos em $1$: **singular regular**. Em $x=-1$, do mesmo jeito: $(x+1)P=\dfrac{3x}{x-1}$ e $(x+1)^2Q=\dfrac{x+1}{x-1}$, também **singular regular**.`,
        r`**b)** Com $y=\sum a_nx^n$: $x^2y''+3xy'+y=\sum[n(n-1)+3n+1]a_nx^n=\sum(n+1)^2a_nx^n$ e $-y''=-\sum(n+2)(n+1)a_{n+2}x^n$.`,
        r`Coeficiente de $x^n$: $-(n+2)(n+1)a_{n+2}+(n+1)^2a_n=0$, ou seja, $$a_{n+2}=\frac{n+1}{n+2}\,a_n,\quad n\ge0.$$`,
        r`Exemplo: $a_2=\frac12a_0$, $a_4=\frac38a_0$, $a_3=\frac23a_1$, $a_5=\frac8{15}a_1$.`,
      ],
      r`a1) $x^2-1\neq0$ em $x=0$: ordinário. a2) $x=\pm1$, ambos singulares regulares. b) $a_{n+2}=\frac{n+1}{n+2}a_n$.`,
    ),
    q(
      "Questão 4",
      r`Determine, utilizando a Transformada de Laplace, a função $y$, que satisfaz o seguinte problema de valor inicial: $$\begin{cases}y''+y=u(t-a)\\ y(0)=\frac19\\ y'(0)=1\end{cases}$$ Tal que a função $u:[0,+\infty)\to\mathbb R$, é dada por: $$u(t-a)=\begin{cases}1, & t\in[a,+\infty)\\ 0, & t\in[0,a)\end{cases}$$`,
      [
        r`$\mathcal L\{u(t-a)\}=\dfrac{e^{-as}}{s}$. Transformando: $s^2Y-\dfrac s9-1+Y=\dfrac{e^{-as}}s$.`,
        r`$Y=\dfrac{s/9+1}{s^2+1}+e^{-as}\dfrac1{s(s^2+1)}$.`,
        r`$\dfrac{s/9+1}{s^2+1}\to\dfrac19\cos t+\sen t$.`,
        r`$\dfrac1{s(s^2+1)}=\dfrac1s-\dfrac s{s^2+1}\to1-\cos t$; com o deslocamento, $u(t-a)\,[1-\cos(t-a)]$.`,
        r`$y(t)=\dfrac19\cos t+\sen t+u(t-a)\,[1-\cos(t-a)]$.`,
      ],
      r`$y(t)=\dfrac19\cos t+\sen t+u(t-a)\,\big[1-\cos(t-a)\big]$.`,
    ),
  ],
};

export const c4_p1_2024_1: Exam = {
  slug: "p1-2024-1",
  title: "P1",
  semester: "2024.1",
  details: "Cálculo 4, Primeira Prova",
  questions: [
    q(
      "Questão 1a",
      r`Diga se são convergentes, condicionalmente convergentes ou divergentes cada uma das séries abaixo: a) $$\sum_{k=1}^{+\infty}\frac{(-1)^k(\ln k)^2}{2^k\sqrt{(2k)!}}$$`,
      [
        r`Teste o módulo com a razão (tem fatorial): $\dfrac{|a_{k+1}|}{|a_k|}=\left(\dfrac{\ln(k+1)}{\ln k}\right)^2\cdot\dfrac12\cdot\sqrt{\dfrac{(2k)!}{(2k+2)!}}$.`,
        r`$\left(\frac{\ln(k+1)}{\ln k}\right)^2\to1$ e $\sqrt{\dfrac{(2k)!}{(2k+2)!}}=\dfrac1{\sqrt{(2k+2)(2k+1)}}\to0$.`,
        r`O limite da razão é $0<1$: a série dos módulos converge, então a série é **absolutamente convergente**.`,
      ],
      r`Absolutamente convergente (teste da razão no módulo dá limite $0$).`,
    ),
    q(
      "Questão 1b",
      r`Diga se são convergentes, condicionalmente convergentes ou divergentes cada uma das séries abaixo: b) $\displaystyle\sum_{k=2}^{+\infty}\frac{e^{1/k^2}}{k^3}$`,
      [
        r`Os termos são positivos e, para $k\ge2$, $e^{1/k^2}\le e^{1/4}<e$.`,
        r`Então $0<\dfrac{e^{1/k^2}}{k^3}\le\dfrac{e}{k^3}$, e $\sum\frac{1}{k^3}$ é série $p$ com $p=3>1$.`,
        r`Pela comparação, a série **converge** (absolutamente, já que os termos são positivos).`,
      ],
      r`Converge (absolutamente): $\frac{e^{1/k^2}}{k^3}\le\frac{e}{k^3}$.`,
    ),
    q(
      "Questão 2a",
      r`Considere a função analítica $f:\mathbb R\to\mathbb R$ definida por $$f(x)=\begin{cases}\dfrac{\sinh(x)}{x}, & \text{se } x\neq0\\ 1, & \text{se } x=0\end{cases}$$ Lembrando que $\sinh(x)=\dfrac{e^x-e^{-x}}{2}$, encontre: a) A série de MacLaurin de $f(x)$ e seu intervalo de convergência.`,
      [
        r`$e^x=\sum\frac{x^n}{n!}$ e $e^{-x}=\sum\frac{(-1)^nx^n}{n!}$. Na diferença os pares se cancelam: $\sinh x=\displaystyle\sum_{n\ge0}\frac{x^{2n+1}}{(2n+1)!}$.`,
        r`Dividindo por $x$: $f(x)=\displaystyle\sum_{n=0}^{\infty}\frac{x^{2n}}{(2n+1)!}=1+\frac{x^2}{6}+\frac{x^4}{120}+\cdots$, que vale $1$ em $x=0$, como na definição.`,
        r`Razão: $\dfrac{x^2}{(2n+2)(2n+3)}\to0$ para todo $x$. Converge em toda a reta.`,
      ],
      r`$f(x)=\displaystyle\sum_{n=0}^{\infty}\frac{x^{2n}}{(2n+1)!}$, com intervalo de convergência $(-\infty,\infty)$.`,
    ),
    q(
      "Questão 2b",
      r`Com a mesma função $f(x)=\dfrac{\sinh(x)}{x}$ ($f(0)=1$) do item anterior, encontre: b) o valor da série $\displaystyle\sum_{j=1}^{+\infty}\frac{\pi^j}{(2j+1)!}$.`,
      [
        r`Na série do item (a), $x^{2j}=(x^2)^j$. Para aparecer $\pi^j$, tome $x^2=\pi$, ou seja, $x=\sqrt\pi$.`,
        r`$f(\sqrt\pi)=\displaystyle\sum_{j=0}^{\infty}\frac{\pi^j}{(2j+1)!}=\frac{\sinh\sqrt\pi}{\sqrt\pi}$.`,
        r`A série pedida começa em $j=1$: tire o termo $j=0$, que vale $1$.`,
      ],
      r`$\displaystyle\sum_{j=1}^{\infty}\frac{\pi^j}{(2j+1)!}=\frac{\sinh\sqrt\pi}{\sqrt\pi}-1$.`,
      { pitfalls: [r`Esquecer de tirar o termo $j=0$.`] },
    ),
    q(
      "Questão 4",
      r`Usando a transformada de Laplace, resolva o seguinte problema ao valor inicial $$\begin{cases}y''+4y'+3y=\sin t\\ y'(0)=y(0)=0\end{cases}$$ A prova traz uma tabela com $\mathcal L[1]=\frac1s$, $\mathcal L[e^{at}]=\frac1{s-a}$, $\mathcal L[\sin(at)]=\frac{a}{s^2+a^2}$, $\mathcal L[\cos(at)]=\frac{s}{s^2+a^2}$ e $\mathcal L[f^{(m)}]=s^m\mathcal L[f](s)-s^{m-1}f(0)-\dots-f^{(m-1)}(0)$.`,
      [
        r`Com condições nulas: $(s^2+4s+3)Y=\dfrac1{s^2+1}$, e $s^2+4s+3=(s+1)(s+3)$. Logo $Y=\dfrac1{(s+1)(s+3)(s^2+1)}$.`,
        r`Frações parciais: $\dfrac A{s+1}+\dfrac B{s+3}+\dfrac{Cs+D}{s^2+1}$. Em $s=-1$: $A=\dfrac1{2\cdot2}=\dfrac14$. Em $s=-3$: $B=\dfrac1{(-2)\cdot10}=-\dfrac1{20}$.`,
        r`Em $s=i$: $Ci+D=\dfrac1{(i+1)(i+3)}=\dfrac1{2+4i}=\dfrac{1-2i}{10}$, então $C=-\dfrac15$ e $D=\dfrac1{10}$.`,
        r`Voltando: $y=\dfrac14e^{-t}-\dfrac1{20}e^{-3t}-\dfrac15\cos t+\dfrac1{10}\sen t$.`,
        r`Conferência: $y(0)=\frac5{20}-\frac1{20}-\frac4{20}=0$ e $y'(0)=-\frac14+\frac3{20}+\frac1{10}=0$.`,
      ],
      r`$y(t)=\dfrac14e^{-t}-\dfrac1{20}e^{-3t}-\dfrac15\cos t+\dfrac1{10}\sen t$.`,
    ),
  ],
};

export const c4_p1_2023_2: Exam = {
  slug: "p1-2023-2",
  title: "P1",
  semester: "2023.2",
  details: "Cálculo 4, Primeira Prova",
  questions: [
    q(
      "Questão 1a",
      r`Estude a convergência ou divergência de cada uma das séries a seguir. Em caso de convergência, classificar a mesma em condicional ou absoluta. (a) $\displaystyle\sum_{n=1}^{+\infty}\frac{1}{n+\sqrt{n^2+1}}$`,
      [
        r`Para $n$ grande, $\sqrt{n^2+1}\approx n$, então o termo se comporta como $\dfrac1{2n}$.`,
        r`Comparação no limite com $\frac1n$: $\displaystyle\lim\frac{n}{n+\sqrt{n^2+1}}=\lim\frac{1}{1+\sqrt{1+1/n^2}}=\frac12$, finito e positivo.`,
        r`Como $\sum\frac1n$ diverge, a série **diverge**.`,
      ],
      r`Diverge: o termo se comporta como $\frac1{2n}$.`,
    ),
    q(
      "Questão 1b",
      r`Estude a convergência ou divergência de cada uma das séries a seguir. Em caso de convergência, classificar a mesma em condicional ou absoluta. (b) $\displaystyle\sum_{n=1}^{+\infty}\frac{(-2)^n(n!)^2\sqrt n}{(2n)!}$`,
      [
        r`Razão no módulo: $\dfrac{2((n+1)!)^2\sqrt{n+1}}{(2n+2)!}\cdot\dfrac{(2n)!}{(n!)^2\sqrt n}=\dfrac{2(n+1)^2}{(2n+2)(2n+1)}\sqrt{\dfrac{n+1}{n}}$.`,
        r`$\dfrac{2(n+1)^2}{(2n+2)(2n+1)}=\dfrac{n+1}{2n+1}\to\dfrac12$ e $\sqrt{\frac{n+1}n}\to1$: o limite é $\frac12<1$.`,
        r`A série dos módulos converge: **absolutamente convergente**.`,
      ],
      r`Absolutamente convergente (razão no módulo tende a $\frac12$).`,
    ),
    q(
      "Questão 1c",
      r`Estude a convergência ou divergência de cada uma das séries a seguir. Em caso de convergência, classificar a mesma em condicional ou absoluta. (c) $\displaystyle\sum_{n=2}^{+\infty}\frac{(-1)^n}{n[\ln(n)]^2}$`,
      [
        r`Módulo: $\sum\dfrac1{n(\ln n)^2}$, com $f(x)=\dfrac1{x(\ln x)^2}$ positiva e decrescente em $[2,\infty)$.`,
        r`Com $u=\ln x$: $\displaystyle\int_2^{\infty}\frac{dx}{x(\ln x)^2}=\int_{\ln2}^{\infty}\frac{du}{u^2}=\frac1{\ln2}<\infty$.`,
        r`Pelo teste da integral, o módulo converge: **absolutamente convergente**.`,
      ],
      r`Absolutamente convergente: $\int_2^\infty\frac{dx}{x(\ln x)^2}=\frac1{\ln2}$.`,
    ),
    q(
      "Questão 2",
      r`Dada a função definida por, $$f(x)=\ln\!\left(\frac{3x+1}{1-3x}\right)$$ obtenha sua série de Taylor, em torno de $x_0=0$, e determine seu raio de convergência.`,
      [
        r`$f(x)=\ln(1+3x)-\ln(1-3x)$.`,
        r`$\ln(1+u)-\ln(1-u)=2\displaystyle\sum_{n\ge0}\frac{u^{2n+1}}{2n+1}$ para $|u|<1$ (os pares se cancelam).`,
        r`Com $u=3x$: $f(x)=2\displaystyle\sum_{n=0}^{\infty}\frac{(3x)^{2n+1}}{2n+1}=6x+18x^3+\frac{486}{5}x^5+\cdots$`,
        r`Vale para $|3x|<1$: raio $R=\frac13$.`,
      ],
      r`$f(x)=2\displaystyle\sum_{n=0}^{\infty}\frac{3^{2n+1}x^{2n+1}}{2n+1}$, raio $R=\frac13$.`,
    ),
    q(
      "Questão 3a",
      r`Considera a seguinte equação de Chebyshev $$(1-x^2)y''-xy'+y=0$$ (a) Mostre que $x_0=0$ é ponto ordinário da equação.`,
      [
        r`Na forma padrão: $P=-\dfrac{x}{1-x^2}$ e $Q=\dfrac1{1-x^2}$.`,
        r`Em $x=0$ o denominador vale $1\neq0$, então $P$ e $Q$ são analíticos ali: $x_0=0$ é **ordinário**.`,
      ],
      r`$1-x^2$ não zera em $x=0$, então $P$ e $Q$ são analíticos em $0$: ponto ordinário.`,
    ),
    q(
      "Questão 3b",
      r`Considera a seguinte equação de Chebyshev $$(1-x^2)y''-xy'+y=0$$ (b) Determine a cota inferior para o raio de convergência da solução da equação.`,
      [
        r`Os pontos singulares são onde $1-x^2=0$: $x=\pm1$.`,
        r`A série em torno de um ponto ordinário converge pelo menos até o singular mais próximo. A distância de $0$ a $\pm1$ é $1$.`,
      ],
      r`$R\ge1$.`,
    ),
    q(
      "Questão 3c",
      r`Considera a seguinte equação de Chebyshev $$(1-x^2)y''-xy'+y=0$$ (c) Encontre a relação de recorrência da solução em séries em torno deste ponto.`,
      [
        r`Com $y=\sum a_nx^n$: $y''=\sum(n+2)(n+1)a_{n+2}x^n$, $-x^2y''=-\sum n(n-1)a_nx^n$, $-xy'=-\sum na_nx^n$.`,
        r`Coeficiente de $x^n$: $(n+2)(n+1)a_{n+2}+[1-n(n-1)-n]a_n=(n+2)(n+1)a_{n+2}+(1-n^2)a_n=0$.`,
        r`Como $1-n^2=-(n-1)(n+1)$: $$a_{n+2}=\frac{n-1}{n+2}\,a_n,\quad n\ge0.$$`,
        r`Curiosidade: $a_3=0\cdot a_1=0$, então a solução ímpar é só $y=x$. A par: $a_2=-\frac12a_0$, $a_4=-\frac18a_0$, ...`,
      ],
      r`$a_{n+2}=\dfrac{n-1}{n+2}\,a_n$.`,
    ),
    q(
      "Questão 4a",
      r`Considera a seguinte EDO $$x^2y''+\left(x^2+\frac{5}{36}\right)y=0$$ (a) Mostre que $x_0=0$ é ponto singular regular da equação.`,
      [
        r`Forma padrão: $P=0$ e $Q=\dfrac{x^2+5/36}{x^2}=1+\dfrac{5}{36x^2}$, que explode em $0$: ponto singular.`,
        r`$xP=0$ e $x^2Q=x^2+\dfrac5{36}$ são analíticos em $0$: **singular regular**.`,
      ],
      r`$xP=0$ e $x^2Q=x^2+\frac5{36}$ são analíticos em $0$.`,
    ),
    q(
      "Questão 4b",
      r`Considera a seguinte EDO $$x^2y''+\left(x^2+\frac{5}{36}\right)y=0$$ (b) Determine as raízes da equação indicial.`,
      [
        r`$p_0=\lim xP=0$ e $q_0=\lim x^2Q=\dfrac5{36}$.`,
        r`Equação indicial: $r(r-1)+\dfrac5{36}=0$, ou $r^2-r+\dfrac5{36}=0$.`,
        r`$r=\dfrac{1\pm\sqrt{1-\frac{20}{36}}}{2}=\dfrac{1\pm\frac23}{2}$, ou seja, $r=\dfrac56$ e $r=\dfrac16$.`,
      ],
      r`$r^2-r+\frac5{36}=0$, raízes $r_1=\frac56$ e $r_2=\frac16$.`,
    ),
  ],
};

export const c4_p1_2023_1: Exam = {
  slug: "p1-2023-1",
  title: "P1",
  semester: "2023.1",
  details: "Cálculo 4, Primeira Prova",
  questions: [
    q(
      "Questão 1",
      r`Determine o intervalo de convergência da série de potências $$\sum_{n=1}^{\infty}\left(\frac{3n+2}{2n+3}\right)^nx^n$$ Não esqueça de analisar os extremos do intervalo.`,
      [
        r`Tudo está elevado a $n$: use o teste da raiz. $\sqrt[n]{|a_n|}=\dfrac{3n+2}{2n+3}|x|\to\dfrac32|x|$.`,
        r`Converge quando $\frac32|x|<1$, isto é, $|x|<\frac23$.`,
        r`Nos extremos $x=\pm\frac23$, o módulo do termo é $\left(\dfrac{6n+4}{6n+9}\right)^n=\left(1-\dfrac{5}{6n+9}\right)^n\to e^{-5/6}\neq0$.`,
        r`O termo não vai a zero: diverge nos dois extremos.`,
      ],
      r`Intervalo de convergência $\left(-\frac23,\,\frac23\right)$; diverge nos dois extremos.`,
      {
        pitfalls: [r`Achar que o termo nos extremos vai a zero: $(1-\frac{c}{n})^n$ tende a $e^{-c}$, não a $0$.`],
      },
    ),
    q(
      "Questão 2",
      r`Considere a série de potências $$f(x)=\sum_{n=2}^{\infty}\frac{(2x-1)^n}{(n-1)^2}$$ 1. Mostre que $1/2$ pertence ao intervalo de convergência desta série. 2. Determine $f^{(5)}(1/2)$.`,
      [
        r`**1.** Em $x=\frac12$, $2x-1=0$: todos os termos são $0$ e a série converge (para $0$). Na verdade $\frac12$ é o centro da série.`,
        r`De fato, pela razão, converge para $|2x-1|<1$, ou seja, $0<x<1$; nos extremos $\sum\frac{(\pm1)^n}{(n-1)^2}$ converge ($p=2$). Intervalo $[0,1]$.`,
        r`**2.** Escreva em potências de $x-\frac12$: $(2x-1)^n=2^n\left(x-\frac12\right)^n$, então $f(x)=\displaystyle\sum_{n\ge2}\frac{2^n}{(n-1)^2}\left(x-\tfrac12\right)^n$.`,
        r`O coeficiente de $\left(x-\frac12\right)^5$ é $\dfrac{2^5}{4^2}=2$, e ele vale $\dfrac{f^{(5)}(1/2)}{5!}$.`,
        r`$f^{(5)}(1/2)=5!\cdot2=240$.`,
      ],
      r`1. Em $x=\frac12$ todos os termos são $0$ ($\frac12$ é o centro; o intervalo é $[0,1]$). 2. $f^{(5)}(1/2)=240$.`,
      {
        pitfalls: [r`Esquecer o $2^n$ ao passar de $(2x-1)^n$ para $(x-\frac12)^n$.`],
      },
    ),
    q(
      "Questão 3",
      r`Considere a equação diferencial $$(x^2-4x+4)y''+(x-2)y'-(2+x)y=0$$ 1. Mostre que $x=2$ é um ponto singular regular da equação diferencial acima. 2. Calcule a equação indicial da equação acima e calcule suas raízes. 3. Determine a relação de recorrência para encontrar a solução em séries associada à maior das raízes em torno de $x_0=2$ e calcule os quatro primeiros coeficientes desta série quando $a_0=1$.`,
      [
        r`**1.** $x^2-4x+4=(x-2)^2$. Forma padrão: $P=\dfrac1{x-2}$ e $Q=-\dfrac{x+2}{(x-2)^2}$, singulares em $x=2$.`,
        r`$(x-2)P=1$ e $(x-2)^2Q=-(x+2)$ são analíticos em $2$: **singular regular**.`,
        r`**2.** $p_0=1$ e $q_0=-(2+2)=-4$: $r(r-1)+r-4=r^2-4=0$, raízes $r=\pm2$.`,
        r`**3.** Com $t=x-2$ (então $2+x=t+4$), a equação vira $t^2y''+ty'-(t+4)y=0$. Seja $y=\sum a_nt^{n+r}$.`,
        r`$t^2y''+ty'-4y=\sum[(n+r)^2-4]a_nt^{n+r}$ e $-ty=-\sum a_{n-1}t^{n+r}$. Logo $[(n+r)^2-4]a_n=a_{n-1}$.`,
        r`Com $r=2$: $(n+2)^2-4=n(n+4)$, então $$a_n=\frac{a_{n-1}}{n(n+4)},\quad n\ge1.$$`,
        r`$a_0=1$, $a_1=\frac15$, $a_2=\frac{1/5}{12}=\frac1{60}$, $a_3=\frac{1/60}{21}=\frac1{1260}$.`,
        r`$y_1=(x-2)^2\left[1+\dfrac{x-2}{5}+\dfrac{(x-2)^2}{60}+\dfrac{(x-2)^3}{1260}+\cdots\right]$.`,
      ],
      r`1. $(x-2)P=1$, $(x-2)^2Q=-(x+2)$ analíticos. 2. $r^2-4=0$, $r=\pm2$. 3. $a_n=\frac{a_{n-1}}{n(n+4)}$; $a_0=1$, $a_1=\frac15$, $a_2=\frac1{60}$, $a_3=\frac1{1260}$.`,
      { pitfalls: [r`Usar $q_0=-2$: o coeficiente $(2+x)$ deve ser avaliado em $x=2$, dando $-4$.`] },
    ),
    q(
      "Questão 4",
      r`Utilize a transformada de Laplace para determinar a solução do seguinte problema de valor inicial $$\begin{cases}y''-4y'+4y=f\\ y(0)=0,\ y'(0)=-1\end{cases}$$ Onde $f$ é a função $$f(t)=\begin{cases}e^{2t}, & \text{se } 0\le t<2,\\ -e^{2t}, & \text{se } t\ge2\end{cases}$$`,
      [
        r`Com degrau: $f(t)=e^{2t}-2u_2(t)e^{2t}$ (em $t\ge2$ fica $e^{2t}-2e^{2t}=-e^{2t}$).`,
        r`$\mathcal L\{u_2(t)e^{2t}\}=e^{-2s}\mathcal L\{e^{2(t+2)}\}=\dfrac{e^4e^{-2s}}{s-2}$, então $F(s)=\dfrac1{s-2}-\dfrac{2e^4e^{-2s}}{s-2}$.`,
        r`Lado esquerdo: $s^2Y+1-4sY+4Y=(s-2)^2Y+1$. Logo $Y=-\dfrac1{(s-2)^2}+\dfrac1{(s-2)^3}-\dfrac{2e^4e^{-2s}}{(s-2)^3}$.`,
        r`$\dfrac1{(s-2)^2}\to te^{2t}$ e $\dfrac1{(s-2)^3}\to\dfrac{t^2}2e^{2t}$.`,
        r`O último termo: $-2e^4\,u_2(t)\dfrac{(t-2)^2}{2}e^{2(t-2)}=-u_2(t)(t-2)^2e^{2t}$.`,
        r`$y(t)=\left(\dfrac{t^2}{2}-t\right)e^{2t}-u_2(t)\,(t-2)^2e^{2t}$.`,
      ],
      r`$y(t)=\left(\dfrac{t^2}{2}-t\right)e^{2t}-u_2(t)\,(t-2)^2e^{2t}$.`,
      { pitfalls: [r`Transformar $u_2(t)e^{2t}$ como $\frac{e^{-2s}}{s-2}$: falta o fator $e^4$, porque $e^{2t}=e^{4}e^{2(t-2)}$.`] },
    ),
  ],
};
