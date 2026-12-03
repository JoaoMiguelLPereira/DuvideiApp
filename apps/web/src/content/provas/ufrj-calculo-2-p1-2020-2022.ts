import type { Exam, ExamQuestion } from "./types";

/**
 * Primeiras provas de Cálculo II da UFRJ de 2020.2, 2022.1 e 2022.2. Os
 * enunciados são os das provas; as resoluções são nossas. Ainda sem os PDFs
 * oficiais.
 */
const r = String.raw;

const q = (
  statement: string,
  steps: string[],
  answer: string,
  extra: Partial<ExamQuestion> = {},
): ExamQuestion => ({ statement, steps, answer, ...extra });

export const c2_p1_2022_2: Exam = {
  slug: "p1-2022-2",
  title: "P1",
  semester: "2022.2",
  details: "Cálculo 2, Primeira Prova",
  questions: [
    q(
      r`Para um dado sistema de coordenadas cartesianas $xyz$, a curva $C$ parametrizada por $r(t)=(t,t,t^2)$, $t\ge0$, intersecta o cilindro $S$ de equação $x^2+2z^2=1$ no ponto $P$. Determine as coordenadas de $P$ e a sua distância à origem do sistema de coordenadas.`,
      [
        r`Substituindo $x=t$ e $z=t^2$ no cilindro: $t^2+2t^4=1$, ou seja, $2t^4+t^2-1=0$.`,
        r`Com $u=t^2$: $2u^2+u-1=0$, então $u=\dfrac{-1\pm3}{4}$. Como $u=t^2\ge0$, $u=\frac12$ e $t=\frac{1}{\sqrt2}$ (porque $t\ge0$).`,
        r`$P=r\left(\tfrac1{\sqrt2}\right)=\left(\dfrac{\sqrt2}{2},\ \dfrac{\sqrt2}{2},\ \dfrac12\right)$.`,
        r`Distância à origem: $\sqrt{\frac12+\frac12+\frac14}=\sqrt{\frac54}=\dfrac{\sqrt5}{2}$.`,
      ],
      r`$P=\left(\frac{\sqrt2}{2},\frac{\sqrt2}{2},\frac12\right)$ e $|OP|=\dfrac{\sqrt5}{2}\approx1{,}12$`,
    ),
    q(
      r`Encontre o ponto de interseção das duas retas tangentes à curva $$r(t)=\left(\sen(\pi t),\ 2\sen(\pi t),\ \cos(\pi t)\right),\quad t\in[0,2]$$ nos pontos em que $t=0$ e $t=\frac12$.`,
      [
        r`$r'(t)=\left(\pi\cos\pi t,\ 2\pi\cos\pi t,\ -\pi\sen\pi t\right)$.`,
        r`Em $t=0$: ponto $r(0)=(0,0,1)$ e tangente $(\pi,2\pi,0)\parallel(1,2,0)$. Reta: $(a,\ 2a,\ 1)$.`,
        r`Em $t=\frac12$: ponto $r\left(\frac12\right)=(1,2,0)$ e tangente $(0,0,-\pi)\parallel(0,0,1)$. Reta: $(1,\ 2,\ b)$.`,
        r`Igualando: $a=1$, $2a=2$ (confere) e $b=1$.`,
      ],
      r`$(1,\ 2,\ 1)$`,
    ),
    q(
      r`Considere a superfície $S$ e o plano $\Sigma$ dados pelas equações $z=1-x^2$ e $y+z=2$, respectivamente. Parametrize a curva $C$ obtida pela interseção de $S$ e $\Sigma$ e que está localizada acima do plano $xy$.`,
      [
        r`Use $x=t$ como parâmetro. Da superfície, $z=1-t^2$; do plano, $y=2-z=1+t^2$.`,
        r`"Acima do plano $xy$" é $z>0$: $1-t^2>0$, ou seja, $-1<t<1$.`,
      ],
      r`$r(t)=\left(t,\ 1+t^2,\ 1-t^2\right)$, com $-1<t<1$`,
    ),
    q(
      r`Considere um tanque ao qual está sendo adicionada uma solução salina numa certa concentração. Por um furo no fundo do tanque, a solução está saindo bem misturada a uma certa taxa. Seja $y(t)$ a quantidade de sal (quilogramas) no tanque, passados $t$ minutos, de modo que $y(t)$ satisfaz a seguinte equação diferencial $$\frac{dy}{dt}=1-\frac{1}{10+t}\,y,\qquad t\ge0$$

a) Sabendo que inicialmente o tanque continha apenas água pura, determine a quantidade de sal no tanque em cada instante de tempo $t$. (Dica: qual o valor de $y(0)$?)

b) Encontre o instante $t>0$ no qual tem $10$ kg de sal no tanque.`,
      [
        r`**a)** Água pura no início: $y(0)=0$. A equação é linear: $y'+\dfrac{1}{10+t}\,y=1$.`,
        r`Fator integrante: $e^{\int\frac{dt}{10+t}}=10+t$. Então $\left((10+t)y\right)'=10+t$.`,
        r`Integrando: $(10+t)y=10t+\dfrac{t^2}{2}+C$. Com $y(0)=0$: $C=0$.`,
        r`$y(t)=\dfrac{10t+t^2/2}{10+t}=\dfrac{t(t+20)}{2(t+10)}$ kg.`,
        r`**b)** $\dfrac{t(t+20)}{2(t+10)}=10$: $t^2+20t=20t+200$, então $t^2=200$ e $t=10\sqrt2\approx14{,}1$ minutos.`,
      ],
      r`a) $y(t)=\dfrac{t(t+20)}{2(t+10)}$ kg. b) $t=10\sqrt2\approx14{,}1$ min.`,
    ),
    q(
      r`Determine a abscissa (coordenada $x$) do ponto mínimo da solução do PVI formado pela equação diferencial $$4y''-4y'+y=0$$ munido com as condições iniciais $y(0)=0$, $y'(0)=5$.`,
      [
        r`Característica: $4r^2-4r+1=(2r-1)^2$, raiz dupla $r=\frac12$: $y=(c_1+c_2x)e^{x/2}$.`,
        r`$y(0)=c_1=0$ e $y'(0)=c_2=5$: $y=5xe^{x/2}$.`,
        r`$y'=5e^{x/2}\left(1+\dfrac x2\right)=0$ só em $x=-2$.`,
        r`$y'<0$ para $x<-2$ e $y'>0$ para $x>-2$: é mínimo. O valor é $y(-2)=-\dfrac{10}{e}$.`,
      ],
      r`$x=-2$ (o mínimo vale $-\frac{10}{e}$)`,
    ),
  ],
};

