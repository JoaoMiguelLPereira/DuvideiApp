import type { Exam, ExamQuestion } from "./types";

/**
 * Provas finais de Cálculo II da UFRJ (2024.1 a 2026.1). Os enunciados são os
 * das provas; as resoluções são nossas. Ainda sem os PDFs oficiais.
 */
const r = String.raw;

const q = (
  label: string,
  statement: string,
  steps: string[],
  answer: string,
  extra: Partial<ExamQuestion> = {},
): ExamQuestion => ({ label, statement, steps, answer, ...extra });

export const c2_pf_2026_1: Exam = {
  slug: "pf-2026-1",
  title: "PF",
  semester: "2026.1",
  details: "Cálculo 2, Prova Final",
  questions: [
    q(
      "Questão 1",
      r`Seja $f:\mathbb R^2\to\mathbb R$ a função definida por $$f(x,y)=\begin{cases}\dfrac{x^6+x^4y+y^3}{x^6+y^3}, & \text{se } (x,y)\neq(0,0)\\[2mm] 1, & \text{se } (x,y)=(0,0)\end{cases}$$ Mostre que $f$ não é contínua.`,
      [
        r`Fora da origem, $f(x,y)=1+\dfrac{x^4y}{x^6+y^3}$. Basta ver se $\dfrac{x^4y}{x^6+y^3}$ tende a $0$.`,
        r`Pelos eixos o limite parece certo: com $y=0$ ou com $x=0$, essa parte vale $0$ e $f\to1=f(0,0)$.`,
        r`Mas pela parábola $y=x^2$ (com $x\neq0$): $\dfrac{x^4\cdot x^2}{x^6+x^6}=\dfrac12$, então $f(x,x^2)=\dfrac32\to\dfrac32$.`,
        r`Por caminhos diferentes $f$ se aproxima de $1$ e de $\dfrac32$: o limite em $(0,0)$ não existe, logo $f$ não é contínua na origem.`,
        r`Observação: o denominador zera na parábola $y=-x^2$, onde a fração nem está definida; perto dela $f$ fica ilimitada, o que também impede a continuidade.`,
      ],
      r`$f$ não é contínua em $(0,0)$: pelos eixos $f\to1$, mas pela parábola $y=x^2$ temos $f(x,x^2)=\frac32$ para todo $x\neq0$.`,
    ),
    q(
      "Questão 2",
      r`Numa placa de metal retangular, é colocada um sistema de coordenadas cartesianas e a temperatura em cada ponto $(x,y)$ é dada por $$T(x,y)=100-2x^3-y^2+xy.$$ i) Determine o gradiente da função temperatura num ponto qualquer da placa. ii) Considere uma partícula no ponto $P=(1,0)$. Se a partícula se move na direção do vetor $v=(-3,4)$ sua temperatura está aumentando ou diminuindo? iii) Considere a mesma partícula no ponto $P=(1,0)$. Determine a equação do plano tangente ao gráfico de $T$ passando por $(1,0,T(1,0))$.`,
      [
        r`**i)** $T_x=-6x^2+y$ e $T_y=-2y+x$, então $\nabla T(x,y)=(-6x^2+y,\ x-2y)$.`,
        r`**ii)** Em $P=(1,0)$: $\nabla T(1,0)=(-6,1)$. O unitário de $v$ é $u=\dfrac{(-3,4)}{5}=\left(-\tfrac35,\tfrac45\right)$.`,
        r`$D_uT(1,0)=\nabla T(1,0)\cdot u=\dfrac{18}{5}+\dfrac45=\dfrac{22}{5}>0$: a temperatura **aumenta**.`,
        r`**iii)** $T(1,0)=100-2=98$. O plano tangente é $z=T(1,0)+T_x(1,0)(x-1)+T_y(1,0)(y-0)$.`,
        r`$z=98-6(x-1)+y$, ou seja, $z=-6x+y+104$.`,
      ],
      r`i) $\nabla T=(-6x^2+y,\ x-2y)$. ii) $D_uT(1,0)=\frac{22}{5}>0$: aumentando. iii) $z=-6x+y+104$.`,
    ),
    q(
      "Questão 3",
      r`Encontre e classifique os pontos críticos da função $f(x,y)=6xy-3x^2-2y^3$.`,
      [
        r`$f_x=6y-6x$ e $f_y=6x-6y^2$.`,
        r`$f_x=0\Rightarrow y=x$. Em $f_y=0$: $6x-6x^2=0\Rightarrow x=0$ ou $x=1$. Pontos críticos: $(0,0)$ e $(1,1)$.`,
        r`Segundas derivadas: $f_{xx}=-6$, $f_{yy}=-12y$, $f_{xy}=6$, e $D=f_{xx}f_{yy}-f_{xy}^2=72y-36$.`,
        r`Em $(0,0)$: $D=-36<0$, **ponto de sela**.`,
        r`Em $(1,1)$: $D=36>0$ e $f_{xx}=-6<0$, **máximo local**, com $f(1,1)=6-3-2=1$.`,
      ],
      r`$(0,0)$ é ponto de sela e $(1,1)$ é máximo local, com $f(1,1)=1$.`,
    ),
    q(
      "Questão 4",
      r`Uma empresa utiliza $x$ equipamentos e $y$ trabalhadores para produzir uma quantidade de bens dada pela função $$Q(x,y)=xy.$$ O custo de operação de cada equipamento é 12 unidades de valor (u.v. medido em milhares de reais) e o salário de cada trabalhador é 3 u.v. Sabendo que a empresa possui um orçamento de exatamente 240 u.v., responda os itens a seguir. i) Encontre a função $g(x,y)$ tal que a curva de nível $g(x,y)=0$ modela a restrição orçamentária da empresa. ii) Use o método dos multiplicadores de Lagrange para determinar a produção máxima que a empresa pode ter sob essa restrição.`,
      [
        r`**i)** O gasto é $12x+3y$ e tem que ser exatamente $240$: $g(x,y)=12x+3y-240$.`,
        r`**ii)** $\nabla Q=\lambda\nabla g$: $(y,x)=\lambda(12,3)$, então $y=12\lambda$ e $x=3\lambda$, ou seja, $y=4x$.`,
        r`Na restrição: $12x+3(4x)=240\Rightarrow24x=240\Rightarrow x=10$ e $y=40$.`,
        r`$Q(10,40)=400$. Nas pontas do orçamento ($x=0$ ou $y=0$) a produção é $0$, então esse ponto é o máximo.`,
      ],
      r`i) $g(x,y)=12x+3y-240$. ii) Produção máxima $Q=400$, com $10$ equipamentos e $40$ trabalhadores.`,
    ),
  ],
};

