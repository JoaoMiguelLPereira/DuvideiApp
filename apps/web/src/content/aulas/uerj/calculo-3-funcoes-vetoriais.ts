import type { Lesson } from "../types";

const r = String.raw;

/**
 * Bloco de Funções Vetoriais do Cálculo III da UERJ (funções de várias
 * variáveis com valores vetoriais) e a aula de aplicações de integrais de
 * superfície.
 */

export const introducaoAsFuncoesVetoriais: Lesson = {
  slug: "introducao-as-funcoes-vetoriais",
  title: "Introdução às Funções Vetoriais",
  summary:
    "Funções F(x, y) = (f1, f2, ...) que levam pontos em pontos: componentes, domínio, imagem, limite e continuidade.",
  goals: [
    "trabalhar com funções de várias variáveis com valores vetoriais",
    "achar domínio e imagem de regiões simples",
    "calcular limites e decidir continuidade pelas componentes",
  ],
  sections: [
    {
      id: "definicao",
      title: "Pontos que viram pontos",
      blocks: [
        {
          type: "text",
          text: r`Uma **função vetorial** $F:\mathbb R^n\to\mathbb R^m$ leva cada ponto do domínio num ponto (ou vetor) de $\mathbb R^m$. Ela é formada por $m$ funções de $n$ variáveis, as **componentes**: $F(x,y)=\big(f_1(x,y),\,f_2(x,y)\big)$. Já vimos casos particulares: curvas ($n=1$) e campos vetoriais ($n=m$).`,
        },
        {
          type: "list",
          items: [
            r`**Coordenadas polares:** $T(r,\theta)=(r\cos\theta,\,r\sin\theta)$ leva o retângulo $[0,1]\times[0,2\pi]$ no disco unitário.`,
            r`**Transformações lineares:** $F(x,y)=(ax+by,\,cx+dy)$, que é multiplicar pela matriz $\begin{pmatrix}a&b\\c&d\end{pmatrix}$.`,
          ],
        },
        {
          type: "formula",
          title: "Limite e continuidade",
          text: r`$$\lim_{P\to P_0}F(P)=\Big(\lim f_1,\ \lim f_2,\ \dots\Big)$$ O limite existe quando o de **cada** componente existe. $F$ é contínua quando todas as componentes são.`,
        },
      ],
    },
    {
      id: "imagem",
      title: "Imagem de uma região",
      blocks: [
        {
          type: "example",
          statement: r`Qual é a imagem do quadrado $[0,1]\times[0,1]$ por $F(x,y)=(x+y,\ x-y)$?`,
          steps: [
            r`$F$ é linear, então leva o quadrado num paralelogramo com vértices nas imagens dos vértices.`,
            r`$F(0,0)=(0,0)$, $F(1,0)=(1,1)$, $F(0,1)=(1,-1)$, $F(1,1)=(2,0)$.`,
          ],
          answer: r`O quadrado de vértices $(0,0)$, $(1,1)$, $(2,0)$, $(1,-1)$ (girado $45^\circ$)`,
        },
        {
          type: "warning",
          text: r`$F$ pode levar pontos diferentes no mesmo ponto (não ser **injetora**): $F(x,y)=(x+y,\,2x+2y)$ leva $(1,0)$ e $(0,1)$ em $(1,2)$.`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Calcule $F(2,3)$ para $F(x,y)=(x+y,\ xy)$.`,
        hint: r`Cada componente separadamente.`,
        steps: [r`$(5,6)$.`],
        answer: r`$(5,6)$`,
      },
      {
        statement: r`Ache o domínio de $F(x,y)=(\sqrt x,\ \ln y)$.`,
        hint: r`Vale o que as duas componentes exigem.`,
        steps: [r`$x\ge0$ e $y>0$.`],
        answer: r`$\{(x,y)\mid x\ge0,\ y>0\}$`,
      },
      {
        statement: r`Calcule $\displaystyle\lim_{(x,y)\to(1,1)}\left(x^2,\ x+y,\ e^{x-y}\right)$.`,
        hint: r`Componentes contínuas: substitua.`,
        steps: [r`$(1,2,e^0)$.`],
        answer: r`$(1,2,1)$`,
      },
    ],
    [
      {
        statement: r`Qual é a imagem do quadrado $[0,1]^2$ por $F(x,y)=(2x,\ 3y)$?`,
        hint: r`Cada coordenada é esticada separadamente.`,
        steps: [r`$x$ vai de $0$ a $2$ e $y$ de $0$ a $3$.`],
        answer: r`O retângulo $[0,2]\times[0,3]$`,
      },
      {
        statement: r`Qual é a imagem de $[0,1]\times[0,2\pi]$ pelas coordenadas polares $T(r,\theta)=(r\cos\theta,r\sin\theta)$?`,
        hint: r`$r$ é a distância à origem e $\theta$ dá a volta inteira.`,
        steps: [r`Todos os pontos a distância no máximo $1$ da origem.`],
        answer: r`O disco $x^2+y^2\le1$`,
      },
      {
        statement: r`Escreva $F(x,y)=(x-y,\ x+y)$ como multiplicação por uma matriz.`,
        hint: r`Os coeficientes de cada componente formam uma linha.`,
        steps: [r`$\begin{pmatrix}1&-1\\1&1\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix}$.`],
        answer: r`$\begin{pmatrix}1&-1\\1&1\end{pmatrix}$`,
      },
    ],
    [
      {
        statement: r`$F(x,y)=\left(\dfrac{xy}{x^2+y^2},\ x\right)$ fora da origem e $F(0,0)=(0,0)$. $F$ é contínua na origem?`,
        hint: r`Basta uma componente falhar.`,
        steps: [r`A primeira componente não tem limite na origem ($\frac12$ pela reta $y=x$, $0$ pelo eixo).`],
        answer: r`Não`,
      },
      {
        statement: r`$F(x,y)=(x+y,\ 2x+2y)$ é injetora? Qual é a imagem?`,
        hint: r`A segunda componente é o dobro da primeira.`,
        steps: [
          r`$F(1,0)=F(0,1)=(1,2)$: não é injetora.`,
          r`Toda imagem tem a forma $(u,2u)$: é a reta $v=2u$.`,
        ],
        answer: r`Não é injetora; a imagem é a reta $v=2u$`,
      },
      {
        statement: r`Ache a imagem da reta $y=x$ por $F(x,y)=(x^2,\ y^2)$.`,
        hint: r`Na reta, $F(t,t)=(t^2,t^2)$.`,
        steps: [r`Pontos $(s,s)$ com $s=t^2\ge0$.`],
        answer: r`A semirreta $\{(s,s)\mid s\ge0\}$`,
      },
    ],
    [
      {
        statement: r`Ache a imagem da circunferência unitária por $F(x,y)=(x^2-y^2,\ 2xy)$.`,
        hint: r`Com $x=\cos\theta$, $y=\sin\theta$, use as fórmulas do ângulo duplo.`,
        steps: [
          r`$F=(\cos2\theta,\ \sin2\theta)$.`,
          r`Quando $\theta$ dá uma volta, $2\theta$ dá duas.`,
        ],
        answer: r`A própria circunferência unitária, percorrida duas vezes`,
      },
      {
        statement: r`Ache a inversa de $F(x,y)=(x+y,\ x-y)$.`,
        hint: r`Resolva $u=x+y$, $v=x-y$ para $x$ e $y$.`,
        steps: [r`Somando, $x=\frac{u+v}2$; subtraindo, $y=\frac{u-v}2$.`],
        answer: r`$F^{-1}(u,v)=\left(\dfrac{u+v}2,\ \dfrac{u-v}2\right)$`,
      },
      {
        statement: r`Com $G(t)=(t,t^2)$ e $F(x,y)=(xy,\ x+y)$, ache $F\circ G$.`,
        hint: r`Substitua $x=t$, $y=t^2$ em $F$.`,
        steps: [r`$F(t,t^2)=(t^3,\ t+t^2)$.`],
        answer: r`$(F\circ G)(t)=(t^3,\ t+t^2)$`,
      },
    ],
  ],
  moreTopics: ["Funções vetoriais", "Transformações", "Coordenadas polares"],
};

export const derivadasDeFuncoesVetoriais: Lesson = {
  slug: "derivadas-de-funcoes-vetoriais",
  title: "Derivadas de Funções Vetoriais",
  summary:
    "A matriz jacobiana, o jacobiano, a aproximação linear e a regra da cadeia em forma de matriz.",
  goals: [
    "montar a matriz jacobiana",
    "usar a jacobiana para aproximar valores",
    "aplicar a regra da cadeia como produto de matrizes",
  ],
  sections: [
    {
      id: "jacobiana",
      title: "A matriz jacobiana",
      blocks: [
        {
          type: "formula",
          title: "Uma linha por componente, uma coluna por variável",
          text: r`$$DF(x,y)=\begin{pmatrix}\dfrac{\partial f_1}{\partial x}&\dfrac{\partial f_1}{\partial y}\\[2mm]\dfrac{\partial f_2}{\partial x}&\dfrac{\partial f_2}{\partial y}\end{pmatrix}$$ A linha $i$ é o gradiente da componente $f_i$. Quando a matriz é quadrada, seu determinante é o **jacobiano**, que mede quanto $F$ estica as áreas perto do ponto.`,
        },
        {
          type: "example",
          statement: r`Ache a jacobiana das coordenadas polares $T(r,\theta)=(r\cos\theta,r\sin\theta)$ e o jacobiano.`,
          steps: [
            r`$DT=\begin{pmatrix}\cos\theta&-r\sin\theta\\\sin\theta&r\cos\theta\end{pmatrix}$.`,
            r`$\det DT=r\cos^2\theta+r\sin^2\theta=r$.`,
          ],
          answer: r`Jacobiano $r$, o mesmo $r$ de $dA=r\,dr\,d\theta$`,
        },
      ],
    },
    {
      id: "usos",
      title: "Aproximação e regra da cadeia",
      blocks: [
        {
          type: "formula",
          title: "Aproximação linear",
          text: r`$$F(P+h)\approx F(P)+DF(P)\,h$$ com $h$ escrito como vetor coluna.`,
        },
        {
          type: "formula",
          title: "Regra da cadeia",
          text: r`$$D(F\circ G)(P)=DF\big(G(P)\big)\cdot DG(P)$$ A derivada da composta é o **produto das jacobianas**, na mesma ordem da composição. Em consequência, $\det D(F\circ G)=\det DF\cdot\det DG$.`,
        },
        {
          type: "warning",
          text: r`Calcule $DF$ no ponto $G(P)$, não em $P$.`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Ache a jacobiana de $F(x,y)=(x+y,\ xy)$.`,
        hint: r`Linha 1: gradiente de $x+y$. Linha 2: gradiente de $xy$.`,
        steps: [r`$\begin{pmatrix}1&1\\y&x\end{pmatrix}$.`],
        answer: r`$DF=\begin{pmatrix}1&1\\y&x\end{pmatrix}$`,
      },
      {
        statement: r`Calcule o jacobiano de $F(x,y)=(x+y,\ xy)$ em $(2,3)$.`,
        hint: r`$\det\begin{pmatrix}1&1\\3&2\end{pmatrix}$.`,
        steps: [r`$1\cdot2-1\cdot3=-1$.`],
        answer: r`$-1$`,
      },
      {
        statement: r`Ache a jacobiana de $F(x,y)=(2x-y,\ x+3y)$.`,
        hint: r`Para uma função linear, é a própria matriz.`,
        steps: [r`$\begin{pmatrix}2&-1\\1&3\end{pmatrix}$, constante.`],
        answer: r`$\begin{pmatrix}2&-1\\1&3\end{pmatrix}$`,
      },
    ],
    [
      {
        statement: r`Ache a jacobiana de $F(x,y,z)=(xyz,\ x+z)$.`,
        hint: r`Duas linhas, três colunas.`,
        steps: [r`$\begin{pmatrix}yz&xz&xy\\1&0&1\end{pmatrix}$.`],
        answer: r`$\begin{pmatrix}yz&xz&xy\\1&0&1\end{pmatrix}$`,
      },
      {
        statement: r`Use a aproximação linear de $F(x,y)=(x^2,\ y^2)$ em $(1,2)$ para estimar $F(1{,}1;\ 1{,}9)$.`,
        hint: r`$DF(1,2)=\begin{pmatrix}2&0\\0&4\end{pmatrix}$ e $h=(0{,}1;\ -0{,}1)$.`,
        steps: [r`$(1,4)+(0{,}2;\ -0{,}4)=(1{,}2;\ 3{,}6)$.`],
        answer: r`$\approx(1{,}2;\ 3{,}6)$ (exato: $(1{,}21;\ 3{,}61)$)`,
      },
      {
        statement: r`Ache o jacobiano das coordenadas cilíndricas $(r\cos\theta,\ r\sin\theta,\ z)$.`,
        hint: r`É a jacobiana das polares com uma linha e uma coluna a mais.`,
        steps: [r`$\det\begin{pmatrix}\cos\theta&-r\sin\theta&0\\\sin\theta&r\cos\theta&0\\0&0&1\end{pmatrix}=r$.`],
        answer: r`$r$`,
      },
    ],
    [
      {
        statement: r`Com $G(t)=(t,t^2)$ e $F(x,y)=(xy,\ x+y)$, calcule $D(F\circ G)(1)$ pela regra da cadeia e confira derivando direto.`,
        hint: r`$G(1)=(1,1)$, $DF(1,1)=\begin{pmatrix}1&1\\1&1\end{pmatrix}$, $G'(1)=(1,2)$.`,
        steps: [
          r`$\begin{pmatrix}1&1\\1&1\end{pmatrix}\begin{pmatrix}1\\2\end{pmatrix}=\begin{pmatrix}3\\3\end{pmatrix}$.`,
          r`Direto: $F\circ G=(t^3,t+t^2)$, derivada $(3t^2,1+2t)=(3,3)$ em $t=1$.`,
        ],
        answer: r`$(3,3)$`,
      },
      {
        statement: r`$F(u,v)=(u+v,\ u-v)$ leva o quadrado unitário numa região de que área?`,
        hint: r`Para uma função linear, área da imagem $=|\det|\cdot$ área original.`,
        steps: [r`$\det\begin{pmatrix}1&1\\1&-1\end{pmatrix}=-2$: área $|-2|\cdot1$.`],
        answer: r`$2$`,
      },
      {
        statement: r`Onde o jacobiano de $F(x,y)=(x^2-y^2,\ 2xy)$ se anula?`,
        hint: r`$DF=\begin{pmatrix}2x&-2y\\2y&2x\end{pmatrix}$.`,
        steps: [r`$\det=4x^2+4y^2$, que só zera na origem.`],
        answer: r`Só em $(0,0)$`,
      },
    ],
    [
      {
        statement: r`Com $G(u,v)=(u+v,\ uv)$ e $F(x,y)=(x^2,\ y)$, ache $D(F\circ G)(1,2)$ pela regra da cadeia e confira.`,
        hint: r`$G(1,2)=(3,2)$.`,
        steps: [
          r`$DF(3,2)=\begin{pmatrix}6&0\\0&1\end{pmatrix}$ e $DG(1,2)=\begin{pmatrix}1&1\\v&u\end{pmatrix}=\begin{pmatrix}1&1\\2&1\end{pmatrix}$.`,
          r`Produto: $\begin{pmatrix}6&6\\2&1\end{pmatrix}$.`,
          r`Direto: $F\circ G=((u+v)^2,\ uv)$, jacobiana $\begin{pmatrix}2(u+v)&2(u+v)\\v&u\end{pmatrix}$, que em $(1,2)$ dá o mesmo.`,
        ],
        answer: r`$\begin{pmatrix}6&6\\2&1\end{pmatrix}$`,
      },
      {
        statement: r`Calcule o jacobiano das coordenadas esféricas $(\rho\sin\varphi\cos\theta,\ \rho\sin\varphi\sin\theta,\ \rho\cos\varphi)$ em relação a $(\rho,\varphi,\theta)$.`,
        hint: r`Expanda o determinante pela terceira linha, $(\cos\varphi,\ -\rho\sin\varphi,\ 0)$.`,
        steps: [
          r`Colunas: $\partial_\rho=(\sin\varphi\cos\theta,\sin\varphi\sin\theta,\cos\varphi)$, $\partial_\varphi=(\rho\cos\varphi\cos\theta,\rho\cos\varphi\sin\theta,-\rho\sin\varphi)$, $\partial_\theta=(-\rho\sin\varphi\sin\theta,\rho\sin\varphi\cos\theta,0)$.`,
          r`Pela 3ª linha: $\cos\varphi\cdot(\rho^2\sin\varphi\cos\varphi)+\rho\sin\varphi\cdot(\rho\sin^2\varphi)=\rho^2\sin\varphi$.`,
        ],
        answer: r`$\rho^2\sin\varphi$`,
      },
      {
        statement: r`Mostre que, para $F$ e $G$ de $\mathbb R^2$ em $\mathbb R^2$, o jacobiano da composta é o produto dos jacobianos.`,
        hint: r`Regra da cadeia e $\det(AB)=\det A\det B$.`,
        steps: [r`$\det D(F\circ G)=\det\big(DF(G)\,DG\big)=\det DF(G)\cdot\det DG$.`],
        answer: r`$\det D(F\circ G)=\det DF\cdot\det DG$`,
      },
    ],
  ],
  moreTopics: ["Matriz jacobiana", "Regra da cadeia", "Mudança de variáveis"],
};

