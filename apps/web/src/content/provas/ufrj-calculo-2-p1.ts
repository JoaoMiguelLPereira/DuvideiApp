import type { Exam, ExamQuestion } from "./types";

/**
 * Primeiras provas de Cálculo II da UFRJ (2025.1, 2025.2 e 2026.1). Os
 * enunciados são os das provas; as resoluções são nossas. Ainda sem os PDFs
 * oficiais publicados.
 */
const r = String.raw;

const q = (
  statement: string,
  steps: string[],
  answer: string,
  extra: Partial<ExamQuestion> = {},
): ExamQuestion => ({ statement, steps, answer, ...extra });

export const c2_p1_2026_1: Exam = {
  slug: "p1-2026-1",
  title: "P1",
  semester: "2026.1",
  details: "Cálculo 2, Primeira Prova",
  questions: [
    q(
      r`Resolva o seguinte problema de valor inicial e expresse a solução na forma implícita: $$y'=\frac{xy\sen x}{y+1},\qquad y(0)=1$$`,
      [
        r`A equação é **separável**: o lado direito é um produto de uma função de $x$ ($x\sen x$) por uma de $y$ $\left(\frac{y}{y+1}\right)$.`,
        r`Separando (com $y\ne0$): $\dfrac{y+1}{y}\,dy=x\sen x\,dx$, ou seja, $\left(1+\dfrac1y\right)dy=x\sen x\,dx$.`,
        r`Lado esquerdo: $\displaystyle\int\left(1+\frac1y\right)dy=y+\ln|y|$.`,
        r`Lado direito, por partes ($u=x$, $dv=\sen x\,dx$): $\displaystyle\int x\sen x\,dx=-x\cos x+\int\cos x\,dx=-x\cos x+\sen x$.`,
        r`Então $y+\ln|y|=\sen x-x\cos x+C$.`,
        r`Condição inicial $y(0)=1$: $1+\ln1=0-0+C$, logo $C=1$. Perto de $x=0$ temos $y>0$, então $|y|=y$.`,
      ],
      r`$y+\ln y=\sen x-x\cos x+1$`,
      { points: "2,5 pontos" },
    ),
    q(
      r`Determine a solução geral da equação diferencial $$y'(t)+\frac2t\,y(t)=2t^2,\qquad t>0.$$`,
      [
        r`É **linear de 1ª ordem**, $y'+p(t)y=q(t)$, com $p=\frac2t$ e $q=2t^2$.`,
        r`Fator integrante: $\mu=e^{\int\frac2t\,dt}=e^{2\ln t}=t^2$ (com $t>0$).`,
        r`Multiplicando a equação por $t^2$: $t^2y'+2ty=2t^4$, e o lado esquerdo é $(t^2y)'$.`,
        r`Integrando: $t^2y=\displaystyle\int2t^4\,dt=\frac{2t^5}{5}+C$.`,
        r`Dividindo por $t^2$: $y=\dfrac{2t^3}{5}+\dfrac{C}{t^2}$. Conferindo: $y'+\frac2ty=\frac{6t^2}{5}-\frac{2C}{t^3}+\frac{4t^2}{5}+\frac{2C}{t^3}=2t^2$. ✓`,
      ],
      r`$y(t)=\dfrac{2t^3}{5}+\dfrac{C}{t^2}$`,
    ),
    q(
      r`O isótopo radioativo tório-234 se desintegra a uma taxa proporcional à sua massa presente. Se $100$ mg desta substância se reduzem a $82{,}04$ mg em uma semana, encontre uma expressão para a quantidade deste isótopo em qualquer instante de tempo e calcule a meia-vida $\tau$ deste material.`,
      [
        r`"Taxa proporcional à massa": $\dfrac{dm}{dt}=-km$, com $k>0$. É separável, com solução $m(t)=m_0e^{-kt}$. Com $m(0)=100$: $m(t)=100e^{-kt}$ (tempo em semanas).`,
        r`Em uma semana: $100e^{-k}=82{,}04$, então $e^{-k}=0{,}8204$ e $k=-\ln0{,}8204\approx0{,}198$ por semana.`,
        r`Expressão: $m(t)=100e^{-0{,}198t}$ mg, que também se escreve $m(t)=100\,(0{,}8204)^t$ mg.`,
        r`Meia-vida: $m(\tau)=50$, ou seja, $e^{-k\tau}=\frac12$, então $\tau=\dfrac{\ln2}{k}=\dfrac{0{,}6931}{0{,}198}\approx3{,}5$ semanas.`,
        r`Isso dá cerca de $24{,}5$ dias, bem perto do valor tabelado para o tório-234 (uns $24$ dias).`,
      ],
      r`$m(t)=100e^{-kt}$ mg com $k=-\ln0{,}8204\approx0{,}198$ por semana; meia-vida $\tau=\frac{\ln2}{k}\approx3{,}5$ semanas (cerca de $24{,}5$ dias).`,
    ),
    q(
      r`Encontre a solução geral da equação diferencial: $y''+2y'+y=2e^{-t}$.`,
      [
        r`**Homogênea:** $r^2+2r+1=(r+1)^2=0$, raiz dupla $r=-1$: $y_h=(c_1+c_2t)e^{-t}$.`,
        r`**Particular:** o palpite natural $Ae^{-t}$ e também $Ate^{-t}$ já resolvem a homogênea (raiz dupla). Então multiplique por $t^2$: $y_p=At^2e^{-t}$.`,
        r`Derivando: $y_p'=A(2t-t^2)e^{-t}$ e $y_p''=A(2-4t+t^2)e^{-t}$.`,
        r`Substituindo: $A\left[(2-4t+t^2)+2(2t-t^2)+t^2\right]e^{-t}=2Ae^{-t}$. Igualando a $2e^{-t}$: $A=1$.`,
        r`Solução geral: $y=y_h+y_p$.`,
      ],
      r`$y=(c_1+c_2t+t^2)\,e^{-t}$`,
    ),
  ],
};

