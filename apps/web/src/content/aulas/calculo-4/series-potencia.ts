import { ex, r } from "../algebra-linear/helpers";
import type { Lesson } from "../types";

export const c4SeriesPotencia: Lesson = {
  slug: "series-de-potencia",
  title: "Séries de Potência",
  summary: "Raio e intervalo de convergência, derivar e integrar termo a termo e representar funções por séries.",
  goals: [
    "Calcular o raio e o intervalo de convergência",
    "Testar as extremidades do intervalo",
    "Obter novas séries derivando e integrando a geométrica",
  ],
  sections: [
    {
      id: "raio",
      title: "Raio e intervalo de convergência",
      blocks: [
        {
          type: "text",
          text: r`Uma **série de potências** centrada em $a$ é $\sum_{n=0}^{\infty}c_n(x-a)^n$. Para cada $x$ ela vira uma série numérica, que pode convergir ou não. Sempre existe um **raio** $R$: converge para $|x-a|<R$ e diverge para $|x-a|>R$.`,
        },
        {
          type: "formula",
          title: "Raio pelo teste da razão",
          text: r`$$\frac1R=\lim\left|\frac{c_{n+1}}{c_n}\right|\qquad(R=\infty\text{ se o limite é }0;\ R=0\text{ se é }\infty)$$`,
        },
        {
          type: "warning",
          text: r`Nas extremidades $x=a\pm R$ o teste da razão dá $L=1$: cada ponta precisa ser testada à parte (p-série, Leibniz, termo geral).`,
        },
        {
          type: "example",
          statement: r`Intervalo de convergência de $\displaystyle\sum_{n\ge1}\frac{(x-3)^n}{n}$.`,
          steps: [
            r`$\left|\dfrac{c_{n+1}}{c_n}\right|=\dfrac{n}{n+1}\to1$: $R=1$, centro $3$.`,
            r`$x=4$: $\sum\frac1n$, diverge. $x=2$: $\sum\frac{(-1)^n}{n}$, converge.`,
          ],
          answer: r`$[2,\,4)$`,
        },
      ],
    },
    {
      id: "operacoes",
      title: "Derivar, integrar e representar funções",
      blocks: [
        {
          type: "formula",
          title: "A série-mãe",
          text: r`$$\frac{1}{1-x}=\sum_{n=0}^{\infty}x^n=1+x+x^2+\cdots,\qquad|x|<1$$`,
        },
        {
          type: "text",
          text: r`Dentro do raio, a série pode ser **derivada e integrada termo a termo**, e o raio não muda. Trocando $x$ por outra expressão (como $-x$, $x^2$, $2x$) obtém-se muitas outras.`,
        },
        {
          type: "list",
          items: [
            r`$\dfrac{1}{1+x}=\sum(-1)^nx^n$ e, integrando, $\ln(1+x)=\sum_{n\ge1}\dfrac{(-1)^{n+1}x^n}{n}$, para $-1<x\le1$.`,
            r`$\dfrac{1}{1+x^2}=\sum(-1)^nx^{2n}$ e, integrando, $\arctg x=\sum\dfrac{(-1)^nx^{2n+1}}{2n+1}$, para $-1\le x\le1$.`,
            r`Derivando: $\dfrac{1}{(1-x)^2}=\sum_{n\ge1}nx^{n-1}$.`,
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Raio e intervalo de $\sum\dfrac{x^n}{2^n}$.`, r`Geométrica de razão $\frac x2$.`, [r`$|x|<2$. Nas pontas o termo vale $\pm1$, não vai a $0$.`], r`$R=2$, intervalo $(-2,2)$`),
      ex(r`Raio de $\sum nx^n$.`, r`Razão dos coeficientes.`, [r`$\dfrac{n+1}{n}\to1$.`], r`$R=1$`),
      ex(r`Raio de $\sum\dfrac{x^n}{n!}$.`, r`Razão.`, [r`$\dfrac{1}{n+1}\to0$.`], r`$R=\infty$`),
      ex(r`Raio de $\sum n!\,x^n$.`, r`Razão.`, [r`$n+1\to\infty$.`], r`$R=0$ (só converge em $x=0$)`),
      ex(r`Escreva $\dfrac{1}{1-x}$ como série de potências.`, r`Geométrica.`, [r`$1+x+x^2+\cdots$.`], r`$\sum_{n\ge0}x^n$, para $|x|<1$`),
    ],
    [
      ex(r`Intervalo de $\sum_{n\ge1}\dfrac{(x-3)^n}{n}$.`, r`$R=1$; teste $2$ e $4$.`, [r`$x=2$: alternada, converge. $x=4$: harmônica.`], r`$[2,4)$`),
      ex(r`Intervalo de $\sum_{n\ge1}\dfrac{x^n}{n^2}$.`, r`$R=1$; nas pontas compare com $\frac1{n^2}$.`, [r`Em $x=\pm1$, $\sum\frac{(\pm1)^n}{n^2}$ converge absolutamente.`], r`$[-1,1]$`),
      ex(r`Série de $\dfrac{1}{1+x^2}$.`, r`Troque $x$ por $-x^2$ na geométrica.`, [r`$\sum(-x^2)^n$.`], r`$\sum(-1)^nx^{2n}$, $|x|<1$`),
      ex(r`Série de $\dfrac{x}{1-2x}$.`, r`$x\cdot\frac{1}{1-2x}$.`, [r`$x\sum(2x)^n$.`], r`$\sum_{n\ge0}2^nx^{n+1}$, $|x|<\tfrac12$`),
      ex(r`Intervalo de $\sum_{n\ge1}\dfrac{(-1)^nx^n}{n\,3^n}$.`, r`$R=3$; pontas $\pm3$.`, [r`$x=3$: $\sum\frac{(-1)^n}{n}$ converge. $x=-3$: $\sum\frac1n$ diverge.`], r`$(-3,3]$`),
    ],
    [
      ex(r`Obtenha a série de $\ln(1+x)$.`, r`Integre $\frac1{1+x}=\sum(-1)^nx^n$.`, [r`$\int_0^x$: $\sum\dfrac{(-1)^nx^{n+1}}{n+1}$.`], r`$\ln(1+x)=x-\frac{x^2}2+\frac{x^3}3-\cdots$, para $-1<x\le1$`),
      ex(r`Obtenha a série de $\arctg x$.`, r`Integre $\frac1{1+x^2}$.`, [r`$\int_0^x\sum(-1)^nt^{2n}dt$.`], r`$\arctg x=\sum\dfrac{(-1)^nx^{2n+1}}{2n+1}$, $|x|\le1$`),
      ex(r`Série de $\dfrac{1}{(1-x)^2}$.`, r`Derive a geométrica.`, [r`$\dfrac{d}{dx}\sum x^n=\sum nx^{n-1}$.`], r`$\sum_{n\ge0}(n+1)x^n$, $|x|<1$`),
      ex(r`Intervalo de $\sum_{n\ge1}\dfrac{(2x-1)^n}{n}$.`, r`$|2x-1|<1$; teste as pontas.`, [r`$0<x<1$. $x=0$: alternada, converge. $x=1$: harmônica.`], r`$[0,1)$`),
      ex(r`Use $\sum_{n\ge1}nx^n=\dfrac{x}{(1-x)^2}$ para somar $\sum\frac{n}{2^n}$.`, r`$x=\frac12$.`, [r`$\dfrac{1/2}{1/4}$.`], r`$2$`),
    ],
    [
      ex(r`Intervalo e soma de $\sum\dfrac{x^{2n}}{4^n}$.`, r`Geométrica de razão $\frac{x^2}{4}$.`, [r`$x^2<4$; nas pontas o termo é $1$.`, r`Soma $\dfrac{1}{1-x^2/4}$.`], r`$(-2,2)$, soma $\dfrac{4}{4-x^2}$`),
      ex(r`Quanto vale $1-\frac12+\frac13-\frac14+\cdots$?`, r`Série de $\ln(1+x)$ em $x=1$.`, [r`O intervalo inclui $x=1$.`], r`$\ln2$`),
      ex(r`Mostre que $1-\frac13+\frac15-\cdots=\frac\pi4$.`, r`$\arctg$ em $x=1$.`, [r`$\arctg1=\frac\pi4$.`], r`$\dfrac\pi4$`),
      ex(r`Raio de $\sum n^2x^n$.`, r`Razão.`, [r`$\left(\frac{n+1}{n}\right)^2\to1$.`], r`$R=1$`),
      ex(r`Raio de $\sum\dfrac{n!}{n^n}x^n$.`, r`Razão dos coeficientes.`, [r`$\dfrac{(n+1)!\,n^n}{(n+1)^{n+1}n!}=\left(\dfrac{n}{n+1}\right)^n\to\dfrac1e$.`], r`$R=e$`),
    ],
  ],
  moreTopics: [],
};

export const c4Taylor: Lesson = {
  slug: "serie-de-taylor-e-de-maclaurin",
  title: "Série de Taylor e de Maclaurin",
  summary: "Coeficientes de Taylor, as séries mais importantes, resto de Lagrange e aplicações em limites e aproximações.",
  goals: [
    "Montar a série de Taylor de uma função em torno de um ponto",
    "Usar as séries de exponencial, seno, cosseno, logaritmo e binomial",
    "Aplicar séries em limites, integrais e aproximações",
  ],
  sections: [
    {
      id: "taylor",
      title: "A série de Taylor",
      blocks: [
        {
          type: "formula",
          title: "Taylor em torno de a",
          text: r`$$f(x)=\sum_{n=0}^{\infty}\frac{f^{(n)}(a)}{n!}(x-a)^n=f(a)+f'(a)(x-a)+\frac{f''(a)}{2!}(x-a)^2+\cdots$$ Com $a=0$ ela se chama série de **Maclaurin**.`,
        },
        {
          type: "formula",
          title: "Séries de Maclaurin essenciais",
          text: r`$$e^x=\sum\frac{x^n}{n!},\qquad\sen x=\sum\frac{(-1)^nx^{2n+1}}{(2n+1)!},\qquad\cos x=\sum\frac{(-1)^nx^{2n}}{(2n)!}$$ $$\ln(1+x)=\sum_{n\ge1}\frac{(-1)^{n+1}x^n}{n},\qquad(1+x)^k=1+kx+\frac{k(k-1)}{2!}x^2+\cdots$$`,
        },
        {
          type: "formula",
          title: "Resto de Lagrange",
          text: r`$$f(x)-T_N(x)=\frac{f^{(N+1)}(\xi)}{(N+1)!}(x-a)^{N+1}\quad\text{para algum }\xi\text{ entre }a\text{ e }x$$`,
        },
      ],
    },
    {
      id: "aplicacoes",
      title: "Aplicações",
      blocks: [
        {
          type: "list",
          items: [
            r`**Limites:** troque cada função pela série e simplifique: $\dfrac{\sen x-x}{x^3}=\dfrac{-x^3/6+\cdots}{x^3}\to-\dfrac16$.`,
            r`**Integrais sem primitiva elementar:** integre a série termo a termo, como em $\int e^{-x^2}dx$.`,
            r`**Derivadas de ordem alta:** o coeficiente de $x^n$ é $\frac{f^{(n)}(0)}{n!}$, então $f^{(n)}(0)=n!\cdot(\text{coeficiente})$.`,
          ],
        },
        {
          type: "example",
          statement: r`Calcule $\displaystyle\lim_{x\to0}\frac{1-\cos x}{x^2}$ por séries.`,
          steps: [
            r`$1-\cos x=\dfrac{x^2}{2}-\dfrac{x^4}{24}+\cdots$`,
            r`Dividindo por $x^2$: $\dfrac12-\dfrac{x^2}{24}+\cdots\to\dfrac12$.`,
          ],
          answer: r`$\dfrac12$`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Maclaurin de $e^x$ até $x^3$.`, r`Todas as derivadas valem $1$ em $0$.`, [r`$\sum\frac{x^n}{n!}$.`], r`$1+x+\dfrac{x^2}{2}+\dfrac{x^3}{6}$`),
      ex(r`Maclaurin de $\sen x$ até $x^5$.`, r`Só potências ímpares.`, [r`Derivadas em $0$: $0,1,0,-1,0,1$.`], r`$x-\dfrac{x^3}{6}+\dfrac{x^5}{120}$`),
      ex(r`Maclaurin de $\cos x$ até $x^4$.`, r`Só potências pares.`, [r`Derivadas em $0$: $1,0,-1,0,1$.`], r`$1-\dfrac{x^2}{2}+\dfrac{x^4}{24}$`),
      ex(r`Série de $e^{2x}$.`, r`Troque $x$ por $2x$.`, [r`$\sum\frac{(2x)^n}{n!}$.`], r`$\sum\dfrac{2^nx^n}{n!}$`),
      ex(r`Taylor de $\dfrac1x$ em $a=1$ até ordem $2$.`, r`$f(1)=1$, $f'(1)=-1$, $f''(1)=2$.`, [r`$1-(x-1)+\frac{2}{2}(x-1)^2$.`], r`$1-(x-1)+(x-1)^2$`),
    ],
    [
      ex(r`Série de $e^{-x^2}$.`, r`Troque $x$ por $-x^2$ em $e^x$.`, [r`$\sum\frac{(-x^2)^n}{n!}$.`], r`$\sum\dfrac{(-1)^nx^{2n}}{n!}=1-x^2+\frac{x^4}{2}-\cdots$`),
      ex(r`Série de $x\sen x$ até $x^6$.`, r`Multiplique a série de seno por $x$.`, [r`$x\left(x-\frac{x^3}{6}+\frac{x^5}{120}\right)$.`], r`$x^2-\dfrac{x^4}{6}+\dfrac{x^6}{120}$`),
      ex(r`$\sqrt{1+x}$ até $x^2$.`, r`Binomial com $k=\frac12$.`, [r`$1+\frac12x+\frac{\frac12\cdot(-\frac12)}{2}x^2$.`], r`$1+\dfrac x2-\dfrac{x^2}{8}$`),
      ex(r`Taylor de $\ln x$ em $a=1$ até ordem $3$.`, r`$\ln x=\ln(1+(x-1))$.`, [r`Use a série de $\ln(1+u)$ com $u=x-1$.`], r`$(x-1)-\dfrac{(x-1)^2}{2}+\dfrac{(x-1)^3}{3}$`),
      ex(r`Estime $e^{0{,}1}$ com três termos.`, r`$1+x+\frac{x^2}{2}$.`, [r`$1+0{,}1+0{,}005$.`], r`$\approx1{,}105$`),
    ],
    [
      ex(r`Calcule $\displaystyle\lim_{x\to0}\frac{\sen x-x}{x^3}$.`, r`$\sen x-x=-\frac{x^3}{6}+\cdots$.`, [r`Divida por $x^3$.`], r`$-\dfrac16$`),
      ex(r`Calcule $\displaystyle\lim_{x\to0}\frac{1-\cos x}{x^2}$.`, r`$1-\cos x=\frac{x^2}{2}-\cdots$.`, [r`Divida por $x^2$.`], r`$\dfrac12$`),
      ex(r`Taylor de $\cos x$ em $a=\frac\pi2$ até ordem $3$.`, r`$f(\frac\pi2)=0$, $f'=-1$, $f''=0$, $f'''=1$.`, [r`$-\left(x-\frac\pi2\right)+\frac{1}{6}\left(x-\frac\pi2\right)^3$.`], r`$-\left(x-\tfrac\pi2\right)+\tfrac16\left(x-\tfrac\pi2\right)^3$`),
      ex(r`Coeficiente de $x^5$ em $\sen(2x)$.`, r`Termo $\frac{(2x)^5}{5!}$.`, [r`$\dfrac{32}{120}$.`], r`$\dfrac{4}{15}$`),
      ex(r`Se $f(x)=x^2e^x$, quanto vale $f^{(10)}(0)$?`, r`$f=\sum\frac{x^{n+2}}{n!}$: coeficiente de $x^{10}$ é $\frac1{8!}$.`, [r`$f^{(10)}(0)=10!\cdot\dfrac1{8!}=10\cdot9$.`], r`$90$`),
    ],
    [
      ex(r`Aproxime $\int_0^1e^{-x^2}dx$ com quatro termos da série.`, r`Integre $1-x^2+\frac{x^4}2-\frac{x^6}6$.`, [r`$1-\frac13+\frac1{10}-\frac1{42}\approx0{,}743$.`, r`Série alternada: erro menor que o próximo termo, $\frac{1}{216}$.`], r`$\approx0{,}743$`),
      ex(r`Erro máximo ao usar $\sen(0{,}1)\approx0{,}1$.`, r`O próximo termo é $\frac{x^3}{6}$.`, [r`Série alternada: $|R|\le\dfrac{0{,}1^3}{6}$.`], r`$\approx1{,}7\times10^{-4}$`),
      ex(r`Mostre, por séries, que $e^{i\theta}=\cos\theta+i\sen\theta$.`, r`Substitua $x=i\theta$ e separe partes real e imaginária.`, [r`As potências pares de $i\theta$ dão $\cos\theta$; as ímpares, $i\sen\theta$.`], r`$e^{i\theta}=\cos\theta+i\sen\theta$ (fórmula de Euler)`),
      ex(r`Estime $\sqrt[3]{1{,}1}$ por binomial até $x^2$.`, r`$k=\frac13$, $x=0{,}1$.`, [r`$1+\frac{0{,}1}{3}-\frac{0{,}01}{9}$.`], r`$\approx1{,}0322$`),
      ex(r`Calcule $\displaystyle\lim_{x\to0}\frac{e^x-1-x}{x^2}$.`, r`$e^x-1-x=\frac{x^2}{2}+\cdots$.`, [r`Divida por $x^2$.`], r`$\dfrac12$`),
    ],
  ],
  moreTopics: [],
};

export const c4EdoSeries: Lesson = {
  slug: "solucoes-de-edos-por-series",
  title: "Soluções de EDO's por Séries",
  summary: "Supor a solução como série de potências, encontrar a relação de recorrência e montar a solução.",
  goals: [
    "Substituir uma série de potências numa EDO e reindexar",
    "Encontrar a relação de recorrência dos coeficientes",
    "Reconhecer pontos ordinários e singulares",
  ],
  sections: [
    {
      id: "metodo",
      title: "O método",
      blocks: [
        {
          type: "formula",
          title: "Série e derivadas",
          text: r`$$y=\sum_{n=0}^{\infty}a_nx^n,\qquad y'=\sum_{n=1}^{\infty}na_nx^{n-1},\qquad y''=\sum_{n=2}^{\infty}n(n-1)a_nx^{n-2}$$`,
        },
        {
          type: "list",
          items: [
            r`Substitua na EDO e **reindexe** para que todas as somas tenham $x^n$: por exemplo, $\sum_{n\ge2}n(n-1)a_nx^{n-2}=\sum_{n\ge0}(n+2)(n+1)a_{n+2}x^n$.`,
            r`Iguale a zero o coeficiente de cada $x^n$: sai a **relação de recorrência**.`,
            r`$a_0=y(0)$ e $a_1=y'(0)$ ficam livres (são as duas constantes de uma EDO de 2ª ordem).`,
          ],
        },
        {
          type: "example",
          statement: r`Resolva $y''+y=0$ por séries.`,
          steps: [
            r`$\sum\left[(n+2)(n+1)a_{n+2}+a_n\right]x^n=0$, então $a_{n+2}=-\dfrac{a_n}{(n+2)(n+1)}$.`,
            r`Pares: $a_2=-\frac{a_0}{2}$, $a_4=\frac{a_0}{24}$...; ímpares: $a_3=-\frac{a_1}{6}$, $a_5=\frac{a_1}{120}$...`,
          ],
          answer: r`$y=a_0\cos x+a_1\sen x$`,
        },
      ],
    },
    {
      id: "pontos",
      title: "Pontos ordinários e singulares",
      blocks: [
        {
          type: "text",
          text: r`Para $y''+P(x)y'+Q(x)y=0$, o ponto $x_0$ é **ordinário** se $P$ e $Q$ são analíticas ali; senão, é **singular**. Em torno de um ponto ordinário, a solução em série existe e converge pelo menos até a singularidade mais próxima (inclusive as complexas).`,
        },
        {
          type: "warning",
          text: r`Em pontos singulares (como $x=0$ em $x^2y''+y=0$) o método simples pode falhar; é preciso o método de Frobenius, com $y=\sum a_nx^{n+r}$.`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Resolva $y'=y$ por séries.`, r`$(n+1)a_{n+1}=a_n$.`, [r`$a_n=\frac{a_0}{n!}$.`], r`$y=a_0e^x$`),
      ex(r`Resolva $y'=2y$ por séries.`, r`$(n+1)a_{n+1}=2a_n$.`, [r`$a_n=\frac{2^na_0}{n!}$.`], r`$y=a_0e^{2x}$`),
      ex(r`Escreva $y'$ e $y''$ para $y=\sum a_nx^n$.`, r`Derive termo a termo.`, [r`O termo constante some a cada derivada.`], r`$y'=\sum_{n\ge1}na_nx^{n-1}$, $y''=\sum_{n\ge2}n(n-1)a_nx^{n-2}$`),
      ex(r`Reindexe $\sum_{n\ge2}n(n-1)a_nx^{n-2}$ para aparecer $x^n$.`, r`Troque $n$ por $n+2$.`, [r`O índice passa a começar em $0$.`], r`$\sum_{n\ge0}(n+2)(n+1)a_{n+2}x^n$`),
      ex(r`Recorrência de $y''+y=0$.`, r`Coeficiente de $x^n$.`, [r`$(n+2)(n+1)a_{n+2}+a_n=0$.`], r`$a_{n+2}=-\dfrac{a_n}{(n+2)(n+1)}$`),
    ],
    [
      ex(r`$y''+y=0$ com $y(0)=1$, $y'(0)=0$.`, r`$a_0=1$, $a_1=0$.`, [r`Só sobram os pares: $1-\frac{x^2}{2}+\frac{x^4}{24}-\cdots$.`], r`$y=\cos x$`),
      ex(r`Resolva $y''-y=0$ por séries.`, r`$a_{n+2}=\frac{a_n}{(n+2)(n+1)}$.`, [r`Pares: $a_0\left(1+\frac{x^2}{2}+\cdots\right)$; ímpares: $a_1\left(x+\frac{x^3}{6}+\cdots\right)$.`], r`$y=a_0\cosh x+a_1\senh x$`),
      ex(r`Resolva $y'=xy$ por séries.`, r`Coeficiente de $x^n$: $(n+1)a_{n+1}=a_{n-1}$, e $a_1=0$.`, [r`$a_2=\frac{a_0}{2}$, $a_4=\frac{a_0}{8}$, ...: $a_{2k}=\frac{a_0}{2^kk!}$.`], r`$y=a_0e^{x^2/2}$`),
      ex(r`Recorrência da equação de Airy, $y''=xy$.`, r`$xy=\sum a_{n-1}x^n$.`, [r`Em $x^0$: $2a_2=0$. Em $x^n$: $(n+2)(n+1)a_{n+2}=a_{n-1}$.`], r`$a_2=0$ e $a_{n+2}=\dfrac{a_{n-1}}{(n+2)(n+1)}$`),
      ex(r`$x=0$ é ponto ordinário de $y''+xy'+y=0$?`, r`$P=x$, $Q=1$.`, [r`São polinômios, analíticos em toda parte.`], r`Sim (todos os pontos são ordinários)`),
    ],
    [
      ex(r`$y''+xy'+y=0$, $y(0)=1$, $y'(0)=0$.`, r`$(n+2)(n+1)a_{n+2}+(n+1)a_n=0$.`, [r`$a_{n+2}=-\frac{a_n}{n+2}$: $a_2=-\frac12$, $a_4=\frac18$, $a_6=-\frac1{48}$.`, r`$a_{2k}=\frac{(-1)^k}{2^kk!}$.`], r`$y=e^{-x^2/2}$`),
      ex(r`Airy com $y(0)=1$, $y'(0)=0$: primeiros termos.`, r`$a_3=\frac{a_0}{6}$, $a_6=\frac{a_3}{30}$.`, [r`$a_1=a_2=0$; $a_4=a_5=0$.`], r`$y=1+\dfrac{x^3}{6}+\dfrac{x^6}{180}+\cdots$`),
      ex(r`$y'-y=x$, $y(0)=0$, por séries.`, r`Coeficientes: $a_1=a_0$, $2a_2-a_1=1$, $(n+1)a_{n+1}=a_n$ para $n\ge2$.`, [r`$a_0=a_1=0$, $a_2=\frac12$, $a_3=\frac16$, ...`], r`$y=e^x-1-x$`),
      ex(r`Verifique que $y=x$ resolve $(1-x^2)y''-2xy'+2y=0$.`, r`$y'=1$, $y''=0$.`, [r`$0-2x+2x=0$.`], r`Sim (é o polinômio de Legendre $P_1$)`),
      ex(r`Raio mínimo da série em torno de $0$ para $y''+\dfrac{y}{1+x^2}=0$.`, r`Singularidades de $\frac{1}{1+x^2}$.`, [r`$x=\pm i$, a distância $1$ da origem.`], r`$R\ge1$`),
    ],
    [
      ex(r`$y''-2xy'+4y=0$, $y(0)=1$, $y'(0)=0$.`, r`$a_{n+2}=\frac{(2n-4)a_n}{(n+2)(n+1)}$.`, [r`$a_2=-2$, $a_4=0$ e daí em diante zero.`], r`$y=1-2x^2$ (polinômio de Hermite)`),
      ex(r`$y''+y=0$ com $y(0)=0$, $y'(0)=1$.`, r`$a_0=0$, $a_1=1$.`, [r`Só os ímpares: $x-\frac{x^3}{6}+\cdots$.`], r`$y=\sen x$`),
      ex(r`$y'=1+y^2$, $y(0)=0$: termos até $x^5$.`, r`Tente $y=a_1x+a_3x^3+a_5x^5$.`, [r`$a_1=1$; $3a_3=a_1^2=1$; $5a_5=2a_1a_3=\frac23$.`], r`$y=x+\dfrac{x^3}{3}+\dfrac{2x^5}{15}+\cdots$ (é $\tg x$)`),
      ex(r`Recorrência de $y''+x^2y=0$.`, r`$x^2y=\sum a_{n-2}x^n$.`, [r`$a_2=a_3=0$ e, para $n\ge2$, $(n+2)(n+1)a_{n+2}+a_{n-2}=0$.`], r`$a_{n+2}=-\dfrac{a_{n-2}}{(n+2)(n+1)}$`),
      ex(r`Por que $y=\sum a_nx^n$ falha em $x^2y''+y=0$?`, r`Coeficiente de $y''$ em $x=0$.`, [r`$x=0$ é ponto singular: o coeficiente de $y''$ zera.`, r`Substituindo, cada $a_n$ é forçado a $0$.`], r`$x=0$ é singular: é preciso Frobenius`),
    ],
  ],
  moreTopics: [],
};