export const c2_pf_2025_2: Exam = {
  slug: "pf-2025-2",
  title: "PF",
  semester: "2025.2",
  details: "Cálculo 2, Prova Final",
  questions: [
    q(
      "Questão 1",
      r`Considere a função $f:\mathbb R^2\to\mathbb R$ definida por $$f(x,y)=\begin{cases}\dfrac{2x^3y}{x^6+3y^2}, & \text{se } (x,y)\neq(0,0)\\[2mm] \pi, & \text{se } (x,y)=(0,0)\end{cases}$$ (a) Determine se o limite $\displaystyle\lim_{(x,y)\to(0,0)}\frac{2x^3y}{x^6+3y^2}$ existe ou não existe, justificando sua resposta. (b) $f(x,y)$ é contínua em $(0,0)$? $f(x,y)$ é diferenciável em $(0,0)$?`,
      [
        r`**(a)** Nos eixos ($x=0$ ou $y=0$) a função vale $0$, então o limite, se existisse, seria $0$.`,
        r`Pelas curvas $y=mx^3$: $\dfrac{2x^3\cdot mx^3}{x^6+3m^2x^6}=\dfrac{2m}{1+3m^2}$, que muda com $m$. Por exemplo, $m=1$ dá $\dfrac12\neq0$.`,
        r`Caminhos diferentes dão valores diferentes: o limite **não existe**.`,
        r`**(b)** Sem limite na origem, $f$ não é contínua em $(0,0)$, qualquer que seja $f(0,0)$ (aqui $\pi$).`,
        r`Toda função diferenciável num ponto é contínua nele; como $f$ não é contínua em $(0,0)$, também **não é diferenciável** lá.`,
      ],
      r`(a) Não existe: pela curva $y=mx^3$ o valor é $\frac{2m}{1+3m^2}$, que depende de $m$. (b) Não é contínua nem diferenciável em $(0,0)$.`,
    ),
    q(
      "Questão 2",
      r`Seja a função $f:\mathbb R^2\to\mathbb R$ dada por $$f(x,y)=x^2+y^2+3xy.$$ a) Calcule a equação do plano tangente à superfície $z=f(x,y)$ no ponto $(x_0,y_0)=(1,1)$. b) Calcule a derivada direcional de $f$ no ponto $(1,1)$ na direção do vetor unitário $v=\left(\frac35,\frac45\right)$.`,
      [
        r`$f_x=2x+3y$ e $f_y=2y+3x$. Em $(1,1)$: $f(1,1)=5$, $f_x=5$, $f_y=5$.`,
        r`**a)** $z=5+5(x-1)+5(y-1)$, ou seja, $z=5x+5y-5$.`,
        r`**b)** $D_vf(1,1)=\nabla f(1,1)\cdot v=(5,5)\cdot\left(\tfrac35,\tfrac45\right)=3+4=7$.`,
      ],
      r`a) $z=5x+5y-5$. b) $D_vf(1,1)=7$.`,
    ),
    q(
      "Questão 3",
      r`Determine os valores máximos, mínimos locais e pontos de sela da função $$f(x,y)=x^3-12xy+8y^3.$$`,
      [
        r`$f_x=3x^2-12y$ e $f_y=-12x+24y^2$.`,
        r`$f_x=0\Rightarrow y=\dfrac{x^2}{4}$; $f_y=0\Rightarrow x=2y^2$. Juntando: $y=\dfrac{(2y^2)^2}{4}=y^4$, então $y=0$ ou $y=1$.`,
        r`Pontos críticos: $(0,0)$ e $(2,1)$.`,
        r`$f_{xx}=6x$, $f_{yy}=48y$, $f_{xy}=-12$, e $D=288xy-144$.`,
        r`Em $(0,0)$: $D=-144<0$, **ponto de sela**.`,
        r`Em $(2,1)$: $D=432>0$ e $f_{xx}=12>0$, **mínimo local**, com $f(2,1)=8-24+8=-8$.`,
      ],
      r`Mínimo local $f(2,1)=-8$; $(0,0)$ é ponto de sela. Não há máximo local.`,
    ),
    q(
      "Questão 4",
      r`Determine a menor distância de um ponto sobre a hipérbole $xy=1$ até a origem. (Dica: Trabalhe com a função que calcula o quadrado da distância.)`,
      [
        r`Minimizar $d^2=f(x,y)=x^2+y^2$ com $g(x,y)=xy=1$.`,
        r`Lagrange: $(2x,2y)=\lambda(y,x)$. Multiplicando a 1ª por $x$ e a 2ª por $y$: $2x^2=\lambda xy=2y^2$, então $x^2=y^2$.`,
        r`Com $xy=1$, $x$ e $y$ têm o mesmo sinal: $x=y$, e $x^2=1$. Pontos: $(1,1)$ e $(-1,-1)$.`,
        r`Neles $d^2=2$. Conferindo: $x^2+\dfrac1{x^2}\ge2$ pela desigualdade das médias, então é mesmo o mínimo.`,
      ],
      r`A menor distância é $\sqrt2$, atingida em $(1,1)$ e $(-1,-1)$.`,
    ),
  ],
};

