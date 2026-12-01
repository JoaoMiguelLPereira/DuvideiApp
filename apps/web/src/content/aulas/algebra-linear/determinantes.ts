import type { Lesson } from "../types";

import { ex, m, r } from "./helpers";

export const determinantes: Lesson = {
  slug: "determinantes",
  title: "Determinantes",
  summary: "Como calcular (Sarrus, Laplace, escalonamento) e as propriedades que economizam conta.",
  goals: [
    "Calcular determinantes 2×2 e 3×3",
    "Expandir por Laplace usando linhas ou colunas com zeros",
    "Usar o escalonamento e as propriedades para simplificar",
    "Aplicar det(AB) = det A · det B e det(kA) = kⁿ det A",
  ],
  sections: [
    {
      id: "pequenos",
      title: "2×2 e 3×3",
      blocks: [
        {
          type: "text",
          text: r`O determinante é um número associado a uma matriz **quadrada**. Ele diz se a matriz é inversível ($\det\ne0$) e mede quanto a matriz "estica" áreas e volumes.`,
        },
        {
          type: "formula",
          title: "2×2",
          text: r`$$\det${m(["a", "b"], ["c", "d"])}=ad-bc$$ Produto da diagonal principal menos o da secundária.`,
        },
        {
          type: "formula",
          title: "3×3 (regra de Sarrus)",
          text: r`Repita as duas primeiras colunas à direita. Some os produtos das três diagonais que descem para a direita e subtraia os das três que sobem. Ou, de forma compacta: $$\det A=a_{11}(a_{22}a_{33}-a_{23}a_{32})-a_{12}(a_{21}a_{33}-a_{23}a_{31})+a_{13}(a_{21}a_{32}-a_{22}a_{31}).$$`,
        },
        {
          type: "example",
          statement: r`Calcule $\det${m([1, 2, 0], [0, 1, 3], [2, 0, 1])}$.`,
          steps: [
            r`$1\cdot(1\cdot1-3\cdot0)-2\cdot(0\cdot1-3\cdot2)+0\cdot(\dots)$.`,
            r`$=1-2\cdot(-6)=1+12$.`,
          ],
          answer: r`$13$`,
        },
        {
          type: "warning",
          text: r`Sarrus só vale para $3\times3$. Para $4\times4$ ou maior, use Laplace ou escalonamento.`,
        },
      ],
    },
    {
      id: "laplace",
      title: "Expansão de Laplace",
      blocks: [
        {
          type: "text",
          text: r`Escolha uma linha ou coluna. Para cada entrada $a_{ij}$ dela, apague a linha $i$ e a coluna $j$: sobra uma matriz menor, cujo determinante é o **menor** $M_{ij}$. O **cofator** é $C_{ij}=(-1)^{i+j}M_{ij}$.`,
        },
        {
          type: "formula",
          title: "Laplace pela linha i",
          text: r`$$\det A=a_{i1}C_{i1}+a_{i2}C_{i2}+\dots+a_{in}C_{in}$$ Os sinais $(-1)^{i+j}$ formam um tabuleiro: $${m(["+", "-", "+"], ["-", "+", "-"], ["+", "-", "+"])}$.`,
        },
        {
          type: "text",
          text: r`O segredo é escolher a linha ou coluna com **mais zeros**: cada zero elimina um termo inteiro. Numa matriz triangular, expandindo sempre pela primeira coluna, sobra só o produto da diagonal.`,
        },
        {
          type: "formula",
          title: "Triangular",
          text: r`Se $A$ é triangular (superior ou inferior) ou diagonal, $\det A$ é o **produto da diagonal**.`,
        },
      ],
    },
    {
      id: "propriedades",
      title: "Propriedades e escalonamento",
      blocks: [
        {
          type: "list",
          items: [
            r`Trocar duas linhas **troca o sinal** do determinante.`,
            r`Multiplicar uma linha por $k$ **multiplica** o determinante por $k$.`,
            r`Somar a uma linha um múltiplo de outra **não muda** o determinante.`,
            r`Linha (ou coluna) de zeros, ou duas linhas proporcionais: $\det=0$.`,
            r`$\det(A^T)=\det A$: tudo o que vale para linhas vale para colunas.`,
          ],
        },
        {
          type: "text",
          text: r`Daí sai o método mais rápido para matrizes grandes: escalone até chegar numa triangular, anotando as trocas de linha (cada uma troca o sinal) e os fatores que você tirou. Depois multiplique a diagonal.`,
        },
        {
          type: "example",
          statement: r`Calcule $\det${m([1, 2, 3], [2, 5, 7], [3, 7, 11])}$.`,
          steps: [
            r`$L_2-2L_1=(0,1,1)$ e $L_3-3L_1=(0,1,2)$ (não mudam o det).`,
            r`$L_3-L_2=(0,0,1)$. A matriz ficou triangular, com diagonal $1,1,1$.`,
          ],
          answer: r`$1$`,
        },
        {
          type: "formula",
          title: "Produto, inversa e múltiplo",
          text: r`$$\det(AB)=\det A\cdot\det B,\qquad\det(A^{-1})=\frac{1}{\det A},\qquad\det(kA)=k^n\det A\ \ (A\text{ é }n\times n).$$`,
        },
        {
          type: "warning",
          text: r`$\det(A+B)\ne\det A+\det B$ em geral. E em $\det(kA)$ o $k$ sai elevado a $n$, porque cada uma das $n$ linhas foi multiplicada por $k$.`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(r`Calcule $\det${m([3, 1], [4, 2])}$.`, r`$ad-bc$.`, [r`$3\cdot2-1\cdot4$.`], r`$2$`),
      ex(
        r`Calcule $\det${m([1, 2, 3], [0, 4, 5], [0, 0, 6])}$.`,
        r`É triangular.`,
        [r`Produto da diagonal: $1\cdot4\cdot6$.`],
        r`$24$`,
      ),
      ex(
        r`Calcule $\det${m([1, 2], [2, 4])}$. O que isso indica?`,
        r`As linhas são proporcionais.`,
        [r`$4-4=0$.`, r`A matriz não é inversível.`],
        r`$0$: não é inversível`,
      ),
      ex(
        r`Calcule $\det${m([1, 2, 0], [0, 1, 3], [2, 0, 1])}$.`,
        r`Sarrus ou Laplace pela primeira linha.`,
        [r`$1(1-0)-2(0-6)+0=1+12$.`],
        r`$13$`,
      ),
      ex(
        r`Se $A$ é $3\times3$ com $\det A=3$, quanto vale $\det(2A)$?`,
        r`$\det(kA)=k^n\det A$.`,
        [r`$2^3\cdot3$.`],
        r`$24$`,
      ),
    ],
    [
      ex(
        r`Calcule $\det${m([2, 1, 3], [1, 0, 2], [1, 1, 1])}$.`,
        r`Laplace pela primeira linha (ou Sarrus).`,
        [
          r`$2(0\cdot1-2\cdot1)-1(1\cdot1-2\cdot1)+3(1\cdot1-0\cdot1)$.`,
          r`$=2(-2)-1(-1)+3(1)=-4+1+3$.`,
        ],
        r`$0$`,
      ),
      ex(
        r`Calcule $\det${m([1, 0, 0, 0], [2, 3, 0, 0], [4, 5, 6, 0], [7, 8, 9, 10])}$.`,
        r`Triangular inferior.`,
        [r`$1\cdot3\cdot6\cdot10$.`],
        r`$180$`,
      ),
      ex(
        r`$A$ e $B$ são $3\times3$, com $\det A=2$ e $\det B=-3$. Calcule $\det(AB)$, $\det(A^{-1})$ e $\det(A^TB^2)$.`,
        r`Use as propriedades do produto, da inversa e da transposta.`,
        [
          r`$\det(AB)=2\cdot(-3)=-6$.`,
          r`$\det(A^{-1})=\frac12$.`,
          r`$\det(A^TB^2)=\det A\cdot(\det B)^2=2\cdot9=18$.`,
        ],
        r`$-6$, $\frac12$ e $18$`,
      ),
      ex(
        r`Uma matriz tem $\det=5$. Trocando duas linhas de lugar, qual o novo determinante?`,
        r`Troca de linhas troca o sinal.`,
        [r`$-5$.`],
        r`$-5$`,
      ),
      ex(
        r`Calcule $\det${m([1, 1, 1], [1, 2, 3], [1, 4, 9])}$.`,
        r`Escalone: subtraia a primeira linha das outras.`,
        [
          r`$L_2-L_1=(0,1,2)$, $L_3-L_1=(0,3,8)$.`,
          r`$L_3-3L_2=(0,0,2)$. Diagonal $1,1,2$.`,
        ],
        r`$2$`,
      ),
    ],
    [
      ex(
        r`Para quais $x$ vale $\det${m([1, 1, 1], [1, "x", 1], [1, 1, "x"])}=0$?`,
        r`Subtraia a primeira linha das outras.`,
        [
          r`$L_2-L_1=(0,x-1,0)$ e $L_3-L_1=(0,0,x-1)$.`,
          r`Triangular: $\det=(x-1)^2$.`,
        ],
        r`$x=1$`,
      ),
      ex(
        r`Calcule $\det${m([2, 3, 1, 0], [0, 1, 0, 2], [1, 0, 0, 1], [0, 2, 0, 1])}$.`,
        r`A terceira coluna tem um único número não nulo.`,
        [
          r`Laplace pela coluna 3: só sobra $a_{13}=1$, com sinal $(-1)^{1+3}=+$.`,
          r`Menor: apague linha 1 e coluna 3: $\det${m([0, 1, 2], [1, 0, 1], [0, 2, 1])}=0(0-2)-1(1-0)+2(2-0)=3$.`,
        ],
        r`$3$`,
      ),
      ex(
        r`Mostre que, se $A$ é $3\times3$ e **antissimétrica** ($A^T=-A$), então $\det A=0$.`,
        r`Compare $\det(A^T)$ com $\det(-A)$.`,
        [
          r`$\det A=\det(A^T)=\det(-A)=(-1)^3\det A=-\det A$.`,
          r`$\det A=-\det A\Rightarrow\det A=0$.`,
        ],
        r`$\det A=0$`,
      ),
      ex(
        r`Calcule $\det${m([1, 2, 3], [2, 5, 7], [3, 7, 11])}$ por escalonamento.`,
        r`Zere abaixo do primeiro pivô.`,
        [
          r`$L_2-2L_1=(0,1,1)$, $L_3-3L_1=(0,1,2)$, $L_3-L_2=(0,0,1)$.`,
          r`Diagonal $1\cdot1\cdot1$.`,
        ],
        r`$1$`,
      ),
      ex(
        r`Se $A^2=A$, quais valores $\det A$ pode ter?`,
        r`Tome o determinante dos dois lados.`,
        [r`$(\det A)^2=\det A\Rightarrow\det A(\det A-1)=0$.`],
        r`$0$ ou $1$`,
      ),
    ],
    [
      ex(
        r`Mostre que $\det${m(["a", "b", "b"], ["b", "a", "b"], ["b", "b", "a"])}=(a-b)^2(a+2b)$.`,
        r`Some todas as colunas na primeira: aparece o fator $a+2b$.`,
        [
          r`$C_1\leftarrow C_1+C_2+C_3$: a primeira coluna vira $(a+2b,\ a+2b,\ a+2b)$. Tire $a+2b$ para fora.`,
          r`Fica $(a+2b)\det${m([1, "b", "b"], [1, "a", "b"], [1, "b", "a"])}$. Faça $L_2-L_1$ e $L_3-L_1$: $(0,a-b,0)$ e $(0,0,a-b)$.`,
          r`Triangular: $(a+2b)(a-b)^2$.`,
        ],
        r`$(a-b)^2(a+2b)$`,
      ),
      ex(
        r`Mostre que $\det(A^{-1})=\dfrac{1}{\det A}$.`,
        r`Use $\det(AA^{-1})=\det I$.`,
        [r`$\det A\cdot\det(A^{-1})=\det I=1$.`],
        r`$\det(A^{-1})=1/\det A$`,
      ),
      ex(
        r`A **adjunta** satisfaz $\operatorname{adj}(A)=\det(A)\,A^{-1}$. Se $A$ é $3\times3$ com $\det A=2$, quanto vale $\det(\operatorname{adj}A)$?`,
        r`$\det(kM)=k^3\det M$ e $\det(A^{-1})=\frac12$.`,
        [r`$\det(2A^{-1})=2^3\cdot\frac12$.`],
        r`$4$`,
      ),
      ex(
        r`Mostre que, se $A^TA=I$ (matriz ortogonal), então $\det A=\pm1$.`,
        r`Determinante dos dois lados.`,
        [r`$\det(A^T)\det A=1\Rightarrow(\det A)^2=1$.`],
        r`$\det A=1$ ou $-1$`,
      ),
      ex(
        r`Para quais $x$ vale $\det${m(["x", 1, 1], [1, "x", 1], [1, 1, "x"])}=0$?`,
        r`É o caso $a=x$, $b=1$ do primeiro desafio.`,
        [r`$\det=(x-1)^2(x+2)$.`],
        r`$x=1$ ou $x=-2$`,
      ),
    ],
  ],
  moreTopics: [],
};

export const determinantesAplicacoes: Lesson = {
  slug: "determinantes-aplicacoes",
  title: "Determinantes: Aplicações",
  summary: "Inversibilidade, regra de Cramer, áreas, volumes e produto vetorial.",
  goals: [
    "Usar o determinante para decidir se uma matriz é inversível",
    "Resolver sistemas pela regra de Cramer",
    "Calcular áreas e volumes com determinantes",
    "Testar colinearidade e coplanaridade",
  ],
  sections: [
    {
      id: "inversibilidade",
      title: "Inversibilidade e a matriz adjunta",
      blocks: [
        {
          type: "text",
          text: r`A aplicação principal: $A$ é inversível $\iff\det A\ne0$. Isso também diz se as colunas são LI, se $Ax=0$ só tem a solução trivial e se $Ax=b$ tem solução única para todo $b$. É tudo a mesma pergunta.`,
        },
        {
          type: "formula",
          title: "Inversa pela adjunta",
          text: r`$$A^{-1}=\frac{1}{\det A}\operatorname{adj}(A),$$ em que $\operatorname{adj}(A)$ é a **transposta da matriz dos cofatores**. Para $2\times2$, isso dá exatamente a fórmula "troca a diagonal, troca o sinal de fora".`,
        },
      ],
    },
    {
      id: "cramer",
      title: "Regra de Cramer",
      blocks: [
        {
          type: "text",
          text: r`Para um sistema quadrado $Ax=b$ com $\det A\ne0$, cada incógnita é um quociente de determinantes. Seja $D=\det A$ e $D_i$ o determinante da matriz obtida trocando a **coluna $i$** de $A$ pelo vetor $b$.`,
        },
        {
          type: "formula",
          title: "Cramer",
          text: r`$$x_i=\frac{D_i}{D}.$$`,
        },
        {
          type: "example",
          statement: r`Resolva $\begin{cases}x+y=3\\x-y=1\end{cases}$ por Cramer.`,
          steps: [
            r`$D=\det${m([1, 1], [1, -1])}=-2$.`,
            r`$D_x=\det${m([3, 1], [1, -1])}=-4$ e $D_y=\det${m([1, 3], [1, 1])}=-2$.`,
            r`$x=\frac{-4}{-2}=2$ e $y=\frac{-2}{-2}=1$.`,
          ],
          answer: r`$(2,\ 1)$`,
        },
        {
          type: "text",
          text: r`Cramer é ótimo quando a prova pede **só uma** das incógnitas, ou quando o sistema tem um parâmetro. Para resolver tudo, escalonar costuma dar menos conta. Se $D=0$, Cramer não se aplica: o sistema é SI ou SPI.`,
        },
      ],
    },
    {
      id: "areas",
      title: "Áreas e volumes",
      blocks: [
        {
          type: "formula",
          title: "Paralelogramo e triângulo no plano",
          text: r`A área do paralelogramo gerado por $\vec u=(a,b)$ e $\vec v=(c,d)$ é $\left|\det${m(["a", "b"], ["c", "d"])}\right|$. O triângulo é a metade.`,
        },
        {
          type: "formula",
          title: "Paralelepípedo e tetraedro",
          text: r`O volume do paralelepípedo gerado por $\vec u,\vec v,\vec w\in\mathbb R^3$ é $|\det[\vec u\ \vec v\ \vec w]|$ (o **produto misto**). O tetraedro é $\frac16$ disso.`,
        },
        {
          type: "example",
          statement: r`Área do triângulo de vértices $A(1,1)$, $B(4,2)$ e $C(2,5)$.`,
          steps: [
            r`Vetores a partir de $A$: $\vec{AB}=(3,1)$ e $\vec{AC}=(1,4)$.`,
            r`$\det${m([3, 1], [1, 4])}=12-1=11$.`,
          ],
          answer: r`$\frac{11}{2}$`,
        },
        {
          type: "text",
          text: r`Determinante zero quer dizer área (ou volume) zero: os vetores estão "achatados". Três pontos são **colineares** quando o triângulo tem área zero; três vetores em $\mathbb R^3$ são **coplanares** quando o produto misto é zero.`,
        },
      ],
    },
    {
      id: "produto-vetorial",
      title: "Produto vetorial",
      blocks: [
        {
          type: "formula",
          title: "Produto vetorial como determinante",
          text: r`$$\vec u\times\vec v=\det${m(["\\vec i", "\\vec j", "\\vec k"], ["u_1", "u_2", "u_3"], ["v_1", "v_2", "v_3"])}=(u_2v_3-u_3v_2,\ u_3v_1-u_1v_3,\ u_1v_2-u_2v_1).$$`,
        },
        {
          type: "text",
          text: r`O resultado é perpendicular a $\vec u$ e a $\vec v$, e seu comprimento é a área do paralelogramo gerado por eles. Isso dá áreas de triângulos no espaço e vetores normais a planos.`,
        },
      ],
    },
  ],
  exercises: [
    [
      ex(
        r`$${m([2, 4], [1, 2])}$ é inversível?`,
        r`Calcule o determinante.`,
        [r`$4-4=0$.`],
        r`Não`,
      ),
      ex(
        r`Área do paralelogramo gerado por $(3,1)$ e $(1,2)$.`,
        r`Módulo do determinante.`,
        [r`$|3\cdot2-1\cdot1|=5$.`],
        r`$5$`,
      ),
      ex(
        r`Resolva $\begin{cases}x+y=3\\x-y=1\end{cases}$ por Cramer.`,
        r`$D$, $D_x$ e $D_y$.`,
        [r`$D=-2$, $D_x=-4$, $D_y=-2$.`],
        r`$x=2$, $y=1$`,
      ),
      ex(
        r`Área do triângulo de vértices $(0,0)$, $(4,0)$ e $(0,3)$ por determinante.`,
        r`Metade do módulo do determinante.`,
        [r`$\frac12\left|\det${m([4, 0], [0, 3])}\right|=\frac12\cdot12$.`],
        r`$6$`,
      ),
      ex(
        r`Volume do paralelepípedo gerado por $(1,0,0)$, $(0,2,0)$ e $(0,0,3)$.`,
        r`Determinante da matriz com esses vetores.`,
        [r`É diagonal: $1\cdot2\cdot3$.`],
        r`$6$`,
      ),
    ],
    [
      ex(
        r`Use a adjunta para inverter $${m([1, 2], [3, 4])}$.`,
        r`Para $2\times2$, a adjunta é $${m(["d", "-b"], ["-c", "a"])}$.`,
        [r`$\det=-2$; $\operatorname{adj}=${m([4, -2], [-3, 1])}$.`],
        r`$${m([-2, 1], ["\\frac32", "-\\frac12"])}$`,
      ),
      ex(
        r`Resolva por Cramer: $\begin{cases}x+y+z=6\\x-y=-1\\y-z=-1\end{cases}$. Calcule pelo menos $x$ por determinantes.`,
        r`$D$ e $D_x$ (troque a primeira coluna por $(6,-1,-1)$).`,
        [
          r`$D=\det${m([1, 1, 1], [1, -1, 0], [0, 1, -1])}=1(1-0)-1(-1-0)+1(1-0)=3$.`,
          r`$D_x=\det${m([6, 1, 1], [-1, -1, 0], [-1, 1, -1])}=6(1)-1(1)+1(-2)=3$, então $x=1$.`,
          r`Das equações: $y=x+1=2$, $z=y+1=3$.`,
        ],
        r`$(1,\ 2,\ 3)$`,
      ),
      ex(
        r`Os pontos $(1,2)$, $(2,4)$ e $(3,6)$ são colineares?`,
        r`Área do triângulo.`,
        [r`Vetores $(1,2)$ e $(2,4)$: $\det=4-4=0$.`],
        r`Sim (estão na reta $y=2x$)`,
      ),
      ex(
        r`Calcule $(1,2,3)\times(0,1,1)$.`,
        r`Use a fórmula componente a componente.`,
        [r`$(2\cdot1-3\cdot1,\ 3\cdot0-1\cdot1,\ 1\cdot1-2\cdot0)$.`],
        r`$(-1,\ -1,\ 1)$`,
      ),
      ex(
        r`Área do triângulo de vértices $A(1,1)$, $B(4,2)$ e $C(2,5)$.`,
        r`Use $\vec{AB}$ e $\vec{AC}$.`,
        [r`$\vec{AB}=(3,1)$, $\vec{AC}=(1,4)$; $\det=11$.`],
        r`$\frac{11}{2}$`,
      ),
    ],
    [
      ex(
        r`Volume do tetraedro de vértices $O$, $(1,0,0)$, $(0,2,0)$ e $(0,0,3)$.`,
        r`$\frac16$ do volume do paralelepípedo.`,
        [r`$\frac16\cdot6$.`],
        r`$1$`,
      ),
      ex(
        r`Os vetores $(1,2,3)$, $(2,3,4)$ e $(3,4,5)$ são coplanares?`,
        r`Produto misto.`,
        [r`$\det=1(15-16)-2(10-12)+3(8-9)=-1+4-3=0$.`],
        r`Sim`,
      ),
      ex(
        r`Para quais $k$ a matriz $${m([1, "k"], ["k", 4])}$ é inversível?`,
        r`$\det\ne0$.`,
        [r`$4-k^2\ne0$.`],
        r`$k\ne\pm2$`,
      ),
      ex(
        r`Área do paralelogramo gerado por $\vec u=(1,1,0)$ e $\vec v=(0,1,1)$.`,
        r`Comprimento do produto vetorial.`,
        [r`$\vec u\times\vec v=(1,-1,1)$, de comprimento $\sqrt3$.`],
        r`$\sqrt3$`,
      ),
      ex(
        r`Use Cramer para achar **só** $y$: $\begin{cases}2x+y-z=1\\x+y+z=6\\x-y+2z=5\end{cases}$.`,
        r`$y=D_y/D$.`,
        [
          r`$D=2(2+1)-1(2-1)+(-1)(-1-1)=7$.`,
          r`$D_y=\det${m([2, 1, -1], [1, 6, 1], [1, 5, 2])}=2(12-5)-1(2-1)+(-1)(5-6)=14$.`,
        ],
        r`$y=2$`,
      ),
    ],
    [
      ex(
        r`Encontre a equação da reta por $(1,2)$ e $(3,5)$ usando $\det${m(["x", "y", 1], [1, 2, 1], [3, 5, 1])}=0$.`,
        r`Expanda pela primeira linha.`,
        [r`$x(2-5)-y(1-3)+1(5-6)=-3x+2y-1=0$.`],
        r`$3x-2y+1=0$`,
      ),
      ex(
        r`Encontre a equação do plano por $(1,0,0)$, $(0,1,0)$ e $(0,0,1)$.`,
        r`Normal: produto vetorial de dois vetores do plano.`,
        [
          r`$(-1,1,0)\times(-1,0,1)=(1,1,1)$.`,
          r`$x+y+z=d$, e $(1,0,0)$ dá $d=1$.`,
        ],
        r`$x+y+z=1$`,
      ),
      ex(
        r`A matriz $${m([2, 1], [1, 3])}$ transforma o quadrado unitário em quê? Qual a área da imagem?`,
        r`A área é multiplicada por $|\det|$.`,
        [r`Vira o paralelogramo gerado por $(2,1)$ e $(1,3)$; $\det=5$.`],
        r`Área $5$`,
      ),
      ex(
        r`Explique por que a regra de Cramer não funciona quando $D=0$.`,
        r`O que aconteceria com $x_i=D_i/D$?`,
        [
          r`Haveria divisão por zero.`,
          r`E de fato $D=0$ quer dizer que $A$ não é inversível: o sistema ou não tem solução ou tem infinitas.`,
        ],
        r`Com $D=0$, o sistema não é SPD`,
      ),
      ex(
        r`Para quais $k$ o triângulo de vértices $(0,0)$, $(2,k)$ e $(k,2)$ tem área $2$?`,
        r`$\frac12|\det|=2$.`,
        [r`$\det${m([2, "k"], ["k", 2])}=4-k^2$; $|4-k^2|=4$.`, r`$k^2=0$ ou $k^2=8$.`],
        r`$k=0$ ou $k=\pm2\sqrt2$`,
      ),
    ],
  ],
  moreTopics: [],
};
