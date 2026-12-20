import { ex, r } from "../algebra-linear/helpers";
import type { Lesson } from "../types";

export const c4EdoHomogenea: Lesson = {
  slug: "edo-de-segunda-ordem-homogenea",
  title: "EDO de 2ª Ordem Homogênea",
  summary: "Equação característica e os três casos: raízes reais distintas, repetidas e complexas.",
  goals: [
    "Montar e resolver a equação característica",
    "Escrever a solução geral nos três casos",
    "Aplicar condições iniciais e verificar independência pelo wronskiano",
  ],
  sections: [
    {
      id: "ideia-homogenea",
      title: "O que significa resolver uma EDO de 2ª ordem?",
      blocks: [
        {
          type: "text",
          text: r`Equações diferenciais de 2ª ordem aparecem em todo lugar na física e na engenharia porque a 2ª lei de Newton envolve **aceleração** ($y''$), velocidade ($y'$) e posição ($y$) ao mesmo tempo — pense na suspensão de um carro, num pêndulo ou num circuito elétrico. Quando o lado direito é zero ($ay''+by'+cy=0$), dizemos que a equação é **homogênea**: não há força externa empurrando o sistema; ele apenas reage ao impulso inicial.`,
        },
        {
          type: "intuition",
          title: "Por que tentar justamente a exponencial?",
          text: r`Pense: que função você conhece cuja primeira e segunda derivadas têm exatamente a mesma "cara" que ela? A exponencial $y=e^{rx}$! Cada vez que você deriva $e^{rx}$, desce apenas uma constante $r$: $y'=re^{rx}$ e $y''=r^2e^{rx}$. Isso permite colocar $e^{rx}$ em evidência, cancelar e trocar uma equação diferencial por uma **equação do 2º grau comum**.`,
        },
        {
          type: "text",
          text: r`Como a equação vai até a derivada de ordem $2$, a solução geral sempre traz **duas constantes arbitrárias** ($c_1$ e $c_2$) combinando duas soluções independentes: $y(x)=c_1y_1(x)+c_2y_2(x)$.`,
        },
      ],
    },
    {
      id: "caracteristica",
      title: "Equação característica e os três casos",
      blocks: [
        {
          type: "text",
          text: r`Substituindo $y=e^{rx}$, $y'=re^{rx}$ e $y''=r^2e^{rx}$ em $ay''+by'+cy=0$ (com coeficientes constantes e $a\ne0$), obtemos: $$a(r^2e^{rx})+b(re^{rx})+ce^{rx}=0 \quad\Longrightarrow\quad e^{rx}(ar^2+br+c)=0.$$ Como $e^{rx}$ nunca se anula, $r$ precisa ser raiz da **equação característica** $ar^2+br+c=0$. O sinal do discriminante $\Delta=b^2-4ac$ define qual fórmula usar:`,
        },
        {
          type: "formula",
          title: "Os três casos da equação característica",
          text: r`$$\begin{array}{l|l|l}\text{Discriminante } \Delta & \text{Raízes de } ar^2+br+c=0 & \text{Solução geral } y(x)\\\hline \Delta>0 & r_1\ne r_2\text{ reais distintas} & y=c_1e^{r_1x}+c_2e^{r_2x}\\[6pt] \Delta=0 & r\text{ real dupla} & y=(c_1+c_2x)e^{rx}\\[6pt] \Delta<0 & r=\alpha\pm\beta i\text{ complexas} & y=e^{\alpha x}\left(c_1\cos\beta x+c_2\sen\beta x\right)\end{array}$$`,
        },
        {
          type: "intuition",
          title: "De onde vêm o x no caso 2 e o seno/cosseno no caso 3?",
          text: r`Se $\Delta=0$ e você escrevesse $c_1e^{rx}+c_2e^{rx}$, os dois termos seriam múltiplos um do outro e virariam uma única constante $(c_1+c_2)e^{rx}$ — faltaria uma segunda solução independente! Multiplicar a segunda por $x$ (gerando $xe^{rx}$) corrige isso. Já quando $\Delta<0$, as raízes são $r=\alpha\pm\beta i$; pela fórmula de Euler $e^{(\alpha\pm i\beta)x}=e^{\alpha x}(\cos\beta x\pm i\sen\beta x)$, combinamos os termos para obter duas soluções **reais** com $\cos(\beta x)$ e $\sen(\beta x)$.`,
        },
        {
          type: "recipe",
          title: "Roteiro para resolver qualquer homogênea",
          steps: [
            r`**Monte a equação característica:** troque $y''$ por $r^2$, $y'$ por $r$ e $y$ por $1$ (atenção: $y$ vira $1$, e não $r$).`,
            r`**Encontre as raízes** por Bhaskara ou fatoração e veja se caiu em $\Delta>0$, $\Delta=0$ ou $\Delta<0$.`,
            r`**Escreva a solução geral** usando a linha correspondente da tabela, mantendo $c_1$ e $c_2$.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Caso complexo (oscilação amortecida)",
          open: true,
          statement: r`Resolva $y''+2y'+5y=0$.`,
          understand: r`É uma EDO linear homogênea de coeficientes constantes ($a=1$, $b=2$, $c=5$). Vamos achar as raízes da equação característica para descobrir em qual dos três casos ela cai.`,
          steps: [
            r`**Monte a equação característica:** $r^2+2r+5=0$.`,
            r`**Calcule as raízes por Bhaskara:** $$\Delta=2^2-4\cdot1\cdot5=4-20=-16<0 \quad\Longrightarrow\quad r=\frac{-2\pm\sqrt{-16}}{2}=\frac{-2\pm4i}{2}=-1\pm2i.$$`,
            r`**Identifique $\alpha$ e $\beta$:** comparando $r=-1\pm2i$ com $\alpha\pm\beta i$, temos $\alpha=-1$ (parte real) e $\beta=2$ (parte imaginária, sem o $i$).`,
            r`**Monte a solução geral do 3º caso:** substitua $\alpha=-1$ e $\beta=2$ em $y=e^{\alpha x}(c_1\cos\beta x+c_2\sen\beta x)$.`,
          ],
          answer: r`$y=e^{-x}(c_1\cos2x+c_2\sen2x)$`,
          pitfalls: [
            r`Colocar o $i$ dentro do seno ou cosseno (escrever $\cos(2ix)$ em vez de $\cos(2x)$). Na fórmula real, $\beta$ é sempre um número real positivo.`,
          ],
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Caso de raiz dupla",
          open: true,
          statement: r`Resolva $4y''-12y'+9y=0$.`,
          understand: r`Montamos a característica e verificamos o discriminante $\Delta$ para saber se precisamos do fator $x$ multiplicando uma das exponenciais.`,
          steps: [
            r`**Monte a equação característica:** $4r^2-12r+9=0$.`,
            r`**Fatore ou use Bhaskara:** note que $4r^2-12r+9=(2r-3)^2=0$ (pois $\Delta=(-12)^2-4\cdot4\cdot9=144-144=0$). Logo, temos raiz real dupla $r=\dfrac{3}{2}$.`,
            r`**Monte a solução geral do 2º caso:** como a raiz repetiu, a segunda solução ganha um fator $x$: $y=(c_1+c_2x)e^{3x/2}$.`,
          ],
          answer: r`$y=(c_1+c_2x)e^{3x/2}$`,
          takeaway: r`Raiz dupla $r$ sempre produz $e^{rx}$ e $xe^{rx}$ juntos.`,
        },
        {
          type: "warning",
          text: r`Cuidado ao montar a característica quando falta um termo! Em $y''+9y=0$, não há $y'$, então a característica é $r^2+9=0$ (e **não** $r^2+9r=0$), dando $r=\pm3i$ ($\alpha=0$, $\beta=3$). Já em $y''+4y'=0$, não há $y$, então fica $r^2+4r=0$, com raízes $r=0$ e $r=-4$.`,
        },
        {
          type: "checkpoint",
          question: r`Qual é a solução geral de $y''+4y'=0$?`,
          options: [
            {
              label: r`$y=(c_1+c_2x)e^{-4x}$`,
              feedback: r`Quase lá: $r^2+4r=r(r+4)=0$ tem **duas** raízes distintas ($r_1=0$ e $r_2=-4$), e não raiz dupla.`,
            },
            {
              label: r`$y=c_1+c_2e^{-4x}$`,
              correct: true,
              feedback: r`Exato! A característica $r^2+4r=0$ dá $r_1=0$ e $r_2=-4$. Como $e^{0\cdot x}=1$, ficamos com $y=c_1\cdot 1+c_2e^{-4x}=c_1+c_2e^{-4x}$.`,
            },
            {
              label: r`$y=c_1\cos 2x+c_2\sen 2x$`,
              feedback: r`Atenção: essa seria a resposta de $y''+4y=0$. Aqui o termo é $4y'$, então a característica é $r^2+4r=0$.`,
            },
          ],
        },
      ],
    },
    {
      id: "pvi",
      title: "Condições iniciais, wronskiano e extensões",
      blocks: [
        {
          type: "text",
          text: r`A solução geral $y=c_1y_1+c_2y_2$ descreve infinitas curvas possíveis. Para fixar uma única solução — o que chamamos de **Problema de Valor Inicial (PVI)** —, o enunciado fornece dois dados no mesmo ponto $x_0$: a posição $y(x_0)$ e a derivada $y'(x_0)$. Substituindo esses dois valores em $y$ e $y'$, obtemos um sistema $2\times2$ que determina $c_1$ e $c_2$.`,
        },
        {
          type: "formula",
          title: "Wronskiano e independência linear",
          text: r`$$W(y_1,y_2)(x)=\begin{vmatrix}y_1(x)&y_2(x)\\y_1'(x)&y_2'(x)\end{vmatrix}=y_1(x)y_2'(x)-y_2(x)y_1'(x)$$ Se $W(y_1,y_2)\ne0$ no intervalo, $y_1$ e $y_2$ são **linearmente independentes** e garantem solução única para qualquer PVI.`,
        },
        {
          type: "intuition",
          title: "Por que esse determinante decide tudo?",
          text: r`Quando você substitui $x_0$ em $y=c_1y_1+c_2y_2$ e em $y'=c_1y_1'+c_2y_2'$, o sistema para achar $c_1$ e $c_2$ tem matriz de coeficientes $\begin{pmatrix}y_1(x_0)&y_2(x_0)\\y_1'(x_0)&y_2'(x_0)\end{pmatrix}$. O determinante dessa matriz é exatamente $W(y_1,y_2)(x_0)$! Se ele não for zero, o sistema sempre tem solução única.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Resolvendo um PVI passo a passo",
          open: true,
          statement: r`Resolva o PVI $y''+6y'+9y=0$, com $y(0)=1$ e $y'(0)=0$.`,
          understand: r`Primeiro achamos a solução geral com $c_1$ e $c_2$. Só depois derivamos $y(x)$ para montar as duas equações em $x=0$ e descobrir $c_1$ e $c_2$.`,
          steps: [
            r`**Resolva a homogênea:** a característica é $r^2+6r+9=(r+3)^2=0$, que dá raiz dupla $r=-3$. Portanto, $$y(x)=(c_1+c_2x)e^{-3x}.$$`,
            r`**Aplique a condição $y(0)=1$:** substituindo $x=0$, temos $y(0)=(c_1+0)e^0=c_1$, logo $c_1=1$.`,
            r`**Derive $y(x)$ usando a regra do produto:** $$y'(x)=c_2e^{-3x}+(c_1+c_2x)(-3e^{-3x})=\big(c_2-3c_1-3c_2x\big)e^{-3x}.$$`,
            r`**Aplique $y'(0)=0$:** em $x=0$, $y'(0)=c_2-3c_1=0$. Como $c_1=1$, encontramos $c_2=3$.`,
          ],
          answer: r`$y=(1+3x)e^{-3x}$`,
          pitfalls: [
            r`Esquecer a regra do produto ao derivar $(c_1+c_2x)e^{-3x}$ — sem ela, o termo $c_2e^{-3x}$ some e o valor de $c_2$ sai errado.`,
          ],
        },
        {
          type: "text",
          text: r`A mesma ideia da equação característica se estende facilmente para dois parentes importantes da EDO de 2ª ordem:`,
        },
        {
          type: "list",
          items: [
            r`**Ordem maior ($n\ge3$):** para $y'''-y'=0$, a característica é $r^3-r=r(r-1)(r+1)=0$, com raízes $0,1,-1$, dando $y=c_1+c_2e^x+c_3e^{-x}$. Se uma raiz repetir $k$ vezes, multiplique por $1, x, x^2, \dots, x^{k-1}$.`,
            r`**Equação de Cauchy-Euler ($ax^2y''+bxy'+cy=0$, para $x>0$):** aqui as potências de $x$ compensam as derivadas, então tente $y=x^m$ em vez de $e^{rx}$. Como $y'=mx^{m-1}$ e $y''=m(m-1)x^{m-2}$, sai a quadrática $am(m-1)+bm+c=0$. Raiz dupla $m$ dá $x^m$ e $x^m\ln x$; raízes complexas $m=\alpha\pm\beta i$ dão $x^\alpha\big(c_1\cos(\beta\ln x)+c_2\sen(\beta\ln x)\big)$.`,
          ],
        },
        {
          type: "checkpoint",
          question: r`Quanto vale o wronskiano $W(e^{2x}, e^{3x})$ e o que ele indica?`,
          options: [
            {
              label: r`$W=e^{5x}\ne0$, indicando que $e^{2x}$ e $e^{3x}$ são linearmente independentes`,
              correct: true,
              feedback: r`Perfeito! $W=e^{2x}\cdot(3e^{3x})-e^{3x}\cdot(2e^{2x})=3e^{5x}-2e^{5x}=e^{5x}$, que nunca se anula.`,
            },
            {
              label: r`$W=0$, indicando que são dependentes`,
              feedback: r`Só daria $0$ se os expoentes fossem iguais (ou uma fosse múltipla da outra). Aqui $3e^{5x}-2e^{5x}=e^{5x}\ne0$.`,
            },
            {
              label: r`$W=5e^{5x}\ne0$, indicando independência`,
              feedback: r`O resultado final sobre a independência está certo, mas cuidado com a conta: o determinante tem sinal de menos ($3e^{5x}-2e^{5x}=e^{5x}$, e não $3+2$).`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Resolva $y''-5y'+6y=0$.`, r`$r^2-5r+6=0$.`, [r`$r=2$ e $r=3$.`], r`$y=c_1e^{2x}+c_2e^{3x}$`),
      ex(r`Resolva $y''-4y=0$.`, r`$r^2=4$.`, [r`$r=\pm2$.`], r`$y=c_1e^{2x}+c_2e^{-2x}$`),
      ex(r`Resolva $y''+9y=0$.`, r`$r=\pm3i$.`, [r`$\alpha=0$, $\beta=3$.`], r`$y=c_1\cos3x+c_2\sen3x$`),
      ex(r`Resolva $y''-2y'+y=0$.`, r`$(r-1)^2=0$.`, [r`Raiz dupla $r=1$.`], r`$y=(c_1+c_2x)e^x$`),
      ex(r`Resolva $y''+4y'=0$.`, r`$r(r+4)=0$.`, [r`$r=0$ e $r=-4$.`], r`$y=c_1+c_2e^{-4x}$`),
    ],
    [
      ex(r`Resolva $y''+2y'+5y=0$.`, r`$r=-1\pm2i$.`, [r`Caso complexo.`], r`$y=e^{-x}(c_1\cos2x+c_2\sen2x)$`),
      ex(r`$y''-y=0$, $y(0)=2$, $y'(0)=0$.`, r`$y=c_1e^x+c_2e^{-x}$.`, [r`$c_1+c_2=2$ e $c_1-c_2=0$.`], r`$y=e^x+e^{-x}=2\cosh x$`),
      ex(r`$y''+y=0$, $y(0)=1$, $y'(0)=2$.`, r`$y=c_1\cos x+c_2\sen x$.`, [r`$c_1=1$, $c_2=2$.`], r`$y=\cos x+2\sen x$`),
      ex(r`$y''+6y'+9y=0$, $y(0)=1$, $y'(0)=0$.`, r`Raiz dupla $-3$.`, [r`$y=(c_1+c_2x)e^{-3x}$; $c_1=1$; $y'(0)=c_2-3c_1=0$.`], r`$y=(1+3x)e^{-3x}$`),
      ex(r`Wronskiano de $e^{2x}$ e $e^{3x}$.`, r`$y_1y_2'-y_2y_1'$.`, [r`$e^{2x}\cdot3e^{3x}-e^{3x}\cdot2e^{2x}$.`], r`$W=e^{5x}\ne0$: independentes`),
    ],
    [
      ex(r`Ache a EDO com soluções $e^x$ e $e^{-2x}$.`, r`Característica $(r-1)(r+2)$.`, [r`$r^2+r-2$.`], r`$y''+y'-2y=0$`),
      ex(r`$y''-4y'+13y=0$, $y(0)=0$, $y'(0)=3$.`, r`$r=2\pm3i$.`, [r`$y=e^{2x}(c_1\cos3x+c_2\sen3x)$; $c_1=0$; $y'(0)=3c_2=3$.`], r`$y=e^{2x}\sen3x$`),
      ex(r`Resolva $4y''+4y'+y=0$.`, r`$(2r+1)^2=0$.`, [r`Raiz dupla $-\frac12$.`], r`$y=(c_1+c_2x)e^{-x/2}$`),
      ex(r`Resolva $y'''-y'=0$.`, r`$r^3-r=r(r-1)(r+1)$.`, [r`$r=0,1,-1$.`], r`$y=c_1+c_2e^x+c_3e^{-x}$`),
      ex(r`Resolva $x^2y''-2y=0$ para $x>0$.`, r`Tente $y=x^m$.`, [r`$m(m-1)-2=0$: $m=2$ ou $m=-1$.`], r`$y=c_1x^2+\dfrac{c_2}{x}$`),
    ],
    [
      ex(r`Qual o período das soluções de $y''+4y=0$?`, r`$\cos2x$ e $\sen2x$.`, [r`$\frac{2\pi}{2}$.`], r`$\pi$`),
      ex(r`Para quais $k$ o problema $y''+ky=0$, $y(0)=0$, $y(\pi)=0$ tem solução não nula?`, r`Com $k>0$: $y=c\sen\sqrt kx$.`, [r`$\sen(\sqrt k\pi)=0$: $\sqrt k=n$. Para $k\le0$ só a nula.`], r`$k=n^2$, $n=1,2,3,\dots$`),
      ex(r`Como se comportam as soluções de $y''+2y'+2y=0$ quando $x\to\infty$?`, r`$r=-1\pm i$.`, [r`$y=e^{-x}(c_1\cos x+c_2\sen x)$.`], r`Oscilam e tendem a $0$`),
      ex(r`$x^2y''-xy'+y=0$ tem $y_1=x$. Ache a outra solução.`, r`Euler: $m(m-1)-m+1=(m-1)^2$.`, [r`Raiz dupla $m=1$: a segunda é $x\ln x$.`], r`$y=c_1x+c_2x\ln x$`),
      ex(r`Resolva $y''''-y=0$.`, r`$r^4=1$.`, [r`$r=\pm1$ e $r=\pm i$.`], r`$y=c_1e^x+c_2e^{-x}+c_3\cos x+c_4\sen x$`),
    ],
  ],
  moreTopics: [],
};

export const c4EdoAplicacao: Lesson = {
  slug: "aplicacao-de-edo-de-segunda-ordem",
  title: "Aplicação de EDO de 2ª Ordem",
  summary: "Equações não homogêneas (coeficientes a determinar e variação de parâmetros), massa-mola, amortecimento, ressonância e circuitos RLC.",
  goals: [
    "Encontrar uma solução particular por coeficientes a determinar",
    "Modelar e classificar o sistema massa-mola amortecido",
    "Reconhecer ressonância e resolver circuitos RLC",
  ],
  sections: [
    {
      id: "nao-homogenea",
      title: "Equação não homogênea: encontrando a solução particular",
      blocks: [
        {
          type: "text",
          text: r`Na prática, quase nenhum sistema fica isolado do mundo: há um motor vibrando, a gravidade puxando ou uma fonte ligada na tomada. Quando essa entrada externa $g(x)$ entra do lado direito, temos uma **EDO não homogênea** $ay''+by'+cy=g(x)$.`,
        },
        {
          type: "formula",
          title: "Estrutura da solução geral",
          text: r`$$ay''+by'+cy=g(x)\quad\Longrightarrow\quad y(x)=y_h(x)+y_p(x)$$ onde $y_h$ é a solução geral da **homogênea associada** ($ay''+by'+cy=0$, com $c_1$ e $c_2$) e $y_p$ é **uma** solução particular qualquer que devolve $g(x)$ no lado direito (sem constantes arbitrárias).`,
        },
        {
          type: "intuition",
          title: "Por que somar yh com yp funciona?",
          text: r`Como derivar e somar é linear, ao jogar $y_h+y_p$ na EDO, a parte $y_h$ zera tudo e a parte $y_p$ produz exatamente $g(x)$ ($0+g(x)=g(x)$). Pense em $y_h$ como a **resposta transitória** do sistema (que ajusta as condições iniciais) e em $y_p$ como a **resposta mantida** pela força externa.`,
        },
        {
          type: "text",
          text: r`Para encontrar $y_p$, temos duas ferramentas: **coeficientes a determinar** (rápida, baseada em palpites inteligentes) e **variação de parâmetros** (universal, usando integrais).`,
        },
        {
          type: "formula",
          title: "Tabela de palpites — Coeficientes a determinar",
          text: r`$$\begin{array}{l|l}\text{Termo em } g(x) & \text{Palpite para } y_p(x)\\\hline \text{Polinômio de grau } k & A_kx^k+\dots+A_1x+A_0\\ e^{ax} & Ae^{ax}\\ \cos(\omega x)\text{ ou }\sen(\omega x) & A\cos(\omega x)+B\sen(\omega x)\\ P_k(x)e^{ax} & (A_kx^k+\dots+A_0)e^{ax}\end{array}$$`,
        },
        {
          type: "warning",
          text: r`**Regra da ressonância (multiplicar por $x$):** sempre ache $y_h$ **antes** de montar $y_p$! Se o seu palpite já aparecer em $y_h$, ele vai zerar a EDO em vez de gerar $g(x)$. Nesse caso, **multiplique o palpite por $x$** (ou por $x^2$, se até multiplicado por $x$ ele continuar em $y_h$, como ocorre com raiz dupla).`,
        },
        {
          type: "compare",
          title: "Acertando o palpite de primeira",
          left: {
            label: "Jeito certo",
            tone: "good",
            items: [
              r`Para $g(x)=\cos 3x$: tente $A\cos 3x+B\sen 3x$ (coloque seno e cosseno juntos).`,
              r`Para $g(x)=x^2$: tente $Ax^2+Bx+C$ (polinômio completo até a constante).`,
              r`Num PVI, monte $y=y_h+y_p$ completo **antes** de aplicar $y(0)$ e $y'(0)$.`,
            ],
          },
          right: {
            label: "Armadilhas clássicas",
            tone: "bad",
            items: [
              r`Tentar só $A\cos 3x$ quando existe termo $y'$ (a derivada gera $\sen 3x$, que não tem como cancelar).`,
              r`Tentar só $Ax^2$ para $g(x)=x^2$ e ficar sem parâmetros para cancelar os termos em $x$ e constante.`,
              r`Aplicar as condições iniciais só em $y_h$ e somar $y_p$ depois.`,
            ],
          },
        },
        {
          type: "example",
          title: "Exemplo guiado 1 — Coeficientes a determinar com duplicação por x",
          open: true,
          statement: r`Ache a solução geral de $y''-3y'+2y=4e^{x}$.`,
          understand: r`Primeiro precisamos da solução homogênea $y_h$ para checar se $e^x$ já faz parte dela; só depois escolhemos $y_p$, derivamos e substituímos na EDO para achar o coeficiente desconhecido.`,
          steps: [
            r`**Resolva a homogênea $y''-3y'+2y=0$:** a característica é $r^2-3r+2=(r-1)(r-2)=0$, logo $r=1$ e $r=2$, dando $$y_h=c_1e^x+c_2e^{2x}.$$`,
            r`**Monte o palpite de $y_p$:** como $g(x)=4e^x$, o palpite básico seria $Ae^x$. Mas $e^x$ **já aparece em $y_h$**! Multiplicamos por $x$: $$y_p=Axe^x.$$`,
            r`**Derive $y_p$ usando a regra do produto:** $$y_p'=Ae^x+Axe^x=A(1+x)e^x,\qquad y_p''=Ae^x+A(1+x)e^x=A(2+x)e^x.$$`,
            r`**Substitua na EDO e iguale a $4e^x$:** $$A\big[(2+x)-3(1+x)+2x\big]e^x=4e^x \quad\Longrightarrow\quad -Ae^x=4e^x \quad\Longrightarrow\quad A=-4.$$`,
          ],
          answer: r`$y=c_1e^x+c_2e^{2x}-4xe^x$`,
          takeaway: r`Repare que os termos com $xe^x$ se cancelaram ($x-3x+2x=0$). Esse cancelamento é uma ótima prova real de que você derivou tudo certo.`,
        },
        {
          type: "text",
          text: r`E quando $g(x)$ é uma função como $\sec x$, $\tg x$ ou $\dfrac{e^x}{x}$, cujas derivadas não se repetem em um número finito de termos? Nesse caso, o método dos coeficientes a determinar falha e usamos a **variação de parâmetros**:`,
        },
        {
          type: "formula",
          title: "Variação de parâmetros",
          text: r`Para a equação **normalizada** $y''+p(x)y'+q(x)y=g(x)$ (coeficiente $1$ em $y''$), sendo $y_1,y_2$ soluções independentes da homogênea e $W=y_1y_2'-y_2y_1'$: $$y_p(x)=-y_1(x)\int\frac{y_2(x)\,g(x)}{W(x)}\,dx+y_2(x)\int\frac{y_1(x)\,g(x)}{W(x)}\,dx$$`,
        },
        {
          type: "warning",
          text: r`Nunca esqueça de deixar o coeficiente de $y''$ igual a $1$ antes de pegar $g(x)$! Se a equação for $3y''+3y=\sec x$, divida tudo por $3$ primeiro para usar $g(x)=\frac{1}{3}\sec x$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 2 — Variação de parâmetros com sec x",
          open: true,
          statement: r`Encontre uma solução particular de $y''+y=\sec x$ em $(-\pi/2,\pi/2)$.`,
          understand: r`A equação já está normalizada (coeficiente $1$ em $y''$) e $g(x)=\sec x$ exige variação de parâmetros. Vamos achar $y_1,y_2$ da homogênea, calcular o wronskiano $W$ e integrar a fórmula.`,
          steps: [
            r`**Base da homogênea e wronskiano:** de $y''+y=0$ saem $y_1=\cos x$ e $y_2=\sen x$. O wronskiano é $$W=\cos x(\cos x)-\sen x(-\sen x)=\cos^2 x+\sen^2 x=1.$$`,
            r`**Substitua na fórmula de variação de parâmetros** com $g(x)=\sec x=\dfrac{1}{\cos x}$: $$y_p=-\cos x\int\frac{\sen x\sec x}{1}\,dx+\sen x\int\frac{\cos x\sec x}{1}\,dx.$$`,
            r`**Resolva as integrais:** na primeira, $\sen x\sec x=\tg x$, cuja integral é $-\ln|\cos x|$. Na segunda, $\cos x\sec x=1$, cuja integral é $x$: $$y_p=-\cos x\big(-\ln|\cos x|\big)+\sen x\cdot x.$$`,
          ],
          answer: r`$y_p=x\sen x+\cos x\ln|\cos x|$`,
          takeaway: r`Não precisa colocar $+C$ nas integrais de $y_p$, pois constantes de integração apenas recriam múltiplos de $y_1$ e $y_2$ que já estão em $y_h$.`,
        },
        {
          type: "checkpoint",
          question: r`Para resolver o PVI $y''+y=3$, com $y(0)=1$ e $y'(0)=0$, qual sequência está correta?`,
          options: [
            {
              label: r`Achar $y_h$, usar $y(0)=1$ e $y'(0)=0$ para fixar $c_1,c_2$, e depois somar $y_p=3$`,
              feedback: r`Errado! Se você somar $3$ depois, o valor inicial em $x=0$ mudará para $1+3=4$. As condições iniciais se aplicam à solução total $y=y_h+y_p$.`,
            },
            {
              label: r`Achar $y_h=c_1\cos x+c_2\sen x$ e $y_p=3$, montar $y=c_1\cos x+c_2\sen x+3$ e só então usar $y(0)=1$ e $y'(0)=0$`,
              correct: true,
              feedback: r`Isso mesmo! Aplicando as condições na solução completa $y=y_h+y_p$, obtemos $c_1+3=1\implies c_1=-2$ e $c_2=0$, dando $y=3-2\cos x$.`,
            },
          ],
        },
      ],
    },
    {
      id: "massa-mola",
      title: "Massa-mola, amortecimento, ressonância e circuitos RLC",
      blocks: [
        {
          type: "text",
          text: r`Uma das aplicações mais diretas das EDOs de 2ª ordem é o sistema **massa-mola**: uma massa $m$ presa a uma mola de rigidez $k$ (força restauradora $-kx$), passando por um amortecedor viscoso (força $-cx'$) e empurrada por uma força externa $F(t)$. Pela 2ª lei de Newton ($mx''=-kx-cx'+F(t)$), obtemos:`,
        },
        {
          type: "formula",
          title: "Equação do sistema massa-mola",
          text: r`$$mx''+cx'+kx=F(t),\qquad\omega_0=\sqrt{\frac{k}{m}}$$ onde $x(t)$ é o deslocamento a partir do equilíbrio, $m>0$ é a massa, $c\ge0$ é o amortecimento, $k>0$ é a constante da mola e $\omega_0$ é a **frequência natural** do sistema sem atrito.`,
        },
        {
          type: "text",
          text: r`Quando não há força externa ($F(t)=0$), o comportamento depende só do atrito $c$ e do discriminante da equação característica $mr^2+cr+k=0$:`,
        },
        {
          type: "list",
          items: [
            r`**Sem amortecimento ($c=0$):** a equação $x''+\omega_0^2x=0$ gera oscilação perpétua $x(t)=A\cos(\omega_0 t)+B\sen(\omega_0 t)$, com frequência angular $\omega_0=\sqrt{k/m}$ e período $T=\dfrac{2\pi}{\omega_0}$.`,
            r`**Com amortecimento ($c>0$):** o sinal de $\Delta=c^2-4mk$ separa três regimes físicos:`,
          ],
        },
        {
          type: "formula",
          title: "Os três tipos de amortecimento",
          text: r`$$\begin{array}{l|l|l}\text{Discriminante} & \text{Regime} & \text{Como o sistema se move}\\\hline c^2-4mk>0 & \textbf{Superamortecido} & \text{Duas raízes reais negativas: retorna ao equilíbrio lentamente, sem oscilar.}\\ c^2-4mk=0 & \textbf{Crítico} & \text{Raiz dupla negativa: retorna ao equilíbrio o mais rápido possível, sem oscilar.}\\ c^2-4mk<0 & \textbf{Subamortecido} & \text{Raízes } -\alpha\pm\omega i\text{: oscila com amplitude decaindo como } e^{-\alpha t}.\end{array}$$`,
        },
        {
          type: "plot",
          plot: {
            alt: "Comparação dos três regimes de amortecimento partindo de x(0)=1: subamortecido oscila em torno de zero, crítico volta rápido sem oscilar e superamortecido demora mais para voltar.",
            caption: "Partindo de x(0) = 1: apenas o subamortecido (Δ < 0) cruza o equilíbrio e oscila; o crítico (Δ = 0) é o retorno mais rápido sem oscilar.",
            x: [0, 6],
            y: [-0.6, 1.15],
            curves: [
              { f: (t) => Math.exp(-0.45 * t) * Math.cos(3.5 * t), label: "Subamortecido (oscila)", color: 1 },
              { f: (t) => (1 + 2 * t) * Math.exp(-2 * t), label: "Crítico (retorno rápido)", color: 2 },
              { f: (t) => 1.3 * Math.exp(-0.7 * t) - 0.3 * Math.exp(-3 * t), label: "Superamortecido (lento)", color: 3, dashed: true },
            ],
          },
        },
        {
          type: "intuition",
          title: "O que é ressonância?",
          text: r`Imagine empurrar alguém no balanço exatamente no compasso natural do balanço ($\omega=\omega_0$). Se não houver atrito ($c=0$) e a força externa for $F(t)=F_0\cos(\omega_0 t)$, o palpite $\cos(\omega_0 t)$ já está em $y_h$, então a solução particular ganha um fator $t$: $x_p(t)=\dfrac{F_0}{2m\omega_0}t\sen(\omega_0 t)$. A amplitude cresce sem limite com o tempo — é a **ressonância pura**.`,
        },
        {
          type: "formula",
          title: "Circuito RLC em série (mesma matemática, outras letras)",
          text: r`$$Lq''(t)+Rq'(t)+\frac{1}{C}q(t)=E(t)$$ Aqui $q(t)$ é a carga no capacitor ($I=q'$ é a corrente), a indutância $L$ faz o papel da massa $m$, a resistência $R$ faz o papel do amortecimento $c$, o inverso da capacitância $\dfrac{1}{C}$ faz o papel da mola $k$ e a tensão da fonte $E(t)$ faz o papel da força $F(t)$.`,
        },
        {
          type: "example",
          title: "Exemplo guiado 3 — Massa-mola sem atrito",
          open: true,
          statement: r`Uma massa de $1\text{ kg}$ numa mola de $k=4\text{ N/m}$, sem atrito, sai de $x=0{,}1\text{ m}$ em repouso. Ache $x(t)$ e o período.`,
          understand: r`Substituímos $m=1$, $c=0$, $k=4$ e $F(t)=0$. "Sai de $x=0{,}1$ em repouso" traduz-se em duas condições iniciais: posição $x(0)=0{,}1$ e velocidade $x'(0)=0$.`,
          steps: [
            r`**Monte a EDO e ache a solução geral:** $x''+4x=0$ tem raízes $r=\pm2i$, portanto $\omega_0=2\text{ rad/s}$ e $$x(t)=A\cos(2t)+B\sen(2t).$$`,
            r`**Use a posição inicial $x(0)=0{,}1$:** $x(0)=A\cos 0+B\sen 0=A=0{,}1$.`,
            r`**Derive e use a velocidade inicial $x'(0)=0$:** $x'(t)=-2A\sen(2t)+2B\cos(2t)$, logo $x'(0)=2B=0\implies B=0$.`,
            r`**Calcule o período:** $T=\dfrac{2\pi}{\omega_0}=\dfrac{2\pi}{2}=\pi\text{ s}$.`,
          ],
          answer: r`$x(t)=0{,}1\cos(2t)$, período $\pi\text{ s}$`,
        },
        {
          type: "example",
          title: "Exemplo guiado 4 — Classificando um circuito RLC",
          open: true,
          statement: r`Um circuito RLC em série tem $L=1\text{ H}$, $R=2\text{ }\Omega$ e $C=1\text{ F}$, sem fonte ($E(t)=0$). Qual é o tipo de resposta do circuito?`,
          understand: r`Montamos a EDO da carga $q(t)$ com a analogia $L\leftrightarrow m$, $R\leftrightarrow c$ e $1/C\leftrightarrow k$, e analisamos o sinal de $R^2-4L/C$.`,
          steps: [
            r`**Monte a EDO:** substituindo $L=1$, $R=2$ e $1/C=1$, obtemos $q''+2q'+q=0$.`,
            r`**Calcule o discriminante:** $$\Delta=R^2-4L\left(\frac{1}{C}\right)=2^2-4\cdot1\cdot1=0.$$`,
            r`**Classifique:** como $\Delta=0$, a característica $(r+1)^2=0$ tem raiz dupla $r=-1$, então a carga cai a zero o mais rápido possível sem oscilar.`,
          ],
          answer: r`Criticamente amortecido`,
        },
        {
          type: "checkpoint",
          question: r`Um sistema massa-mola sem atrito tem $m=1\text{ kg}$ e $k=9\text{ N/m}$, sob força externa $F(t)=5\cos(\omega t)$. Para qual $\omega$ ocorre ressonância?`,
          options: [
            {
              label: r`$\omega = 9\text{ rad/s}$`,
              feedback: r`Atenção: $9$ é $k/m=\omega_0^2$, e não $\omega_0$. Falta tirar a raiz quadrada!`,
            },
            {
              label: r`$\omega = 3\text{ rad/s}$`,
              correct: true,
              feedback: r`Correto! A frequência natural é $\omega_0=\sqrt{k/m}=\sqrt{9/1}=3\text{ rad/s}$. Quando a frequência da força externa iguala $\omega_0$, o sistema entra em ressonância.`,
            },
            {
              label: r`$\omega = 1\text{ rad/s}$`,
              feedback: r`Com $\omega=1$, a frequência da força externa é diferente de $\omega_0=\sqrt{9/1}=3\text{ rad/s}$, então a amplitude permanece limitada.`,
            },
          ],
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Massa de $1$ kg, mola com $k=4$ N/m, sem amortecimento. Frequência angular e período?`, r`$\omega_0=\sqrt{k/m}$.`, [r`$\omega_0=2$ rad/s; $T=\frac{2\pi}{2}$.`], r`$\omega_0=2$ rad/s e $T=\pi$ s`),
      ex(r`$x''+9x=0$, $x(0)=0{,}1$, $x'(0)=0$.`, r`$x=A\cos3t+B\sen3t$.`, [r`$A=0{,}1$, $B=0$.`], r`$x=0{,}1\cos3t$`),
      ex(r`Classifique $x''+2x'+x=0$.`, r`$c^2-4mk$.`, [r`$4-4=0$.`], r`Criticamente amortecido`),
      ex(r`Classifique $x''+x'+x=0$.`, r`$c^2-4mk$.`, [r`$1-4<0$.`], r`Subamortecido`),
      ex(r`Classifique $x''+5x'+4x=0$.`, r`$c^2-4mk$.`, [r`$25-16>0$.`], r`Superamortecido`),
    ],
    [
      ex(r`Solução particular de $y''+y=3$.`, r`Tente uma constante.`, [r`$y_p=A$: $A=3$.`], r`$y_p=3$`),
      ex(r`Solução particular de $y''-y=e^{2x}$.`, r`Tente $Ae^{2x}$.`, [r`$4A-A=1$.`], r`$y_p=\dfrac{e^{2x}}{3}$`),
      ex(r`Solução particular de $y''+y=x$.`, r`Tente $Ax+B$.`, [r`$0+Ax+B=x$.`], r`$y_p=x$`),
      ex(r`Massa de $2$ kg, mola $k=8$ N/m. Que amortecimento $c$ é crítico?`, r`$c^2=4mk$.`, [r`$c=\sqrt{4\cdot2\cdot8}$.`], r`$c=8$ N·s/m`),
      ex(r`Circuito RLC com $L=1$ H, $R=2$ Ω e $C=1$ F, sem fonte. Tipo de resposta?`, r`$q''+2q'+q=0$.`, [r`$R^2-4L/C=4-4=0$.`], r`Criticamente amortecido`),
    ],
    [
      ex(r`Solução particular de $y''+4y=\cos x$.`, r`Tente $A\cos x$.`, [r`$-A+4A=1$.`], r`$y_p=\dfrac{\cos x}{3}$`),
      ex(r`Solução geral de $y''-3y'+2y=4$.`, r`$y_h$ com $r=1,2$; $y_p$ constante.`, [r`$2A=4$.`], r`$y=c_1e^x+c_2e^{2x}+2$`),
      ex(r`Solução particular de $y''+4y=\sen2t$.`, r`Ressonância: multiplique por $t$.`, [r`Para $y''+\omega^2y=\sen\omega t$: $y_p=-\dfrac{t\cos\omega t}{2\omega}$.`], r`$y_p=-\dfrac{t}{4}\cos2t$ (amplitude cresce com $t$)`),
      ex(r`Em $x''+2x'+5x=0$, qual a frequência da oscilação e a taxa de decaimento?`, r`$r=-1\pm2i$.`, [r`$x=e^{-t}(\cdots\cos2t+\cdots\sen2t)$.`], r`Oscila com $\omega=2$ rad/s e decai como $e^{-t}$`),
      ex(r`Solução particular de $y''+y=e^x$.`, r`Tente $Ae^x$.`, [r`$A+A=1$.`], r`$y_p=\dfrac{e^x}{2}$`),
    ],
    [
      ex(r`Solução particular de $y''-y=e^x$.`, r`$e^x$ já resolve a homogênea: tente $Axe^x$.`, [r`$(Axe^x)''-Axe^x=2Ae^x$, então $A=\frac12$.`], r`$y_p=\dfrac{xe^x}{2}$`),
      ex(r`Pêndulo simples de $1$ m: período para pequenas oscilações ($g=9{,}8$ m/s²).`, r`$\theta''+\frac gL\theta=0$.`, [r`$T=2\pi\sqrt{L/g}=2\pi\sqrt{1/9{,}8}$.`], r`$T\approx2{,}0$ s`),
      ex(r`Amplitude da resposta permanente de $x''+4x=3\cos t$.`, r`$x_p=A\cos t$.`, [r`$-A+4A=3$.`], r`$1$ (em geral, $\frac{3}{|4-\omega^2|}$)`),
      ex(r`$y''+y=1$, $y(0)=0$, $y'(0)=0$.`, r`$y=c_1\cos x+c_2\sen x+1$.`, [r`$c_1+1=0$; $c_2=0$.`], r`$y=1-\cos x$`),
      ex(r`Variação de parâmetros: $y''+y=\sec x$.`, r`$y_1=\cos x$, $y_2=\sen x$, $W=1$.`, [r`$-\cos x\int\sen x\sec x\,dx+\sen x\int\cos x\sec x\,dx$.`, r`$=\cos x\ln|\cos x|+x\sen x$.`], r`$y_p=x\sen x+\cos x\ln|\cos x|$`),
    ],
  ],
  moreTopics: [],
};
