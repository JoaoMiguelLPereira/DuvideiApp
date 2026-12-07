import type { Exam, ExamQuestion } from "./types";

/**
 * Primeiras provas de Álgebra Linear da UFRJ: planos, espaço gerado, bases,
 * coordenadas, subespaços e sistemas lineares. Os enunciados são os das
 * provas; as resoluções são nossas. Ainda sem os PDFs oficiais.
 */
const r = String.raw;

const q = (
  label: string,
  statement: string,
  steps: string[],
  answer: string,
  extra: Partial<ExamQuestion> = {},
): ExamQuestion => ({ label, statement, steps, answer, ...extra });

const vf = ["Todas são falsas.", "Só I é verdadeira.", "Só II é verdadeira.", "Todas são verdadeiras."];

/** matriz 3x4 com ■ (número não nulo) onde vem "x" */
const sq = (rows: string[]) =>
  "$\\begin{bmatrix}" +
  rows.map((row) => row.split(" ").map((c) => (c === "x" ? "\\blacksquare" : c)).join("&")).join("\\\\") +
  "\\end{bmatrix}$";

export const al_p1_2026_2: Exam = {
  slug: "p1-2026-2",
  title: "P1",
  semester: "2026.2",
  details: "Álgebra Linear, Primeira Prova",
  questions: [
    q(
      "Questão 1",
      r`Uma equação paramétrica do plano $\{(x,y,z)\in\mathbb R^3;\ -2x+5y+z=-5\}$ é:`,
      [
        r`Uma paramétrica serve se o ponto está no plano e os dois vetores diretores são paralelos a ele, isto é, satisfazem $-2a+5b+c=0$ (e não são paralelos entre si).`,
        r`Pontos: $(1,-1,2)$ dá $-2-5+2=-5$ ✓; $(-1,1,-12)$ dá $2+5-12=-5$ ✓; $(1,-1,5)$ dá $-2-5+5=-2$ ✗. Isso elimina (E) e (F).`,
        r`Diretores: $(3,0,6)$ dá $-6+0+6=0$ ✓ e $(0,-2,10)$ dá $0-10+10=0$ ✓. Já $(2,0,7)$ dá $3$, $(0,0,9)$ dá $9$ e $(0,-3,19)$ dá $4$: nenhum é paralelo ao plano.`,
        r`Só a (A) tem ponto no plano e os dois diretores paralelos a ele (e $(3,0,6)$, $(0,-2,10)$ não são múltiplos).`,
      ],
      r`(A) $\vec x=(1,-1,2)+t(3,0,6)+s(0,-2,10)$`,
      {
        options: [
          r`$\vec x=(1,-1,2)+t(3,0,6)+s(0,-2,10)$`,
          r`$\vec x=(1,-1,2)+t(2,0,7)+s(0,-2,18)$`,
          r`$\vec x=(-1,1,-12)+t(2,0,7)+s(0,-2,18)$`,
          r`$\vec x=(-1,1,-12)+t(0,0,9)+s(0,-3,19)$`,
          r`$\vec x=(1,-1,5)+t(0,0,9)+s(0,-3,19)$`,
          r`$\vec x=(1,-1,5)+t(3,0,6)+s(0,-2,10)$`,
        ],
      },
    ),
    q(
      "Questão 2",
      r`Se $(3,-4,k)$ pertence ao plano $(3,-1,-9)+\operatorname{span}\{(1,4,-2),(1,3,2)\}$, $k$ vale:`,
      [
        r`O ponto está no plano se $(3,-4,k)-(3,-1,-9)=(0,-3,k+9)$ é combinação $a(1,4,-2)+b(1,3,2)$.`,
        r`Das duas primeiras coordenadas: $a+b=0$ e $4a+3b=-3$. Então $b=-a$ e $a=-3$, $b=3$.`,
        r`Terceira coordenada: $-2a+2b=6+6=12=k+9$, logo $k=3$.`,
      ],
      r`(C) $k=3$`,
      { options: ["$1$", "$2$", "$3$", "$4$", "$5$", "$6$"] },
    ),
    q(
      "Questão 3",
      r`Considere as afirmativas abaixo:

I. $\{(1,0),(1,1),(1,-1)\}$ não é gerador de $\mathbb R^2$.

II. $\{(1,2,3),(4,5,6),(7,8,9)\}$ é base de $\mathbb R^3$.`,
      [
        r`I: $(1,0)$ e $(1,1)$ já são LI e geram $\mathbb R^2$; acrescentar um vetor não tira isso. O conjunto gera $\mathbb R^2$, então I é falsa.`,
        r`II: $(7,8,9)-(4,5,6)=(3,3,3)=(4,5,6)-(1,2,3)$, ou seja, $(1,2,3)-2(4,5,6)+(7,8,9)=\vec0$. Os vetores são LD e não formam base: II é falsa.`,
      ],
      r`(A) Todas são falsas.`,
      { options: vf },
    ),
    q(
      "Questão 4",
      r`Seja $\beta=\left\{\vec v_1+\vec v_2,\ \vec v_1-\vec v_3,\ 2\vec v_2+\vec v_3\right\}$ uma base do $\mathbb R^3$. A $2^{\text{a}}$ coordenada de $\vec v_1+\vec v_2+\vec v_3$ com relação a $\beta$ é:`,
      [
        r`Procuramos $a,b,c$ com $a(\vec v_1+\vec v_2)+b(\vec v_1-\vec v_3)+c(2\vec v_2+\vec v_3)=\vec v_1+\vec v_2+\vec v_3$.`,
        r`Agrupando: $(a+b)\vec v_1+(a+2c)\vec v_2+(c-b)\vec v_3$. Como $\beta$ é base, $\vec v_1,\vec v_2,\vec v_3$ são LI e dá para igualar os coeficientes: $a+b=1$, $a+2c=1$, $c-b=1$.`,
        r`Da primeira e da segunda: $b=2c$. Na terceira: $c-2c=1$, então $c=-1$, $b=-2$ e $a=3$.`,
        r`Coordenadas $(3,-2,-1)$: a segunda é $-2$.`,
      ],
      r`(D) $-2$`,
      { options: ["$-5$", "$-4$", "$-3$", "$-2$", "$-1$", "$0$"] },
    ),
    q(
      "Questão 5",
      r`Seja $p(x)=10-17x+31x^2$ e $\beta=\{2-4x+4x^2,\ 1+x+11x^2,\ -2+7x+3x^2\}$. Denotando por $[p]_\beta=(a,b,c)$ as coordenadas de $p$ com relação à base $\beta$, calcule o valor de $c$.`,
      [
        r`Igualando os coeficientes de $1$, $x$ e $x^2$: $2a+b-2c=10$, $-4a+b+7c=-17$, $4a+11b+3c=31$.`,
        r`Segunda menos primeira: $-6a+9c=-27$, ou $-2a+3c=-9$. Terceira menos $11\times$ primeira: $-18a+25c=-79$.`,
        r`Da primeira dessas, $a=\dfrac{3c+9}{2}$. Substituindo: $-9(3c+9)+25c=-79\Rightarrow-2c=2\Rightarrow c=-1$.`,
        r`Então $a=3$ e $b=10-6-2=2$. Conferindo em $x^2$: $12+22-3=31$ ✓.`,
      ],
      r`(C) $c=-1$`,
      { options: ["$-3$", "$-2$", "$-1$", "$1$", "$2$", "$3$"] },
    ),
    q(
      "Questão 6",
      r`Seja $C$ o conjunto dos vetores de $\mathbb R^8$ tais que a soma de suas duas primeiras entradas é zero. A dimensão de $C$ é:`,
      [
        r`$C$ é o conjunto-solução de uma única equação homogênea não nula, $x_1+x_2=0$, em $\mathbb R^8$.`,
        r`Uma equação, um pivô: sobram $8-1=7$ variáveis livres ($x_2,\dots,x_8$). Logo $\dim C=7$.`,
      ],
      r`(D) $7$`,
      { options: ["$4$", "$5$", "$6$", "$7$", "$8$", "$9$"] },
    ),
    q(
      "Questão 7",
      r`Considere as afirmativas abaixo:

I. $\{(x,y,z,w)\in\mathbb R^4\mid y=0\}$ não é subespaço vetorial.

II. $\{(x,y,z,w)\in\mathbb R^4\mid x=z\}$ é subesp. vet. de dimensão $3$.`,
      [
        r`I: $y=0$ é uma equação homogênea; seu conjunto-solução contém o zero e é fechado para soma e múltiplos. É subespaço, então I é falsa.`,
        r`II: $x-z=0$ também é homogênea, logo é subespaço. Com uma equação em $\mathbb R^4$, a dimensão é $4-1=3$; uma base é $\{(1,0,1,0),(0,1,0,0),(0,0,0,1)\}$. II é verdadeira.`,
      ],
      r`(C) Só II é verdadeira.`,
      { options: vf },
    ),
    q(
      "Questão 8",
      r`Qual é a dimensão do subespaço $H$ de $\mathbb R^4$ definido por
$$H=\operatorname{span}\left\{\begin{bmatrix}1\\1\\1\\0\end{bmatrix},\begin{bmatrix}-7\\-5\\5\\0\end{bmatrix},\begin{bmatrix}-1\\0\\5\\0\end{bmatrix},\begin{bmatrix}-3\\-2\\3\\0\end{bmatrix},\begin{bmatrix}4\\4\\4\\0\end{bmatrix}\right\}?$$`,
      [
        r`O último é $4\times$ o primeiro, então pode sair. Chame $\vec u=(1,1,1,0)$ e $\vec w=(-1,0,5,0)$, que não são múltiplos: dimensão pelo menos 2.`,
        r`$a\vec u+b\vec w=(a-b,\ a,\ a+5b,\ 0)$. Para $(-7,-5,5,0)$: $a=-5$, $b=2$, e $a+5b=5$ ✓. Para $(-3,-2,3,0)$: $a=-2$, $b=1$, e $a+5b=3$ ✓.`,
        r`Todos estão em $\operatorname{span}\{\vec u,\vec w\}$, então $\dim H=2$.`,
      ],
      r`(C) $2$`,
      { options: ["$0$", "$1$", "$2$", "$3$", "$4$", "$5$"] },
    ),
    q(
      "Questão 9",
      r`$A\in\mathbb R^{2\times2}$ e $\vec b\in\mathbb R^2$, $\vec b\neq\vec0$, são tais que $(1,1)$ e $(6,8)$ são soluções do sistema $A\vec x=\vec b$. Qual dos seguintes vetores é uma solução do sistema **homogêneo** associado, $A\vec x=\vec0$?`,
      [
        r`A diferença de duas soluções de $A\vec x=\vec b$ resolve o homogêneo: $A\big((6,8)-(1,1)\big)=\vec b-\vec b=\vec0$. Então $(5,7)$ é solução de $A\vec x=\vec0$.`,
        r`Qualquer múltiplo também é: $2(5,7)=(10,14)$.`,
        r`As outras não são múltiplas de $(5,7)$ (a segunda coordenada é 14, então só serviria $(10,14)$). Como $\vec b\neq\vec0$, $A\neq0$ e o núcleo é só a reta de $(5,7)$.`,
      ],
      r`(A) $(10,14)$`,
      { options: ["$(10,14)$", "$(11,14)$", "$(12,14)$", "$(13,14)$", "$(14,14)$", "$(15,14)$"] },
    ),
    q(
      "Questão 10",
      r`Considere as afirmativas abaixo:

I. Se o vetor lado-direito de um sistema linear é CL das colunas da sua matriz de coeficientes, então o sistema admite solução(ões).

II. Se um sistema admite solução então o conjunto de todas as colunas da matriz aumentada do sistema é LI.`,
      [
        r`I: $A\vec x=\vec b$ é exatamente escrever $\vec b=x_1\vec a_1+\dots+x_n\vec a_n$. Se $\vec b$ é CL das colunas, os pesos dessa CL são uma solução. Verdadeira.`,
        r`II: é o contrário. Se o sistema tem solução, $\vec b$ é CL das colunas de $A$, e então as colunas da aumentada $[A\mid\vec b]$ são LD. Falsa.`,
      ],
      r`(B) Só I é verdadeira.`,
      { options: vf },
    ),
    q(
      "Questão 11",
      r`Assinale o subespaço que, para um valor apropriado de $*$, é o conjunto-solução de
$$\begin{bmatrix}1&0&5&0&0\\0&1&-7&0&0\\0&0&0&1&0\end{bmatrix}.$$`,
      [
        r`É a matriz aumentada (já escalonada) de um sistema em $x_1,x_2,x_3,x_4$ com lado direito zero: $x_1+5x_3=0$, $x_2-7x_3=0$, $x_4=0$.`,
        r`A variável livre é $x_3=t$: $x_1=-5t$, $x_2=7t$, $x_4=0$.`,
        r`Solução: $t(-5,7,1,0)$, ou seja, $\operatorname{span}\{(-5,7,*,0)\}$ com $*=1$.`,
      ],
      r`(A) $\operatorname{span}\{(-5,7,*,0)\}$, com $*=1$`,
      {
        options: [
          r`$\operatorname{span}\{(-5,7,*,0)\}$`,
          r`$\operatorname{span}\{(5,7,*,0)\}$`,
          r`$\operatorname{span}\{(-7,5,*,0)\}$`,
          r`$\operatorname{span}\{(7,5,*,0)\}$`,
          r`$\operatorname{span}\{(7,0,*,5)\}$`,
          r`$\operatorname{span}\{(0,5,*,7)\}$`,
        ],
      },
    ),
    q(
      "Questão 12",
      r`Cada $\blacksquare$ representa, nos sistemas abaixo, um número diferente de zero. (Diferentes $\blacksquare$'s podem assumir valores distintos!) Assinale o sistema que **pode não ter** solução.`,
      [
        r`Cada matriz é a aumentada de um sistema $3\times3$; a última coluna é o lado direito.`,
        r`(C), (D) e (F) têm lado direito todo zero: são homogêneos e sempre têm a solução nula.`,
        r`(B) e (E): o determinante dos coeficientes, expandindo pela linha do meio, é um produto de três ■ (com sinal), sempre $\neq0$. Solução única sempre.`,
        r`(A): coeficientes com linhas $(a,b,c)$, $(d,0,0)$, $(0,e,f)$. O determinante é $d(ce-bf)$, que zera quando $ce=bf$. Exemplo com tudo igual a 1: a linha 1 é a soma das linhas 2 e 3, mas o lado direito dá $1\neq1+1$. Sistema impossível.`,
      ],
      r`(A)`,
      {
        options: [
          sq(["x x x x", "x 0 0 x", "0 x x x"]),
          sq(["0 0 x x", "0 x 0 x", "x x 0 x"]),
          sq(["x 0 x 0", "x x 0 0", "0 x x 0"]),
          sq(["x 0 x 0", "0 x 0 0", "0 x x 0"]),
          sq(["0 x x x", "0 x 0 x", "x x 0 x"]),
          sq(["x 0 x 0", "x x x 0", "x x 0 0"]),
        ],
      },
    ),
    q(
      "Questão 13",
      r`Se $(x,y,z)$ é solução do sistema abaixo, então $x$ é:
$$\left[\begin{array}{ccc|c}1&1&1&6\\2&3&4&18\\0&-2&-3&-10\end{array}\right]$$`,
      [
        r`$L_2\leftarrow L_2-2L_1$: $y+2z=6$.`,
        r`$L_3\leftarrow L_3+2L_2$: $-2y-3z+2y+4z=-10+12$, ou seja, $z=2$.`,
        r`Voltando: $y=6-4=2$ e $x=6-2-2=2$.`,
      ],
      r`(F) $x=2$`,
      { options: ["$-3$", "$-2$", "$-1$", "$0$", "$1$", "$2$"] },
    ),
    q(
      "Questão 14",
      r`Seja $p(x)$ o polinômio de grau $2$ que passa pelos pontos $(0,4)$, $(1,3)$ e $(2,-2)$. Então $p(-1)$ vale:`,
      [
        r`$p(x)=ax^2+bx+c$. De $p(0)=4$: $c=4$.`,
        r`$p(1)=a+b+4=3\Rightarrow a+b=-1$. $p(2)=4a+2b+4=-2\Rightarrow2a+b=-3$.`,
        r`Subtraindo: $a=-2$, $b=1$. Então $p(x)=-2x^2+x+4$ e $p(-1)=-2-1+4=1$.`,
      ],
      r`(B) $1$`,
      { options: ["$0$", "$1$", "$2$", "$3$", "$4$", "$5$"] },
    ),
  ],
};

