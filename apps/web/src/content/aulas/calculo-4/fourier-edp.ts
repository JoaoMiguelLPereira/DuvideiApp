import { ex, r } from "../algebra-linear/helpers";
import type { Lesson } from "../types";

/** Soma parcial da série de Fourier da onda quadrada (±1 em (−π, π)). */
function squareWave(terms: number) {
  return (x: number) => {
    let sum = 0;
    for (let k = 0; k < terms; k++) {
      const n = 2 * k + 1;
      sum += Math.sin(n * x) / n;
    }
    return (4 / Math.PI) * sum;
  };
}

export const c4Fourier: Lesson = {
  slug: "serie-de-fourier",
  title: "Série de Fourier",
  summary: "Coeficientes de Fourier, funções pares e ímpares, extensões de meio período, convergência e Parseval.",
  goals: [
    "Calcular os coeficientes de Fourier de uma função periódica",
    "Usar a paridade para simplificar e montar séries de meio período",
    "Saber para onde a série converge, inclusive nos saltos",
  ],
  sections: [
    {
      id: "coeficientes",
      title: "Os coeficientes",
      blocks: [
        {
          type: "formula",
          title: "Série de Fourier de período 2L",
          text: r`$$f(x)\sim\frac{a_0}{2}+\sum_{n=1}^{\infty}\left[a_n\cos\frac{n\pi x}{L}+b_n\sen\frac{n\pi x}{L}\right]$$ $$a_n=\frac1L\int_{-L}^{L}f(x)\cos\frac{n\pi x}{L}dx,\qquad b_n=\frac1L\int_{-L}^{L}f(x)\sen\frac{n\pi x}{L}dx$$`,
        },
        {
          type: "text",
          text: r`A ideia: senos e cossenos de frequências diferentes são **ortogonais** (a integral do produto no período é zero), então cada coeficiente se isola multiplicando $f$ pela função correspondente e integrando.`,
        },
        {
          type: "list",
          items: [
            r`$f$ **par** ($f(-x)=f(x)$): $b_n=0$; só cossenos (série de cossenos).`,
            r`$f$ **ímpar** ($f(-x)=-f(x)$): $a_n=0$; só senos (série de senos).`,
            r`Função dada só em $(0,L)$: estenda como par (cossenos) ou ímpar (senos): são as séries de **meio período**.`,
          ],
        },
        {
          type: "example",
          statement: r`Série de Fourier de $f(x)=x$ em $(-\pi,\pi)$.`,
          steps: [
            r`$f$ é ímpar: $a_n=0$.`,
            r`$b_n=\dfrac1\pi\displaystyle\int_{-\pi}^{\pi}x\sen nx\,dx=\dfrac{2(-1)^{n+1}}{n}$.`,
          ],
          answer: r`$x=2\left(\sen x-\dfrac{\sen2x}{2}+\dfrac{\sen3x}{3}-\cdots\right)$`,
        },
      ],
    },
    {
      id: "convergencia",
      title: "Convergência",
      blocks: [
        {
          type: "formula",
          title: "Teorema de Dirichlet",
          text: r`Se $f$ e $f'$ são contínuas por partes, a série converge para $f(x)$ onde $f$ é contínua e para a **média** $\dfrac{f(x^+)+f(x^-)}{2}$ nos saltos.`,
        },
        {
          type: "plot",
          plot: {
            alt: "Somas parciais da série da onda quadrada, com 3 e com 15 termos, aproximando a função que vale −1 em (−π, 0) e 1 em (0, π), com pequenos picos perto dos saltos.",
            caption: "Onda quadrada: somas parciais com 3 e com 15 termos",
            x: [-Math.PI, Math.PI],
            y: [-1.4, 1.4],
            curves: [
              { f: squareWave(3), label: "3 termos", color: 2 },
              { f: squareWave(15), label: "15 termos", color: 1 },
            ],
          },
        },
        {
          type: "text",
          text: r`Perto dos saltos as somas parciais sempre passam um pouco do valor (cerca de $9\%$ do salto): é o **fenômeno de Gibbs**.`,
        },
        {
          type: "formula",
          title: "Identidade de Parseval",
          text: r`$$\frac1L\int_{-L}^{L}f^2\,dx=\frac{a_0^2}{2}+\sum_{n=1}^{\infty}\left(a_n^2+b_n^2\right)$$`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Qual o período de $\sen3x$?`, r`$\frac{2\pi}{\omega}$.`, [r`$\omega=3$.`], r`$\dfrac{2\pi}{3}$`),
      ex(r`A série de $f(x)=x$ em $(-\pi,\pi)$ tem cossenos?`, r`Paridade.`, [r`$x$ é ímpar: $a_n=0$.`], r`Não: só senos`),
      ex(r`Série de Fourier de $f=1$ em $(-\pi,\pi)$.`, r`$a_0=\frac1\pi\int_{-\pi}^\pi1\,dx$.`, [r`$a_0=2$; os outros coeficientes são $0$.`], r`A própria constante $1$ ($\frac{a_0}{2}=1$)`),
      ex(r`Série de Fourier de $3\sen2x+\cos x$.`, r`Já está na forma de série.`, [r`$a_1=1$, $b_2=3$, demais nulos.`], r`Ela mesma: $\cos x+3\sen2x$`),
      ex(r`$|x|$ em $(-\pi,\pi)$ terá série de senos ou de cossenos?`, r`Paridade.`, [r`$|x|$ é par.`], r`Só cossenos`),
    ],
    [
      ex(r`Série de $f(x)=x$ em $(-\pi,\pi)$.`, r`Ímpar; integre por partes.`, [r`$b_n=\frac{2(-1)^{n+1}}{n}$.`], r`$x=2\sum\dfrac{(-1)^{n+1}}{n}\sen nx$`),
      ex(r`Onda quadrada: $-1$ em $(-\pi,0)$ e $1$ em $(0,\pi)$.`, r`Ímpar: $b_n=\frac2\pi\int_0^\pi\sen nx\,dx$.`, [r`$b_n=\frac{2(1-(-1)^n)}{n\pi}$: $\frac4{n\pi}$ para $n$ ímpar, $0$ para par.`], r`$\dfrac4\pi\left(\sen x+\dfrac{\sen3x}{3}+\dfrac{\sen5x}{5}+\cdots\right)$`),
      ex(r`Para quanto converge a série da onda quadrada em $x=0$?`, r`Média do salto.`, [r`$\frac{-1+1}{2}$.`], r`$0$`),
      ex(r`Série de $|x|$ em $(-\pi,\pi)$.`, r`Par: $a_n=\frac2\pi\int_0^\pi x\cos nx\,dx$.`, [r`$a_0=\pi$; $a_n=\frac{2((-1)^n-1)}{\pi n^2}$: $-\frac{4}{\pi n^2}$ para $n$ ímpar.`], r`$|x|=\dfrac\pi2-\dfrac4\pi\sum_{n\text{ ímpar}}\dfrac{\cos nx}{n^2}$`),
      ex(r`Série de $x^2$ em $(-\pi,\pi)$.`, r`Par; partes duas vezes.`, [r`$a_0=\frac{2\pi^2}{3}$; $a_n=\frac{4(-1)^n}{n^2}$.`], r`$x^2=\dfrac{\pi^2}{3}+4\sum\dfrac{(-1)^n}{n^2}\cos nx$`),
    ],
    [
      ex(r`Use a série de $x^2$ em $x=\pi$ para somar $\sum\frac1{n^2}$.`, r`$\cos n\pi=(-1)^n$.`, [r`$\pi^2=\frac{\pi^2}3+4\sum\frac1{n^2}$.`], r`$\sum\dfrac1{n^2}=\dfrac{\pi^2}{6}$`),
      ex(r`Use a onda quadrada em $x=\frac\pi2$ para somar $1-\frac13+\frac15-\cdots$.`, r`$\sen\frac{n\pi}{2}$ alterna $1,-1$ nos ímpares.`, [r`$1=\frac4\pi\left(1-\frac13+\frac15-\cdots\right)$.`], r`$\dfrac\pi4$`),
      ex(r`Série de $f(x)=x$ em $(-1,1)$ (período $2$).`, r`$L=1$, ímpar.`, [r`$b_n=2\int_0^1x\sen n\pi x\,dx=\frac{2(-1)^{n+1}}{n\pi}$.`], r`$x=\dfrac2\pi\sum\dfrac{(-1)^{n+1}}{n}\sen n\pi x$`),
      ex(r`Série de senos (meio período) de $f=1$ em $(0,\pi)$.`, r`Estenda como ímpar.`, [r`É a onda quadrada.`], r`$\dfrac4\pi\sum_{n\text{ ímpar}}\dfrac{\sen nx}{n}$`),
      ex(r`O que é o fenômeno de Gibbs?`, r`Somas parciais perto de saltos.`, [r`Ficam ultrapassando o valor em cerca de $9\%$ do salto, por mais termos que se usem.`], r`Uma ultrapassagem de cerca de $9\%$ do salto perto das descontinuidades`),
    ],
    [
      ex(r`Parseval com $f=x$ em $(-\pi,\pi)$.`, r`$\frac1\pi\int x^2dx=\sum b_n^2$.`, [r`$\frac{2\pi^2}{3}=\sum\frac{4}{n^2}$.`], r`$\sum\dfrac1{n^2}=\dfrac{\pi^2}{6}$`),
      ex(r`Série de cossenos (meio período) de $f=x$ em $(0,\pi)$.`, r`Estenda como par: é $|x|$.`, [r`Mesma série de $|x|$.`], r`$\dfrac\pi2-\dfrac4\pi\sum_{n\text{ ímpar}}\dfrac{\cos nx}{n^2}$`),
      ex(r`Forma complexa: fórmula de $c_n$ no período $2\pi$.`, r`$f=\sum c_ne^{inx}$.`, [r`Ortogonalidade de $e^{inx}$.`], r`$c_n=\dfrac{1}{2\pi}\displaystyle\int_{-\pi}^{\pi}f(x)e^{-inx}dx$`),
      ex(r`Série de $|\sen x|$.`, r`Par, período $\pi$.`, [r`$a_0=\frac4\pi$ e $a_{2k}=-\frac{4}{\pi(4k^2-1)}$.`], r`$|\sen x|=\dfrac2\pi-\dfrac4\pi\sum_{k\ge1}\dfrac{\cos2kx}{4k^2-1}$`),
      ex(r`Derive termo a termo a série de $x^2$. O que sai?`, r`$\frac{d}{dx}\cos nx=-n\sen nx$.`, [r`$-4\sum\frac{(-1)^nn\sen nx}{n^2}=4\sum\frac{(-1)^{n+1}}{n}\sen nx$.`], r`A série de $2x$ (coerente com $(x^2)'=2x$)`),
    ],
  ],
  moreTopics: [],
};

export const c4ValorContorno: Lesson = {
  slug: "problema-de-valor-de-contorno",
  title: "Problema de Valor de Contorno",
  summary: "Problemas de autovalores, condições de Dirichlet, Neumann e periódicas, e a ortogonalidade das autofunções.",
  goals: [
    "Diferenciar problema de valor inicial e de contorno",
    "Encontrar autovalores e autofunções de y'' + λy = 0",
    "Usar a ortogonalidade para expandir funções",
  ],
  sections: [
    {
      id: "autovalores",
      title: "Autovalores e autofunções",
      blocks: [
        {
          type: "text",
          text: r`Num **problema de valor de contorno**, as condições são dadas em pontos diferentes (as pontas de um intervalo). Ele pode não ter solução, ter uma ou ter infinitas. O caso central é $y''+\lambda y=0$: só alguns valores de $\lambda$ (os **autovalores**) dão solução não nula (as **autofunções**).`,
        },
        {
          type: "formula",
          title: "Casos clássicos em [0, L]",
          text: r`$$\begin{array}{lll}y(0)=y(L)=0: & \lambda_n=\left(\dfrac{n\pi}{L}\right)^2, & y_n=\sen\dfrac{n\pi x}{L},\ n\ge1\\ y'(0)=y'(L)=0: & \lambda_n=\left(\dfrac{n\pi}{L}\right)^2, & y_n=\cos\dfrac{n\pi x}{L},\ n\ge0\\ y(0)=0,\ y'(L)=0: & \lambda_n=\left(\dfrac{(2n-1)\pi}{2L}\right)^2, & y_n=\sen\dfrac{(2n-1)\pi x}{2L}\end{array}$$`,
        },
        {
          type: "list",
          items: [
            r`Analise sempre $\lambda<0$, $\lambda=0$ e $\lambda>0$ separadamente.`,
            r`Com Dirichlet nas duas pontas, $\lambda\le0$ só dá a solução nula.`,
          ],
        },
        {
          type: "example",
          statement: r`Autovalores de $y''+\lambda y=0$, $y(0)=y(\pi)=0$.`,
          steps: [
            r`$\lambda=\mu^2>0$: $y=c_1\cos\mu x+c_2\sen\mu x$; $y(0)=0$ dá $c_1=0$.`,
            r`$y(\pi)=c_2\sen\mu\pi=0$ com $c_2\ne0$: $\mu=n$.`,
          ],
          answer: r`$\lambda_n=n^2$, $y_n=\sen nx$`,
        },
      ],
    },
    {
      id: "ortogonalidade",
      title: "Ortogonalidade (Sturm-Liouville)",
      blocks: [
        {
          type: "formula",
          title: "Ortogonalidade",
          text: r`$$\int_0^L\sen\frac{m\pi x}{L}\sen\frac{n\pi x}{L}dx=\begin{cases}0,&m\ne n\\\frac L2,&m=n\end{cases}$$`,
        },
        {
          type: "text",
          text: r`Em problemas de Sturm-Liouville, os autovalores são reais e as autofunções de autovalores diferentes são ortogonais. Por isso qualquer $f$ razoável se expande nelas, com coeficientes $c_n=\dfrac{\int fy_n}{\int y_n^2}$: é a mesma ideia da série de Fourier.`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Autovalores de $y''+\lambda y=0$, $y(0)=y(\pi)=0$.`, r`$\sen\mu\pi=0$.`, [r`$\mu=n$.`], r`$\lambda_n=n^2$, $y_n=\sen nx$`),
      ex(r`O mesmo em $[0,L]$.`, r`$\sen\mu L=0$.`, [r`$\mu=\frac{n\pi}{L}$.`], r`$\lambda_n=\left(\frac{n\pi}{L}\right)^2$, $y_n=\sen\frac{n\pi x}{L}$`),
      ex(r`Com $\lambda=0$ e $y(0)=y(\pi)=0$, há solução não nula?`, r`$y=c_1+c_2x$.`, [r`$c_1=0$ e $c_2\pi=0$.`], r`Não: só $y=0$`),
      ex(r`$y''+4y=0$, $y(0)=0$, $y\left(\frac\pi2\right)=0$.`, r`$y=c_2\sen2x$.`, [r`$\sen\pi=0$: vale para todo $c_2$.`], r`Infinitas soluções: $y=c\sen2x$`),
      ex(r`$y''+y=0$, $y(0)=0$, $y(\pi)=1$.`, r`$y=c\sen x$.`, [r`$y(\pi)=0\ne1$.`], r`Não tem solução`),
    ],
    [
      ex(r`Autovalores com $y'(0)=y'(\pi)=0$.`, r`$y=c_1\cos\mu x$; $\sen\mu\pi=0$.`, [r`Inclui $\lambda=0$ com $y$ constante.`], r`$\lambda_n=n^2$ ($n\ge0$), $y_n=\cos nx$`),
      ex(r`Autovalores com $y(0)=0$, $y'(L)=0$.`, r`$y=\sen\mu x$, $\cos\mu L=0$.`, [r`$\mu L=\frac{(2n-1)\pi}{2}$.`], r`$\lambda_n=\left(\frac{(2n-1)\pi}{2L}\right)^2$`),
      ex(r`Com $\lambda=-\mu^2<0$ e $y(0)=y(L)=0$, o que acontece?`, r`$y=c_1\cosh\mu x+c_2\senh\mu x$.`, [r`$c_1=0$; $\senh\mu L\ne0$, então $c_2=0$.`], r`Só a solução nula`),
      ex(r`Calcule $\int_0^\pi\sen2x\sen3x\,dx$.`, r`Ortogonalidade.`, [r`$m\ne n$.`], r`$0$`),
      ex(r`Primeiro autovalor de $y''+\lambda y=0$, $y(0)=y(1)=0$.`, r`$\lambda_n=(n\pi)^2$.`, [r`$n=1$.`], r`$\lambda_1=\pi^2$, $y_1=\sen\pi x$`),
    ],
    [
      ex(r`Condições periódicas em $[-\pi,\pi]$: $y(-\pi)=y(\pi)$ e $y'(-\pi)=y'(\pi)$.`, r`Os dois, seno e cosseno, servem.`, [r`$\lambda=n^2$, e para $n\ge1$ há duas autofunções.`], r`$\lambda_n=n^2$: $1$, $\cos nx$ e $\sen nx$`),
      ex(r`Autovalores com $y'(0)=0$ e $y(\pi)=0$.`, r`$y=\cos\mu x$, $\cos\mu\pi=0$.`, [r`$\mu=\frac{2n-1}{2}$.`], r`$\lambda_n=\left(\frac{2n-1}{2}\right)^2$, $y_n=\cos\frac{(2n-1)x}{2}$`),
      ex(r`Expanda $f=1$ em $\sen nx$ no intervalo $(0,\pi)$.`, r`$c_n=\frac{2}{\pi}\int_0^\pi\sen nx\,dx$.`, [r`$c_n=\frac{4}{n\pi}$ para ímpares, $0$ para pares.`], r`$1=\dfrac4\pi\sum_{n\text{ ímpar}}\dfrac{\sen nx}{n}$`),
      ex(r`$y''+y=0$, $y(0)=0$, $y(\pi)=0$: quantas soluções?`, r`$y=c\sen x$.`, [r`Qualquer $c$ serve.`], r`Infinitas`),
      ex(r`$y''-y=0$, $y(0)=0$, $y(1)=1$.`, r`$y=c\senh x$.`, [r`$c\senh1=1$.`], r`$y=\dfrac{\senh x}{\senh1}$`),
    ],
    [
      ex(r`Condição de Robin: $y''+\lambda y=0$, $y(0)=0$, $y'(1)+y(1)=0$. Que equação dá os autovalores?`, r`$y=\sen\mu x$.`, [r`$\mu\cos\mu+\sen\mu=0$.`], r`$\tg\mu=-\mu$, com $\lambda=\mu^2$ (equação transcendente)`),
      ex(r`Coluna de comprimento $L$ biapoiada: $EIy''+Py=0$, $y(0)=y(L)=0$. Carga crítica?`, r`$\lambda=\frac{P}{EI}$.`, [r`Primeiro autovalor $\frac{\pi^2}{L^2}$.`], r`$P_{cr}=\dfrac{\pi^2EI}{L^2}$ (Euler)`),
      ex(r`Por que as autofunções de Sturm-Liouville são ortogonais?`, r`Integre por partes $y_m(py_n')'-y_n(py_m')'$.`, [r`Com as condições de contorno os termos de fronteira somem, sobrando $(\lambda_n-\lambda_m)\int y_my_n=0$.`], r`Se $\lambda_m\ne\lambda_n$, então $\int y_my_nw\,dx=0$`),
      ex(r`$x^2y''+xy'+\lambda y=0$, $y(1)=y(e)=0$.`, r`Euler: $y=x^m$ com $m^2+\lambda=0$.`, [r`$y=c_1\cos(\mu\ln x)+c_2\sen(\mu\ln x)$; $y(1)=0$ dá $c_1=0$; $\sen\mu=0$.`], r`$\lambda_n=n^2\pi^2$, $y_n=\sen(n\pi\ln x)$`),
      ex(r`$y''=1$, $y(0)=y(1)=0$.`, r`Integre duas vezes.`, [r`$y=\frac{x^2}{2}+c_1x+c_2$; $c_2=0$, $c_1=-\frac12$.`], r`$y=\dfrac{x^2-x}{2}$`),
    ],
  ],
  moreTopics: [],
};

export const c4Calor: Lesson = {
  slug: "edp-equacoes-do-calor",
  title: "EDP - Equações do Calor",
  summary: "Separação de variáveis para a equação do calor, extremidades a temperatura fixa ou isoladas, e o estado estacionário.",
  goals: [
    "Separar variáveis na equação do calor",
    "Montar a solução como série com os coeficientes de Fourier",
    "Tratar extremidades isoladas e temperaturas não nulas",
  ],
  sections: [
    {
      id: "separacao",
      title: "Separação de variáveis",
      blocks: [
        {
          type: "formula",
          title: "Equação do calor numa barra",
          text: r`$$u_t=k\,u_{xx},\quad0<x<L,\ t>0,\qquad u(0,t)=u(L,t)=0,\qquad u(x,0)=f(x)$$`,
        },
        {
          type: "list",
          items: [
            r`Tente $u=X(x)T(t)$: $\dfrac{T'}{kT}=\dfrac{X''}{X}=-\lambda$.`,
            r`$X''+\lambda X=0$ com $X(0)=X(L)=0$: $\lambda_n=\left(\frac{n\pi}{L}\right)^2$, $X_n=\sen\frac{n\pi x}{L}$.`,
            r`$T'=-k\lambda T$: $T_n=e^{-k\lambda_nt}$.`,
            r`Superponha e ajuste a condição inicial com a série de senos de $f$.`,
          ],
        },
        {
          type: "formula",
          title: "Solução",
          text: r`$$u(x,t)=\sum_{n=1}^{\infty}b_n\,e^{-k(n\pi/L)^2t}\sen\frac{n\pi x}{L},\qquad b_n=\frac2L\int_0^Lf(x)\sen\frac{n\pi x}{L}dx$$`,
        },
      ],
    },
    {
      id: "variacoes",
      title: "Outras condições",
      blocks: [
        {
          type: "list",
          items: [
            r`**Extremidades isoladas** ($u_x=0$ nas pontas): use cossenos; $u\to\frac{a_0}{2}$, a temperatura média inicial.`,
            r`**Temperaturas fixas não nulas** $u(0,t)=T_1$, $u(L,t)=T_2$: escreva $u=v+w$, com $w=T_1+(T_2-T_1)\frac xL$ (estado estacionário) e $v$ com pontas zeradas.`,
            r`Os modos altos decaem muito mais rápido ($e^{-kn^2\pi^2t/L^2}$): depois de um tempo, sobra o primeiro modo.`,
          ],
        },
        {
          type: "example",
          statement: r`Resolva com $L=1$, $k=1$ e $u(x,0)=\sen\pi x$.`,
          steps: [
            r`A condição inicial já é o modo $n=1$: $b_1=1$ e os demais são $0$.`,
          ],
          answer: r`$u=e^{-\pi^2t}\sen\pi x$`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Forma geral da solução com pontas a $0$ grau.`, r`Separação de variáveis.`, [r`Modos $\sen\frac{n\pi x}{L}$ com decaimento exponencial.`], r`$u=\sum b_ne^{-k(n\pi/L)^2t}\sen\frac{n\pi x}{L}$`),
      ex(r`$L=1$, $k=1$, $u(x,0)=\sen\pi x$.`, r`Só o modo $1$.`, [r`$b_1=1$.`], r`$u=e^{-\pi^2t}\sen\pi x$`),
      ex(r`Com as pontas a $0$ grau, para onde vai $u$ quando $t\to\infty$?`, r`Todos os modos decaem.`, [r`$e^{-k\lambda_nt}\to0$.`], r`$u\to0$`),
      ex(r`Estado estacionário com $u(0)=0$ e $u(L)=100$.`, r`$u_{xx}=0$: reta.`, [r`$u=\frac{100x}{L}$.`], r`$u=\dfrac{100x}{L}$`),
      ex(r`A equação do calor é elíptica, parabólica ou hiperbólica?`, r`$B^2-4AC$ com só $u_{xx}$ de 2ª ordem.`, [r`$A=k$, $B=C=0$: discriminante $0$.`], r`Parabólica`),
    ],
    [
      ex(r`$L=1$, $u(x,0)=3\sen2\pi x-\sen5\pi x$.`, r`Já está em modos.`, [r`$b_2=3$, $b_5=-1$.`], r`$u=3e^{-4\pi^2kt}\sen2\pi x-e^{-25\pi^2kt}\sen5\pi x$`),
      ex(r`Com as pontas isoladas, para onde vai a temperatura?`, r`Modo $n=0$ não decai.`, [r`$u\to\frac{a_0}{2}=\frac1L\int_0^Lf$.`], r`Para a média da temperatura inicial`),
      ex(r`Que EDOs saem de $u=X(x)T(t)$ em $u_t=ku_{xx}$?`, r`Separe.`, [r`$\frac{T'}{kT}=\frac{X''}{X}=-\lambda$.`], r`$X''+\lambda X=0$ e $T'+k\lambda T=0$`),
      ex(r`$u(x,0)=100$ com pontas a $0$: coeficientes.`, r`$b_n=\frac2L\int_0^L100\sen\frac{n\pi x}{L}dx$.`, [r`$b_n=\frac{200(1-(-1)^n)}{n\pi}$.`], r`$b_n=\dfrac{400}{n\pi}$ para $n$ ímpar e $0$ para par`),
      ex(r`Qual modo decai mais rápido?`, r`Expoente $-k(n\pi/L)^2t$.`, [r`Cresce com $n^2$.`], r`Os de $n$ maior (frequência mais alta)`),
    ],
    [
      ex(r`Pontas isoladas, $L=\pi$, $u(x,0)=1+\cos2x$.`, r`Série de cossenos: já está pronta.`, [r`O termo $1$ não decai; $\cos2x$ decai com $e^{-4kt}$.`], r`$u=1+e^{-4kt}\cos2x$`),
      ex(r`$u(0,t)=10$, $u(L,t)=50$. Como montar a solução?`, r`Tire o estado estacionário.`, [r`$w=10+40\frac xL$ e $v=u-w$ tem pontas nulas.`], r`$u=10+\dfrac{40x}{L}+\sum b_ne^{-k(n\pi/L)^2t}\sen\frac{n\pi x}{L}$`),
      ex(r`Quanto tempo até o primeiro modo cair a $1\%$?`, r`$e^{-k\pi^2t/L^2}=0{,}01$.`, [r`$t=\frac{L^2\ln100}{k\pi^2}$.`], r`$t=\dfrac{L^2\ln100}{k\pi^2}\approx0{,}47\dfrac{L^2}{k}$`),
      ex(r`Pontas isoladas, $L=\pi$, $u(x,0)=x$: limite quando $t\to\infty$.`, r`Média de $x$ em $[0,\pi]$.`, [r`$\frac1\pi\int_0^\pi x\,dx$.`], r`$\dfrac\pi2$`),
      ex(r`$u=e^{-t}\sen x$ satisfaz $u_t=u_{xx}$?`, r`Derive.`, [r`$u_t=-e^{-t}\sen x$ e $u_{xx}=-e^{-t}\sen x$.`], r`Sim`),
    ],
    [
      ex(r`Estado estacionário de $u_t=u_{xx}+2$, $u(0)=u(1)=0$.`, r`$u''=-2$.`, [r`$u=-x^2+c_1x$; $u(1)=0$ dá $c_1=1$.`], r`$u=x(1-x)$`),
      ex(r`Autofunções com $u(0,t)=0$ e $u_x(L,t)=0$.`, r`$X(0)=0$, $X'(L)=0$.`, [r`$\cos\mu L=0$.`], r`$\sen\dfrac{(2n-1)\pi x}{2L}$`),
      ex(r`Mostre que $E(t)=\int_0^Lu^2dx$ não cresce (pontas a $0$).`, r`Derive e integre por partes.`, [r`$E'=2k\int uu_{xx}=-2k\int u_x^2\le0$.`], r`$E'(t)\le0$`),
      ex(r`O que diz o princípio do máximo para o calor?`, r`Onde fica o máximo de $u$?`, [r`Não se formam picos novos no interior.`], r`O máximo é atingido em $t=0$ ou nas extremidades`),
      ex(r`Unidade da difusividade $k$ no SI.`, r`$u_t=ku_{xx}$.`, [r`$\frac{[u]}{\text{s}}=k\frac{[u]}{\text{m}^2}$.`], r`m²/s`),
    ],
  ],
  moreTopics: [],
};

export const c4Onda: Lesson = {
  slug: "edp-equacao-da-onda",
  title: "EDP - Equação da Onda",
  summary: "Corda vibrante com pontas fixas por separação de variáveis, modos normais e a solução de d'Alembert.",
  goals: [
    "Resolver a corda vibrante por separação de variáveis",
    "Interpretar modos normais e frequências",
    "Usar a fórmula de d'Alembert na corda infinita",
  ],
  sections: [
    {
      id: "corda",
      title: "Corda com pontas fixas",
      blocks: [
        {
          type: "formula",
          title: "Equação da onda",
          text: r`$$u_{tt}=c^2u_{xx},\qquad u(0,t)=u(L,t)=0,\qquad u(x,0)=f(x),\quad u_t(x,0)=g(x)$$ Numa corda, $c=\sqrt{T/\mu}$ (tensão sobre densidade linear).`,
        },
        {
          type: "formula",
          title: "Solução por modos",
          text: r`$$u=\sum_{n=1}^{\infty}\left[A_n\cos\frac{n\pi ct}{L}+B_n\sen\frac{n\pi ct}{L}\right]\sen\frac{n\pi x}{L}$$ $$A_n=\frac2L\int_0^Lf\sen\frac{n\pi x}{L}dx,\qquad B_n=\frac{2}{n\pi c}\int_0^Lg\sen\frac{n\pi x}{L}dx$$`,
        },
        {
          type: "text",
          text: r`Cada termo é um **modo normal**, com frequência $f_n=\dfrac{nc}{2L}$. O primeiro é a fundamental; os outros são harmônicos. O modo $n$ tem $n-1$ nós internos.`,
        },
      ],
    },
    {
      id: "dalembert",
      title: "D'Alembert",
      blocks: [
        {
          type: "formula",
          title: "Fórmula de d'Alembert (corda infinita)",
          text: r`$$u(x,t)=\frac{f(x-ct)+f(x+ct)}{2}+\frac{1}{2c}\int_{x-ct}^{x+ct}g(s)\,ds$$`,
        },
        {
          type: "text",
          text: r`A forma inicial se divide em duas ondas iguais, uma para cada lado, com velocidade $c$. Uma onda estacionária é exatamente a soma de duas ondas viajando em sentidos opostos.`,
        },
        {
          type: "example",
          statement: r`Corda com $L=1$, $c=1$, $u(x,0)=\sen\pi x$ e $u_t(x,0)=0$.`,
          steps: [r`Só o modo $1$, com $A_1=1$ e $B_1=0$.`],
          answer: r`$u=\cos(\pi t)\sen(\pi x)$`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Forma geral da solução da corda de pontas fixas.`, r`Separação: $X=\sen\frac{n\pi x}{L}$.`, [r`$T''+\left(\frac{n\pi c}{L}\right)^2T=0$.`], r`$u=\sum\left[A_n\cos\frac{n\pi ct}{L}+B_n\sen\frac{n\pi ct}{L}\right]\sen\frac{n\pi x}{L}$`),
      ex(r`Frequências naturais da corda.`, r`$\omega_n=\frac{n\pi c}{L}$.`, [r`$f_n=\frac{\omega_n}{2\pi}$.`], r`$f_n=\dfrac{nc}{2L}$`),
      ex(r`Corda com $L=1$ m e $c=2$ m/s: frequência fundamental.`, r`$f_1=\frac{c}{2L}$.`, [r`$\frac22$.`], r`$1$ Hz`),
      ex(r`$L=1$, $c=1$, $u(x,0)=\sen\pi x$, $u_t(x,0)=0$.`, r`Só $A_1$.`, [r`$A_1=1$.`], r`$u=\cos\pi t\,\sen\pi x$`),
      ex(r`A equação da onda é de que tipo?`, r`$u_{tt}-c^2u_{xx}$.`, [r`Discriminante $4c^2>0$.`], r`Hiperbólica`),
    ],
    [
      ex(r`Escreva a fórmula de d'Alembert.`, r`Duas ondas viajando mais a parte da velocidade.`, [r`Soma das translações de $f$ e integral de $g$.`], r`$u=\frac{f(x-ct)+f(x+ct)}{2}+\frac1{2c}\int_{x-ct}^{x+ct}g$`),
      ex(r`$L=1$, $c=1$, $u(x,0)=0$, $u_t(x,0)=\sen\pi x$.`, r`$B_1\pi=1$.`, [r`$B_1=\frac1\pi$.`], r`$u=\dfrac{\sen\pi t\,\sen\pi x}{\pi}$`),
      ex(r`$L=\pi$, $c=1$, $u(x,0)=\sen x+2\sen3x$, $u_t=0$.`, r`Dois modos.`, [r`$A_1=1$, $A_3=2$.`], r`$u=\cos t\sen x+2\cos3t\sen3x$`),
      ex(r`Verifique que $u=\sen(x-ct)$ resolve a equação.`, r`Derive.`, [r`$u_{tt}=-c^2\sen(x-ct)$ e $u_{xx}=-\sen(x-ct)$.`], r`Sim: $u_{tt}=c^2u_{xx}$`),
      ex(r`Qual o período do movimento da corda?`, r`O modo fundamental.`, [r`$T_1=\frac{1}{f_1}$; os outros modos têm período submúltiplo.`], r`$\dfrac{2L}{c}$`),
    ],
    [
      ex(r`Corda de comprimento $L$ puxada no meio até altura $h$ e solta: coeficientes.`, r`$f$ é um triângulo; integre por partes.`, [r`$A_n=\frac{8h}{n^2\pi^2}\sen\frac{n\pi}{2}$.`], r`$A_n=\dfrac{8h}{n^2\pi^2}\sen\dfrac{n\pi}{2}$ e $B_n=0$`),
      ex(r`Corda infinita, $u(x,0)=e^{-x^2}$, $u_t(x,0)=0$.`, r`d'Alembert.`, [r`Duas metades viajando.`], r`$u=\dfrac{e^{-(x-ct)^2}+e^{-(x+ct)^2}}{2}$`),
      ex(r`Corda infinita, $u(x,0)=0$, $u_t(x,0)=1$.`, r`$\frac1{2c}\int_{x-ct}^{x+ct}1\,ds$.`, [r`$\frac{2ct}{2c}$.`], r`$u=t$`),
      ex(r`Tensão $100$ N e densidade $0{,}01$ kg/m. Velocidade da onda?`, r`$c=\sqrt{T/\mu}$.`, [r`$\sqrt{10\,000}$.`], r`$100$ m/s`),
      ex(r`Dobrando a tensão, o que acontece com as frequências?`, r`$f\propto c\propto\sqrt T$.`, [r`Fator $\sqrt2$.`], r`Ficam multiplicadas por $\sqrt2$`),
    ],
    [
      ex(r`Energia da corda e o que acontece com ela.`, r`Cinética mais potencial.`, [r`$E'=\int(u_tu_{tt}+c^2u_xu_{xt})=0$ por partes, com as pontas fixas.`], r`$E=\frac12\int_0^L\left(u_t^2+c^2u_x^2\right)dx$ é constante`),
      ex(r`Escreva $\sen\frac{n\pi x}{L}\cos\frac{n\pi ct}{L}$ como soma de ondas viajantes.`, r`$\sen a\cos b=\frac12[\sen(a-b)+\sen(a+b)]$.`, [r`$a-b=\frac{n\pi(x-ct)}{L}$, $a+b=\frac{n\pi(x+ct)}{L}$.`], r`$\frac12\left[\sen\frac{n\pi(x-ct)}{L}+\sen\frac{n\pi(x+ct)}{L}\right]$`),
      ex(r`Onde ficam os nós internos do 3º modo?`, r`$\sen\frac{3\pi x}{L}=0$.`, [r`$x=\frac L3,\frac{2L}3$.`], r`$x=\dfrac L3$ e $x=\dfrac{2L}{3}$`),
      ex(r`Corda presa em $x=0$ e livre em $x=L$ ($u_x=0$). Modos?`, r`$X(0)=0$, $X'(L)=0$.`, [r`$\cos\mu L=0$.`], r`$\sen\dfrac{(2n-1)\pi x}{2L}$`),
      ex(r`Corda puxada no meio: por que os harmônicos pares não aparecem?`, r`$\sen\frac{n\pi}{2}$.`, [r`Para $n$ par, $\sen\frac{n\pi}{2}=0$.`], r`Os modos pares têm nó no ponto em que a corda foi puxada`),
    ],
  ],
  moreTopics: [],
};

export const c4Laplace2D: Lesson = {
  slug: "edp-equacao-de-laplace",
  title: "EDP - Equação de Laplace",
  summary: "Funções harmônicas, problema de Dirichlet no retângulo e no disco, valor médio e princípio do máximo.",
  goals: [
    "Reconhecer funções harmônicas",
    "Resolver o problema de Dirichlet num retângulo por separação",
    "Resolver no disco em coordenadas polares",
  ],
  sections: [
    {
      id: "retangulo",
      title: "No retângulo",
      blocks: [
        {
          type: "formula",
          title: "Equação de Laplace",
          text: r`$$\nabla^2u=u_{xx}+u_{yy}=0$$ Descreve estados estacionários (temperatura que não muda mais, potencial elétrico sem cargas). As soluções são as funções **harmônicas**.`,
        },
        {
          type: "list",
          items: [
            r`Retângulo $0<x<a$, $0<y<b$, com $u=0$ em três lados e $u(x,b)=f(x)$.`,
            r`$u=XY$: $X''+\lambda X=0$ (com zeros nas pontas) e $Y''-\lambda Y=0$ (com $Y(0)=0$).`,
            r`Resultado: $u=\sum c_n\sen\frac{n\pi x}{a}\senh\frac{n\pi y}{a}$, com $c_n\senh\frac{n\pi b}{a}=\frac2a\int_0^af\sen\frac{n\pi x}{a}dx$.`,
            r`Com dados não nulos em mais de um lado, resolva um problema para cada lado e some (superposição).`,
          ],
        },
      ],
    },
    {
      id: "disco",
      title: "No disco",
      blocks: [
        {
          type: "formula",
          title: "Laplace em polares e o disco",
          text: r`$$u_{rr}+\frac1ru_r+\frac{1}{r^2}u_{\theta\theta}=0,\qquad u(r,\theta)=\frac{a_0}{2}+\sum r^n\left(a_n\cos n\theta+b_n\sen n\theta\right)$$ No disco unitário, $a_n$ e $b_n$ são os coeficientes de Fourier do valor na borda.`,
        },
        {
          type: "list",
          items: [
            r`**Valor médio:** o valor no centro é a média dos valores na circunferência.`,
            r`**Princípio do máximo:** máximo e mínimo de uma função harmônica ficam na fronteira; daí sai a unicidade do problema de Dirichlet.`,
          ],
        },
        {
          type: "example",
          statement: r`Disco unitário com $u(1,\theta)=1+\sen2\theta$.`,
          steps: [r`Já está em série de Fourier: $\frac{a_0}{2}=1$ e $b_2=1$.`],
          answer: r`$u=1+r^2\sen2\theta$`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`A equação de Laplace é de que tipo?`, r`$u_{xx}+u_{yy}$.`, [r`$B^2-4AC=-4<0$.`], r`Elíptica`),
      ex(r`$u=x^2-y^2$ é harmônica?`, r`Some $u_{xx}+u_{yy}$.`, [r`$2-2=0$.`], r`Sim`),
      ex(r`$u=x^2+y^2$ é harmônica?`, r`Some $u_{xx}+u_{yy}$.`, [r`$2+2=4$.`], r`Não`),
      ex(r`De onde aparece a equação de Laplace no problema do calor?`, r`$u_t=k\nabla^2u$.`, [r`No regime estacionário, $u_t=0$.`], r`É o estado estacionário da equação do calor`),
      ex(r`$u=e^x\sen y$ é harmônica?`, r`Some $u_{xx}+u_{yy}$.`, [r`$e^x\sen y-e^x\sen y=0$.`], r`Sim`),
    ],
    [
      ex(r`Forma da solução no retângulo com dado só em $y=b$.`, r`Senos em $x$, $\senh$ em $y$.`, [r`$Y(0)=0$ pede $\senh$.`], r`$u=\sum c_n\sen\frac{n\pi x}{a}\senh\frac{n\pi y}{a}$`),
      ex(r`O mesmo com $f(x)=\sen\frac{\pi x}{a}$.`, r`Só $n=1$.`, [r`$c_1\senh\frac{\pi b}{a}=1$.`], r`$u=\dfrac{\sen\frac{\pi x}{a}\senh\frac{\pi y}{a}}{\senh\frac{\pi b}{a}}$`),
      ex(r`Que EDOs saem de $u=X(x)Y(y)$?`, r`$\frac{X''}{X}=-\frac{Y''}{Y}=-\lambda$.`, [r`Separe.`], r`$X''+\lambda X=0$ e $Y''-\lambda Y=0$`),
      ex(r`Onde uma função harmônica atinge o máximo numa região limitada?`, r`Princípio do máximo.`, [r`Não pode haver máximo estrito no interior.`], r`Na fronteira`),
      ex(r`Laplaciano em coordenadas polares.`, r`Mude de variáveis.`, [r`Termos em $r$ e $\theta$.`], r`$u_{rr}+\frac1ru_r+\frac1{r^2}u_{\theta\theta}$`),
    ],
    [
      ex(r`Disco unitário com $u(1,\theta)=\cos\theta$.`, r`$a_1=1$.`, [r`$u=r\cos\theta$.`], r`$u=r\cos\theta=x$`),
      ex(r`Disco unitário com $u(1,\theta)=1+\sen2\theta$.`, r`$\frac{a_0}{2}=1$, $b_2=1$.`, [r`Multiplique por $r^2$.`], r`$u=1+r^2\sen2\theta$`),
      ex(r`No exercício anterior, quanto vale $u$ no centro?`, r`Valor médio.`, [r`Média de $1+\sen2\theta$ é $1$.`], r`$1$`),
      ex(r`Quadrado unitário, $u(x,1)=\sen\pi x$, zero nos outros lados. Valor no centro?`, r`$u=\frac{\sen\pi x\senh\pi y}{\senh\pi}$.`, [r`$\frac{\senh(\pi/2)}{\senh\pi}=\frac{1}{2\cosh(\pi/2)}$.`], r`$\approx0{,}20$`),
      ex(r`Retângulo com dados não nulos em dois lados: como resolver?`, r`Linearidade.`, [r`Um problema para cada lado, com zero nos outros; some.`], r`Por superposição de dois problemas`),
    ],
    [
      ex(r`Solução radial entre $r=1$ e $r=e$, com $u(1)=0$ e $u(e)=1$.`, r`$u''+\frac{u'}{r}=0$: $u=A+B\ln r$.`, [r`$A=0$ e $B=1$.`], r`$u=\ln r$`),
      ex(r`Disco unitário com $u(1,\theta)=\cos^2\theta$.`, r`$\cos^2\theta=\frac{1+\cos2\theta}{2}$.`, [r`O termo $\cos2\theta$ ganha $r^2$.`], r`$u=\dfrac12+\dfrac{r^2\cos2\theta}{2}$`),
      ex(r`Por que o problema de Dirichlet tem solução única?`, r`Diferença de duas soluções.`, [r`$w=u_1-u_2$ é harmônica e zero na fronteira; pelo princípio do máximo, $w\equiv0$.`], r`Pelo princípio do máximo`),
      ex(r`Condição necessária para o problema de Neumann $\partial u/\partial n=g$ ter solução.`, r`Teorema da divergência.`, [r`$\oint\frac{\partial u}{\partial n}=\iint\nabla^2u=0$.`], r`$\oint g\,ds=0$`),
      ex(r`$u=\ln(x^2+y^2)$ é harmônica?`, r`Em polares, $u=2\ln r$.`, [r`$u_{rr}+\frac{u_r}{r}=-\frac{2}{r^2}+\frac{2}{r^2}=0$.`], r`Sim, fora da origem`),
    ],
  ],
  moreTopics: [],
};

export const c4EdpQuaisquer: Lesson = {
  slug: "edp-equacoes-quaisquer",
  title: "EDP - Equações Quaisquer",
  summary: "Classificação de EDPs de 2ª ordem, equações de 1ª ordem por características e separação de variáveis em outros casos.",
  goals: [
    "Classificar uma EDP de 2ª ordem pelo discriminante",
    "Resolver EDPs lineares de 1ª ordem pelas características",
    "Adaptar a separação de variáveis a outras equações",
  ],
  sections: [
    {
      id: "classificacao",
      title: "Classificação",
      blocks: [
        {
          type: "formula",
          title: "EDP linear de 2ª ordem",
          text: r`$$Au_{xx}+Bu_{xy}+Cu_{yy}+\cdots=0:\qquad B^2-4AC\begin{cases}<0&\text{elíptica (Laplace)}\\=0&\text{parabólica (calor)}\\>0&\text{hiperbólica (onda)}\end{cases}$$`,
        },
        {
          type: "text",
          text: r`Se os coeficientes dependem de $x$ e $y$, o tipo pode mudar de uma região para outra. Uma troca de variáveis leva cada tipo à sua **forma canônica**; para a onda, $\xi=x+y$, $\eta=x-y$ transforma $u_{xx}-u_{yy}=0$ em $u_{\xi\eta}=0$.`,
        },
      ],
    },
    {
      id: "primeira-ordem",
      title: "Primeira ordem e outras técnicas",
      blocks: [
        {
          type: "formula",
          title: "Características",
          text: r`$$au_x+bu_y=0\ \Rightarrow\ u\text{ é constante nas retas }bx-ay=\text{const}\ \Rightarrow\ u=f(bx-ay)$$ Para $u_t+cu_x=0$: $u=f(x-ct)$, uma onda que só translada.`,
        },
        {
          type: "list",
          items: [
            r`**Separação** funciona em muitas equações lineares: tente $u=X(x)Y(y)$ e iguale as duas razões a uma constante.`,
            r`**Termo fonte** que não depende de $t$: tire primeiro o estado estacionário.`,
            r`**Troca de função:** em $u_t=u_{xx}-u$, faça $u=e^{-t}v$ e caia na equação do calor.`,
          ],
        },
        {
          type: "example",
          statement: r`Resolva $u_t+3u_x=0$ com $u(x,0)=\sen x$.`,
          steps: [r`Solução geral $u=f(x-3t)$.`, r`Em $t=0$: $f(x)=\sen x$.`],
          answer: r`$u=\sen(x-3t)$`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Classifique $u_{xx}+4u_{xy}+u_{yy}=0$.`, r`$B^2-4AC$.`, [r`$16-4$.`], r`Hiperbólica`),
      ex(r`Classifique $u_{xx}+u_{xy}+u_{yy}=0$.`, r`$B^2-4AC$.`, [r`$1-4<0$.`], r`Elíptica`),
      ex(r`Classifique $u_{xx}+2u_{xy}+u_{yy}=0$.`, r`$B^2-4AC$.`, [r`$4-4=0$.`], r`Parabólica`),
      ex(r`Solução geral de $u_x+u_y=0$.`, r`Constante nas retas $x-y=$ const.`, [r`$u=f(x-y)$.`], r`$u=f(x-y)$`),
      ex(r`$u_t+u\,u_x=0$ é linear?`, r`Olhe o termo $uu_x$.`, [r`Produto de $u$ por derivada de $u$.`], r`Não: é não linear (equação de Burgers sem viscosidade)`),
    ],
    [
      ex(r`$u_t+3u_x=0$, $u(x,0)=\sen x$.`, r`$u=f(x-3t)$.`, [r`$f=\sen$.`], r`$u=\sen(x-3t)$`),
      ex(r`Separe $u_x=u_y$.`, r`$\frac{X'}{X}=\frac{Y'}{Y}=k$.`, [r`$X=e^{kx}$, $Y=e^{ky}$.`], r`$u=Ce^{k(x+y)}$`),
      ex(r`Classifique $xu_{xx}+u_{yy}=0$.`, r`$B^2-4AC=-4x$.`, [r`Depende do sinal de $x$.`], r`Elíptica para $x>0$, hiperbólica para $x<0$, parabólica em $x=0$`),
      ex(r`Solução geral de $u_{xy}=0$.`, r`Integre em $y$ e depois em $x$.`, [r`$u_x=F(x)$, então $u=f(x)+g(y)$.`], r`$u=f(x)+g(y)$`),
      ex(r`Em $u_t=u_{xx}-u$, que troca leva à equação do calor?`, r`Tente $u=e^{-t}v$.`, [r`$u_t=e^{-t}(v_t-v)$ e $u_{xx}-u=e^{-t}(v_{xx}-v)$.`], r`$u=e^{-t}v$, com $v_t=v_{xx}$`),
    ],
    [
      ex(r`Solução geral de $u_{xx}-u_{yy}=0$.`, r`Fatore o operador.`, [r`$(\partial_x-\partial_y)(\partial_x+\partial_y)u=0$.`], r`$u=f(x+y)+g(x-y)$`),
      ex(r`Resolva $u_x+2xu_y=0$.`, r`Características: $\frac{dy}{dx}=2x$.`, [r`$y-x^2=$ const.`], r`$u=f(y-x^2)$`),
      ex(r`Calor no quadrado unitário, $u_t=u_{xx}+u_{yy}$, bordas a $0$: modos.`, r`Separe em $x$, $y$ e $t$.`, [r`$\lambda=(m^2+n^2)\pi^2$.`], r`$e^{-(m^2+n^2)\pi^2t}\sen m\pi x\sen n\pi y$`),
      ex(r`Classifique a equação de Tricomi, $yu_{xx}+u_{yy}=0$.`, r`$B^2-4AC=-4y$.`, [r`Sinal de $y$.`], r`Elíptica para $y>0$ e hiperbólica para $y<0$`),
      ex(r`$u_t=u_{xx}+\sen x$ em $(0,\pi)$, bordas a $0$ e $u(x,0)=0$.`, r`Tente $u=T(t)\sen x$.`, [r`$T'=-T+1$, $T(0)=0$: $T=1-e^{-t}$.`], r`$u=(1-e^{-t})\sen x$`),
    ],
    [
      ex(r`Forma canônica de $u_{xx}-u_{yy}=0$ com $\xi=x+y$, $\eta=x-y$.`, r`Regra da cadeia.`, [r`$u_{xx}-u_{yy}=4u_{\xi\eta}$.`], r`$u_{\xi\eta}=0$`),
      ex(r`Membrana quadrada de lado $L$: frequências dos modos.`, r`$u_{tt}=c^2\nabla^2u$.`, [r`$\omega_{mn}=\frac{c\pi}{L}\sqrt{m^2+n^2}$.`], r`Proporcionais a $\sqrt{m^2+n^2}$ (não são múltiplos inteiros)`),
      ex(r`$u_t+u_x=-u$, $u(x,0)=f(x)$.`, r`Ao longo de $x-t=$ const, $\frac{du}{dt}=-u$.`, [r`$u$ decai como $e^{-t}$ enquanto translada.`], r`$u=e^{-t}f(x-t)$`),
      ex(r`Poisson no disco: $\nabla^2u=-2$, $u=0$ em $r=1$, solução radial.`, r`$u''+\frac{u'}{r}=-2$.`, [r`$u=\frac{1-r^2}{2}$: $u''+\frac{u'}{r}=-1-1$.`], r`$u=\dfrac{1-r^2}{2}$`),
      ex(r`Classifique $u_{tt}+u_t=u_{xx}$.`, r`Só a parte de 2ª ordem decide.`, [r`$u_{tt}-u_{xx}$: discriminante $>0$.`], r`Hiperbólica (equação do telégrafo)`),
    ],
  ],
  moreTopics: [],
};