export const teoremaDaFuncaoInversa: Lesson = {
  slug: "teorema-da-funcao-inversa",
  title: "Teorema da Função Inversa",
  summary:
    "Quando uma função vetorial pode ser invertida perto de um ponto, e como achar a derivada da inversa sem conhecê-la.",
  goals: [
    "aplicar o teorema da função inversa",
    "calcular a jacobiana da inversa pela inversa da matriz",
    "distinguir inversa local de inversa global",
  ],
  sections: [
    {
      id: "teorema",
      title: "O teorema",
      blocks: [
        {
          type: "formula",
          title: "Teorema da Função Inversa",
          text: r`Se $F:\mathbb R^n\to\mathbb R^n$ tem derivadas parciais contínuas e $\det DF(P)\ne0$, então $F$ é **inversível perto de $P$**: existe uma inversa $F^{-1}$ definida perto de $Q=F(P)$, também com derivadas contínuas, e $$D(F^{-1})(Q)=\big[DF(P)\big]^{-1}.$$`,
        },
        {
          type: "formula",
          title: "Inversa de uma matriz 2 × 2",
          text: r`$$\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$$`,
        },
        {
          type: "text",
          text: r`É a versão em várias variáveis de "se $f'(a)\ne0$, então $f$ é inversível perto de $a$ e $(f^{-1})'=\frac1{f'}$". O teorema dá a derivada da inversa **sem** precisar achar a fórmula dela.`,
        },
      ],
    },
    {
      id: "local",
      title: "Local, não global",
      blocks: [
        {
          type: "example",
          statement: r`$F(x,y)=(e^x\cos y,\ e^x\sin y)$ é inversível?`,
          steps: [
            r`$\det DF=\det\begin{pmatrix}e^x\cos y&-e^x\sin y\\e^x\sin y&e^x\cos y\end{pmatrix}=e^{2x}\ne0$ em todo ponto: localmente inversível em toda parte.`,
            r`Mas $F(x,y+2\pi)=F(x,y)$: não é injetora no plano todo.`,
          ],
          answer: r`Inversível perto de cada ponto, mas não globalmente`,
        },
        {
          type: "warning",
          text: r`O teorema dá uma condição **suficiente**: $F(x,y)=(x^3,y)$ tem $\det DF=0$ na origem e mesmo assim é inversível (com inversa $(\sqrt[3]u,v)$, que não é derivável em $u=0$).`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Inverta a matriz $\begin{pmatrix}2&1\\1&1\end{pmatrix}$.`,
        hint: r`O determinante é $1$.`,
        steps: [r`$\frac11\begin{pmatrix}1&-1\\-1&2\end{pmatrix}$.`],
        answer: r`$\begin{pmatrix}1&-1\\-1&2\end{pmatrix}$`,
      },
      {
        statement: r`$F(x,y)=(x+y,\ x-y)$ é localmente inversível em todo ponto?`,
        hint: r`Calcule o jacobiano.`,
        steps: [r`$\det\begin{pmatrix}1&1\\1&-1\end{pmatrix}=-2\ne0$.`],
        answer: r`Sim (e é até globalmente inversível)`,
      },
      {
        statement: r`O teorema se aplica a $f(x)=x^3$ em $x=0$?`,
        hint: r`Calcule $f'(0)$.`,
        steps: [r`$f'(0)=0$: a hipótese falha, então o teorema não diz nada ali.`],
        answer: r`Não (mesmo $f$ sendo inversível)`,
      },
    ],
    [
      {
        statement: r`Onde $F(x,y)=(x^2-y^2,\ 2xy)$ deixa de cumprir a hipótese do teorema?`,
        hint: r`O jacobiano é $4(x^2+y^2)$.`,
        steps: [r`Só zera em $(0,0)$.`],
        answer: r`Apenas na origem`,
      },
      {
        statement: r`$F(x,y)=(x+y^2,\ y)$. Ache $D(F^{-1})$ no ponto $F(1,1)=(2,1)$.`,
        hint: r`$DF(1,1)=\begin{pmatrix}1&2\\0&1\end{pmatrix}$.`,
        steps: [r`$\det=1$; inversa $\begin{pmatrix}1&-2\\0&1\end{pmatrix}$.`],
        answer: r`$\begin{pmatrix}1&-2\\0&1\end{pmatrix}$`,
      },
      {
        statement: r`Mostre que $F(x,y)=(x-y^2,\ y)$ é inversível no plano todo e ache a inversa.`,
        hint: r`Resolva $u=x-y^2$, $v=y$.`,
        steps: [r`$y=v$ e $x=u+v^2$.`],
        answer: r`$F^{-1}(u,v)=(u+v^2,\ v)$`,
      },
    ],
    [
      {
        statement: r`$F(x,y)=(x+y,\ xy)$. Mostre que $F$ é inversível perto de $(1,2)$ e ache $D(F^{-1})(3,2)$.`,
        hint: r`$DF=\begin{pmatrix}1&1\\y&x\end{pmatrix}$.`,
        steps: [
          r`$DF(1,2)=\begin{pmatrix}1&1\\2&1\end{pmatrix}$, $\det=-1\ne0$.`,
          r`Inversa: $\frac1{-1}\begin{pmatrix}1&-1\\-2&1\end{pmatrix}=\begin{pmatrix}-1&1\\2&-1\end{pmatrix}$.`,
        ],
        answer: r`$D(F^{-1})(3,2)=\begin{pmatrix}-1&1\\2&-1\end{pmatrix}$`,
      },
      {
        statement: r`Com as polares $T(r,\theta)=(r\cos\theta,r\sin\theta)$, use o teorema em $(r,\theta)=\left(2,\frac\pi2\right)$ para achar $\frac{\partial r}{\partial y}$ e $\frac{\partial\theta}{\partial x}$ no ponto $(x,y)=(0,2)$.`,
        hint: r`$DT=\begin{pmatrix}0&-2\\1&0\end{pmatrix}$ nesse ponto.`,
        steps: [
          r`$\det=2$. Inversa: $\frac12\begin{pmatrix}0&2\\-1&0\end{pmatrix}=\begin{pmatrix}0&1\\-\frac12&0\end{pmatrix}$.`,
          r`Linha 1 é $\left(\frac{\partial r}{\partial x},\frac{\partial r}{\partial y}\right)=(0,1)$; linha 2 é $\left(\frac{\partial\theta}{\partial x},\frac{\partial\theta}{\partial y}\right)=\left(-\frac12,0\right)$.`,
        ],
        answer: r`$\dfrac{\partial r}{\partial y}=1$ e $\dfrac{\partial\theta}{\partial x}=-\dfrac12$`,
        takeaway: r`Confere com $r=\sqrt{x^2+y^2}$ ($\frac yr=1$) e $\frac{\partial\theta}{\partial x}=-\frac y{r^2}=-\frac12$.`,
      },
      {
        statement: r`Mostre que $F(x,y)=(e^x\cos y,\ e^x\sin y)$ não é injetora, embora o jacobiano nunca se anule.`,
        hint: r`Compare $F(0,0)$ e $F(0,2\pi)$.`,
        steps: [r`$F(0,0)=F(0,2\pi)=(1,0)$, e $\det DF=e^{2x}>0$.`],
        answer: r`Inversível só localmente`,
      },
    ],
    [
      {
        statement: r`Sabe-se que $F(1,0)=(2,3)$ e $DF(1,0)=\begin{pmatrix}1&2\\3&4\end{pmatrix}$. Estime $F^{-1}(2{,}1;\ 3{,}2)$.`,
        hint: r`$F^{-1}(Q+k)\approx F^{-1}(Q)+[DF(P)]^{-1}k$.`,
        steps: [
          r`$\det=-2$; inversa $\frac1{-2}\begin{pmatrix}4&-2\\-3&1\end{pmatrix}=\begin{pmatrix}-2&1\\\frac32&-\frac12\end{pmatrix}$.`,
          r`$k=(0{,}1;\ 0{,}2)$: produto $(-0{,}2+0{,}2;\ 0{,}15-0{,}1)=(0;\ 0{,}05)$.`,
          r`$F^{-1}(2{,}1;\ 3{,}2)\approx(1,0)+(0;\ 0{,}05)$.`,
        ],
        answer: r`$\approx(1;\ 0{,}05)$`,
      },
      {
        statement: r`$F(x,y)=(x^3,\ y)$ tem jacobiano $0$ na origem. Ela é inversível? A inversa é derivável em $(0,0)$?`,
        hint: r`Ache a inversa e derive.`,
        steps: [
          r`$F^{-1}(u,v)=(\sqrt[3]u,\ v)$: inversível no plano todo.`,
          r`$\frac{d}{du}\sqrt[3]u=\frac1{3u^{2/3}}$ explode em $u=0$: a inversa não é derivável ali.`,
        ],
        answer: r`Inversível, mas com inversa não derivável na origem`,
      },
      {
        statement: r`Mostre que, se $F$ tem inversa derivável perto de $Q=F(P)$, então $\det DF(P)\ne0$.`,
        hint: r`Derive $F^{-1}(F(x))=x$.`,
        steps: [
          r`Pela regra da cadeia, $D(F^{-1})(Q)\cdot DF(P)=I$.`,
          r`Tomando determinantes, $\det D(F^{-1})(Q)\cdot\det DF(P)=1$, então $\det DF(P)\ne0$.`,
        ],
        answer: r`$\det DF(P)\ne0$`,
      },
    ],
  ],
  moreTopics: ["Teorema da função inversa", "Matriz jacobiana"],
};

export const teoremaDaFuncaoImplicita: Lesson = {
  slug: "teorema-da-funcao-implicita",
  title: "Teorema da Função Implícita",
  summary:
    "Quando uma equação F(x, y) = 0 define y como função de x, e como derivar sem isolar.",
  goals: [
    "verificar a hipótese do teorema da função implícita",
    "derivar implicitamente com as fórmulas do teorema",
    "aplicar a duas e a três variáveis",
  ],
  sections: [
    {
      id: "teorema",
      title: "O teorema",
      blocks: [
        {
          type: "formula",
          title: "Duas variáveis",
          text: r`Se $F(a,b)=0$, $F$ tem parciais contínuas e $F_y(a,b)\ne0$, então perto de $(a,b)$ a equação $F(x,y)=0$ define $y=g(x)$, com $$g'(x)=-\frac{F_x}{F_y}.$$`,
        },
        {
          type: "formula",
          title: "Três variáveis",
          text: r`Se $F(a,b,c)=0$ e $F_z(a,b,c)\ne0$, então $F(x,y,z)=0$ define $z=g(x,y)$ perto do ponto, com $$\frac{\partial z}{\partial x}=-\frac{F_x}{F_z}\qquad\frac{\partial z}{\partial y}=-\frac{F_y}{F_z}.$$`,
        },
        {
          type: "example",
          statement: r`A circunferência $x^2+y^2=1$ define $y$ como função de $x$ perto de $(0,1)$? E perto de $(1,0)$?`,
          steps: [
            r`$F_y=2y$. Em $(0,1)$ vale $2\ne0$: sim, é o ramo $y=\sqrt{1-x^2}$, com $y'=-\frac xy$.`,
            r`Em $(1,0)$, $F_y=0$: o teorema não garante. E de fato, perto de $(1,0)$ há dois valores de $y$ para cada $x<1$.`,
          ],
          answer: r`Perto de $(0,1)$ sim; perto de $(1,0)$ não`,
        },
      ],
    },
    {
      id: "sistemas",
      title: "Sistemas",
      blocks: [
        {
          type: "text",
          text: r`Com duas equações e três incógnitas, $F(x,y,z)=0$ e $G(x,y,z)=0$, dá para escrever $y$ e $z$ como funções de $x$ quando $\det\begin{pmatrix}F_y&F_z\\G_y&G_z\end{pmatrix}\ne0$. Para achar $y'$ e $z'$, derive as duas equações em $x$ e resolva o sistema linear.`,
        },
        {
          type: "warning",
          text: r`O sinal de menos nas fórmulas é fácil de esquecer. Confira com um caso conhecido: na reta $x+y=0$, $y'=-\frac11=-1$.`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Calcule $\dfrac{dy}{dx}$ em $x^2+y^2=25$ no ponto $(3,4)$.`,
        hint: r`$-\frac{F_x}{F_y}=-\frac xy$.`,
        steps: [r`$-\dfrac34$.`],
        answer: r`$-\dfrac34$`,
      },
      {
        statement: r`Calcule $\dfrac{dy}{dx}$ em $xy=6$ no ponto $(2,3)$.`,
        hint: r`$F_x=y$ e $F_y=x$.`,
        steps: [r`$-\dfrac32$.`],
        answer: r`$-\dfrac32$`,
      },
      {
        statement: r`$x^2+y^2+z^2=9$ define $z=g(x,y)$ perto de $(1,2,2)$? Calcule $\frac{\partial z}{\partial x}$ e $\frac{\partial z}{\partial y}$.`,
        hint: r`$F_z=2z=4\ne0$.`,
        steps: [r`$\dfrac{\partial z}{\partial x}=-\dfrac xz=-\dfrac12$ e $\dfrac{\partial z}{\partial y}=-\dfrac yz=-1$.`],
        answer: r`Sim; $-\frac12$ e $-1$`,
      },
    ],
    [
      {
        statement: r`Calcule $\dfrac{dy}{dx}$ no fólio $x^3+y^3=6xy$ no ponto $(3,3)$.`,
        hint: r`$F=x^3+y^3-6xy$.`,
        steps: [r`$F_x=3x^2-6y=9$ e $F_y=3y^2-6x=9$: $-\frac99$.`],
        answer: r`$-1$`,
      },
      {
        statement: r`Calcule $\dfrac{dy}{dx}$ em $e^y+xy=e$ no ponto $(0,1)$.`,
        hint: r`$F_x=y$ e $F_y=e^y+x$.`,
        steps: [r`$F_x=1$ e $F_y=e$: $-\dfrac1e$.`],
        answer: r`$-\dfrac1e$`,
      },
      {
        statement: r`$xyz+x^2+z=3$ define $z=g(x,y)$ perto de $(1,1,1)$? Ache as parciais.`,
        hint: r`$F_x=yz+2x$, $F_y=xz$, $F_z=xy+1$.`,
        steps: [r`No ponto: $F_x=3$, $F_y=1$, $F_z=2\ne0$.`],
        answer: r`Sim; $\dfrac{\partial z}{\partial x}=-\dfrac32$ e $\dfrac{\partial z}{\partial y}=-\dfrac12$`,
      },
    ],
    [
      {
        statement: r`Ache a reta tangente ao fólio $x^3+y^3=6xy$ em $(3,3)$.`,
        hint: r`A inclinação é $-1$.`,
        steps: [r`$y-3=-(x-3)$.`],
        answer: r`$y=6-x$`,
      },
      {
        statement: r`$\sen(xy)=y$ define $y=g(x)$ perto de $(0,0)$? Quanto vale $g'(0)$?`,
        hint: r`$F=\sen(xy)-y$.`,
        steps: [
          r`$F_y=x\cos(xy)-1=-1\ne0$: sim.`,
          r`$F_x=y\cos(xy)=0$ no ponto: $g'(0)=0$.`,
        ],
        answer: r`Sim; $g'(0)=0$`,
      },
      {
        statement: r`Mostre que $x^2+y^2=1$ não define $x$ como função de $y$ perto de $(0,1)$, mas define $y$ como função de $x$.`,
        hint: r`Compare $F_x$ e $F_y$ no ponto.`,
        steps: [
          r`$F_x=2x=0$: o teorema não garante $x=h(y)$ (e de fato há dois valores de $x$ para cada $y<1$).`,
          r`$F_y=2\ne0$: $y=\sqrt{1-x^2}$.`,
        ],
        answer: r`$F_x=0$ e $F_y\ne0$ no ponto`,
      },
    ],
    [
      {
        statement: r`Em $x^2+y^2=25$, calcule $\dfrac{d^2y}{dx^2}$ em $(3,4)$.`,
        hint: r`Derive $y'=-\frac xy$ em $x$, lembrando que $y$ depende de $x$.`,
        steps: [
          r`$y''=-\dfrac{y-xy'}{y^2}=-\dfrac{y+\frac{x^2}y}{y^2}=-\dfrac{x^2+y^2}{y^3}$.`,
          r`Em $(3,4)$: $-\dfrac{25}{64}$.`,
        ],
        answer: r`$-\dfrac{25}{64}$`,
      },
      {
        statement: r`O sistema $x+y+z=0$, $x^2+y^2+z^2=2$ define $y$ e $z$ como funções de $x$ perto de $(1,0,-1)$? Ache $y'$ e $z'$.`,
        hint: r`Derive as duas equações em $x$.`,
        steps: [
          r`$\det\begin{pmatrix}1&1\\2y&2z\end{pmatrix}=2z-2y=-2\ne0$: sim.`,
          r`$1+y'+z'=0$ e $2x+2yy'+2zz'=0$. No ponto: $1+y'+z'=0$ e $2-2z'=0$.`,
          r`$z'=1$ e $y'=-2$.`,
        ],
        answer: r`$y'=-2$ e $z'=1$`,
      },
      {
        statement: r`Se $F(P,V,T)=0$ define cada variável em função das outras duas, mostre que $\dfrac{\partial P}{\partial V}\cdot\dfrac{\partial V}{\partial T}\cdot\dfrac{\partial T}{\partial P}=-1$.`,
        hint: r`Cada derivada é $-$(parcial de cima)/(parcial de baixo).`,
        steps: [
          r`$\dfrac{\partial P}{\partial V}=-\dfrac{F_V}{F_P}$, $\dfrac{\partial V}{\partial T}=-\dfrac{F_T}{F_V}$, $\dfrac{\partial T}{\partial P}=-\dfrac{F_P}{F_T}$.`,
          r`O produto é $(-1)^3\cdot\dfrac{F_VF_TF_P}{F_PF_VF_T}=-1$.`,
        ],
        answer: r`O produto vale $-1$ (e não $1$, como a "regra da cadeia ingênua" sugeriria)`,
      },
    ],
  ],
  moreTopics: ["Teorema da função implícita", "Derivação implícita"],
};

export const aplicacaoDeIntegraisDeSuperficie: Lesson = {
  slug: "aplicacao-de-integrais-de-superficie",
  title: "Aplicação de Integrais de Superfície",
  summary:
    "Área de superfícies, massa e centro de massa de cascas finas e fluxo de um campo através de uma superfície.",
  goals: [
    "calcular áreas de superfícies",
    "calcular massa e centro de massa de cascas",
    "calcular fluxos e conferir com o Teorema de Gauss",
  ],
  sections: [
    {
      id: "escalar",
      title: "Área, massa e centro de massa",
      blocks: [
        {
          type: "formula",
          title: "Com a superfície parametrizada por r(u, v)",
          text: r`$$dS=|r_u\times r_v|\,du\,dv\qquad A=\iint_S dS\qquad M=\iint_S\rho\,dS\qquad \bar z=\frac1M\iint_S z\,\rho\,dS$$ Para um gráfico $z=f(x,y)$: $dS=\sqrt{1+f_x^2+f_y^2}\,dA$.`,
        },
        {
          type: "example",
          statement: r`Ache a área do paraboloide $z=x^2+y^2$ abaixo de $z=1$.`,
          steps: [
            r`$dS=\sqrt{1+4x^2+4y^2}\,dA=\sqrt{1+4r^2}\,r\,dr\,d\theta$, com $r\in[0,1]$.`,
            r`$\displaystyle2\pi\int_0^1\sqrt{1+4r^2}\,r\,dr=2\pi\cdot\frac1{12}(1+4r^2)^{3/2}\Big|_0^1=\frac\pi6\left(5\sqrt5-1\right)$.`,
          ],
          answer: r`$\dfrac\pi6\left(5\sqrt5-1\right)$`,
        },
      ],
    },
    {
      id: "fluxo",
      title: "Fluxo",
      blocks: [
        {
          type: "formula",
          title: "Quanto do campo atravessa a superfície",
          text: r`$$\Phi=\iint_S F\cdot n\,dS=\iint_D F\cdot(r_u\times r_v)\,du\,dv$$ Para um gráfico $z=f(x,y)$ com normal para cima e $F=(P,Q,R)$: $\Phi=\displaystyle\iint_D\big(-Pf_x-Qf_y+R\big)\,dA$.`,
        },
        {
          type: "example",
          statement: r`Fluxo de $F=(x,y,z)$ para fora da esfera de raio $a$.`,
          steps: [
            r`Na esfera, $n=\frac{(x,y,z)}a$ e $F\cdot n=\frac{x^2+y^2+z^2}a=a$.`,
            r`$\Phi=a\cdot4\pi a^2=4\pi a^3$. Pelo Teorema de Gauss: $\operatorname{div}F=3$ vezes o volume $\frac43\pi a^3$ dá o mesmo.`,
          ],
          answer: r`$4\pi a^3$`,
        },
        {
          type: "warning",
          text: r`O sinal do fluxo depende da **orientação** escolhida. Diga sempre se a normal é para fora, para dentro, para cima ou para baixo.`,
        },
      ],
    },
  ],
  exercises: [
    [
      {
        statement: r`Qual é a massa de uma casca esférica de raio $2$ com densidade constante $3$?`,
        hint: r`Área da esfera: $4\pi R^2$.`,
        steps: [r`$3\cdot16\pi$.`],
        answer: r`$48\pi$`,
      },
      {
        statement: r`Calcule o fluxo de $F=(0,0,1)$ através do quadrado $[0,1]^2$ no plano $z=0$, com normal $(0,0,1)$.`,
        hint: r`$F\cdot n=1$.`,
        steps: [r`$1\cdot$ área $=1$.`],
        answer: r`$1$`,
      },
      {
        statement: r`Ache a área lateral do cilindro $x^2+y^2=1$, $0\le z\le2$.`,
        hint: r`É um retângulo enrolado: $2\pi R\cdot h$.`,
        steps: [r`$2\pi\cdot1\cdot2$.`],
        answer: r`$4\pi$`,
      },
    ],
    [
      {
        statement: r`Ache a área da parte do plano $z=2x+2y$ acima do quadrado $[0,1]^2$.`,
        hint: r`$dS=\sqrt{1+4+4}\,dA$.`,
        steps: [r`$3\cdot1$.`],
        answer: r`$3$`,
      },
      {
        statement: r`Ache a massa da superfície lateral do cilindro $x^2+y^2=1$, $0\le z\le1$, com densidade $\rho=z$.`,
        hint: r`Com $r(\theta,z)=(\cos\theta,\sin\theta,z)$, $dS=d\theta\,dz$.`,
        steps: [r`$\displaystyle\int_0^{2\pi}\!\int_0^1 z\,dz\,d\theta=2\pi\cdot\frac12$.`],
        answer: r`$\pi$`,
      },
      {
        statement: r`Mostre que o fluxo de $F=(y,-x,0)$ através de qualquer esfera centrada na origem é $0$.`,
        hint: r`Calcule $F\cdot n$ com $n=\frac{(x,y,z)}a$.`,
        steps: [r`$F\cdot n=\dfrac{yx-xy}{a}=0$ em todo ponto.`],
        answer: r`$\Phi=0$: o campo gira em volta do eixo $z$ sem atravessar a esfera`,
      },
    ],
    [
      {
        statement: r`Calcule o fluxo de $F=(0,0,z)$ para cima através da semiesfera $z=\sqrt{1-x^2-y^2}$.`,
        hint: r`Gráfico com normal para cima: integrando $R=z$.`,
        steps: [
          r`$\Phi=\displaystyle\iint_D\sqrt{1-x^2-y^2}\,dA=\int_0^{2\pi}\!\int_0^1\sqrt{1-r^2}\,r\,dr\,d\theta$.`,
          r`$=2\pi\cdot\frac13$. Confere com Gauss: $\operatorname{div}F=1$, volume da semiesfera $\frac{2\pi}3$, e a base $z=0$ não tem fluxo.`,
        ],
        answer: r`$\dfrac{2\pi}3$`,
      },
      {
        statement: r`Ache a área do cone $z=\sqrt{x^2+y^2}$ com $0\le z\le2$.`,
        hint: r`$f_x^2+f_y^2=1$, então $dS=\sqrt2\,dA$.`,
        steps: [r`$\sqrt2\cdot$ área do disco de raio $2$ $=\sqrt2\cdot4\pi$.`],
        answer: r`$4\sqrt2\,\pi$`,
      },
      {
        statement: r`Calcule a área da esfera de raio $a$ pela parametrização esférica.`,
        hint: r`$|r_\varphi\times r_\theta|=a^2\sin\varphi$.`,
        steps: [r`$\displaystyle\int_0^{2\pi}\!\int_0^\pi a^2\sin\varphi\,d\varphi\,d\theta=2\pi\cdot2a^2$.`],
        answer: r`$4\pi a^2$`,
      },
    ],
    [
      {
        statement: r`Ache o centro de massa da casca hemisférica $x^2+y^2+z^2=a^2$, $z\ge0$, com densidade constante.`,
        hint: r`Por simetria, $\bar x=\bar y=0$. Use $z=a\cos\varphi$ e $dS=a^2\sin\varphi\,d\varphi\,d\theta$.`,
        steps: [
          r`$\displaystyle\iint z\,dS=\int_0^{2\pi}\!\int_0^{\pi/2}a^3\cos\varphi\sin\varphi\,d\varphi\,d\theta=2\pi a^3\cdot\frac12=\pi a^3$.`,
          r`Área $2\pi a^2$: $\bar z=\dfrac{\pi a^3}{2\pi a^2}=\dfrac a2$.`,
        ],
        answer: r`$\left(0,0,\frac a2\right)$`,
        pitfalls: [r`Confundir com a semiesfera **sólida**, cujo centro é $\frac{3a}8$: a casca tem a massa toda longe da base.`],
      },
      {
        statement: r`Calcule o fluxo de $F=(x,y,z)$ para fora do cubo $[0,1]^3$ de dois jeitos: face a face e pelo Teorema de Gauss.`,
        hint: r`Nas faces $x=0$, $y=0$, $z=0$, $F\cdot n=0$.`,
        steps: [
          r`Face $x=1$, normal $(1,0,0)$: $F\cdot n=1$, fluxo $1$. Mesmo para $y=1$ e $z=1$. As outras três dão $0$.`,
          r`Total $3$. Gauss: $\operatorname{div}F=3$ vezes o volume $1$.`,
        ],
        answer: r`$3$`,
      },
      {
        statement: r`Uma placa ocupa a parte do plano $x+y+z=1$ no primeiro octante, com densidade $\rho=x$. Ache a massa.`,
        hint: r`$z=1-x-y$, $dS=\sqrt3\,dA$, sobre o triângulo $x,y\ge0$, $x+y\le1$.`,
        steps: [
          r`$M=\sqrt3\displaystyle\int_0^1\!\int_0^{1-x}x\,dy\,dx=\sqrt3\int_0^1x(1-x)\,dx$.`,
          r`$=\sqrt3\left(\frac12-\frac13\right)=\dfrac{\sqrt3}6$.`,
        ],
        answer: r`$\dfrac{\sqrt3}6$`,
      },
    ],
  ],
  moreTopics: ["Integral de superfície", "Fluxo", "Teorema de Gauss"],
};