export const c2_pf_2025_1: Exam = {
  slug: "pf-2025-1",
  title: "PF",
  semester: "2025.1",
  details: "Cálculo 2, Prova Final",
  questions: [
    q(
      "Questão 1",
      r`Considere a função $f:\mathbb R^2\to\mathbb R$ definida por $f(x,y)=(x^3+y)^{\frac13}$. a) Calcule a derivada parcial $f_x(x,y)$ e verifique que ela admite a seguinte expressão: $$f_x(x,y)=\begin{cases}\dfrac{x^2}{(x^3+y)^{\frac23}}, & \text{se } (x,y)\neq(0,0)\\[2mm] 1, & \text{se } (x,y)=(0,0)\end{cases}$$ b) A função derivada parcial $f_x(x,y)$ é contínua na origem? Justifique sua resposta.`,
      [
        r`**a)** Fora da origem, pela regra da cadeia: $f_x=\dfrac13(x^3+y)^{-\frac23}\cdot3x^2=\dfrac{x^2}{(x^3+y)^{\frac23}}$ (onde $x^3+y\neq0$).`,
        r`Na origem, pela definição: $f(h,0)=(h^3)^{\frac13}=h$, então $f_x(0,0)=\displaystyle\lim_{h\to0}\frac{f(h,0)-f(0,0)}{h}=\lim_{h\to0}\frac hh=1$.`,
        r`**b)** Pelo eixo $x$ ($y=0$, $x\neq0$): $f_x(x,0)=\dfrac{x^2}{(x^3)^{\frac23}}=\dfrac{x^2}{x^2}=1\to1$.`,
        r`Pelo eixo $y$ ($x=0$, $y\neq0$): $f_x(0,y)=\dfrac{0}{y^{\frac23}}=0\to0$.`,
        r`Os dois caminhos dão limites diferentes, então $\displaystyle\lim_{(x,y)\to(0,0)}f_x(x,y)$ não existe e $f_x$ **não é contínua** na origem.`,
      ],
      r`a) $f_x=\frac{x^2}{(x^3+y)^{2/3}}$ fora da origem e $f_x(0,0)=1$ pela definição. b) Não: pelo eixo $x$ o limite é $1$ e pelo eixo $y$ é $0$.`,
    ),
    q(
      "Questão 2",
      r`Seja $f(x,y)=x^3y^4-x^4y^3$. 1. Determine a derivada direcional de $f$ no ponto $(1,-1)$ na direção do vetor unitário $u$ indicada pelo ângulo $\theta=\frac{\pi}{6}$. 2. Em que direção $f$ tem a máxima taxa de variação? Qual o valor da máxima taxa de variação?`,
      [
        r`$f_x=3x^2y^4-4x^3y^3$ e $f_y=4x^3y^3-3x^4y^2$.`,
        r`Em $(1,-1)$: $f_x=3+4=7$ e $f_y=-4-3=-7$, então $\nabla f(1,-1)=(7,-7)$.`,
        r`**1.** $u=(\cos\frac\pi6,\sin\frac\pi6)=\left(\frac{\sqrt3}2,\frac12\right)$, e $D_uf=\dfrac{7\sqrt3}{2}-\dfrac72=\dfrac{7(\sqrt3-1)}{2}$.`,
        r`**2.** A maior taxa é na direção do gradiente, $(7,-7)$, ou seja, do unitário $\left(\frac1{\sqrt2},-\frac1{\sqrt2}\right)$.`,
        r`O valor máximo é $|\nabla f(1,-1)|=\sqrt{49+49}=7\sqrt2$.`,
      ],
      r`1. $D_uf(1,-1)=\frac{7(\sqrt3-1)}{2}$. 2. Na direção de $(1,-1)$; a taxa máxima é $7\sqrt2$.`,
    ),
    q(
      "Questão 3",
      r`Seja a função $f(x,y)=\ln(x^2+y^2+1)$, definida e diferenciável em $\mathbb R^2$. 1. Determine a equação do plano tangente ao gráfico da função $z=f(x,y)$ no ponto $P=(1,2,f(1,2))$. 2. Ache os pontos críticos e explique se são máximos locais, mínimos locais, ou pontos sela.`,
      [
        r`$f_x=\dfrac{2x}{x^2+y^2+1}$ e $f_y=\dfrac{2y}{x^2+y^2+1}$.`,
        r`**1.** Em $(1,2)$: $f(1,2)=\ln6$, $f_x=\dfrac26=\dfrac13$, $f_y=\dfrac46=\dfrac23$.`,
        r`Plano: $z=\ln6+\dfrac13(x-1)+\dfrac23(y-2)$.`,
        r`**2.** $\nabla f=0$ só quando $x=0$ e $y=0$: o único ponto crítico é $(0,0)$.`,
        r`Como $x^2+y^2+1\ge1$, temos $f(x,y)\ge\ln1=0=f(0,0)$: é **mínimo local** (e até global). Pelo teste: $f_{xx}(0,0)=2$, $f_{yy}(0,0)=2$, $f_{xy}(0,0)=0$, $D=4>0$ e $f_{xx}>0$.`,
      ],
      r`1. $z=\ln6+\frac13(x-1)+\frac23(y-2)$. 2. Único ponto crítico $(0,0)$, mínimo local (e global), com $f(0,0)=0$.`,
    ),
    q(
      "Questão 4",
      r`Determine o máximo e mínimo absolutos da função $f(x,y)=\dfrac{x^2}{2}-\dfrac{3x}{2}-y^2$ restrita à elipse $\dfrac{x^2}{4}+y^2=1$, e os pontos onde eles se atingem.`,
      [
        r`Na elipse, $y^2=1-\dfrac{x^2}{4}$ com $x\in[-2,2]$. Substituindo: $h(x)=\dfrac{x^2}{2}-\dfrac{3x}{2}-1+\dfrac{x^2}{4}=\dfrac34x^2-\dfrac32x-1$.`,
        r`$h'(x)=\dfrac32x-\dfrac32=0\Rightarrow x=1$, com $h(1)=\dfrac34-\dfrac32-1=-\dfrac74$ e $y^2=\dfrac34$, isto é, $y=\pm\dfrac{\sqrt3}{2}$.`,
        r`Nas pontas: $h(2)=3-3-1=-1$ e $h(-2)=3+3-1=5$, com $y=0$.`,
        r`Comparando: o maior valor é $5$ e o menor é $-\dfrac74$.`,
      ],
      r`Máximo absoluto $5$ em $(-2,0)$; mínimo absoluto $-\frac74$ em $\left(1,\pm\frac{\sqrt3}{2}\right)$.`,
    ),
  ],
};