export const c2_p1_2025_2: Exam = {
  slug: "p1-2025-2",
  title: "P1",
  semester: "2025.2",
  details: "Cálculo 2, Primeira Prova",
  questions: [
    q(
      r`Encontre uma expressão para a solução geral da equação: $$y\frac{dy}{dx}=x^3e^{x^2-y^2}$$`,
      [
        r`Separável: $e^{x^2-y^2}=e^{x^2}e^{-y^2}$. Passando $e^{-y^2}$ para o lado do $y$: $ye^{y^2}\,dy=x^3e^{x^2}\,dx$.`,
        r`Lado esquerdo, com $u=y^2$: $\displaystyle\int ye^{y^2}dy=\frac12e^{y^2}$.`,
        r`Lado direito, com $u=x^2$, $du=2x\,dx$: $\displaystyle\int x^3e^{x^2}dx=\frac12\int ue^u\,du=\frac12(u-1)e^u=\frac12(x^2-1)e^{x^2}$ (por partes em $ue^u$).`,
        r`Igualando e multiplicando por $2$: $e^{y^2}=(x^2-1)e^{x^2}+C$.`,
        r`Isolando: $y^2=\ln\left[(x^2-1)e^{x^2}+C\right]$, onde o argumento do logaritmo for positivo.`,
      ],
      r`$e^{y^2}=(x^2-1)e^{x^2}+C$, ou seja, $y^2=\ln\left[(x^2-1)e^{x^2}+C\right]$`,
    ),
    q(
      r`a) Determine a solução geral $y(x)$ da equação diferencial $$xy'+2y=\sen(x^2)$$ sendo $x>0$.

b) Utilize o resultado do item (a) para obter a solução do problema de valor inicial $y(\sqrt\pi)=0$.`,
      [
        r`**a)** Dividindo por $x$: $y'+\dfrac2x\,y=\dfrac{\sen(x^2)}{x}$, linear de 1ª ordem.`,
        r`Fator integrante: $e^{\int\frac2x dx}=x^2$. Multiplicando: $(x^2y)'=x\sen(x^2)$.`,
        r`Integrando com $u=x^2$: $x^2y=\displaystyle\int x\sen(x^2)dx=-\frac{\cos(x^2)}{2}+C$.`,
        r`$y=\dfrac{C}{x^2}-\dfrac{\cos(x^2)}{2x^2}$.`,
        r`**b)** Em $x=\sqrt\pi$, $x^2=\pi$ e $\cos\pi=-1$: $0=\dfrac{C}{\pi}+\dfrac{1}{2\pi}$, então $C=-\dfrac12$.`,
        r`$y=-\dfrac{1+\cos(x^2)}{2x^2}$.`,
      ],
      r`a) $y=\dfrac{C}{x^2}-\dfrac{\cos(x^2)}{2x^2}$. b) $y=-\dfrac{1+\cos(x^2)}{2x^2}$.`,
    ),
    q(
      r`Numa colônia de bactérias, sabe-se que a população cresce a uma taxa proporcional à quantidade de bactérias presente num determinado instante de tempo. Se a massa de bactérias $p(t)$ no instante $t$ cresce de $1$ grama para $50$ gramas em $12$ horas, determine o valor de $p(t)$ após $18$ horas.`,
      [
        r`$\dfrac{dp}{dt}=kp$ dá $p(t)=p_0e^{kt}$; com $p(0)=1$: $p(t)=e^{kt}$.`,
        r`$p(12)=50$: $e^{12k}=50$, então $k=\dfrac{\ln50}{12}$ (cerca de $0{,}326$ por hora).`,
        r`$p(18)=e^{18k}=\left(e^{12k}\right)^{18/12}=50^{3/2}$.`,
        r`$50^{3/2}=50\sqrt{50}=50\cdot5\sqrt2=250\sqrt2\approx353{,}6$ gramas.`,
      ],
      r`$p(18)=50^{3/2}=250\sqrt2\approx353{,}6$ g`,
    ),
    q(
      r`Resolva a seguinte equação diferencial: $$\frac{d^2y}{dx^2}+4\frac{dy}{dx}+4y=4x^2-6$$`,
      [
        r`**Homogênea:** $r^2+4r+4=(r+2)^2$, raiz dupla $r=-2$: $y_h=(c_1+c_2x)e^{-2x}$.`,
        r`**Particular:** o lado direito é polinômio de grau $2$ e $r=0$ não é raiz: tente $y_p=Ax^2+Bx+C$.`,
        r`$y_p'=2Ax+B$, $y_p''=2A$. Substituindo: $4Ax^2+(8A+4B)x+(2A+4B+4C)=4x^2-6$.`,
        r`Comparando: $4A=4\Rightarrow A=1$; $8+4B=0\Rightarrow B=-2$; $2-8+4C=-6\Rightarrow C=0$.`,
        r`$y_p=x^2-2x$ e $y=y_h+y_p$.`,
      ],
      r`$y=(c_1+c_2x)e^{-2x}+x^2-2x$`,
    ),
  ],
};

