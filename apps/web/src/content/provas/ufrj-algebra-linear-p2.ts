import type { Exam, ExamQuestion } from "./types";

/**
 * Segundas provas de Álgebra Linear da UFRJ: transformações lineares, núcleo e
 * imagem, inversa, ortogonalidade, projeção e mínimos quadrados. Os enunciados
 * são os das provas; as resoluções são nossas. Ainda sem os PDFs oficiais.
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

export const al_p2_2026_2: Exam = {
  slug: "p2-2026-2",
  title: "P2",
  semester: "2026.2",
  details: "Álgebra Linear, Segunda Prova",
  questions: [
    q(
      "Questão 1",
      r`Considere uma base ortogonal de $\mathbb R^4$ $\beta=\{v_1,v_2,v_3,v_4\}$, com $v_4=(1,0,-2,1)$, e o vetor $v=(11,2,0,1)$. Calcule a $4^{\text{a}}$ coordenada de $v$ em relação à base $\beta$.`,
      [
        r`Numa base ortogonal, cada coordenada sai sozinha: a $i$-ésima é $c_i=\dfrac{v\cdot v_i}{v_i\cdot v_i}$. Não é preciso conhecer $v_1,v_2,v_3$.`,
        r`$v\cdot v_4=11+0+0+1=12$ e $v_4\cdot v_4=1+0+4+1=6$.`,
        r`$c_4=\dfrac{12}{6}=2$.`,
      ],
      r`(E) $2$`,
      { options: ["$-3$", "$-2$", "$-1$", "$1$", "$2$", "$3$"] },
    ),
    q(
      "Questão 2",
      r`Calcule a entrada $a_{12}$ da matriz $A$ tal que $\text{Núcleo}(A)=\operatorname{span}\left\{\begin{bmatrix}1\\3\end{bmatrix}\right\}$ e $A\begin{bmatrix}-3\\-8\end{bmatrix}=\begin{bmatrix}2\\2\end{bmatrix}$.`,
      [
        r`$A$ é $2\times2$. Olhando só a primeira linha $(a_{11},a_{12})$:`,
        r`Núcleo: $A(1,3)=\vec0$ dá $a_{11}+3a_{12}=0$, ou seja, $a_{11}=-3a_{12}$.`,
        r`Segunda condição: $-3a_{11}-8a_{12}=2$. Substituindo: $9a_{12}-8a_{12}=2$, então $a_{12}=2$ (e $a_{11}=-6$).`,
        r`A segunda linha sai igual, então $A=\begin{bmatrix}-6&2\\-6&2\end{bmatrix}$. Conferindo: $A(1,3)=(0,0)$ ✓ e $A(-3,-8)=(18-16,\ 18-16)=(2,2)$ ✓.`,
      ],
      r`(F) $a_{12}=2$`,
      { options: ["$-3$", "$-2$", "$-1$", "$0$", "$1$", "$2$"] },
    ),
    q(
      "Questão 3",
      r`Seja $T:\mathbb R^7\to\mathbb R^8$ uma transformação linear cuja dimensão do núcleo é 4. A dimensão do complemento ortogonal à imagem de $T$ é:`,
      [
        r`Teorema do núcleo e da imagem: $\dim\text{Im}\,T=7-\dim\text{Nuc}\,T=7-4=3$.`,
        r`A imagem é um subespaço de $\mathbb R^8$, então $\dim(\text{Im}\,T)^\perp=8-3=5$.`,
      ],
      r`(E) $5$`,
      { options: ["$1$", "$2$", "$3$", "$4$", "$5$", "$6$"] },
    ),
    q(
      "Questão 4",
      r`Considere as afirmativas abaixo:

I. Existe em $\mathbb R^3$ um conjunto ortonormal com 5 vetores.

II. Se $x$ é solução no sentido dos mínimos quadrados de $Ax=b$, então $b-Ax$ pertence ao núcleo de $A^T$.`,
      [
        r`I: conjunto ortonormal é LI, e em $\mathbb R^3$ cabem no máximo 3 vetores LI. Falsa.`,
        r`II: a solução de mínimos quadrados satisfaz as equações normais $A^TAx=A^Tb$, isto é, $A^T(b-Ax)=\vec0$. Então $b-Ax\in\text{Nuc}(A^T)$: o resíduo é ortogonal às colunas de $A$. Verdadeira.`,
      ],
      r`(C) Só II é verdadeira.`,
      { options: vf },
    ),
    q(
      "Questão 5",
      r`Seja $\{x_1,\dots,x_n\}$ uma base de $\mathbb R^n$ e seja $\{b_1,\dots,b_n\}\subset\mathbb R^m$ qualquer. Defina as matrizes $X$ e $B$ cujas colunas são, respectivamente, os vetores $x_i$ e $b_i$. A matriz $A$ tal que $Ax_i=b_i$, para $i=1,\dots,n$, é:`,
      [
        r`As $n$ condições juntas, coluna por coluna, são $AX=B$.`,
        r`Como as colunas de $X$ formam uma base, $X$ é quadrada e inversível. Multiplicando à direita por $X^{-1}$: $A=BX^{-1}$.`,
        r`$B$ é $m\times n$ e pode nem ser quadrada, então as alternativas com $B^{-1}$ não fazem sentido em geral; $X^{-1}B$ nem tem tamanhos compatíveis quando $m\neq n$.`,
      ],
      r`(C) $A=BX^{-1}$`,
      { options: ["$A=BX$", "$A=B^{-1}X^{-1}$", "$A=BX^{-1}$", "$A=X^{-1}B^{-1}$", "$A=XB$", "$A=X^{-1}B$"] },
    ),
    q(
      "Questão 6",
      r`Considere $B=\begin{bmatrix}1&-1&-1\\2&-3&-4\\1&-2&-4\end{bmatrix}^{-1}$. O valor de $b_{21}$ é:`,
      [
        r`Chame a matriz de $M$. Pela adjunta, $(M^{-1})_{21}=\dfrac{C_{12}}{\det M}$: a entrada $(2,1)$ da inversa usa o cofator da posição $(1,2)$ (a adjunta é a transposta dos cofatores).`,
        r`$\det M=1\cdot(12-8)-(-1)\cdot(-8+4)+(-1)\cdot(-4+3)=4-4+1=1$.`,
        r`$C_{12}=-\det\begin{bmatrix}2&-4\\1&-4\end{bmatrix}=-(-8+4)=4$. Então $b_{21}=4$.`,
        r`Conferência: a segunda linha da inversa é $(4,-3,2)$, e $(4,-3,2)\cdot(1,2,1)=0$, $(4,-3,2)\cdot(-1,-3,-2)=1$, $(4,-3,2)\cdot(-1,-4,-4)=0$: dá a segunda linha da identidade ✓.`,
      ],
      r`(A) $4$`,
      { options: ["$4$", "$5$", "$6$", "$7$", "$8$", "$9$"] },
    ),
    q(
      "Questão 7",
      r`Sejam $v=(9,-2,6)$ e $H=\{(x,y,z)\in\mathbb R^3\mid x+y-3z=0\}$. Calcule $w=\text{Proj}_H\,v$. O valor de $w_3$, a $3^{\text{a}}$ entrada de $w$, é:`,
      [
        r`$H$ é o plano com normal $n=(1,1,-3)$. Projetar no plano é tirar de $v$ a parte na direção da normal: $w=v-\dfrac{v\cdot n}{n\cdot n}\,n$.`,
        r`$v\cdot n=9-2-18=-11$ e $n\cdot n=1+1+9=11$, então o coeficiente é $-1$.`,
        r`$w=v+n=(10,-1,3)$. Conferindo: $10-1-9=0$, está em $H$ ✓. Logo $w_3=3$.`,
      ],
      r`(F) $3$`,
      { options: ["$-3$", "$-2$", "$-1$", "$1$", "$2$", "$3$"] },
    ),
    q(
      "Questão 8",
      r`Considere, em $\mathbb R^3$, o subespaço vetorial $H=\operatorname{span}\{(1,1,1),(2,3,3),(-1,-2,-2)\}$. Qual dos vetores abaixo pode gerar $H^\perp$ (com $*$ substituído por um valor apropriado)?`,
      [
        r`$(-1,-2,-2)=(1,1,1)-(2,3,3)$, então $H$ é o plano gerado por $(1,1,1)$ e $(2,3,3)$, e $H^\perp$ é uma reta.`,
        r`$H^\perp$: vetores $(a,b,c)$ com $a+b+c=0$ e $2a+3b+3c=0$. Da diferença, $b+c=0$, e então $a=0$. Fica $H^\perp=\operatorname{span}\{(0,1,-1)\}$.`,
        r`Um gerador tem a forma $(0,t,-t)$. Só a (A) serve, com $*=1$. Nas outras, a primeira entrada não é zero ou a segunda e a terceira não são opostas.`,
      ],
      r`(A) $(0,*,-1)$, com $*=1$`,
      { options: ["$(0,*,-1)$", "$(1,2,*)$", "$(*,-1,-3)$", "$(-1,0,*)$", "$(-4,*,-5)$", "$(-3,*,-4)$"] },
    ),
    q(
      "Questão 9",
      r`Sejam $A^{-1}=\begin{bmatrix}-1&p\\1&q\end{bmatrix}$ e $B^{-1}=\begin{bmatrix}2&1\\r&s\end{bmatrix}$. Se $\begin{bmatrix}x_1\\x_2\end{bmatrix}$ é a solução de $ABx=\begin{bmatrix}-2\\0\end{bmatrix}$, então $x_1$ é:`,
      [
        r`$x=(AB)^{-1}\begin{bmatrix}-2\\0\end{bmatrix}=B^{-1}A^{-1}\begin{bmatrix}-2\\0\end{bmatrix}$. Atenção à ordem: a inversa do produto troca a ordem.`,
        r`$A^{-1}\begin{bmatrix}-2\\0\end{bmatrix}=\begin{bmatrix}2\\-2\end{bmatrix}$: o zero apaga $p$ e $q$.`,
        r`$x_1$ é a primeira linha de $B^{-1}$ vezes $(2,-2)$: $2\cdot2+1\cdot(-2)=2$. As letras $r$, $s$ só entram em $x_2$.`,
      ],
      r`(B) $2$`,
      { options: ["$3$", "$2$", "$-1$", "$1$", "$0$", "$-2$"] },
    ),
    q(
      "Questão 10",
      r`Seja $T:\mathbb R^n\to\mathbb R^m$ uma transformação linear. Considere as afirmativas abaixo:

I. Se $n\le m$, então $T$ é injetiva.

II. $T$ é sobrejetiva se e só se $\dim(\text{núcleo}(T))=0$.`,
      [
        r`I: falsa. A transformação nula de $\mathbb R^2$ em $\mathbb R^3$ tem $n\le m$ e não é injetiva. $n\le m$ é necessário para ser injetiva, não suficiente.`,
        r`II: falsa. Núcleo zero é injetividade. Ex.: $T(x,y,z)=(x,y)$ é sobrejetiva e tem núcleo de dimensão 1. (A equivalência só vale quando $n=m$.)`,
      ],
      r`(A) Todas são falsas.`,
      { options: vf },
    ),
    q(
      "Questão 11",
      r`Seja $T:\mathbb R^6\to\mathbb R^{14}$ uma transformação linear injetiva. Qual é a dimensão da imagem de $T$?`,
      [
        r`Injetiva significa núcleo $\{\vec0\}$, dimensão 0.`,
        r`Núcleo e imagem: $\dim\text{Im}\,T=6-0=6$.`,
      ],
      r`(D) $6$`,
      { options: ["$3$", "$4$", "$5$", "$6$", "$7$", "$8$"] },
    ),
    q(
      "Questão 12",
      r`Encontre a solução $x=(x_1,x_2)$ de mínimos quadrados do sistema linear
$$\left[\begin{array}{cc|c}3&-6&-11\\-6&-2&1\\-2&-3&5\end{array}\right]$$
Assinale o valor de $x_2$:`,
      [
        r`Equações normais: $A^TA\,x=A^Tb$, com $A$ as duas primeiras colunas e $b=(-11,1,5)$.`,
        r`$A^TA$: $3^2+6^2+2^2=49$; produto das colunas $-18+12+6=0$; $6^2+2^2+3^2=49$. Então $A^TA=\begin{bmatrix}49&0\\0&49\end{bmatrix}$ (colunas ortogonais).`,
        r`$A^Tb=(-33-6-10,\ 66-2-15)=(-49,\ 49)$.`,
        r`$x=\dfrac1{49}(-49,49)=(-1,1)$. Logo $x_2=1$.`,
      ],
      r`(D) $1$`,
      { options: ["$-3$", "$-2$", "$-1$", "$1$", "$2$", "$3$"] },
    ),
    q(
      "Questão 13",
      r`O cosseno do ângulo entre $(1,2,2,0)$ e $(-2,1,2,0)$ é:`,
      [
        r`$\cos\theta=\dfrac{u\cdot v}{\|u\|\,\|v\|}$.`,
        r`$u\cdot v=-2+2+4+0=4$; $\|u\|=\sqrt{1+4+4}=3$ e $\|v\|=\sqrt{4+1+4}=3$.`,
        r`$\cos\theta=\dfrac49$.`,
      ],
      r`(E) $\dfrac49$`,
      {
        options: [r`$\frac{-2}{3}$`, r`$\frac{-4}{9}$`, r`$\frac{-2}{9}$`, r`$\frac{2}{9}$`, r`$\frac{4}{9}$`, r`$\frac{2}{3}$`],
      },
    ),
    q(
      "Questão 14",
      r`Qual das matrizes abaixo representa uma transformação linear injetiva?`,
      [
        r`A matriz é injetiva quando suas colunas são LI (núcleo só com o zero).`,
        r`(B) e (E) são $2\times3$: três colunas em $\mathbb R^2$ são sempre LD. Não podem ser injetivas.`,
        r`(C): a segunda coluna é $\frac32$ da primeira. (D): a segunda é $-1$ vez a primeira (determinante $16-16=0$). (F): a segunda é $-1$ vez a primeira. Todas LD.`,
        r`(A): $\det=1\cdot3-3\cdot0=3\neq0$. Colunas LI: injetiva.`,
      ],
      r`(A) $\begin{bmatrix}1&3\\0&3\end{bmatrix}$`,
      {
        options: [
          r`$\begin{bmatrix}1&3\\0&3\end{bmatrix}$`,
          r`$\begin{bmatrix}2&-2&-4\\3&-3&-6\end{bmatrix}$`,
          r`$\begin{bmatrix}-4&-6\\2&3\\6&9\end{bmatrix}$`,
          r`$\begin{bmatrix}-4&4\\4&-4\end{bmatrix}$`,
          r`$\begin{bmatrix}6&-2&4\\3&-1&2\end{bmatrix}$`,
          r`$\begin{bmatrix}6&-6\\-9&9\\-3&3\end{bmatrix}$`,
        ],
      },
    ),
  ],
};

const rt = (a: string, b: string, c: string, d: string) => `$\\begin{bmatrix}${a}&${b}\\\\${c}&${d}\\end{bmatrix}$`;
const s3 = String.raw`\frac{\sqrt3}{2}`;
const h = String.raw`\frac12`;
const bb = String.raw`\begin{bmatrix}\vec b_1&\vec b_2\end{bmatrix}`;
const vv = String.raw`\begin{bmatrix}\vec v_1&\vec v_2\end{bmatrix}`;
const m1 = String.raw`\begin{bmatrix}5&8\\4&9\end{bmatrix}`;
const m2 = String.raw`\begin{bmatrix}5&4\\8&9\end{bmatrix}`;

export const al_p2_2026_1: Exam = {
  slug: "p2-2026-1",
  title: "P2",
  semester: "2026.1",
  details: "Álgebra Linear, Segunda Prova",
  questions: [
    q(
      "Questão 1",
      r`Considere a base ortogonal de $\mathbb R^4$ $\beta=\{\vec q_1,\vec q_2,\vec q_3,\vec q_4\}$, com $\vec q_2=(1,1,0,-1)$, e o vetor $\vec v=(-12,2,0,-1)$. Calcule a $2^{\text{a}}$ coordenada de $\vec v$ com relação à base $\beta$.`,
      [
        r`Base ortogonal: $c_2=\dfrac{\vec v\cdot\vec q_2}{\vec q_2\cdot\vec q_2}$, sem precisar dos outros vetores.`,
        r`$\vec v\cdot\vec q_2=-12+2+0+1=-9$ e $\vec q_2\cdot\vec q_2=1+1+0+1=3$.`,
        r`$c_2=\dfrac{-9}{3}=-3$.`,
      ],
      r`(A) $-3$`,
      { options: ["$-3$", "$-2$", "$-1$", "$1$", "$2$", "$3$"] },
    ),
    q(
      "Questão 2",
      r`Encontre a solução de mínimos quadrados do sistema linear $A\vec x=\vec b$ representado por
$$\left[\begin{array}{cc|c}1&1&-2\\-1&0&-1\\-2&1&6\end{array}\right]$$
Assinale o valor de $x_2$, a $2^{\text{a}}$ entrada da solução $\vec x$.`,
      [
        r`Equações normais $A^TA\vec x=A^T\vec b$, com colunas $\vec a_1=(1,-1,-2)$, $\vec a_2=(1,0,1)$ e $\vec b=(-2,-1,6)$.`,
        r`$A^TA=\begin{bmatrix}6&-1\\-1&2\end{bmatrix}$ ($\vec a_1\cdot\vec a_1=6$, $\vec a_1\cdot\vec a_2=-1$, $\vec a_2\cdot\vec a_2=2$) e $A^T\vec b=(-2+1-12,\ -2+6)=(-13,\ 4)$.`,
        r`Determinante $12-1=11$. Por Cramer: $x_1=\dfrac{-26+4}{11}=-2$ e $x_2=\dfrac{24-13}{11}=1$.`,
      ],
      r`(D) $x_2=1$`,
      { options: ["$-3$", "$-2$", "$-1$", "$1$", "$2$", "$3$"] },
    ),
    q(
      "Questão 3",
      r`Seja $H$ a imagem da matriz $\begin{bmatrix}15&20&-15\\-9&-12&9\end{bmatrix}$. Então $H^\perp$ (complemento ortogonal de $H$) é:`,
      [
        r`A imagem é gerada pelas colunas: $(15,-9)=3(5,-3)$, $(20,-12)=4(5,-3)$, $(-15,9)=-3(5,-3)$. Então $H=\operatorname{span}\{(5,-3)\}$, uma reta em $\mathbb R^2$.`,
        r`$H^\perp$ é a reta perpendicular: $(a,b)$ com $5a-3b=0$, por exemplo $(3,5)$.`,
      ],
      r`(A) $\operatorname{span}\{(3,5)\}$`,
      {
        options: [
          r`$\operatorname{span}\{(3,5)\}$`,
          r`$\operatorname{span}\{(3,-5)\}$`,
          r`$\operatorname{span}\{(5,3)\}$`,
          r`$\operatorname{span}\{(5,-3)\}$`,
          r`$\{(0,0)\}$`,
          r`$\mathbb R^2$`,
        ],
      },
    ),
    q(
      "Questão 4",
      r`Um fenômeno físico é modelado por $y=ax+b$. Três experimentos foram realizados com os seguintes resultados: $(x_1,y_1)=(-1,-2)$, $(x_2,y_2)=(0,-1)$ e $(x_3,y_3)=(1,-6)$. Calcule o coeficiente $a$ do modelo que melhor aproxima os dados experimentais, no sentido dos mínimos quadrados.`,
      [
        r`Sistema $A\begin{bmatrix}a\\b\end{bmatrix}=\vec y$ com $A=\begin{bmatrix}-1&1\\0&1\\1&1\end{bmatrix}$ e $\vec y=(-2,-1,-6)$.`,
        r`$A^TA=\begin{bmatrix}2&0\\0&3\end{bmatrix}$ (os $x$ somam zero) e $A^T\vec y=(2+0-6,\ -2-1-6)=(-4,\ -9)$.`,
        r`$a=\dfrac{-4}{2}=-2$ e $b=\dfrac{-9}{3}=-3$. Reta: $y=-2x-3$.`,
      ],
      r`(B) $a=-2$`,
      { options: ["$-3$", "$-2$", "$-1$", "$1$", "$2$", "$3$"] },
    ),
    q(
      "Questão 5",
      r`Cosseno do ângulo entre $(1,0,-2,-2)$ e $(-2,0,2,-1)$:`,
      [
        r`Produto escalar: $-2+0-4+2=-4$.`,
        r`Normas: $\sqrt{1+4+4}=3$ e $\sqrt{4+4+1}=3$.`,
        r`$\cos\theta=\dfrac{-4}{9}$.`,
      ],
      r`(B) $-4/9$`,
      { options: ["$-2/3$", "$-4/9$", "$-2/9$", "$2/9$", "$4/9$", "$2/3$"] },
    ),
    q(
      "Questão 6",
      r`Sejam $H=\operatorname{span}\{(1,-2,3,1)\}$ e $\vec v=(8,6,-9,1)$. Calcule $\vec w=P_H\vec v$, a projeção ortogonal de $\vec v$ sobre $H$. O valor de $w_3$, a $3^{\text{a}}$ entrada de $\vec w$, é:`,
      [
        r`Projeção numa reta: $\vec w=\dfrac{\vec v\cdot\vec u}{\vec u\cdot\vec u}\vec u$, com $\vec u=(1,-2,3,1)$.`,
        r`$\vec v\cdot\vec u=8-12-27+1=-30$ e $\vec u\cdot\vec u=1+4+9+1=15$: coeficiente $-2$.`,
        r`$\vec w=-2\vec u=(-2,4,-6,-2)$, então $w_3=-6$.`,
      ],
      r`(F) $-6$`,
      { options: ["$-11$", "$-10$", "$-9$", "$-8$", "$-7$", "$-6$"] },
    ),
    q(
      "Questão 7",
      r`Sejam $\vec u=(5,1)$ e $\vec v=(3,-2)$. Assinale o valor de $k$ para que $\vec u+k\vec v$ seja ortogonal a $\vec v$.`,
      [
        r`$(\vec u+k\vec v)\cdot\vec v=0\Rightarrow\vec u\cdot\vec v+k\,\vec v\cdot\vec v=0$.`,
        r`$\vec u\cdot\vec v=15-2=13$ e $\vec v\cdot\vec v=9+4=13$. Então $13+13k=0$ e $k=-1$.`,
        r`Conferindo: $\vec u-\vec v=(2,3)$ e $(2,3)\cdot(3,-2)=0$ ✓.`,
      ],
      r`(C) $-1$`,
      { options: ["$-3$", "$-2$", "$-1$", "$1$", "$2$", "$3$"] },
    ),
    q(
      "Questão 8",
      r`Considere as afirmativas abaixo:

I. Se $\vec x$ é solução no sentido dos mínimos quadrados de $A\vec x=\vec b$, então $\vec b-A\vec x$ é ortogonal à imagem de $A$.

II. Se $\{\vec q_1,\vec q_2,\vec q_3\}$ é um conjunto ortogonal então $\{c_1\vec q_1,c_2\vec q_2,c_3\vec q_3\}$ também é ortogonal.`,
      [
        r`I: a solução de mínimos quadrados faz $A\vec x$ ser a projeção de $\vec b$ na imagem de $A$; o resíduo $\vec b-A\vec x$ é ortogonal a ela ($A^T(\vec b-A\vec x)=\vec0$). Verdadeira.`,
        r`II: $(c_i\vec q_i)\cdot(c_j\vec q_j)=c_ic_j(\vec q_i\cdot\vec q_j)=0$ para $i\neq j$. Verdadeira.`,
      ],
      r`(D) Todas são verdadeiras.`,
      { options: vf },
    ),
    q(
      "Questão 9",
      r`Seja $T(x,y,z)=(x-2y-2z,\ -2x+3y+5z,\ -2x+6y+z)$. Calcule $B=[T^{-1}]$, a matriz que representa a inversa de $T$. A entrada $b_{11}$ vale:`,
      [
        r`$[T]=M=\begin{bmatrix}1&-2&-2\\-2&3&5\\-2&6&1\end{bmatrix}$ e $B=M^{-1}$. Pela adjunta, $b_{11}=\dfrac{C_{11}}{\det M}$.`,
        r`$C_{11}=3\cdot1-5\cdot6=-27$.`,
        r`$\det M=1(3-30)+2(-2+10)-2(-12+6)=-27+16+12=1$.`,
        r`$b_{11}=-27$.`,
      ],
      r`(B) $-27$`,
      { options: ["$-28$", "$-27$", "$-26$", "$-25$", "$-24$", "$-23$"] },
    ),
    q(
      "Questão 10",
      r`Seja $T:\mathbb R^2\to\mathbb R^3$ a transformação linear que satisfaz: $T(1,-1)=(0,2,-1)$ e $T(-1,2)=(-1,-3,3)$. Determine $(a,b,c)=T(-3,4)$. Assinale o valor de $a$.`,
      [
        r`Escreva $(-3,4)=\alpha(1,-1)+\beta(-1,2)$: $\alpha-\beta=-3$ e $-\alpha+2\beta=4$. Somando, $\beta=1$, e $\alpha=-2$.`,
        r`Por linearidade: $T(-3,4)=-2(0,2,-1)+1(-1,-3,3)=(-1,-7,5)$.`,
      ],
      r`(F) $a=-1$`,
      { options: ["$-6$", "$-5$", "$-4$", "$-3$", "$-2$", "$-1$"] },
    ),
    q(
      "Questão 11",
      r`Seja $T(x_1,x_2,x_3,x_4)=(x_1-x_2-2x_3-x_4,\ 2x_1-5x_2-3x_3-3x_4,\ x_1-7x_2-3x_3-4x_4)$. A dimensão da imagem de $T$ é:`,
      [
        r`A dimensão da imagem é o posto da matriz $\begin{bmatrix}1&-1&-2&-1\\2&-5&-3&-3\\1&-7&-3&-4\end{bmatrix}$.`,
        r`$L_2-2L_1=(0,-3,1,-1)$ e $L_3-L_1=(0,-6,-1,-3)$. Depois, $L_3-2L_2=(0,0,-3,-1)$.`,
        r`Três pivôs: posto 3. A imagem é todo o $\mathbb R^3$.`,
      ],
      r`(D) $3$`,
      { options: ["$0$", "$1$", "$2$", "$3$", "$4$", "$5$"] },
    ),
    q(
      "Questão 12",
      r`Considere uma transformação linear $T:\mathbb R^{36}\to\mathbb R^{20}$. A dimensão do núcleo de $T$ não pode ser:`,
      [
        r`$\dim\text{Nuc}\,T=36-\dim\text{Im}\,T$, e a imagem fica dentro de $\mathbb R^{20}$: $\dim\text{Im}\,T\le20$.`,
        r`Então $\dim\text{Nuc}\,T\ge16$. Qualquer valor de 16 a 36 é possível; 14 não.`,
      ],
      r`(A) $14$`,
      { options: ["$14$", "$16$", "$19$", "$23$", "$32$", "$36$"] },
    ),
    q(
      "Questão 13",
      r`Considere as transformações lineares de $\mathbb R^2$ em $\mathbb R^2$: rotação $R$ de $150^\circ$ em torno de $\vec0$ no sentido anti-horário e reflexão $T$ através do eixo $y$. A matriz da composição $RT$ é:`,
      [
        r`$[R]=\begin{bmatrix}\cos150^\circ&-\sin150^\circ\\\sin150^\circ&\cos150^\circ\end{bmatrix}=\begin{bmatrix}-\frac{\sqrt3}2&-\frac12\\\frac12&-\frac{\sqrt3}2\end{bmatrix}$ e $[T]=\begin{bmatrix}-1&0\\0&1\end{bmatrix}$.`,
        r`$RT$ aplica $T$ primeiro. $[R][T]$ troca o sinal da primeira coluna de $[R]$ e mantém a segunda.`,
        r`$[RT]=\begin{bmatrix}\frac{\sqrt3}2&-\frac12\\-\frac12&-\frac{\sqrt3}2\end{bmatrix}$, que é a (A), com as linhas separadas por ";".`,
      ],
      r`(A) $\begin{bmatrix}\frac{\sqrt3}2&-\frac12\\-\frac12&-\frac{\sqrt3}2\end{bmatrix}$`,
      {
        options: [
          rt(s3, `-${h}`, `-${h}`, `-${s3}`),
          rt(s3, h, h, `-${s3}`),
          rt("0", "0", h, `-${s3}`),
          rt("0", `-${h}`, "0", `-${s3}`),
          rt(`-${s3}`, `-${h}`, `-${h}`, s3),
          rt(`-${s3}`, `-${h}`, "0", "0"),
        ],
      },
    ),
    q(
      "Questão 14",
      r`Seja $A\in\mathbb R^{m\times n}$. Considere as afirmativas abaixo:

I. Se $\vec b\in\text{Imagem}\,A$ e $n<m$ então $A\vec x=\vec b$ tem infinitas soluções.

II. Se $\text{Imagem}\,A=\mathbb R^m$, então $A\vec x=\vec b$ tem solução única para todo $\vec b\in\mathbb R^m$.`,
      [
        r`I: falsa. $A=\begin{bmatrix}1\\0\end{bmatrix}$ ($m=2$, $n=1$) e $\vec b=(1,0)$: a solução $x=1$ é única. Com $n<m$ as colunas podem ser LI, e aí a solução é única.`,
        r`II: falsa. Imagem $=\mathbb R^m$ garante existência, não unicidade. Ex.: $A=\begin{bmatrix}1&1\end{bmatrix}$, imagem $\mathbb R$, mas $x_1+x_2=b$ tem infinitas soluções.`,
      ],
      r`(A) Todas são falsas.`,
      { options: vf },
    ),
    q(
      "Questão 15",
      r`Sejam $\beta=\{\vec b_1,\vec b_2\}$ uma base de $\mathbb R^2$ e $\{\vec v_1,\vec v_2\}$ um conjunto linearmente independente. Se as coordenadas na base $\beta$ destes vetores são $[\vec v_1]_\beta=(5,4)$ e $[\vec v_2]_\beta=(8,9)$, então:`,
      [
        r`As coordenadas dizem $\vec v_1=5\vec b_1+4\vec b_2$ e $\vec v_2=8\vec b_1+9\vec b_2$.`,
        r`Em forma matricial, as coordenadas entram como colunas: $${vv}=${bb}${m1}$.`,
        r`A matriz $${m1}$ tem determinante $45-32=13\neq0$. Multiplicando à direita pela inversa: $${bb}=${vv}${m1}^{-1}$.`,
      ],
      r`(A) $${bb}=${vv}${m1}^{-1}$`,
      {
        options: [
          `$${bb}=${vv}${m1}^{-1}$`,
          `$${bb}=${vv}${m2}^{-1}$`,
          `$${bb}=${m1}^{-1}${vv}$`,
          `$${bb}=${m2}^{-1}${vv}$`,
          `$${bb}=${vv}${m1}$`,
          `$${bb}=${vv}${m2}$`,
        ],
      },
    ),
  ],
};