export const c2_p1_2022_1: Exam = {
  slug: "p1-2022-1",
  title: "P1",
  semester: "2022.1",
  details: "Cálculo 2, Primeira Prova",
  questions: [
    q(
      r`Uma partícula se move sobre o gráfico da equação $y=\ln(x)$, com $x>0$, e tem velocidade horizontal $x'(t)=te^t$, $t>0$. Sabendo que para $t=1$ a partícula passa pelo ponto $(1,0)$, encontre a posição $r(t)=(x(t),y(t))$ da partícula, e o vetor velocidade no tempo $t=1$.`,
      [
        r`Por partes: $x(t)=\displaystyle\int te^tdt=(t-1)e^t+C$. Com $x(1)=1$: $0+C=1$, logo $x(t)=(t-1)e^t+1$.`,
        r`A partícula está no gráfico de $\ln$: $y(t)=\ln x(t)=\ln\left((t-1)e^t+1\right)$.`,
        r`Velocidade: $x'(1)=1\cdot e=e$ e $y'=\dfrac{x'}{x}$, então $y'(1)=\dfrac e1=e$.`,
      ],
      r`$r(t)=\left((t-1)e^t+1,\ \ln\left((t-1)e^t+1\right)\right)$ e $v(1)=(e,\ e)$`,
    ),
    q(
      r`Seja $f(x,y)=\dfrac{x+y}{x^2+y^2+1}$. Identifique e esboce todas as curvas de nível $z=c$. Para quais valores de $c$ temos que a curva de nível correspondente é não vazia?`,
      [
        r`$f=c$ quer dizer $x+y=c\left(x^2+y^2+1\right)$.`,
        r`**c igual a 0:** $x+y=0$, a reta $y=-x$.`,
        r`**c diferente de 0:** dividindo por $c$ e completando quadrados: $\left(x-\dfrac{1}{2c}\right)^2+\left(y-\dfrac{1}{2c}\right)^2=\dfrac{1}{2c^2}-1$.`,
        r`É uma circunferência de centro $\left(\frac{1}{2c},\frac{1}{2c}\right)$ quando o lado direito é positivo: $\frac{1}{2c^2}>1$, ou seja, $0<|c|<\frac{\sqrt2}{2}$.`,
        r`Em $|c|=\frac{\sqrt2}{2}$ o raio é zero: a curva é um ponto, $\pm\left(\frac{\sqrt2}{2},\frac{\sqrt2}{2}\right)$ (o máximo e o mínimo de $f$). Para $|c|>\frac{\sqrt2}{2}$, vazia.`,
        r`Esboço: a reta $y=-x$ e círculos centrados na reta $y=x$, que encolhem até os pontos $\pm\left(\frac{\sqrt2}2,\frac{\sqrt2}2\right)$ quando $|c|$ cresce.`,
      ],
      r`Reta $y=-x$ para $c=0$; circunferências de centro $\left(\frac1{2c},\frac1{2c}\right)$ e raio $\sqrt{\frac{1}{2c^2}-1}$ para $0<|c|<\frac{\sqrt2}{2}$; um ponto em $|c|=\frac{\sqrt2}2$. Não vazia para $-\frac{\sqrt2}{2}\le c\le\frac{\sqrt2}{2}$.`,
    ),
    q(
      r`Dadas as superfícies $S_1$ e $S_2$ de equações $3x^2+y^2-4z^2=1$ e $y=z^2-1$, respectivamente, obtenha uma parametrização da curva $C$ formada pela interseção de $S_1$ com $S_2$ e que está localizada acima do plano $z=0$.`,
      [
        r`Substituindo $y=z^2-1$: $3x^2+(z^2-1)^2-4z^2=1$, ou seja, $3x^2+z^4-6z^2=0$.`,
        r`Completando quadrado em $z^2$: $3x^2+(z^2-3)^2=9$, que é uma elipse nas variáveis $x$ e $z^2$.`,
        r`Tome $x=\sqrt3\sen\theta$ e $z^2-3=3\cos\theta$. Então $z^2=3(1+\cos\theta)=6\cos^2\frac\theta2$.`,
        r`Acima do plano $z=0$: $z=\sqrt6\cos\frac\theta2$, com $-\pi<\theta<\pi$ (aí $\cos\frac\theta2>0$). E $y=z^2-1=2+3\cos\theta$.`,
        r`Conferindo: $3x^2+(z^2-3)^2=9\sen^2\theta+9\cos^2\theta=9$. ✓`,
      ],
      r`$r(\theta)=\left(\sqrt3\sen\theta,\ 2+3\cos\theta,\ \sqrt6\cos\frac\theta2\right)$, $-\pi<\theta<\pi$`,
    ),
    q(
      r`A solução da equação diferencial $y'=-\dfrac yx$, com $x>0$, e que passa pelo ponto $(1,2)$ verifica:`,
      [
        r`Separável: $\dfrac{dy}{y}=-\dfrac{dx}{x}$, então $\ln|y|=-\ln x+C$ e $y=\dfrac Kx$.`,
        r`Pelo ponto $(1,2)$: $K=2$, logo $y=\dfrac2x$.`,
        r`$y'=-\dfrac{2}{x^2}<0$: decrescente em $(0,\infty)$. As fórmulas (A), (B) e (D) não são $\frac2x$.`,
      ],
      r`(E) $y(x)$ é decrescente em $(0,\infty)$ (a solução é $y=\frac2x$)`,
      {
        options: [
          r`$y(x)=\frac1x+1$`,
          r`$y(x)=2x$`,
          "Nenhuma das opções",
          r`$y(x)=2e^{-2x+2}$`,
          r`$y(x)$ é decrescente em $(0,\infty)$`,
        ],
      },
    ),
    q(
      r`Considere o problema de valor inicial $ty'+2y=4t^2$, $y(1)=2$. O valor de $y(2)$ é igual a`,
      [
        r`Multiplicando por $t$: $t^2y'+2ty=4t^3$, e o lado esquerdo é $(t^2y)'$.`,
        r`$t^2y=t^4+C$, então $y=t^2+\dfrac{C}{t^2}$. Com $y(1)=2$: $C=1$.`,
        r`$y(2)=4+\dfrac14=\dfrac{17}{4}$.`,
      ],
      r`(D) $\dfrac{17}{4}$`,
      { options: [r`$\frac12$`, r`$\frac{13}{4}$`, r`$\frac{11}{2}$`, r`$\frac{17}{4}$`, "$-1$"] },
    ),
    q(
      r`Considere a função $y(t)=-e^{-2t}\ln(t)$, $t>0$. Qual das seguintes equações é satisfeita pela função $y$?`,
      [
        r`Com $E=e^{-2t}$ e $L=\ln t$: $y=-EL$, $y'=2EL-\dfrac Et$ e $y''=-4EL+\dfrac{4E}{t}+\dfrac{E}{t^2}$.`,
        r`Para $y''+ay'+by$, o coeficiente de $EL$ é $-4+2a-b$, o de $\frac Et$ é $4-a$ e o de $\frac{E}{t^2}$ é $1$.`,
        r`Em (C), $a=1$ e $b=-2$: $-4+2+2=0$ (some o logaritmo) e $4-1=3$. Resultado: $\dfrac{E}{t^2}+\dfrac{3E}{t}$, exatamente o lado direito de (C).`,
        r`Conferindo as outras: (A) daria $\frac{E}{t^2}+\frac Et$; (B), $+\frac{E}{t^2}$ (o sinal da alternativa está trocado); (D), $\frac E{t^2}-\frac{3E}{t}$; (E), $\frac{E}{t^2}-\frac Et$.`,
      ],
      r`(C) $y''+y'-2y=\dfrac{e^{-2t}}{t^2}+\dfrac{3e^{-2t}}{t}$`,
      {
        options: [
          r`$y''+3y'+2y=\frac{e^{-2t}}{t^2}-\frac{e^{-2t}}{t}$`,
          r`$y''+4y'+4y=-\frac{e^{-2t}}{t^2}$`,
          r`$y''+y'-2y=\frac{e^{-2t}}{t^2}+\frac{3e^{-2t}}{t}$`,
          r`$y''+7y'+10y=-\frac{e^{-2t}}{t^2}+\frac{3e^{-2t}}{t}$`,
          r`$y''+5y'+6y=\frac{e^{-2t}}{t^2}+\frac{e^{-2t}}{t}$`,
        ],
      },
    ),
    q(
      r`Considere a reta $L$ no espaço $\mathbb R^3$ parametrizada pela função vetorial $r(t)=(1+t,\ 2,\ 5+t)$, $t\in\mathbb R$. Qual das seguintes equações descreve um plano que não intersecta a reta acima?`,
      [
        r`Uma reta não encontra um plano só se for **paralela** a ele (normal perpendicular à direção) e **não estiver contida** nele. Direção da reta: $(1,0,1)$; um ponto dela: $(1,2,5)$.`,
        r`(A) $(-4,2,3)\cdot(1,0,1)=-1\ne0$: corta. (D) $(2,-3,4)\cdot(1,0,1)=6\ne0$: corta.`,
        r`(B) $(-1,-2,1)\cdot(1,0,1)=0$: paralela. Mas $(1,2,5)$ dá $-1-4+5=0$: a reta está **dentro** do plano.`,
        r`(C) $(2,-2,-2)\cdot(1,0,1)=0$: paralela. E $(1,2,5)$ dá $2-4-10=-12\ne0$: a reta fica fora do plano, sem tocá-lo.`,
      ],
      r`(C) $2x-2y-2z=0$`,
      {
        options: [
          r`$-4x+2y+3z=0$`,
          r`$-x-2y+z=0$`,
          r`$2x-2y-2z=0$`,
          r`$2x-3y+4z=0$`,
          "Nenhuma das opções",
        ],
      },
    ),
    q(
      r`Considere a curva parametrizada por $r(t)=\left(\cos^3t,\ \sen^3t\right)$, $t\in[0,2\pi]$. O comprimento de arco entre os pontos $(1,0)$ e $(0,1)$ é igual a`,
      [
        r`$(1,0)$ é $t=0$ e $(0,1)$ é $t=\frac\pi2$.`,
        r`$r'(t)=\left(-3\cos^2t\sen t,\ 3\sen^2t\cos t\right)$, então $|r'(t)|=3|\sen t\cos t|\sqrt{\cos^2t+\sen^2t}=3\sen t\cos t$ em $\left[0,\frac\pi2\right]$.`,
        r`$L=\displaystyle\int_0^{\pi/2}3\sen t\cos t\,dt=3\left[\frac{\sen^2t}{2}\right]_0^{\pi/2}=\frac32$.`,
      ],
      r`(D) $\dfrac32$`,
      { options: [r`$\frac14$`, "$1$", "Nenhuma das opções", r`$\frac32$`, r`$\frac52$`] },
    ),
  ],
};