export const c2_pf_2024_2: Exam = {
  slug: "pf-2024-2",
  title: "PF",
  semester: "2024.2",
  details: "Cálculo 2, Prova Final",
  questions: [
    q(
      "Questão 1",
      r`Considere a função $$f(x,y)=\begin{cases}\dfrac{xy\cos(x+y)}{x^2+y^2}, & (x,y)\neq(0,0)\\[2mm] 0, & (x,y)=(0,0)\end{cases}$$ O que pode dizer sobre a continuidade da função $f$ em todo o plano $\mathbb R^2$?`,
      [
        r`**Fora da origem:** produto e quociente de funções contínuas com denominador $x^2+y^2\neq0$, então $f$ é contínua.`,
        r`**Na origem:** pelo eixo $x$ ($y=0$), $f=0\to0$.`,
        r`Pela reta $y=x$: $f(x,x)=\dfrac{x^2\cos(2x)}{2x^2}=\dfrac{\cos(2x)}{2}\to\dfrac12$.`,
        r`Caminhos diferentes dão limites diferentes, então o limite em $(0,0)$ não existe e $f$ não é contínua lá.`,
      ],
      r`$f$ é contínua em $\mathbb R^2\setminus\{(0,0)\}$ e descontínua na origem (pelo eixo $x$ o limite é $0$, pela reta $y=x$ é $\frac12$).`,
    ),
    q(
      "Questão 2",
      r`Considere a superfície $S\subset\mathbb R^3$ determinada pela equação $$e^{y^2-z^2}+4yz=5.$$ Determine uma equação do plano tangente à superfície $S$ no ponto $p_0=(2,1,1)$.`,
      [
        r`O ponto está em $S$: $e^{1-1}+4=5$. ✓`,
        r`Seja $F(x,y,z)=e^{y^2-z^2}+4yz$; $S$ é a superfície de nível $F=5$ e $\nabla F(p_0)$ é normal a ela.`,
        r`$F_x=0$, $F_y=2ye^{y^2-z^2}+4z$, $F_z=-2ze^{y^2-z^2}+4y$. Em $p_0$: $\nabla F=(0,\ 2+4,\ -2+4)=(0,6,2)$.`,
        r`Plano: $0(x-2)+6(y-1)+2(z-1)=0$, ou seja, $3y+z=4$.`,
      ],
      r`$3y+z=4$ (o normal é $(0,6,2)$; como $x$ não aparece na equação, o plano é paralelo ao eixo $x$).`,
    ),
    q(
      "Questão 3",
      r`Consideremos a função $f(x,y)=xe^y$. Determine: a) A taxa de variação no ponto $p_0=(2,0)$ na direção de $p_0$ a $q_0=\left(\frac12,2\right)$. b) Em que direção a função $f$ tem a máxima taxa de variação? c) Qual é a máxima taxa de variação?`,
      [
        r`$\nabla f=(e^y,\ xe^y)$, e em $(2,0)$: $\nabla f(2,0)=(1,2)$.`,
        r`**a)** $\overrightarrow{p_0q_0}=\left(-\tfrac32,2\right)$, de módulo $\sqrt{\tfrac94+4}=\tfrac52$. Unitário: $u=\left(-\tfrac35,\tfrac45\right)$.`,
        r`$D_uf(2,0)=(1,2)\cdot\left(-\tfrac35,\tfrac45\right)=-\tfrac35+\tfrac85=1$.`,
        r`**b)** Na direção de $\nabla f(2,0)=(1,2)$, isto é, do unitário $\left(\frac1{\sqrt5},\frac2{\sqrt5}\right)$.`,
        r`**c)** $|\nabla f(2,0)|=\sqrt{1+4}=\sqrt5$.`,
      ],
      r`a) $1$. b) Na direção de $(1,2)$. c) $\sqrt5$.`,
    ),
    q(
      "Questão 4",
      r`Determine os extremos da função $f(x,y)=x^2y$ quando $(x,y)$ estão sujeitos à condição $x^2+2y^2=6$.`,
      [
        r`Na restrição, $x^2=6-2y^2$ com $y\in[-\sqrt3,\sqrt3]$. Substituindo: $h(y)=(6-2y^2)y=6y-2y^3$.`,
        r`$h'(y)=6-6y^2=0\Rightarrow y=\pm1$, com $x^2=4$, ou seja, $x=\pm2$.`,
        r`$h(1)=4$ e $h(-1)=-4$. Nas pontas $y=\pm\sqrt3$ (então $x=0$): $h=0$.`,
        r`Pelo método de Lagrange sai o mesmo: $(2xy,x^2)=\lambda(2x,4y)$ leva a $x=0$ ou $x^2=4y^2$, e daí aos mesmos pontos.`,
      ],
      r`Máximo $4$ em $(\pm2,1)$ e mínimo $-4$ em $(\pm2,-1)$.`,
    ),
  ],
};