export const al_p1_2026_1: Exam = {
  slug: "p1-2026-1",
  title: "P1",
  semester: "2026.1",
  details: "Álgebra Linear, Primeira Prova",
  questions: [
    q(
      "Questão 1",
      r`Uma equação paramétrica do plano $\{(x,y,z)\in\mathbb R^3;\ 7x+3y+z=-2\}$ é:`,
      [
        r`Serve a paramétrica cujo ponto está no plano e cujos dois diretores são paralelos a ele: $7a+3b+c=0$.`,
        r`Pontos: $(1,-1,-6)$ dá $7-3-6=-2$ ✓ e $(-1,1,2)$ dá $-7+3+2=-2$ ✓. Os dois servem; quem decide são os diretores.`,
        r`$(2,0,-14)$: $14-14=0$ ✓. $(0,-4,12)$: $-12+12=0$ ✓. Já $(4,0,-16)$ dá $12$, $(0,1,-7)$ dá $-4$, $(3,0,-15)$ dá $6$ e $(0,0,-6)$ dá $-6$: não são paralelos ao plano.`,
        r`Só a (A) tem os dois diretores no plano (e eles não são múltiplos um do outro).`,
      ],
      r`(A) $\vec x=(1,-1,-6)+t(2,0,-14)+s(0,-4,12)$`,
      {
        options: [
          r`$\vec x=(1,-1,-6)+t(2,0,-14)+s(0,-4,12)$`,
          r`$\vec x=(1,-1,-6)+t(4,0,-16)+s(0,1,-7)$`,
          r`$\vec x=(-1,1,2)+t(4,0,-16)+s(0,1,-7)$`,
          r`$\vec x=(-1,1,2)+t(3,0,-15)+s(0,0,-6)$`,
        ],
      },
    ),
    q(
      "Questão 2",
      r`Sejam $\vec v=(1,3)$ e $\beta=\{(1,1),(2,3)\}$. Assinale a primeira entrada de $[\vec v]_\beta$, as coordenadas do vetor $\vec v$ com relação à base $\beta$.`,
      [
        r`Procuramos $a,b$ com $a(1,1)+b(2,3)=(1,3)$: $a+2b=1$ e $a+3b=3$.`,
        r`Subtraindo: $b=2$, e então $a=1-4=-3$. Conferindo: $-3(1,1)+2(2,3)=(1,3)$ ✓.`,
      ],
      r`(C) $-3$`,
      { options: ["$-5$", "$-4$", "$-3$", "$-2$", "$-1$", "$0$"] },
    ),
    q(
      "Questão 3",
      r`Calcule a dimensão de
$$\operatorname{span}\left\{\begin{bmatrix}1\\1\\1\\1\end{bmatrix},\begin{bmatrix}1\\-1\\0\\3\end{bmatrix},\begin{bmatrix}-1\\-1\\-1\\-1\end{bmatrix},\begin{bmatrix}-2\\-4\\-3\\0\end{bmatrix},\begin{bmatrix}0\\4\\2\\-4\end{bmatrix}\right\}$$`,
      [
        r`O terceiro é $-1\times$ o primeiro. Chame $\vec u=(1,1,1,1)$ e $\vec w=(1,-1,0,3)$, que não são múltiplos: dimensão pelo menos 2.`,
        r`$a\vec u+b\vec w=(a+b,\ a-b,\ a,\ a+3b)$. Para $(-2,-4,-3,0)$: $a=-3$, $b=1$, e confere ($a+3b=0$ ✓). Para $(0,4,2,-4)$: $a=2$, $b=-2$, e confere ($a+3b=-4$ ✓).`,
        r`Tudo cabe em $\operatorname{span}\{\vec u,\vec w\}$: dimensão $2$.`,
      ],
      r`(C) $2$`,
      { options: ["$0$", "$1$", "$2$", "$3$", "$4$", "$5$"] },
    ),
    q(
      "Questão 4",
      r`Considere as afirmativas abaixo:

I. A união de dois conjuntos LDs é LD.

II. Todo subconjunto de um conjunto LD é LD.`,
      [
        r`I: a união contém um conjunto LD, então a mesma combinação não trivial que dava $\vec0$ continua lá (os outros vetores com peso zero). Verdadeira.`,
        r`II: falsa. $\{(1,0),(2,0)\}$ é LD, mas o subconjunto $\{(1,0)\}$ é LI. O que vale é o contrário: subconjunto de LI é LI.`,
      ],
      r`(B) Só I é verdadeira.`,
      { options: vf },
    ),
    q(
      "Questão 5",
      r`Se $(x,y,z)$ é solução do sistema abaixo, então $x$ é:
$$\left[\begin{array}{ccc|c}1&1&1&-1\\-2&-1&-1&-1\\0&-1&0&1\end{array}\right]$$`,
      [
        r`Da terceira linha: $-y=1$, então $y=-1$.`,
        r`Somando as duas primeiras, $y$ e $z$ somem: $-x=-2$, logo $x=2$.`,
        r`Da primeira: $z=-1-2+1=-2$. Conferindo a segunda: $-4+1+2=-1$ ✓.`,
      ],
      r`(B) $x=2$`,
      { options: ["$1$", "$2$", "$3$", "$4$", "$5$", "$6$"] },
    ),
    q(
      "Questão 6",
      r`Considere as retas em $\mathbb R^2$:
$$\begin{bmatrix}6\\-12\end{bmatrix}+\operatorname{span}\left\{\begin{bmatrix}1\\2\end{bmatrix}\right\}\qquad\begin{bmatrix}11\\-14\end{bmatrix}+\operatorname{span}\left\{\begin{bmatrix}4\\-4\end{bmatrix}\right\}$$
Calcule o ponto $(x,y)$ em que estas duas retas se interceptam. O valor da entrada $x$ é:`,
      [
        r`Igualando: $(6+t,\ -12+2t)=(11+4s,\ -14-4s)$.`,
        r`$6+t=11+4s$ e $-12+2t=-14-4s$. Somando as duas: $-6+3t=-3$, então $t=1$ (e $s=-1$).`,
        r`Ponto: $(6+1,\ -12+2)=(7,-10)$. Pela outra reta: $(11-4,\ -14+4)=(7,-10)$ ✓.`,
      ],
      r`(D) $x=7$`,
      { options: ["$4$", "$5$", "$6$", "$7$", "$8$", "$9$"] },
    ),
    q(
      "Questão 7",
      r`Um sistema linear tem $m$ equações em $n$ variáveis. Considere as afirmativas abaixo:

I. Se $m>n$, o sistema não tem solução.

II. O sistema pode não ter solução, mesmo quando $m<n$.`,
      [
        r`I: falsa. Um sistema homogêneo sempre tem a solução nula, com quantas equações for. Ex.: $x=0$, $2x=0$, $3x=0$.`,
        r`II: verdadeira. $x+y+z=0$ e $x+y+z=1$ têm $m=2<n=3$ e são incompatíveis.`,
      ],
      r`(C) Só II é verdadeira.`,
      { options: vf },
    ),
    q(
      "Questão 8",
      r`$A\in\mathbb R^{2\times2}$ e $\vec b\in\mathbb R^2$, $\vec b\neq\vec0$, são tais que $(1,1)$ e $(7,8)$ são soluções do sistema $A\vec x=\vec b$. Qual dos seguintes vetores é uma solução do sistema homogêneo associado, $A\vec x=\vec0$?`,
      [
        r`A diferença de duas soluções resolve o homogêneo: $A\big((7,8)-(1,1)\big)=\vec b-\vec b=\vec0$. Então $(6,7)$ resolve $A\vec x=\vec0$.`,
        r`Múltiplos também: $2(6,7)=(12,14)$. As outras alternativas não são múltiplas de $(6,7)$.`,
      ],
      r`(D) $(12,14)$`,
      { options: ["$(9,14)$", "$(10,14)$", "$(11,14)$", "$(12,14)$", "$(13,14)$", "$(14,14)$"] },
    ),
    q(
      "Questão 9",
      r`Assinale o subespaço que, para um valor apropriado de $*$, é o conjunto-solução de
$$\left[\begin{array}{cccc|c}1&0&-2&0&0\\0&1&7&0&0\\0&0&0&1&0\end{array}\right]$$`,
      [
        r`Sistema em $x_1,\dots,x_4$, homogêneo: $x_1-2x_3=0$, $x_2+7x_3=0$, $x_4=0$.`,
        r`Com $x_3=t$ livre: $x_1=2t$, $x_2=-7t$, $x_4=0$.`,
        r`Solução: $t(2,-7,1,0)$, isto é, $\operatorname{span}\{(2,-7,*,0)\}$ com $*=1$.`,
      ],
      r`(A) $\operatorname{span}\{(2,-7,*,0)\}$, com $*=1$`,
      {
        options: [
          r`$\operatorname{span}\{(2,-7,*,0)\}$`,
          r`$\operatorname{span}\{(2,7,*,0)\}$`,
          r`$\operatorname{span}\{(7,-2,*,0)\}$`,
          r`$\operatorname{span}\{(7,2,*,0)\}$`,
          r`$\operatorname{span}\{(7,0,*,2)\}$`,
          r`$\operatorname{span}\{(0,2,*,7)\}$`,
        ],
      },
    ),
    q(
      "Questão 10",
      r`Escalonando a matriz ampliada do sistema $A\vec x=\vec b$, obtemos a matriz abaixo:
$$[A\mid\vec b]\sim\left[\begin{array}{ccccccc|c}-1&3&0&-1&3&0&-3&-1\\0&-2&3&0&0&-3&-1&-2\\0&0&0&3&0&-1&-3&0\\0&0&0&0&0&-1&3&1\\0&0&0&0&0&0&2&-2\end{array}\right]$$
A dimensão do conjunto-solução do sistema é:`,
      [
        r`São 7 variáveis. Pivôs nas colunas 1, 2, 4, 6 e 7: cinco pivôs, todos na parte dos coeficientes.`,
        r`Não há linha do tipo $[0\ \cdots\ 0\mid c\neq0]$, então o sistema tem solução.`,
        r`Variáveis livres: $x_3$ e $x_5$, ou seja, $7-5=2$. O conjunto-solução é um plano (transladado) e tem dimensão 2.`,
      ],
      r`(A) $2$`,
      { options: ["$2$", "$3$", "$4$", "$5$", "$6$", "$7$"] },
    ),
    q(
      "Questão 11",
      r`Determine o polinômio $p(x)=ax^2+bx+c$ que passa pelos pontos $(0,4)$, $(1,6)$ e $(2,4)$. Assinale o valor de $a$.`,
      [
        r`$p(0)=c=4$.`,
        r`$p(1)=a+b+4=6\Rightarrow a+b=2$. $p(2)=4a+2b+4=4\Rightarrow2a+b=0$.`,
        r`Subtraindo: $a=-2$, e $b=4$. Então $p(x)=-2x^2+4x+4$.`,
      ],
      r`(B) $a=-2$`,
      { options: ["$-3$", "$-2$", "$-1$", "$0$", "$1$", "$2$"] },
    ),
    q(
      "Questão 12",
      r`Considere as afirmativas abaixo:

I. Se o conjunto das colunas da matriz de coeficientes de um sistema linear é LD, então o sistema não tem solução única.

II. Se o conjunto de todas as colunas da matriz aumentada de um sistema linear é LI, então o sistema não admite solução.`,
      [
        r`I: colunas LD dão um $\vec u\neq\vec0$ com $A\vec u=\vec0$. Se o sistema tem uma solução $\vec x_0$, então $\vec x_0+t\vec u$ também é: infinitas. Se não tem, também não tem solução única. Verdadeira.`,
        r`II: se o sistema tivesse solução, $\vec b$ seria CL das colunas de $A$ e as colunas da aumentada seriam LD. Como são LI, não há solução. Verdadeira.`,
      ],
      r`(D) Todas são verdadeiras.`,
      { options: vf },
    ),
    q(
      "Questão 13",
      r`Considere as afirmativas abaixo:

I. O conjunto dos vetores com as três últimas entradas iguais a zero é um subespaço vetorial do $\mathbb R^6$.

II. O conjunto dos vetores com a soma das duas primeiras entradas igual a última é um subespaço vetorial do $\mathbb R^6$.`,
      [
        r`I: é a solução de $x_4=0$, $x_5=0$, $x_6=0$, equações homogêneas. Subespaço (de dimensão 3). Verdadeira.`,
        r`II: é a solução de $x_1+x_2-x_6=0$, também homogênea. Subespaço (de dimensão 5). Verdadeira.`,
      ],
      r`(D) Todas são verdadeiras.`,
      { options: vf },
    ),
    q(
      "Questão 14",
      r`Seja $C$ o conjunto dos vetores de $\mathbb R^7$ com as 3 últimas entradas idênticas. A dimensão de $C$ é:`,
      [
        r`"As 3 últimas iguais" são duas equações homogêneas independentes: $x_5=x_6$ e $x_6=x_7$.`,
        r`Dimensão: $7-2=5$. Variáveis livres: $x_1,x_2,x_3,x_4$ e o valor comum $x_5=x_6=x_7$.`,
      ],
      r`(D) $5$`,
      { options: ["$2$", "$3$", "$4$", "$5$", "$6$", "$7$"] },
    ),
    q(
      "Questão 15",
      r`O conjunto-solução de um sistema de $m$ equações em $11$ incógnitas é uma reta em $\mathbb R^{11}$. Um possível valor de $m$ é:`,
      [
        r`Uma reta tem dimensão 1, então sobra só 1 variável livre: o posto da matriz é $11-1=10$.`,
        r`O posto não passa do número de equações, então $m\ge10$. Entre as alternativas, só $m=12$ serve (duas equações seriam redundantes).`,
      ],
      r`(F) $12$`,
      { options: ["$1$", "$3$", "$6$", "$7$", "$8$", "$12$"] },
    ),
  ],
};