export const c2_p1_2020_2: Exam = {
  slug: "p1-2020-2",
  title: "P1",
  semester: "2020.2",
  details: "Cálculo 2, Primeira Prova",
  questions: [
    q(
      r`Considere uma população de cardume de peixes, avaliada em centenas de milhares de peixes em **centenas de dias**. Os peixes são pescados com certa frequência e dadas suas taxas de reprodução, as populações evoluem de acordo com $$P'(t)=P(t)\left(12-P(t)\right)-36$$ Sabendo que $P(0)=2{,}6$ (260 mil peixes), calcule quantos dias $T$ teremos até a extinção dos peixes neste lago, ou seja, tal que $P(T)=0$. (Aproximado a uma casa decimal)`,
      [
        r`Lado direito: $12P-P^2-36=-(P^2-12P+36)=-(P-6)^2$. A equação é $P'=-(P-6)^2$, separável.`,
        r`$-\dfrac{dP}{(P-6)^2}=dt$, e integrando: $\dfrac{1}{P-6}=t+C$.`,
        r`Em $t=0$: $\dfrac{1}{2{,}6-6}=-\dfrac{1}{3{,}4}=C\approx-0{,}2941$.`,
        r`$P(T)=0$: $-\dfrac16=T-0{,}2941$, então $T\approx0{,}1275$ centenas de dias.`,
        r`Em dias: $T\approx12{,}7$ dias.`,
      ],
      r`(B) $12{,}7$ dias`,
      {
        options: [
          r`$7{,}4$ dias`,
          r`$12{,}7$ dias`,
          r`$27{,}5$ dias`,
          r`$76{,}5$ dias`,
          r`$62{,}7$ dias`,
        ],
      },
    ),
    q(
      r`Sejam $y_1(x)$ e $y_2(x)$ duas soluções da equação $$y''+10y'+25y=0$$ Suponha que $y_1'(0)=y_2'(0)$ e considere a função $g(x)=\left(y_1(x)-y_2(x)\right)e^{5x}$. Então, podemos afirmar que, para todo $x$, temos que`,
      [
        r`Característica: $(r+5)^2=0$, raiz dupla $-5$. A diferença $w=y_1-y_2$ também é solução: $w=(a+bx)e^{-5x}$.`,
        r`Então $g=we^{5x}=a+bx$.`,
        r`$w'=(b-5a-5bx)e^{-5x}$ e $w'(0)=y_1'(0)-y_2'(0)=0$: $b=5a$.`,
        r`$g=a+5ax=a(5x+1)$.`,
      ],
      r`(C) $g(x)=C(5x+1)$`,
      {
        options: [
          r`$g(x)=Cx-5$, para alguma constante $C$.`,
          r`$g(x)=C(x-5)$, para alguma constante $C$.`,
          r`$g(x)=C(5x+1)$, para alguma constante $C$.`,
          r`$g(x)=C(x+5)$, para alguma constante $C$.`,
          r`$g(x)=C(5x-1)$, para alguma constante $C$.`,
        ],
      },
    ),
    q(
      r`Considere a equação de segunda ordem não-homogênea $$y''+6y'+9y=\left(2x+x^5\right)e^{-3x}$$ Pelo método dos coeficientes indeterminados, existe uma solução da equação da forma $y(x)=p(x)e^{-3x}$ onde $p(x)$ é um polinômio. O grau de $p(x)$ é`,
      [
        r`Substituindo $y=pe^{-3x}$: $y'=(p'-3p)e^{-3x}$ e $y''=(p''-6p'+9p)e^{-3x}$.`,
        r`$y''+6y'+9y=\left[p''-6p'+9p+6p'-18p+9p\right]e^{-3x}=p''\,e^{-3x}$.`,
        r`Então $p''=2x+x^5$: integrando duas vezes, $p=\dfrac{x^3}{3}+\dfrac{x^7}{42}$ (mais termos que somem na homogênea).`,
        r`O grau é $7$: como $-3$ é raiz dupla, o palpite ganha um fator $x^2$ sobre o grau $5$.`,
      ],
      r`(D) $7$`,
      { options: ["$6$", "$3$", "$4$", "$7$", "$5$"] },
    ),
    q(
      r`Pela segunda lei de Newton, um objeto de massa $1$ kg em queda livre, com atrito de viscosidade com o ar $v_0=5$ kg/s, obedece a equação diferencial: $$(*)\quad y''(t)=-10-5y'(t)$$ onde $y(t)$ é a posição vertical em metros e usamos a aproximação da constante gravitacional da Terra $g=10$ m/s². Dado que $y(0)=1$, $y'(0)=2$, temos que $y(1)$ é:`,
      [
        r`Com $v=y'$: $v'=-10-5v$, linear de 1ª ordem. Solução: $v=-2+Ce^{-5t}$ (a velocidade terminal é $-2$ m/s). Com $v(0)=2$: $C=4$.`,
        r`Integrando: $y=-2t-\dfrac45e^{-5t}+K$. Com $y(0)=1$: $-\frac45+K=1$, $K=\frac95$.`,
        r`$y(1)=-2-\dfrac45e^{-5}+\dfrac95=\dfrac{-1-4e^{-5}}{5}\approx-0{,}205$ m.`,
        r`A conta dá $\frac{-1-4e^{-5}}{5}$, com sinal de menos no termo exponencial. A alternativa mais próxima é a (A), que traz $+4e^{-5}$; parece haver um erro de sinal no enunciado ou na alternativa. Vale conferir com o gabarito oficial.`,
      ],
      r`(A), a mais próxima: a conta dá $y(1)=\dfrac{-1-4e^{-5}}{5}\approx-0{,}205$ m`,
      {
        options: [
          r`$\left[-1+4e^{-5}\right]/5$`,
          r`$\left[-3+3e^{-10}\right]/5$`,
          r`$\left[-5+(-2e^{-5})\right]/5$`,
          r`$\left[-1+2e^{-10}\right]/5$`,
          r`$\left[-3+4e^{-5}\right]/5$`,
        ],
      },
    ),
    q(
      r`Determine os valores da constante $\sqrt\lambda$ para que o problema de contorno $$5^2y''+4\lambda y=0,\qquad y(0)=0,\ y(\pi/2)=0$$ tenha solução não nula.`,
      [
        r`Dividindo por $25$: $y''+\mu^2y=0$ com $\mu^2=\dfrac{4\lambda}{25}$, ou seja, $\mu=\dfrac{2\sqrt\lambda}{5}$.`,
        r`Para $\lambda\le0$ só há a solução nula. Para $\lambda>0$: $y=c_1\cos\mu x+c_2\sen\mu x$; $y(0)=0$ dá $c_1=0$.`,
        r`$y\left(\frac\pi2\right)=c_2\sen\frac{\mu\pi}{2}=0$ com $c_2\ne0$: $\frac{\mu\pi}{2}=n\pi$, ou seja, $\mu=2n$.`,
        r`$\dfrac{2\sqrt\lambda}{5}=2n$, então $\sqrt\lambda=5n$, $n=1,2,3,\dots$`,
      ],
      r`(B) $5,\ 10,\ 15,\ \dots$`,
      {
        options: [
          r`$5i,\ 10i,\ 15i,\ \dots$`,
          r`$5,\ 10,\ 15,\ \dots$`,
          r`$-5,\ -10,\ -15,\ \dots$`,
          "Não é possível determinar os valores pedidos.",
          r`$6,\ 11,\ 16,\ \dots$`,
        ],
      },
    ),
    q(
      r`Considere a solução particular $y(x)$ da equação $x\dfrac{dy}{dx}-4y=x^6e^x$ tal que $y(1)=4$. Então, $y(2)$ é:`,
      [
        r`Dividindo por $x$: $y'-\dfrac4xy=x^5e^x$. Fator integrante: $x^{-4}$.`,
        r`$\left(\dfrac{y}{x^4}\right)'=xe^x$, então $\dfrac{y}{x^4}=(x-1)e^x+C$.`,
        r`$y(1)=0+C=4$: $y=x^4\left[(x-1)e^x+4\right]$.`,
        r`$y(2)=16\left(e^2+4\right)=16e^2+64$.`,
      ],
      r`(C) $16e^2+64$`,
      {
        options: [
          r`$32e^4+64{,}00$`,
          r`$32e^2+64{,}00$`,
          r`$16e^2+64{,}00$`,
          r`$32e^2+128{,}00$`,
          r`$16e^4+64{,}00$`,
        ],
      },
    ),
    q(
      r`Considere as afirmações:

I) Todas as soluções da equação $y'=2y\left(1-\frac y5\right)$ são decrescentes.

II) A equação $y'=3y-2x+6xy-1$ é separável.

III) A função $e^{x^2}$ é um fator integrante para a equação $y'-2xy=x^4$.`,
      [
        r`**I) Falsa.** É a equação logística: para $0<y<5$, $y'>0$ e a solução cresce (por exemplo, $y(0)=1$).`,
        r`**II) Verdadeira.** Fatorando: $3y+6xy-2x-1=3y(1+2x)-(1+2x)=(2x+1)(3y-1)$, produto de uma função de $x$ por uma de $y$.`,
        r`**III) Falsa.** Para $y'+p(x)y=q$ com $p=-2x$, o fator integrante é $e^{\int p}=e^{-x^2}$, não $e^{x^2}$.`,
      ],
      r`(A) Somente I) e III) são falsas.`,
      {
        options: [
          "Somente I) e III) são falsas.",
          "As afirmações II) e III) são verdadeiras.",
          "Todas as afirmações são falsas.",
          "As afirmações I) e III) são verdadeiras.",
          "Somente I) e II) são falsas.",
        ],
      },
    ),
  ],
};