export const c2_pf_2024_1: Exam = {
  slug: "pf-2024-1",
  title: "PF",
  semester: "2024.1",
  details: "Cálculo 2, Prova Final",
  questions: [
    q(
      "Questão 1",
      r`Ache a solução $y(t)$ da equação $$(t^2+1)y'+2ty-5=0$$ onde $y(0)=3$.`,
      [
        r`O lado esquerdo tem uma derivada de produto: $(t^2+1)y'+2ty=\big((t^2+1)y\big)'$.`,
        r`A equação fica $\big((t^2+1)y\big)'=5$; integrando, $(t^2+1)y=5t+C$.`,
        r`Com $y(0)=3$: $1\cdot3=0+C$, então $C=3$.`,
        r`$y(t)=\dfrac{5t+3}{t^2+1}$.`,
      ],
      r`$y(t)=\dfrac{5t+3}{t^2+1}$.`,
    ),
    q(
      "Questão 2",
      r`Seja $C$ a curva parametrizada por $$\gamma(t)=(\cos t,\ \operatorname{sen}t,\ t),\quad t\in\mathbb R.$$ Determine uma parametrização da reta $r$ tangente à curva $C$ no ponto $P=(-1,0,\pi)$, $r(t)=(x(t),y(t),z(t))$, $t\in\mathbb R$.`,
      [
        r`$P$ corresponde a $t=\pi$: $\gamma(\pi)=(\cos\pi,\operatorname{sen}\pi,\pi)=(-1,0,\pi)$.`,
        r`$\gamma'(t)=(-\operatorname{sen}t,\ \cos t,\ 1)$, então $\gamma'(\pi)=(0,-1,1)$.`,
        r`Reta pelo ponto $P$ na direção $\gamma'(\pi)$: $r(t)=P+t\,\gamma'(\pi)$.`,
      ],
      r`$r(t)=(-1,\ -t,\ \pi+t)$, $t\in\mathbb R$.`,
    ),
    q(
      "Questão 3",
      r`Considere a superfície $S$ descrita pela equação $$S:\ 2x^2-3y^2-5z=4.$$ Seja $\pi$ o plano tangente à superfície no ponto $(1,1,-1)$. Ache o ponto $P_0=(x_0,y_0,z_0)$ que é a interseção do plano $\pi$ com o eixo $y$.`,
      [
        r`O ponto está em $S$: $2-3+5=4$. ✓`,
        r`Com $F=2x^2-3y^2-5z$: $\nabla F=(4x,-6y,-5)$, e em $(1,1,-1)$: $(4,-6,-5)$.`,
        r`Plano $\pi$: $4(x-1)-6(y-1)-5(z+1)=0$, ou seja, $4x-6y-5z=3$.`,
        r`No eixo $y$, $x=0$ e $z=0$: $-6y=3\Rightarrow y=-\dfrac12$.`,
      ],
      r`$P_0=\left(0,-\frac12,0\right)$ (o plano é $4x-6y-5z=3$).`,
    ),
    q(
      "Questão 4, item a",
      r`Seja $$f(x,y)=10x^2+30xy+25y^2+8y^5.$$ (a) Ache todos os pontos críticos de $f$.`,
      [
        r`$f_x=20x+30y$ e $f_y=30x+50y+40y^4$.`,
        r`$f_x=0\Rightarrow x=-\dfrac{3y}{2}$.`,
        r`Em $f_y=0$: $-45y+50y+40y^4=5y+40y^4=5y(1+8y^3)=0$, então $y=0$ ou $y^3=-\dfrac18$, isto é, $y=-\dfrac12$.`,
        r`Com $x=-\dfrac{3y}{2}$: $(0,0)$ e $\left(\dfrac34,-\dfrac12\right)$.`,
      ],
      r`Os pontos críticos são $(0,0)$ e $\left(\frac34,-\frac12\right)$.`,
    ),
    q(
      "Questão 4, item b",
      r`Seja $$f(x,y)=10x^2+30xy+25y^2+8y^5.$$ (b) Classifique, quando possível, estes pontos críticos em máximo local, mínimo local, ponto de sela.`,
      [
        r`$f_{xx}=20$, $f_{xy}=30$, $f_{yy}=50+160y^3$, e $D=20(50+160y^3)-900=100+3200y^3$.`,
        r`Em $(0,0)$: $D=100>0$ e $f_{xx}=20>0$, **mínimo local**.`,
        r`Em $\left(\frac34,-\frac12\right)$: $y^3=-\frac18$, então $D=100-400=-300<0$, **ponto de sela**.`,
      ],
      r`$(0,0)$ é mínimo local e $\left(\frac34,-\frac12\right)$ é ponto de sela.`,
    ),
  ],
};