export const c2_p1_2025_1: Exam = {
  slug: "p1-2025-1",
  title: "P1",
  semester: "2025.1",
  details: "Cálculo 2, Primeira Prova",
  questions: [
    q(
      r`Determine a solução geral da equação diferencial $$(y-yx)\,y'=(y+1)^2,\quad\text{onde }y'=\frac{dy}{dx}.$$`,
      [
        r`Fatorando: $y(1-x)\dfrac{dy}{dx}=(y+1)^2$. É separável: $\dfrac{y}{(y+1)^2}\,dy=\dfrac{dx}{1-x}$ (com $y\ne-1$ e $x\ne1$).`,
        r`Lado esquerdo: escreva $y=(y+1)-1$, então $\dfrac{y}{(y+1)^2}=\dfrac{1}{y+1}-\dfrac{1}{(y+1)^2}$.`,
        r`$\displaystyle\int\left(\frac{1}{y+1}-\frac{1}{(y+1)^2}\right)dy=\ln|y+1|+\frac{1}{y+1}$.`,
        r`Lado direito: $\displaystyle\int\frac{dx}{1-x}=-\ln|1-x|$.`,
        r`Solução geral (implícita): $\ln|y+1|+\dfrac{1}{y+1}=-\ln|1-x|+C$. Ao separar, perdemos a solução constante $y=-1$, que também satisfaz a equação ($0=0$).`,
      ],
      r`$\ln|y+1|+\dfrac{1}{y+1}+\ln|1-x|=C$, além da solução constante $y=-1$.`,
    ),
    q(
      r`Resolva: $$\begin{cases}xy'-3y=x^4e^x, & x>0\\ y(1)=2e\end{cases}$$`,
      [
        r`Dividindo por $x$: $y'-\dfrac3x\,y=x^3e^x$, linear de 1ª ordem.`,
        r`Fator integrante: $e^{-\int\frac3x dx}=x^{-3}$. Multiplicando: $\left(\dfrac{y}{x^3}\right)'=e^x$.`,
        r`Integrando: $\dfrac{y}{x^3}=e^x+C$, ou seja, $y=x^3(e^x+C)$.`,
        r`$y(1)=e+C=2e$, então $C=e$.`,
      ],
      r`$y=x^3(e^x+e)$`,
    ),
    q(
      r`Uma cultura de bactérias cresce a uma taxa proporcional à quantidade presente a cada instante de tempo. Sabe-se que, inicialmente, há $200$ de cultura e que, após $16$ minutos, cresceu $12\%$.

a) Deduza a equação diferencial satisfeita pela população de bactérias e escreva o problema de valor inicial correspondente. Explique seu raciocínio.

b) Quanto tempo levará para triplicar a cultura?`,
      [
        r`**a)** "Taxa de crescimento proporcional à quantidade" quer dizer que a derivada é um múltiplo constante de $P$: $\dfrac{dP}{dt}=kP$, com $k>0$ porque a cultura cresce. Com o valor inicial: $\dfrac{dP}{dt}=kP$, $P(0)=200$.`,
        r`Solução: $P(t)=200e^{kt}$. Crescer $12\%$ em $16$ minutos: $P(16)=224$, então $e^{16k}=1{,}12$ e $k=\dfrac{\ln1{,}12}{16}\approx0{,}00708$ por minuto.`,
        r`**b)** Triplicar: $e^{kt}=3$, então $t=\dfrac{\ln3}{k}=\dfrac{16\ln3}{\ln1{,}12}$.`,
        r`$t\approx\dfrac{16\cdot1{,}0986}{0{,}1133}\approx155$ minutos, ou seja, cerca de $2$ h $35$ min.`,
      ],
      r`a) $\dfrac{dP}{dt}=kP$, $P(0)=200$ (com $k=\frac{\ln1{,}12}{16}$). b) $t=\dfrac{16\ln3}{\ln1{,}12}\approx155$ min (cerca de $2$ h $35$ min).`,
    ),
    q(
      r`Resolva: $$\begin{cases}2y''-12y'+18y=0\\ y(0)=1,\ y'(0)=2\end{cases}$$`,
      [
        r`Dividindo por $2$: $y''-6y'+9y=0$. Característica: $r^2-6r+9=(r-3)^2$, raiz dupla $r=3$.`,
        r`Solução geral: $y=(c_1+c_2x)e^{3x}$.`,
        r`$y(0)=c_1=1$.`,
        r`$y'=\left(c_2+3c_1+3c_2x\right)e^{3x}$, então $y'(0)=c_2+3c_1=2$ e $c_2=-1$.`,
      ],
      r`$y=(1-x)\,e^{3x}$`,
    ),
  ],
};
