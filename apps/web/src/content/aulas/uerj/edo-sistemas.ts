import type { Lesson } from "../types";

const r = String.raw;

/**
 * Bloco de Sistemas de EDO de Equações Diferenciais Ordinárias da UERJ:
 * introdução, sistema não homogêneo, pontos críticos e retrato de fase e
 * equação de diferença.
 */

export const introducaoAosSistemas: Lesson = {
  slug: "introducao-aos-sistemas-de-edos",
  title: "Introdução aos Sistemas de EDO's",
  summary:
    "Várias funções que mudam ao mesmo tempo e dependem umas das outras: notação matricial, plano de fase e a conversão de EDOs de ordem alta.",
  goals: [
    "escrever um sistema linear na forma x' = Ax",
    "transformar uma EDO de ordem n num sistema de 1ª ordem",
    "conferir soluções e resolver sistemas simples por eliminação",
  ],
  sections: [
    {
      id: "notacao",
      title: "O que é um sistema",
      blocks: [
        {
          type: "text",
          text: r`Um **sistema de EDOs** descreve várias quantidades que variam juntas, como duas populações, dois tanques ligados ou posição e velocidade. O caso linear com coeficientes constantes se escreve com matrizes: $$\begin{cases}x'=ax+by\\y'=cx+dy\end{cases}\quad\Longleftrightarrow\quad \mathbf x'=A\mathbf x,\ \ A=\begin{pmatrix}a&b\\c&d\end{pmatrix}.$$`,
        },
        {
          type: "text",
          text: r`Cada solução $(x(t),y(t))$ é uma curva no **plano de fase** $xy$, a **órbita**. O conjunto das órbitas é o **retrato de fase**.`,
        },
      ],
    },
    {
      id: "conversao",
      title: "EDO de ordem alta vira sistema",
      blocks: [
        {
          type: "formula",
          title: "Troca de variáveis",
          text: r`Para $y''+p\,y'+q\,y=0$, chame $x_1=y$ e $x_2=y'$: $$x_1'=x_2,\qquad x_2'=-q\,x_1-p\,x_2.$$ Uma EDO de ordem $n$ vira um sistema de $n$ equações de 1ª ordem.`,
        },
        {
          type: "example",
          statement: r`Resolva $x'=y$, $y'=x$ com $x(0)=1$, $y(0)=0$.`,
          steps: [
            r`Derivando a primeira: $x''=y'=x$, então $x=c_1e^t+c_2e^{-t}$ e $y=x'=c_1e^t-c_2e^{-t}$.`,
            r`$c_1+c_2=1$ e $c_1-c_2=0$: $c_1=c_2=\frac12$.`,
          ],
          answer: r`$x=\cosh t$, $y=\sinh t$ (órbita na hipérbole $x^2-y^2=1$)`,
        },
        {
          type: "warning",
          text: r`Soluções de $\mathbf x'=A\mathbf x$ se combinam: se $\mathbf x_1$ e $\mathbf x_2$ são soluções, $c_1\mathbf x_1+c_2\mathbf x_2$ também é. Num sistema $2\times2$, duas soluções independentes geram todas.`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Escreva $y''+3y'+2y=0$ como sistema de 1ª ordem.`,
        hint: r`$x_1=y$, $x_2=y'$.`,
        steps: [r`$x_1'=x_2$ e $x_2'=-2x_1-3x_2$.`],
        answer: r`$\mathbf x'=\begin{pmatrix}0&1\\-2&-3\end{pmatrix}\mathbf x$`,
      },
      {
        statement: r`Escreva $x'=2x-y$, $y'=x+3y$ na forma matricial.`,
        hint: r`Os coeficientes formam as linhas.`,
        steps: [r`$A=\begin{pmatrix}2&-1\\1&3\end{pmatrix}$.`],
        answer: r`$\mathbf x'=\begin{pmatrix}2&-1\\1&3\end{pmatrix}\mathbf x$`,
      },
      {
        statement: r`Resolva o sistema desacoplado $x'=2x$, $y'=-y$.`,
        hint: r`Cada equação sozinha.`,
        steps: [r`$x=c_1e^{2t}$ e $y=c_2e^{-t}$.`],
        answer: r`$(c_1e^{2t},\ c_2e^{-t})$`,
      },
    ],
    [
      {
        statement: r`Confira que $(\cos t,\ -\sen t)$ resolve $x'=y$, $y'=-x$. Que órbita é essa?`,
        hint: r`Derive e compare.`,
        steps: [
          r`$x'=-\sen t=y$ e $y'=-\cos t=-x$.`,
          r`$x^2+y^2=1$: circunferência, no sentido horário.`,
        ],
        answer: r`É solução; órbita na circunferência unitária`,
      },
      {
        statement: r`Escreva $y'''+y=0$ como sistema.`,
        hint: r`$x_1=y$, $x_2=y'$, $x_3=y''$.`,
        steps: [r`$x_1'=x_2$, $x_2'=x_3$, $x_3'=-x_1$.`],
        answer: r`$\mathbf x'=\begin{pmatrix}0&1&0\\0&0&1\\-1&0&0\end{pmatrix}\mathbf x$`,
      },
      {
        statement: r`Confira que $\mathbf x=e^t(1,1)$ resolve $\mathbf x'=\begin{pmatrix}2&-1\\1&0\end{pmatrix}\mathbf x$.`,
        hint: r`$A\mathbf x$ deve ser igual a $\mathbf x'$.`,
        steps: [r`$A(1,1)=(2-1,\ 1+0)=(1,1)$, e $\mathbf x'=e^t(1,1)$.`],
        answer: r`É solução`,
      },
    ],
    [
      {
        statement: r`Num modelo predador-presa, $x'=x(2-y)$ e $y'=y(x-1)$. Ache os pontos de equilíbrio.`,
        hint: r`$x'=0$ e $y'=0$ ao mesmo tempo.`,
        steps: [r`$x=0$ obriga $y=0$; $y=2$ obriga $x=1$.`],
        answer: r`$(0,0)$ e $(1,2)$`,
      },
      {
        statement: r`Resolva $x'=x+y$, $y'=y$ com $x(0)=0$, $y(0)=1$.`,
        hint: r`Resolva a segunda primeiro.`,
        steps: [
          r`$y=e^t$. Então $x'-x=e^t$, cuja solução é $x=(t+C)e^t$.`,
          r`$x(0)=0$: $C=0$.`,
        ],
        answer: r`$x=te^t$, $y=e^t$`,
      },
      {
        statement: r`Mostre que soluções de $\mathbf x'=A\mathbf x$ podem ser somadas e multiplicadas por constantes.`,
        hint: r`Linearidade da derivada e do produto por matriz.`,
        steps: [r`$(c_1\mathbf x_1+c_2\mathbf x_2)'=c_1A\mathbf x_1+c_2A\mathbf x_2=A(c_1\mathbf x_1+c_2\mathbf x_2)$.`],
        answer: r`O conjunto das soluções é um espaço vetorial`,
      },
    ],
    [
      {
        statement: r`Dois tanques de $100$ L com água salgada: entra água pura em A a $10$ L/min, A passa para B a $10$ L/min e B escoa a $10$ L/min. Com $Q_A(0)=20$ kg e $Q_B(0)=0$, quando B tem mais sal?`,
        hint: r`$Q_A'=-\frac{Q_A}{10}$ e $Q_B'=\frac{Q_A}{10}-\frac{Q_B}{10}$.`,
        steps: [
          r`$Q_A=20e^{-t/10}$. Então $Q_B'+\frac{Q_B}{10}=2e^{-t/10}$, e $Q_B=2t\,e^{-t/10}$.`,
          r`$Q_B'=2e^{-t/10}\left(1-\frac t{10}\right)=0$ em $t=10$.`,
        ],
        answer: r`Em $t=10$ min, com $\frac{20}e\approx7{,}4$ kg`,
      },
      {
        statement: r`Escreva $m\,x''+k\,x=0$ como sistema e mostre que $E=\frac12m\,v^2+\frac12k\,x^2$ é constante nas soluções.`,
        hint: r`$x'=v$, $v'=-\frac kmx$.`,
        steps: [r`$E'=mvv'+kxx'=mv\left(-\frac kmx\right)+kxv=0$.`],
        answer: r`$E'=0$: a energia se conserva e as órbitas são elipses`,
      },
      {
        statement: r`Resolva $x'=3x-y$, $y'=x+y$ por eliminação.`,
        hint: r`Da primeira, $y=3x-x'$; substitua na segunda.`,
        steps: [
          r`$y'=3x'-x''=x+3x-x'$, então $x''-4x'+4x=0$.`,
          r`Raiz dupla $2$: $x=(c_1+c_2t)e^{2t}$, e $y=3x-x'=(c_1-c_2+c_2t)e^{2t}$.`,
        ],
        answer: r`$x=(c_1+c_2t)e^{2t}$, $y=(c_1-c_2+c_2t)e^{2t}$`,
      },
    ],
  ],
  moreTopics: ["Sistemas de EDO", "Plano de fase"],
};

export const sistemaNaoHomogeneo: Lesson = {
  slug: "sistema-de-edo-nao-homogeneo",
  title: "Sistema de EDO - Não Homogêneo",
  summary:
    "Resolver x' = Ax + g(t): solução da homogênea mais uma particular, por coeficientes a determinar ou variação dos parâmetros.",
  goals: [
    "montar a solução geral como homogênea mais particular",
    "achar a solução particular quando g é constante ou simples",
    "usar a variação dos parâmetros",
  ],
  sections: [
    {
      id: "estrutura",
      title: "Homogênea mais particular",
      blocks: [
        {
          type: "formula",
          title: "Solução geral",
          text: r`$$\mathbf x'=A\mathbf x+\mathbf g(t)\qquad \mathbf x=\underbrace{c_1\mathbf x_1+c_2\mathbf x_2}_{\text{homogênea}}+\mathbf x_p$$ É a mesma ideia da EDO de 2ª ordem não homogênea.`,
        },
        {
          type: "formula",
          title: "g constante",
          text: r`Se $\mathbf g=\mathbf b$ é constante e $A$ é inversível, tente $\mathbf x_p$ constante: $0=A\mathbf x_p+\mathbf b$, ou seja, $$\mathbf x_p=-A^{-1}\mathbf b.$$ É o **ponto de equilíbrio** do sistema.`,
        },
      ],
    },
    {
      id: "metodos",
      title: "Exemplo completo e variação dos parâmetros",
      blocks: [
        {
          type: "example",
          statement: r`Resolva $\mathbf x'=\begin{pmatrix}-2&1\\1&-2\end{pmatrix}\mathbf x+\begin{pmatrix}3\\0\end{pmatrix}$.`,
          steps: [
            r`Autovalores $-1$ (autovetor $(1,1)$) e $-3$ (autovetor $(1,-1)$).`,
            r`$\mathbf x_p=-A^{-1}\mathbf b$: $A^{-1}=\frac13\begin{pmatrix}-2&-1\\-1&-2\end{pmatrix}$, $A^{-1}\mathbf b=(-2,-1)$, então $\mathbf x_p=(2,1)$.`,
          ],
          answer: r`$\mathbf x=c_1e^{-t}(1,1)+c_2e^{-3t}(1,-1)+(2,1)$`,
        },
        {
          type: "formula",
          title: "Variação dos parâmetros",
          text: r`Com a **matriz fundamental** $\Phi(t)$ (as soluções da homogênea como colunas), procure $\mathbf x_p=\Phi(t)\,\mathbf u(t)$: $$\Phi\,\mathbf u'=\mathbf g\quad\Rightarrow\quad\mathbf u=\int\Phi^{-1}\mathbf g\,dt.$$ Funciona para qualquer $\mathbf g$, inclusive quando o chute falha por ressonância.`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Ache a solução particular constante de $\mathbf x'=\begin{pmatrix}2&0\\0&3\end{pmatrix}\mathbf x+\begin{pmatrix}4\\6\end{pmatrix}$.`,
        hint: r`$2x+4=0$ e $3y+6=0$.`,
        steps: [r`$x=-2$, $y=-2$.`],
        answer: r`$\mathbf x_p=(-2,-2)$`,
      },
      {
        statement: r`Resolva $x'=-x+1$, $y'=-2y$.`,
        hint: r`Desacoplado.`,
        steps: [r`$x=1+c_1e^{-t}$ e $y=c_2e^{-2t}$.`],
        answer: r`$(1+c_1e^{-t},\ c_2e^{-2t})$`,
      },
      {
        statement: r`Se $\mathbf x_p$ é uma solução de $\mathbf x'=A\mathbf x+\mathbf g$ e $\mathbf x_h$ resolve a homogênea, mostre que $\mathbf x_h+\mathbf x_p$ resolve a não homogênea.`,
        hint: r`Derive a soma.`,
        steps: [r`$(\mathbf x_h+\mathbf x_p)'=A\mathbf x_h+A\mathbf x_p+\mathbf g=A(\mathbf x_h+\mathbf x_p)+\mathbf g$.`],
        answer: r`A soma também é solução`,
      },
    ],
    [
      {
        statement: r`Ache $\mathbf x_p$ constante para $\mathbf x'=\begin{pmatrix}0&1\\-1&0\end{pmatrix}\mathbf x+\begin{pmatrix}1\\0\end{pmatrix}$.`,
        hint: r`$y+1=0$ e $-x=0$.`,
        steps: [r`$x=0$, $y=-1$.`],
        answer: r`$\mathbf x_p=(0,-1)$`,
      },
      {
        statement: r`Ache uma solução particular de $x'=x+y$, $y'=2y+e^{3t}$.`,
        hint: r`Resolva a de $y$ primeiro com $y_p=Ae^{3t}$.`,
        steps: [
          r`$3A=2A+1$: $y_p=e^{3t}$.`,
          r`$x'-x=e^{3t}$: $x_p=\frac12e^{3t}$.`,
        ],
        answer: r`$\mathbf x_p=e^{3t}\left(\frac12,\ 1\right)$`,
      },
      {
        statement: r`Ache o equilíbrio de $\mathbf x'=\begin{pmatrix}-2&1\\1&-2\end{pmatrix}\mathbf x+\begin{pmatrix}3\\0\end{pmatrix}$.`,
        hint: r`Resolva $A\mathbf x=-\mathbf b$.`,
        steps: [r`$-2x+y=-3$ e $x-2y=0$: $x=2$, $y=1$.`],
        answer: r`$(2,1)$`,
      },
    ],
    [
      {
        statement: r`Resolva o problema do exemplo, $\mathbf x'=\begin{pmatrix}-2&1\\1&-2\end{pmatrix}\mathbf x+\begin{pmatrix}3\\0\end{pmatrix}$, com $\mathbf x(0)=(0,0)$.`,
        hint: r`$c_1(1,1)+c_2(1,-1)+(2,1)=(0,0)$.`,
        steps: [r`$c_1+c_2=-2$ e $c_1-c_2=-1$: $c_1=-\frac32$, $c_2=-\frac12$.`],
        answer: r`$\mathbf x=-\frac32e^{-t}(1,1)-\frac12e^{-3t}(1,-1)+(2,1)$`,
      },
      {
        statement: r`Ache uma solução particular de $x'=y$, $y'=-x+t$.`,
        hint: r`Equivale a $x''+x=t$.`,
        steps: [
          r`$x_p=t$ resolve $x''+x=t$, e então $y_p=x_p'=1$.`,
          r`Confere: $\mathbf x_p'=(1,0)$ e $A\mathbf x_p+\mathbf g=(1,\ -t+t)=(1,0)$.`,
        ],
        answer: r`$\mathbf x_p=(t,\ 1)$`,
      },
      {
        statement: r`No exemplo da aula, para onde vão todas as soluções quando $t\to\infty$? Por quê?`,
        hint: r`Olhe os autovalores.`,
        steps: [r`Os autovalores $-1$ e $-3$ são negativos: a parte homogênea some e sobra $\mathbf x_p$.`],
        answer: r`Todas tendem ao equilíbrio $(2,1)$`,
      },
    ],
    [
      {
        statement: r`Dois tanques de $10$ L: entra salmoura com $0{,}1$ kg/L em A a $10$ L/min, A passa para B a $10$ L/min e B escoa a $10$ L/min. Escreva o sistema e ache o equilíbrio.`,
        hint: r`$Q_A'=1-Q_A$ e $Q_B'=Q_A-Q_B$.`,
        steps: [
          r`Entra $0{,}1\cdot10=1$ kg/min em A; as saídas são $\frac{Q}{10}\cdot10=Q$.`,
          r`Equilíbrio: $Q_A=1$ e $Q_B=Q_A=1$.`,
        ],
        answer: r`$Q_A'=1-Q_A$, $Q_B'=Q_A-Q_B$; equilíbrio $(1,1)$ kg`,
      },
      {
        statement: r`Use variação dos parâmetros para achar $\mathbf x_p$ de $x'=x+e^t$, $y'=-y$.`,
        hint: r`$\Phi=\begin{pmatrix}e^t&0\\0&e^{-t}\end{pmatrix}$ e $\mathbf g=(e^t,0)$.`,
        steps: [
          r`$\Phi\mathbf u'=\mathbf g$: $e^tu_1'=e^t$ e $e^{-t}u_2'=0$, então $u_1=t$, $u_2=0$.`,
          r`$\mathbf x_p=\Phi\mathbf u=(te^t,\ 0)$.`,
        ],
        answer: r`$\mathbf x_p=(t\,e^t,\ 0)$`,
        takeaway: r`O chute $Ae^t$ falharia (ressonância com a homogênea); a variação dos parâmetros acha o fator $t$ sozinha.`,
      },
      {
        statement: r`Mostre que, se $A$ tem autovalores com parte real negativa e $\mathbf b$ é constante, toda solução de $\mathbf x'=A\mathbf x+\mathbf b$ tende a $-A^{-1}\mathbf b$.`,
        hint: r`Troque $\mathbf y=\mathbf x+A^{-1}\mathbf b$.`,
        steps: [
          r`$\mathbf y'=\mathbf x'=A\mathbf x+\mathbf b=A(\mathbf y-A^{-1}\mathbf b)+\mathbf b=A\mathbf y$.`,
          r`Com autovalores de parte real negativa, $\mathbf y\to\mathbf 0$, então $\mathbf x\to-A^{-1}\mathbf b$.`,
        ],
        answer: r`$\mathbf x(t)\to-A^{-1}\mathbf b$`,
      },
    ],
  ],
  moreTopics: ["Sistemas de EDO", "Variação dos parâmetros"],
};

export const pontosCriticosERetratoDeFase: Lesson = {
  slug: "pontos-criticos-e-retrato-de-fase",
  title: "Pontos Críticos e Retrato de Fase",
  summary:
    "Classificar o equilíbrio de x' = Ax pelos autovalores (nó, sela, espiral, centro) e linearizar sistemas não lineares.",
  goals: [
    "classificar pontos críticos de sistemas lineares 2 × 2",
    "decidir a estabilidade",
    "linearizar um sistema não linear com a jacobiana",
  ],
  sections: [
    {
      id: "linear",
      title: "Sistemas lineares: os autovalores mandam",
      blocks: [
        {
          type: "list",
          items: [
            r`**Reais, mesmo sinal:** **nó**. Negativos: estável (tudo entra). Positivos: instável (tudo sai).`,
            r`**Reais, sinais opostos:** **sela**, sempre instável.`,
            r`**Complexos $\alpha\pm\beta i$:** **espiral**; estável se $\alpha<0$, instável se $\alpha>0$.`,
            r`**Imaginários puros $\pm\beta i$:** **centro**: órbitas fechadas em volta do equilíbrio.`,
          ],
        },
        {
          type: "formula",
          title: "Atalho pelo traço e pelo determinante",
          text: r`$$\lambda^2-(\operatorname{tr}A)\,\lambda+\det A=0$$ $\det A<0$: sela. $\det A>0$ e $\operatorname{tr}A<0$: estável; $\operatorname{tr}A>0$: instável. Complexos quando $(\operatorname{tr}A)^2<4\det A$.`,
        },
        {
          type: "plot",
          plot: {
            alt: "Espiral que gira em volta da origem e se aproxima dela.",
            caption: r`Uma órbita de $x'=-x-y$, $y'=x-y$ (autovalores $-1\pm i$): espiral estável.`,
            x: [-1.2, 1.2],
            y: [-1.2, 1.2],
            curves: [],
            paths: [{ at: (t) => [Math.exp(-t) * Math.cos(t), Math.exp(-t) * Math.sin(t)], t: [0, 8], color: 1 }],
            points: [{ x: 0, y: 0 }],
          },
        },
      ],
    },
    {
      id: "nao-linear",
      title: "Sistemas não lineares",
      blocks: [
        {
          type: "text",
          text: r`Para $x'=f(x,y)$, $y'=g(x,y)$: ache os equilíbrios ($f=g=0$) e, em cada um, classifique a **jacobiana** $J=\begin{pmatrix}f_x&f_y\\g_x&g_y\end{pmatrix}$. Nós, selas e espirais da linearização valem para o sistema original perto do ponto.`,
        },
        {
          type: "warning",
          text: r`**Centro** na linearização não garante centro no sistema não linear: os termos desprezados podem transformá-lo numa espiral. É o caso duvidoso.`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Classifique a origem de $\mathbf x'=\begin{pmatrix}-1&0\\0&-2\end{pmatrix}\mathbf x$.`,
        hint: r`Autovalores na diagonal.`,
        steps: [r`$-1$ e $-2$: reais, negativos.`],
        answer: r`Nó estável`,
      },
      {
        statement: r`Classifique a origem de $\mathbf x'=\begin{pmatrix}1&0\\0&-1\end{pmatrix}\mathbf x$.`,
        hint: r`Sinais opostos.`,
        steps: [r`$1$ e $-1$.`],
        answer: r`Sela (instável)`,
      },
      {
        statement: r`Classifique a origem de $\mathbf x'=\begin{pmatrix}0&1\\-1&0\end{pmatrix}\mathbf x$.`,
        hint: r`$\lambda^2+1=0$.`,
        steps: [r`$\lambda=\pm i$.`],
        answer: r`Centro`,
      },
    ],
    [
      {
        statement: r`Classifique a origem de $\mathbf x'=\begin{pmatrix}1&2\\2&1\end{pmatrix}\mathbf x$.`,
        hint: r`$\det A=-3<0$.`,
        steps: [r`Autovalores $3$ e $-1$.`],
        answer: r`Sela`,
      },
      {
        statement: r`Classifique a origem de $\mathbf x'=\begin{pmatrix}-1&-1\\1&-1\end{pmatrix}\mathbf x$.`,
        hint: r`$\operatorname{tr}=-2$, $\det=2$.`,
        steps: [r`$\lambda^2+2\lambda+2=0$: $\lambda=-1\pm i$.`],
        answer: r`Espiral estável`,
      },
      {
        statement: r`Classifique a origem de $\mathbf x'=\begin{pmatrix}2&1\\0&3\end{pmatrix}\mathbf x$.`,
        hint: r`Triangular: autovalores na diagonal.`,
        steps: [r`$2$ e $3$, positivos.`],
        answer: r`Nó instável`,
      },
    ],
    [
      {
        statement: r`Para $A=\begin{pmatrix}a&1\\-1&a\end{pmatrix}$, classifique a origem conforme $a$.`,
        hint: r`$\lambda=a\pm i$.`,
        steps: [r`Parte real $a$.`],
        answer: r`$a<0$: espiral estável; $a=0$: centro; $a>0$: espiral instável`,
      },
      {
        statement: r`O pêndulo sem atrito é $x'=y$, $y'=-\sen x$. Classifique os equilíbrios $(0,0)$ e $(\pi,0)$ pela linearização.`,
        hint: r`$J=\begin{pmatrix}0&1\\-\cos x&0\end{pmatrix}$.`,
        steps: [
          r`$(0,0)$: $J=\begin{pmatrix}0&1\\-1&0\end{pmatrix}$, $\lambda=\pm i$: centro (pêndulo oscilando embaixo).`,
          r`$(\pi,0)$: $J=\begin{pmatrix}0&1\\1&0\end{pmatrix}$, $\lambda=\pm1$: sela (pêndulo de cabeça para cima, instável).`,
        ],
        answer: r`$(0,0)$ centro; $(\pi,0)$ sela`,
      },
      {
        statement: r`No predador-presa $x'=x(2-y)$, $y'=y(x-1)$, classifique os equilíbrios.`,
        hint: r`$J=\begin{pmatrix}2-y&-x\\y&x-1\end{pmatrix}$.`,
        steps: [
          r`$(0,0)$: $J=\begin{pmatrix}2&0\\0&-1\end{pmatrix}$: sela.`,
          r`$(1,2)$: $J=\begin{pmatrix}0&-1\\2&0\end{pmatrix}$, $\lambda=\pm i\sqrt2$: centro na linearização (as populações oscilam).`,
        ],
        answer: r`$(0,0)$ sela; $(1,2)$ centro (linearizado)`,
      },
    ],
    [
      {
        statement: r`Duas espécies competem: $x'=x(3-x-y)$, $y'=y(2-x-y)$. Ache e classifique os equilíbrios. Quem sobrevive?`,
        hint: r`As retas $3-x-y=0$ e $2-x-y=0$ são paralelas.`,
        steps: [
          r`Equilíbrios: $(0,0)$, $(3,0)$, $(0,2)$. $J=\begin{pmatrix}3-2x-y&-x\\-y&2-x-2y\end{pmatrix}$.`,
          r`$(0,0)$: autovalores $3$, $2$: nó instável. $(3,0)$: $\begin{pmatrix}-3&-3\\0&-1\end{pmatrix}$, autovalores $-3$, $-1$: nó estável.`,
          r`$(0,2)$: $\begin{pmatrix}1&0\\-2&-2\end{pmatrix}$, autovalores $1$, $-2$: sela.`,
        ],
        answer: r`A espécie $x$ vence: as soluções vão para $(3,0)$`,
      },
      {
        statement: r`Classifique a origem do oscilador amortecido $x''+bx'+x=0$ ($b\ge0$) conforme $b$.`,
        hint: r`Sistema $x'=y$, $y'=-x-by$: $\lambda^2+b\lambda+1=0$.`,
        steps: [
          r`$b=0$: $\pm i$, centro.`,
          r`$0<b<2$: complexos com parte real $-\frac b2$: espiral estável (oscila amortecendo).`,
          r`$b\ge2$: reais negativos: nó estável (volta sem oscilar).`,
        ],
        answer: r`Centro, espiral estável ou nó estável`,
      },
      {
        statement: r`Mostre que, se $\det A<0$, a origem é sela.`,
        hint: r`O produto dos autovalores é $\det A$.`,
        steps: [r`$\lambda_1\lambda_2=\det A<0$: os autovalores são reais (complexos conjugados teriam produto $\ge0$) e de sinais opostos.`],
        answer: r`Autovalores reais de sinais opostos: sela`,
      },
    ],
  ],
  moreTopics: ["Retrato de fase", "Estabilidade", "Autovalores"],
};

export const equacaoDeDiferenca: Lesson = {
  slug: "equacao-de-diferenca",
  title: "Equação de Diferença",
  summary:
    "O primo discreto da EDO: sequências definidas por recorrência, equilíbrio, estabilidade e equações lineares de 2ª ordem.",
  goals: [
    "resolver recorrências lineares de 1ª ordem",
    "decidir a estabilidade de um equilíbrio",
    "resolver recorrências lineares de 2ª ordem pela equação característica",
  ],
  sections: [
    {
      id: "primeira",
      title: "1ª ordem",
      blocks: [
        {
          type: "text",
          text: r`Uma **equação de diferença** liga cada termo de uma sequência aos anteriores, como $y_{n+1}=a\,y_n+b$. É o que aparece quando o tempo anda em passos: meses de uma aplicação, gerações de uma população, iterações de um método numérico.`,
        },
        {
          type: "formula",
          title: "y_{n+1} = a y_n + b (a ≠ 1)",
          text: r`$$y^*=\frac b{1-a}\qquad y_n=y^*+a^n\,(y_0-y^*)$$ O equilíbrio $y^*$ é **estável** se $|a|<1$ (as soluções se aproximam dele) e instável se $|a|>1$. Com $a<0$, a aproximação ou o afastamento é **alternado** (oscila).`,
        },
        {
          type: "example",
          statement: r`Resolva $y_{n+1}=0{,}5\,y_n+3$ com $y_0=0$.`,
          steps: [
            r`$y^*=\frac3{0{,}5}=6$.`,
            r`$y_n=6+0{,}5^n(0-6)$.`,
          ],
          answer: r`$y_n=6-6\cdot0{,}5^n\to6$`,
        },
      ],
    },
    {
      id: "segunda",
      title: "2ª ordem",
      blocks: [
        {
          type: "formula",
          title: "y_{n+2} + p y_{n+1} + q y_n = 0",
          text: r`Tente $y_n=r^n$: $$r^2+p\,r+q=0.$$ Raízes distintas: $y_n=c_1r_1^n+c_2r_2^n$. Raiz dupla: $y_n=(c_1+c_2n)\,r^n$. Raízes complexas $\rho e^{\pm i\theta}$: $y_n=\rho^n(c_1\cos n\theta+c_2\sin n\theta)$.`,
        },
        {
          type: "warning",
          text: r`É igualzinho à EDO de 2ª ordem, trocando $e^{\lambda t}$ por $r^n$. A diferença: aqui quem decide se cresce é $|r|>1$ (e não o sinal de $\lambda$).`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Resolva $y_{n+1}=2y_n$ com $y_0=3$.`,
        hint: r`Cada passo dobra.`,
        steps: [r`$y_n=3\cdot2^n$.`],
        answer: r`$y_n=3\cdot2^n$`,
      },
      {
        statement: r`Resolva $y_{n+1}=y_n+5$ com $y_0=1$.`,
        hint: r`Progressão aritmética.`,
        steps: [r`$y_n=1+5n$.`],
        answer: r`$y_n=1+5n$`,
      },
      {
        statement: r`Ache o equilíbrio de $y_{n+1}=0{,}5\,y_n+3$. Ele é estável?`,
        hint: r`$y^*=\frac b{1-a}$.`,
        steps: [r`$y^*=6$, e $|0{,}5|<1$.`],
        answer: r`$y^*=6$, estável`,
      },
    ],
    [
      {
        statement: r`Você deposita $100$ reais por mês numa aplicação que rende $1\%$ ao mês, começando do zero. Quanto tem depois de $12$ depósitos?`,
        hint: r`$S_{n+1}=1{,}01S_n+100$; equilíbrio $-10\,000$.`,
        steps: [
          r`$S_n=-10\,000+1{,}01^n(0+10\,000)=10\,000(1{,}01^n-1)$.`,
          r`$S_{12}=10\,000(1{,}1268-1)$.`,
        ],
        answer: r`$\approx1268$ reais`,
      },
      {
        statement: r`Resolva $y_{n+2}-5y_{n+1}+6y_n=0$.`,
        hint: r`$r^2-5r+6=0$.`,
        steps: [r`$r=2$ e $r=3$.`],
        answer: r`$y_n=c_12^n+c_23^n$`,
      },
      {
        statement: r`Descreva o comportamento de $y_{n+1}=-1{,}5\,y_n+5$ começando em $y_0=0$.`,
        hint: r`$a=-1{,}5$: $|a|>1$ e negativo.`,
        steps: [
          r`$y^*=\frac5{2{,}5}=2$; $y_n=2-2(-1{,}5)^n$.`,
          r`Os termos pulam de um lado para o outro do $2$, cada vez mais longe: $0,\ 5,\ -2{,}5,\ 8{,}75,\dots$`,
        ],
        answer: r`Oscila em volta de $2$ e diverge`,
      },
    ],
    [
      {
        statement: r`Resolva $y_{n+2}-5y_{n+1}+6y_n=0$ com $y_0=0$ e $y_1=1$.`,
        hint: r`$c_1+c_2=0$ e $2c_1+3c_2=1$.`,
        steps: [r`$c_2=1$, $c_1=-1$.`],
        answer: r`$y_n=3^n-2^n$`,
      },
      {
        statement: r`Ache a fórmula fechada de Fibonacci: $F_{n+2}=F_{n+1}+F_n$, $F_0=0$, $F_1=1$.`,
        hint: r`$r^2=r+1$: $\varphi=\frac{1+\sqrt5}2$ e $\psi=\frac{1-\sqrt5}2$.`,
        steps: [
          r`$F_n=c_1\varphi^n+c_2\psi^n$, com $c_1+c_2=0$ e $c_1\varphi+c_2\psi=1$.`,
          r`$c_1(\varphi-\psi)=1$, e $\varphi-\psi=\sqrt5$.`,
        ],
        answer: r`$F_n=\dfrac{\varphi^n-\psi^n}{\sqrt5}$`,
      },
      {
        statement: r`Resolva $y_{n+2}-4y_{n+1}+4y_n=0$.`,
        hint: r`Raiz dupla.`,
        steps: [r`$(r-2)^2=0$.`],
        answer: r`$y_n=(c_1+c_2n)\,2^n$`,
      },
    ],
    [
      {
        statement: r`Resolva $y_{n+2}+y_n=0$ com $y_0=1$, $y_1=0$. Qual é o período?`,
        hint: r`$r=\pm i=e^{\pm i\pi/2}$.`,
        steps: [
          r`$y_n=c_1\cos\frac{n\pi}2+c_2\sin\frac{n\pi}2$; $c_1=1$, $c_2=0$.`,
          r`Sequência $1,0,-1,0,1,\dots$`,
        ],
        answer: r`$y_n=\cos\frac{n\pi}2$, período $4$`,
      },
      {
        statement: r`O método de Euler para $y'=ky$ com passo $h$ dá $y_{n+1}=(1+kh)\,y_n$. Resolva e mostre que, com $h=\frac tn$ e $n\to\infty$, recupera $y_0e^{kt}$.`,
        hint: r`$\left(1+\frac{kt}n\right)^n\to e^{kt}$.`,
        steps: [r`$y_n=(1+kh)^ny_0=\left(1+\frac{kt}n\right)^ny_0\to e^{kt}y_0$.`],
        answer: r`$y_n=(1+kh)^ny_0\to y_0e^{kt}$`,
      },
      {
        statement: r`Para que valores de $h>0$ o método de Euler aplicado a $y'=-10y$ não explode?`,
        hint: r`$y_{n+1}=(1-10h)y_n$; precisa de $|1-10h|\le1$.`,
        steps: [r`$-1\le1-10h\le1$: $0<h\le0{,}2$ (e só para $h<0{,}1$ não oscila).`],
        answer: r`$h\le0{,}2$`,
      },
    ],
  ],
  moreTopics: ["Equações de diferença", "Recorrências", "Sequências"],
};
