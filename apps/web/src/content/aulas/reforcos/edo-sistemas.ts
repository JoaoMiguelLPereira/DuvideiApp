import type { Reforco } from "./types";

const r = String.raw;

/** Sistemas de EDOs, pontos críticos e equações de diferença. */
export const EDO_SISTEMAS: Record<string, Reforco> = {
  "introducao-aos-sistemas-de-edos": {
    after: [
      {
        id: "eliminacao-plano-fase",
        title: "Eliminação e plano de fase",
        blocks: [
          {
            type: "text",
            text: r`Um sistema $2\times2$ pequeno pode ser resolvido por **eliminação**: isole uma variável numa das equações, derive e substitua na outra. Isso gera uma EDO de 2ª ordem numa variável só, que você já sabe resolver.`,
          },
          {
            type: "example",
            statement: r`Resolva $x'=y$, $y'=4x$.`,
            steps: [
              r`Da primeira, $y=x'$. Derivando: $y'=x''$, e a segunda dá $x''=4x$.`,
              r`$r^2-4=0$: $x=c_1e^{2t}+c_2e^{-2t}$.`,
              r`$y=x'=2c_1e^{2t}-2c_2e^{-2t}$.`,
            ],
            answer: r`$x=c_1e^{2t}+c_2e^{-2t}$, $y=2c_1e^{2t}-2c_2e^{-2t}$`,
          },
          {
            type: "text",
            text: r`No **plano de fase** desenhamos a curva $(x(t),y(t))$ sem o eixo do tempo: cada solução vira uma trajetória, a **órbita**. Os pontos onde $x'=0$ e $y'=0$ ao mesmo tempo são os **equilíbrios** (pontos críticos): soluções paradas.`,
          },
          {
            type: "warning",
            text: r`Num sistema linear $\mathbf x'=A\mathbf x$, a origem é sempre equilíbrio, e é o único quando $\det A\neq0$.`,
          },
        ],
      },
    ],
    exercises: [
      [
        {
          statement: r`Escreva o sistema $x'=x+2y$, $y'=3x-y$ na forma $\mathbf x'=A\mathbf x$.`,
          hint: r`Cada linha de $A$ são os coeficientes de uma equação.`,
          steps: [r`Linha 1: $(1,\,2)$; linha 2: $(3,\,-1)$.`],
          answer: r`$A=\begin{pmatrix}1&2\\3&-1\end{pmatrix}$`,
        },
        {
          statement: r`Escreva $y''-y=0$ como um sistema de 1ª ordem.`,
          hint: r`$x_1=y$, $x_2=y'$.`,
          steps: [r`$x_1'=x_2$ e $x_2'=y''=y=x_1$.`],
          answer: r`$x_1'=x_2$, $x_2'=x_1$`,
        },
      ],
      [
        {
          statement: r`Confira que $\mathbf x=e^{3t}(1,1)$ resolve $\mathbf x'=\begin{pmatrix}2&1\\1&2\end{pmatrix}\mathbf x$.`,
          hint: r`Compare $\mathbf x'$ com $A\mathbf x$.`,
          steps: [r`$\mathbf x'=3e^{3t}(1,1)$ e $A(1,1)=(3,3)$, então $A\mathbf x=3e^{3t}(1,1)$.`],
          answer: r`Resolve: $(1,1)$ é autovetor com autovalor $3$`,
        },
        {
          statement: r`Escreva $y''+t\,y'+y=\sen t$ como sistema de 1ª ordem.`,
          hint: r`$x_1=y$, $x_2=y'$ e isole $y''$.`,
          steps: [r`$y''=-y-ty'+\sen t$.`],
          answer: r`$x_1'=x_2$, $x_2'=-x_1-t\,x_2+\sen t$`,
        },
      ],
      [
        {
          statement: r`Resolva por eliminação $x'=y$, $y'=4x$.`,
          hint: r`$x''=4x$.`,
          steps: [r`$x=c_1e^{2t}+c_2e^{-2t}$ e $y=x'$.`],
          answer: r`$x=c_1e^{2t}+c_2e^{-2t}$, $y=2c_1e^{2t}-2c_2e^{-2t}$`,
        },
        {
          statement: r`Ache os equilíbrios de $x'=x-y$, $y'=x^2-y$.`,
          hint: r`$x'=0$ dá $y=x$.`,
          steps: [r`$y=x$ na segunda: $x^2-x=0$.`],
          answer: r`$(0,0)$ e $(1,1)$`,
        },
      ],
      [
        {
          statement: r`Resolva $x'=y$, $y'=-4x$ com $x(0)=1$, $y(0)=0$, e descreva a órbita.`,
          hint: r`$x''+4x=0$.`,
          steps: [r`$x=\cos2t$ (pelas condições) e $y=x'=-2\sen2t$.`, r`$x^2+\frac{y^2}4=\cos^22t+\sen^22t=1$.`],
          answer: r`$x=\cos2t$, $y=-2\sen2t$; a órbita é a elipse $x^2+\frac{y^2}{4}=1$`,
        },
        {
          statement: r`Resolva $x'=-x+y$, $y'=x-y$ com $x(0)=2$, $y(0)=0$.`,
          understand: r`Somando as equações, $(x+y)'=0$: a soma se conserva. Isso reduz o sistema a uma EDO só.`,
          hint: r`$x+y=2$ para todo $t$.`,
          steps: [r`$y=2-x$, então $x'=-x+2-x=2-2x$.`, r`$x=1+Ce^{-2t}$ com $C=1$; $y=2-x$.`],
          answer: r`$x=1+e^{-2t}$, $y=1-e^{-2t}$`,
        },
      ],
    ],
  },

  "sistema-de-edo-homogeneo": {
    before: [
      {
        id: "autovalores-reais",
        title: "O método dos autovalores",
        blocks: [
          {
            type: "text",
            text: r`Em $\mathbf x'=A\mathbf x$, tentamos soluções do tipo $\mathbf x=\mathbf v\,e^{\lambda t}$, com $\mathbf v$ um vetor constante. Substituindo: $\lambda\mathbf v\,e^{\lambda t}=A\mathbf v\,e^{\lambda t}$, ou seja, $A\mathbf v=\lambda\mathbf v$. Então $\lambda$ é **autovalor** de $A$ e $\mathbf v$ é um **autovetor**.`,
          },
          {
            type: "formula",
            title: "Roteiro",
            text: r`1) Resolva $\det(A-\lambda I)=0$. 2) Para cada $\lambda$, ache $\mathbf v$ com $(A-\lambda I)\mathbf v=\mathbf 0$. 3) Com autovalores reais distintos: $$\mathbf x=c_1\mathbf v_1e^{\lambda_1t}+c_2\mathbf v_2e^{\lambda_2t}$$`,
          },
          {
            type: "example",
            statement: r`Resolva $\mathbf x'=\begin{pmatrix}4&-2\\1&1\end{pmatrix}\mathbf x$.`,
            steps: [
              r`$\det(A-\lambda I)=(4-\lambda)(1-\lambda)+2=\lambda^2-5\lambda+6$: $\lambda=2$ e $\lambda=3$.`,
              r`$\lambda=2$: $\begin{pmatrix}2&-2\\1&-1\end{pmatrix}\mathbf v=\mathbf 0$ dá $\mathbf v=(1,1)$.`,
              r`$\lambda=3$: $\begin{pmatrix}1&-2\\1&-2\end{pmatrix}\mathbf v=\mathbf 0$ dá $\mathbf v=(2,1)$.`,
            ],
            answer: r`$\mathbf x=c_1\begin{pmatrix}1\\1\end{pmatrix}e^{2t}+c_2\begin{pmatrix}2\\1\end{pmatrix}e^{3t}$`,
          },
        ],
      },
    ],
    after: [
      {
        id: "autovalores-complexos",
        title: "Autovalores complexos",
        blocks: [
          {
            type: "text",
            text: r`Se $\lambda=\alpha+i\beta$ com autovetor complexo $\mathbf v$, a solução $\mathbf v\,e^{\lambda t}$ é complexa. Sua **parte real** e sua **parte imaginária** são duas soluções reais independentes; o conjugado $\alpha-i\beta$ não traz nada novo.`,
          },
          {
            type: "example",
            statement: r`Resolva $\mathbf x'=\begin{pmatrix}1&-1\\1&1\end{pmatrix}\mathbf x$.`,
            steps: [
              r`$(1-\lambda)^2+1=0$: $\lambda=1\pm i$. Para $1+i$: $\begin{pmatrix}-i&-1\\1&-i\end{pmatrix}\mathbf v=\mathbf 0$ dá $\mathbf v=(1,-i)$.`,
              r`$(1,-i)\,e^{t}(\cos t+i\sen t)=e^t\big(\cos t+i\sen t,\ \sen t-i\cos t\big)$.`,
              r`Parte real: $e^t(\cos t,\sen t)$. Parte imaginária: $e^t(\sen t,-\cos t)$.`,
            ],
            answer: r`$\mathbf x=c_1e^t\begin{pmatrix}\cos t\\\sen t\end{pmatrix}+c_2e^t\begin{pmatrix}\sen t\\-\cos t\end{pmatrix}$`,
          },
        ],
      },
      {
        id: "autovalor-repetido",
        title: "Autovalor repetido com um só autovetor",
        blocks: [
          {
            type: "text",
            text: r`Se $\lambda$ é raiz dupla e só há um autovetor $\mathbf v$, falta uma solução. Ela tem a forma $(\mathbf v\,t+\mathbf w)\,e^{\lambda t}$, onde $\mathbf w$ é um **autovetor generalizado**: $(A-\lambda I)\,\mathbf w=\mathbf v$.`,
          },
          {
            type: "example",
            statement: r`Resolva $\mathbf x'=\begin{pmatrix}3&-1\\1&1\end{pmatrix}\mathbf x$.`,
            steps: [
              r`$(3-\lambda)(1-\lambda)+1=\lambda^2-4\lambda+4$: $\lambda=2$ dupla.`,
              r`$A-2I=\begin{pmatrix}1&-1\\1&-1\end{pmatrix}$: um só autovetor, $\mathbf v=(1,1)$.`,
              r`$(A-2I)\mathbf w=(1,1)$: $w_1-w_2=1$, por exemplo $\mathbf w=(1,0)$.`,
            ],
            answer: r`$\mathbf x=c_1\begin{pmatrix}1\\1\end{pmatrix}e^{2t}+c_2\left[\begin{pmatrix}1\\1\end{pmatrix}t+\begin{pmatrix}1\\0\end{pmatrix}\right]e^{2t}$`,
          },
          {
            type: "warning",
            text: r`As condições iniciais entram no fim: $\mathbf x(0)=c_1\mathbf v_1+c_2\mathbf v_2$ (ou $c_1\mathbf v+c_2\mathbf w$, no caso repetido) vira um sistema linear para $c_1$ e $c_2$.`,
          },
        ],
      },
    ],
    exercises: [
      [
        {
          statement: r`Resolva $\mathbf x'=\begin{pmatrix}2&0\\0&-3\end{pmatrix}\mathbf x$.`,
          hint: r`Matriz diagonal: autovalores na diagonal.`,
          steps: [r`$\lambda=2$ com $(1,0)$ e $\lambda=-3$ com $(0,1)$.`],
          answer: r`$\mathbf x=c_1\begin{pmatrix}1\\0\end{pmatrix}e^{2t}+c_2\begin{pmatrix}0\\1\end{pmatrix}e^{-3t}$`,
        },
        {
          statement: r`Verifique que $(1,1)\,e^{2t}$ resolve $\mathbf x'=\begin{pmatrix}4&-2\\1&1\end{pmatrix}\mathbf x$.`,
          hint: r`Calcule $A(1,1)$.`,
          steps: [r`$A(1,1)=(2,2)=2(1,1)$: autovetor com $\lambda=2$.`],
          answer: r`Resolve`,
        },
        {
          statement: r`Ache os autovalores de $\begin{pmatrix}1&2\\0&3\end{pmatrix}$.`,
          hint: r`Matriz triangular.`,
          steps: [r`Os autovalores de uma triangular são os da diagonal.`],
          answer: r`$\lambda=1$ e $\lambda=3$`,
        },
        {
          statement: r`Se $A$ tem autovalor $\lambda=-1$ com autovetor $(1,2)$, que solução de $\mathbf x'=A\mathbf x$ isso dá?`,
          hint: r`$\mathbf v\,e^{\lambda t}$.`,
          steps: [r`Direto da fórmula.`],
          answer: r`$\mathbf x=\begin{pmatrix}1\\2\end{pmatrix}e^{-t}$`,
        },
        {
          statement: r`Ache o polinômio característico e os autovalores de $\begin{pmatrix}0&1\\-2&-3\end{pmatrix}$.`,
          hint: r`$\lambda^2-(\text{traço})\lambda+\det$.`,
          steps: [r`Traço $-3$, determinante $2$: $\lambda^2+3\lambda+2$.`],
          answer: r`$\lambda^2+3\lambda+2$; $\lambda=-1$ e $\lambda=-2$`,
        },
      ],
      [
        {
          statement: r`Resolva $\mathbf x'=\begin{pmatrix}2&1\\1&2\end{pmatrix}\mathbf x$.`,
          hint: r`$\lambda=1$ e $\lambda=3$.`,
          steps: [r`$\lambda=1$: $\mathbf v=(1,-1)$. $\lambda=3$: $\mathbf v=(1,1)$.`],
          answer: r`$\mathbf x=c_1\begin{pmatrix}1\\-1\end{pmatrix}e^{t}+c_2\begin{pmatrix}1\\1\end{pmatrix}e^{3t}$`,
        },
        {
          statement: r`Resolva $\mathbf x'=\begin{pmatrix}0&1\\-2&-3\end{pmatrix}\mathbf x$.`,
          hint: r`$\lambda=-1$ e $\lambda=-2$.`,
          steps: [r`$\lambda=-1$: $v_2=-v_1$, $\mathbf v=(1,-1)$. $\lambda=-2$: $v_2=-2v_1$, $\mathbf v=(1,-2)$.`],
          answer: r`$\mathbf x=c_1\begin{pmatrix}1\\-1\end{pmatrix}e^{-t}+c_2\begin{pmatrix}1\\-2\end{pmatrix}e^{-2t}$`,
        },
        {
          statement: r`Resolva $\mathbf x'=\begin{pmatrix}1&-1\\1&1\end{pmatrix}\mathbf x$.`,
          hint: r`$\lambda=1\pm i$ com $\mathbf v=(1,-i)$.`,
          steps: [r`Separe parte real e imaginária de $(1,-i)\,e^{(1+i)t}$.`],
          answer: r`$\mathbf x=c_1e^t\begin{pmatrix}\cos t\\\sen t\end{pmatrix}+c_2e^t\begin{pmatrix}\sen t\\-\cos t\end{pmatrix}$`,
        },
        {
          statement: r`Resolva $\mathbf x'=\begin{pmatrix}3&-1\\1&1\end{pmatrix}\mathbf x$.`,
          hint: r`$\lambda=2$ dupla, $\mathbf v=(1,1)$, $\mathbf w=(1,0)$.`,
          steps: [r`Segunda solução: $\left[(1,1)\,t+(1,0)\right]e^{2t}$.`],
          answer: r`$\mathbf x=c_1\begin{pmatrix}1\\1\end{pmatrix}e^{2t}+c_2\begin{pmatrix}t+1\\t\end{pmatrix}e^{2t}$`,
        },
        {
          statement: r`Resolva $\mathbf x'=\begin{pmatrix}1&1\\4&1\end{pmatrix}\mathbf x$.`,
          hint: r`$(1-\lambda)^2=4$.`,
          steps: [r`$\lambda=3$: $\mathbf v=(1,2)$. $\lambda=-1$: $\mathbf v=(1,-2)$.`],
          answer: r`$\mathbf x=c_1\begin{pmatrix}1\\2\end{pmatrix}e^{3t}+c_2\begin{pmatrix}1\\-2\end{pmatrix}e^{-t}$`,
        },
      ],
      [
        {
          statement: r`Resolva $\mathbf x'=\begin{pmatrix}2&1\\1&2\end{pmatrix}\mathbf x$ com $\mathbf x(0)=(3,1)$.`,
          hint: r`$c_1(1,-1)+c_2(1,1)=(3,1)$.`,
          steps: [r`$c_1+c_2=3$ e $-c_1+c_2=1$: $c_2=2$, $c_1=1$.`],
          answer: r`$\mathbf x=\begin{pmatrix}e^t+2e^{3t}\\-e^t+2e^{3t}\end{pmatrix}$`,
        },
        {
          statement: r`Resolva $\mathbf x'=\begin{pmatrix}0&-4\\1&0\end{pmatrix}\mathbf x$ e descreva as órbitas.`,
          hint: r`$\lambda=\pm2i$ com $\mathbf v=(2i,1)$.`,
          steps: [
            r`$(2i,1)(\cos2t+i\sen2t)=(-2\sen2t+2i\cos2t,\ \cos2t+i\sen2t)$.`,
            r`Parte real $(-2\sen2t,\cos2t)$ e imaginária $(2\cos2t,\sen2t)$.`,
          ],
          answer: r`$\mathbf x=c_1\begin{pmatrix}-2\sen2t\\\cos2t\end{pmatrix}+c_2\begin{pmatrix}2\cos2t\\\sen2t\end{pmatrix}$; órbitas elípticas`,
        },
        {
          statement: r`Resolva $\mathbf x'=\begin{pmatrix}-1&1\\0&-1\end{pmatrix}\mathbf x$.`,
          hint: r`$\lambda=-1$ dupla, $\mathbf v=(1,0)$ e $(A+I)\mathbf w=\mathbf v$.`,
          steps: [r`$\begin{pmatrix}0&1\\0&0\end{pmatrix}\mathbf w=(1,0)$: $\mathbf w=(0,1)$.`],
          answer: r`$\mathbf x=e^{-t}\begin{pmatrix}c_1+c_2t\\c_2\end{pmatrix}$`,
        },
        {
          statement: r`Escreva $y''+3y'+2y=0$ como sistema e resolva pelos autovalores. Compare com o método da equação característica.`,
          hint: r`A matriz é $\begin{pmatrix}0&1\\-2&-3\end{pmatrix}$.`,
          steps: [r`Autovalores $-1$ e $-2$, os mesmos que as raízes de $r^2+3r+2$.`],
          answer: r`$y=c_1e^{-t}+c_2e^{-2t}$, igual pelos dois métodos`,
          takeaway: r`Os autovalores da matriz companheira são as raízes da equação característica da EDO.`,
        },
      ],
      [
        {
          statement: r`Resolva $\mathbf x'=\begin{pmatrix}2&0&0\\0&1&1\\0&1&1\end{pmatrix}\mathbf x$.`,
          hint: r`A primeira coordenada está desacoplada; o bloco $\begin{pmatrix}1&1\\1&1\end{pmatrix}$ tem autovalores $0$ e $2$.`,
          steps: [
            r`$\lambda=2$: $(1,0,0)$ e $(0,1,1)$.`,
            r`$\lambda=0$: $(0,1,-1)$.`,
          ],
          answer: r`$\mathbf x=c_1\begin{pmatrix}1\\0\\0\end{pmatrix}e^{2t}+c_2\begin{pmatrix}0\\1\\1\end{pmatrix}e^{2t}+c_3\begin{pmatrix}0\\1\\-1\end{pmatrix}$`,
        },
        {
          statement: r`Para quais valores de $a$ todas as soluções de $\mathbf x'=\begin{pmatrix}a&1\\-1&a\end{pmatrix}\mathbf x$ tendem a $\mathbf 0$?`,
          hint: r`$\lambda=a\pm i$.`,
          steps: [r`As soluções têm o fator $e^{at}$.`],
          answer: r`$a<0$`,
        },
        {
          statement: r`Resolva $\mathbf x'=\begin{pmatrix}-2&1\\1&-2\end{pmatrix}\mathbf x$ com $\mathbf x(0)=(2,0)$. Para onde vai a solução?`,
          hint: r`$\lambda=-1$ com $(1,1)$ e $\lambda=-3$ com $(1,-1)$.`,
          steps: [r`$c_1+c_2=2$ e $c_1-c_2=0$: $c_1=c_2=1$.`],
          answer: r`$\mathbf x=\begin{pmatrix}e^{-t}+e^{-3t}\\e^{-t}-e^{-3t}\end{pmatrix}\to\mathbf 0$`,
        },
      ],
    ],
  },

  "sistema-de-edo-nao-homogeneo": {
    after: [
      {
        id: "chutes-sistema",
        title: "Coeficientes a determinar em sistemas",
        blocks: [
          {
            type: "text",
            text: r`Como nas EDOs escalares, o chute de $\mathbf x_p$ copia a forma de $\mathbf g(t)$, só que com **vetores** desconhecidos no lugar das constantes.`,
          },
          {
            type: "list",
            items: [
              r`$\mathbf g=\mathbf b$ constante → $\mathbf x_p=\mathbf a$, com $A\mathbf a=-\mathbf b$ (é o equilíbrio).`,
              r`$\mathbf g=\mathbf b\,t$ → $\mathbf x_p=\mathbf a\,t+\mathbf c$.`,
              r`$\mathbf g=\mathbf b\,e^{kt}$ com $k$ que não é autovalor → $\mathbf x_p=\mathbf a\,e^{kt}$, com $(kI-A)\mathbf a=\mathbf b$.`,
            ],
          },
          {
            type: "example",
            statement: r`Ache $\mathbf x_p$ de $\mathbf x'=\begin{pmatrix}0&1\\1&0\end{pmatrix}\mathbf x+\begin{pmatrix}t\\0\end{pmatrix}$.`,
            steps: [
              r`Chute $\mathbf x_p=\mathbf a\,t+\mathbf c$: $\mathbf a=A\mathbf a\,t+A\mathbf c+(t,0)$.`,
              r`Termos com $t$: $A\mathbf a=(-1,0)$, então $\mathbf a=(0,-1)$. Constantes: $A\mathbf c=\mathbf a$, então $\mathbf c=(-1,0)$.`,
            ],
            answer: r`$\mathbf x_p=\begin{pmatrix}-1\\-t\end{pmatrix}$`,
          },
        ],
      },
    ],
    exercises: [
      [
        {
          statement: r`Se $\mathbf x_h=c_1(1,0)e^{-t}+c_2(0,1)e^{-2t}$ e $\mathbf x_p=(1,0)$, qual é a solução geral?`,
          hint: r`$\mathbf x=\mathbf x_h+\mathbf x_p$.`,
          steps: [r`Some.`],
          answer: r`$\mathbf x=c_1\begin{pmatrix}1\\0\end{pmatrix}e^{-t}+c_2\begin{pmatrix}0\\1\end{pmatrix}e^{-2t}+\begin{pmatrix}1\\0\end{pmatrix}$`,
        },
        {
          statement: r`Ache a solução particular constante de $\mathbf x'=-\mathbf x+\begin{pmatrix}2\\3\end{pmatrix}$.`,
          hint: r`$\mathbf x'=\mathbf 0$.`,
          steps: [r`$\mathbf 0=-\mathbf a+(2,3)$.`],
          answer: r`$\mathbf x_p=\begin{pmatrix}2\\3\end{pmatrix}$`,
        },
      ],
      [
        {
          statement: r`Ache uma solução particular de $x'=x+e^{3t}$, $y'=2y$.`,
          hint: r`Na primeira, $x_p=ae^{3t}$.`,
          steps: [r`$3a=a+1$: $a=\frac12$. A segunda é homogênea: $y_p=0$.`],
          answer: r`$\mathbf x_p=\left(\dfrac{e^{3t}}2,\,0\right)$`,
        },
        {
          statement: r`Ache uma solução particular de $x'=y$, $y'=1$.`,
          hint: r`Comece pela segunda.`,
          steps: [r`$y=t$ e então $x'=t$: $x=\frac{t^2}2$.`],
          answer: r`$\mathbf x_p=\left(\dfrac{t^2}2,\,t\right)$`,
        },
      ],
      [
        {
          statement: r`Resolva $x'=-x+1$, $y'=-2y+2$ com $x(0)=y(0)=0$.`,
          hint: r`Equações desacopladas, cada uma com equilíbrio $1$.`,
          steps: [r`$x=1+c_1e^{-t}$ e $y=1+c_2e^{-2t}$, com $c_1=c_2=-1$.`],
          answer: r`$x=1-e^{-t}$, $y=1-e^{-2t}$`,
        },
        {
          statement: r`Ache $\mathbf x_p$ de $\mathbf x'=\begin{pmatrix}0&1\\1&0\end{pmatrix}\mathbf x+\begin{pmatrix}t\\0\end{pmatrix}$.`,
          hint: r`Chute $\mathbf a\,t+\mathbf c$; $A^{-1}=A$.`,
          steps: [r`$A\mathbf a=(-1,0)$: $\mathbf a=(0,-1)$. $A\mathbf c=\mathbf a$: $\mathbf c=(-1,0)$.`],
          answer: r`$\mathbf x_p=(-1,\,-t)$`,
        },
      ],
      [
        {
          statement: r`Ache o equilíbrio de $\mathbf x'=\begin{pmatrix}-3&1\\1&-3\end{pmatrix}\mathbf x+\begin{pmatrix}4\\4\end{pmatrix}$ e diga se ele atrai as soluções.`,
          hint: r`$A\mathbf a=-\mathbf b$; os autovalores de $A$ são $-2$ e $-4$.`,
          steps: [r`$-3a+b=-4$ e $a-3b=-4$: $a=b=2$.`, r`Autovalores negativos: $\mathbf x_h\to\mathbf 0$.`],
          answer: r`$(2,2)$, que atrai todas as soluções`,
        },
        {
          statement: r`Ache uma solução particular de $x'=2x+e^{2t}$, $y'=y+1$.`,
          hint: r`Na primeira há ressonância: $2$ é o autovalor.`,
          steps: [r`$x_p=ate^{2t}$: $a(1+2t)e^{2t}=2ate^{2t}+e^{2t}$, então $a=1$.`, r`$y_p=-1$.`],
          answer: r`$\mathbf x_p=\left(te^{2t},\,-1\right)$`,
        },
      ],
    ],
  },

  "pontos-criticos-e-retrato-de-fase": {
    after: [
      {
        id: "traco-determinante",
        title: "Classificar sem calcular os autovalores",
        blocks: [
          {
            type: "text",
            text: r`Para $A$ de ordem $2$, os autovalores satisfazem $\lambda^2-T\lambda+D=0$, com $T=\operatorname{tr}A$ e $D=\det A$. Só com $T$, $D$ e $\Delta=T^2-4D$ já dá para classificar a origem.`,
          },
          {
            type: "list",
            items: [
              r`$D<0$: **sela** (autovalores reais de sinais opostos), sempre instável.`,
              r`$D>0$ e $\Delta>0$: **nó**, estável se $T<0$, instável se $T>0$.`,
              r`$D>0$ e $\Delta<0$: **espiral** (foco), estável se $T<0$, instável se $T>0$.`,
              r`$D>0$ e $T=0$: **centro** (órbitas fechadas).`,
              r`$\Delta=0$: nó degenerado (ou estrela).`,
            ],
          },
          {
            type: "text",
            text: r`Num sistema **não linear**, calcule a matriz jacobiana em cada equilíbrio e classifique a linearização. Sela, nó e espiral se mantêm no sistema não linear; o centro é o caso delicado, porque a parte não linear pode transformá-lo numa espiral.`,
          },
          {
            type: "example",
            statement: r`Ache e classifique os equilíbrios de $x'=y$, $y'=x-x^3$.`,
            steps: [
              r`$y=0$ e $x(1-x^2)=0$: $(0,0)$, $(1,0)$ e $(-1,0)$.`,
              r`Jacobiana $\begin{pmatrix}0&1\\1-3x^2&0\end{pmatrix}$. Em $(0,0)$: $D=-1<0$, sela.`,
              r`Em $(\pm1,0)$: $\begin{pmatrix}0&1\\-2&0\end{pmatrix}$, $T=0$ e $D=2$: centro na linearização.`,
            ],
            answer: r`Sela em $(0,0)$; centros (linearizados) em $(\pm1,0)$`,
          },
        ],
      },
    ],
    exercises: [
      [
        {
          statement: r`Classifique a origem de $\mathbf x'=\begin{pmatrix}2&0\\0&3\end{pmatrix}\mathbf x$.`,
          hint: r`Dois autovalores positivos.`,
          steps: [r`$\lambda=2$ e $\lambda=3$, ambos positivos.`],
          answer: r`Nó instável (fonte)`,
        },
        {
          statement: r`Classifique a origem de $\mathbf x'=\begin{pmatrix}-1&2\\0&-1\end{pmatrix}\mathbf x$.`,
          hint: r`$\lambda=-1$ dupla e um só autovetor.`,
          steps: [r`$\Delta=0$ e $T<0$.`],
          answer: r`Nó degenerado estável`,
        },
      ],
      [
        {
          statement: r`Use traço e determinante para classificar a origem de $\begin{pmatrix}1&-5\\1&-3\end{pmatrix}$.`,
          hint: r`$T=-2$, $D=2$.`,
          steps: [r`$\Delta=4-8=-4<0$ e $T<0$.`],
          answer: r`Espiral estável`,
        },
        {
          statement: r`Use traço e determinante para classificar a origem de $\begin{pmatrix}3&-2\\4&-1\end{pmatrix}$.`,
          hint: r`$T=2$, $D=5$.`,
          steps: [r`$\Delta=4-20<0$ e $T>0$.`],
          answer: r`Espiral instável`,
        },
      ],
      [
        {
          statement: r`Ache e classifique os equilíbrios de $x'=y$, $y'=x-x^3$.`,
          hint: r`Jacobiana $\begin{pmatrix}0&1\\1-3x^2&0\end{pmatrix}$.`,
          steps: [r`$(0,0)$: $D=-1$, sela. $(\pm1,0)$: $T=0$, $D=2$.`],
          answer: r`Sela em $(0,0)$ e centros (linearizados) em $(\pm1,0)$`,
        },
        {
          statement: r`Classifique a origem de $\mathbf x'=\begin{pmatrix}0&1\\-k&-1\end{pmatrix}\mathbf x$ conforme $k>0$.`,
          hint: r`$T=-1$, $D=k$ e $\Delta=1-4k$.`,
          steps: [r`$\Delta>0$ se $k<\frac14$, $\Delta=0$ se $k=\frac14$ e $\Delta<0$ se $k>\frac14$; sempre $T<0$.`],
          answer: r`$k<\frac14$: nó estável; $k=\frac14$: nó degenerado estável; $k>\frac14$: espiral estável`,
        },
      ],
      [
        {
          statement: r`Duas espécies seguem $x'=x(4-2x-y)$, $y'=y(3-x-y)$. Ache o equilíbrio de coexistência e classifique-o.`,
          hint: r`Resolva $2x+y=4$ e $x+y=3$; depois a jacobiana.`,
          steps: [
            r`$x=1$, $y=2$.`,
            r`Jacobiana $\begin{pmatrix}4-4x-y&-x\\-y&3-x-2y\end{pmatrix}$ em $(1,2)$: $\begin{pmatrix}-2&-1\\-2&-2\end{pmatrix}$.`,
            r`$T=-4$, $D=4-2=2$, $\Delta=16-8>0$.`,
          ],
          answer: r`$(1,2)$ é nó estável: as espécies coexistem`,
        },
        {
          statement: r`Para quais valores de $a$ a origem de $\mathbf x'=\begin{pmatrix}1&a\\1&1\end{pmatrix}\mathbf x$ é uma sela?`,
          hint: r`Sela quando $D<0$.`,
          steps: [r`$D=1-a<0$.`],
          answer: r`$a>1$`,
        },
      ],
    ],
  },

  "equacao-de-diferenca": {
    after: [
      {
        id: "formulas-fechadas",
        title: "Fórmulas fechadas e raízes complexas",
        blocks: [
          {
            type: "formula",
            title: "1ª ordem afim",
            text: r`$$y_{n+1}=a\,y_n+b\ \ (a\neq1)\quad\Longrightarrow\quad y_n=a^n\,(y_0-y^*)+y^*,\qquad y^*=\frac{b}{1-a}$$ O equilíbrio $y^*$ é estável quando $|a|<1$; se $a<0$, a aproximação (ou o afastamento) é alternada.`,
          },
          {
            type: "text",
            text: r`Na 2ª ordem $y_{n+2}+p\,y_{n+1}+q\,y_n=0$, tentamos $y_n=r^n$ e chegamos a $r^2+pr+q=0$. Raízes distintas: $c_1r_1^n+c_2r_2^n$. Raiz dupla: $(c_1+c_2n)\,r^n$. Raízes complexas $\rho\,e^{\pm i\theta}$: $\rho^n\left(c_1\cos n\theta+c_2\sen n\theta\right)$.`,
          },
          {
            type: "example",
            statement: r`Resolva $y_{n+2}-2y_{n+1}+2y_n=0$.`,
            steps: [r`$r^2-2r+2=0$: $r=1\pm i$.`, r`$|1+i|=\sqrt2$ e o ângulo é $\frac\pi4$.`],
            answer: r`$y_n=(\sqrt2)^n\left(c_1\cos\dfrac{n\pi}4+c_2\sen\dfrac{n\pi}4\right)$`,
          },
        ],
      },
    ],
    exercises: [
      [
        {
          statement: r`Resolva $y_{n+1}=-y_n$ com $y_0=2$.`,
          hint: r`$a=-1$.`,
          steps: [r`$y_n=(-1)^n\,y_0$.`],
          answer: r`$y_n=2(-1)^n$`,
        },
        {
          statement: r`Em $y_{n+1}=3y_n$ com $y_0=1$, quanto vale $y_5$?`,
          hint: r`$y_n=3^n$.`,
          steps: [r`$3^5$.`],
          answer: r`$243$`,
        },
      ],
      [
        {
          statement: r`Resolva $y_{n+1}=2y_n+1$ com $y_0=0$.`,
          hint: r`$y^*=\frac{1}{1-2}=-1$.`,
          steps: [r`$y_n=2^n(0+1)-1$.`],
          answer: r`$y_n=2^n-1$`,
        },
        {
          statement: r`Resolva $y_{n+2}-y_{n+1}-2y_n=0$.`,
          hint: r`$r^2-r-2=0$.`,
          steps: [r`$r=2$ e $r=-1$.`],
          answer: r`$y_n=c_1\,2^n+c_2(-1)^n$`,
        },
      ],
      [
        {
          statement: r`Resolva $y_{n+2}-6y_{n+1}+9y_n=0$ com $y_0=1$ e $y_1=6$.`,
          hint: r`Raiz dupla $r=3$.`,
          steps: [r`$y_n=(c_1+c_2n)3^n$; $c_1=1$ e $3(1+c_2)=6$: $c_2=1$.`],
          answer: r`$y_n=(1+n)\,3^n$`,
        },
        {
          statement: r`Uma dívida de $1000$ reais tem juros de $2\%$ ao mês e você paga $50$ por mês: $d_{n+1}=1{,}02\,d_n-50$. Em quantos meses ela acaba?`,
          hint: r`$d^*=\frac{-50}{1-1{,}02}=2500$.`,
          steps: [r`$d_n=1{,}02^n(1000-2500)+2500$.`, r`$d_n=0$: $1{,}02^n=\frac53$, então $n=\dfrac{\ln(5/3)}{\ln1{,}02}\approx25{,}8$.`],
          answer: r`$26$ meses`,
        },
      ],
      [
        {
          statement: r`Resolva $y_{n+2}-2y_{n+1}+2y_n=0$.`,
          hint: r`$r=1\pm i=\sqrt2\,e^{\pm i\pi/4}$.`,
          steps: [r`Módulo $\sqrt2$, ângulo $\frac\pi4$.`],
          answer: r`$y_n=(\sqrt2)^n\left(c_1\cos\frac{n\pi}4+c_2\sen\frac{n\pi}4\right)$`,
        },
        {
          statement: r`Para quais valores de $a$ as soluções de $y_{n+1}=a\,y_n+b$ convergem para o equilíbrio, qualquer que seja $y_0$?`,
          hint: r`$y_n-y^*=a^n(y_0-y^*)$.`,
          steps: [r`$a^n\to0$ exatamente quando $|a|<1$.`],
          answer: r`$|a|<1$`,
        },
      ],
    ],
  },
};
