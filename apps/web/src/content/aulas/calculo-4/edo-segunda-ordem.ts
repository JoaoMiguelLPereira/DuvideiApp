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
      id: "caracteristica",
      title: "Equação característica",
      blocks: [
        {
          type: "text",
          text: r`Para $ay''+by'+cy=0$ com coeficientes constantes, tente $y=e^{rx}$: sai $e^{rx}(ar^2+br+c)=0$. Então $r$ tem que ser raiz da **equação característica** $ar^2+br+c=0$.`,
        },
        {
          type: "formula",
          title: "Os três casos",
          text: r`$$\begin{array}{ll}\Delta>0,\ r_1\ne r_2: & y=c_1e^{r_1x}+c_2e^{r_2x}\\ \Delta=0,\ r\text{ dupla}: & y=(c_1+c_2x)e^{rx}\\ \Delta<0,\ r=\alpha\pm\beta i: & y=e^{\alpha x}\left(c_1\cos\beta x+c_2\sen\beta x\right)\end{array}$$`,
        },
        {
          type: "example",
          statement: r`Resolva $y''+2y'+5y=0$.`,
          steps: [
            r`$r^2+2r+5=0$: $r=\dfrac{-2\pm\sqrt{4-20}}{2}=-1\pm2i$.`,
            r`$\alpha=-1$, $\beta=2$.`,
          ],
          answer: r`$y=e^{-x}(c_1\cos2x+c_2\sen2x)$`,
        },
      ],
    },
    {
      id: "pvi",
      title: "Condições iniciais e wronskiano",
      blocks: [
        {
          type: "text",
          text: r`A solução geral tem duas constantes; um problema de valor inicial dá $y(x_0)$ e $y'(x_0)$, e as duas equações fixam $c_1$ e $c_2$.`,
        },
        {
          type: "formula",
          title: "Wronskiano",
          text: r`$$W(y_1,y_2)=\begin{vmatrix}y_1&y_2\\y_1'&y_2'\end{vmatrix}=y_1y_2'-y_2y_1'$$ Se $W\ne0$, as soluções são independentes e geram todas as outras.`,
        },
        {
          type: "list",
          items: [
            r`A mesma ideia vale para ordem maior: $y'''-y'=0$ tem característica $r^3-r=0$.`,
            r`Equação de Euler $x^2y''+bxy'+cy=0$: tente $y=x^m$ em vez de $e^{rx}$.`,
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
      title: "Equação não homogênea",
      blocks: [
        {
          type: "formula",
          title: "Estrutura da solução",
          text: r`$$ay''+by'+cy=g(x)\quad\Rightarrow\quad y=y_h+y_p$$ $y_h$ resolve a homogênea; $y_p$ é qualquer solução particular.`,
        },
        {
          type: "list",
          items: [
            r`$g$ polinômio de grau $k$: tente polinômio de grau $k$.`,
            r`$g=e^{ax}$: tente $Ae^{ax}$.`,
            r`$g=\cos\omega x$ ou $\sen\omega x$: tente $A\cos\omega x+B\sen\omega x$.`,
            r`Se o palpite já resolve a homogênea, **multiplique por** $x$ (ressonância).`,
          ],
        },
        {
          type: "formula",
          title: "Variação de parâmetros",
          text: r`Para $y''+p\,y'+q\,y=g$: $$y_p=-y_1\int\frac{y_2\,g}{W}\,dx+y_2\int\frac{y_1\,g}{W}\,dx$$ Funciona para qualquer $g$, como $\sec x$ ou $\ln x$.`,
        },
      ],
    },
    {
      id: "massa-mola",
      title: "Massa-mola e circuitos",
      blocks: [
        {
          type: "formula",
          title: "Massa-mola",
          text: r`$$mx''+cx'+kx=F(t),\qquad\omega_0=\sqrt{\frac km}$$ Sem amortecimento e sem força: $x=A\cos(\omega_0t)+B\sen(\omega_0t)$, período $\frac{2\pi}{\omega_0}$.`,
        },
        {
          type: "formula",
          title: "Tipos de amortecimento",
          text: r`$$c^2-4mk>0:\ \text{superamortecido};\quad c^2-4mk=0:\ \text{crítico};\quad c^2-4mk<0:\ \text{subamortecido (oscila)}$$`,
        },
        {
          type: "text",
          text: r`O circuito RLC em série obedece à mesma equação: $Lq''+Rq'+\dfrac{q}{C}=E(t)$. A indutância faz o papel da massa, a resistência do amortecimento e $\frac1C$ da mola.`,
        },
        {
          type: "example",
          statement: r`Uma massa de $1$ kg numa mola de $k=4$ N/m, sem atrito, sai de $x=0{,}1$ m em repouso. Ache $x(t)$.`,
          steps: [
            r`$x''+4x=0$: $x=A\cos2t+B\sen2t$.`,
            r`$x(0)=A=0{,}1$ e $x'(0)=2B=0$.`,
          ],
          answer: r`$x(t)=0{,}1\cos2t$, período $\pi$ s`,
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
