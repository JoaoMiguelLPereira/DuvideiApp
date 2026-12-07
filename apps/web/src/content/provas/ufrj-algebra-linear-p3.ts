import type { Exam, ExamQuestion } from "./types";

/**
 * Terceiras provas de Álgebra Linear da UFRJ: determinantes, autovalores,
 * autovetores, diagonalização e formas quadráticas. Os enunciados são os das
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

export const al_p3_2026_1: Exam = {
  slug: "p3-2026-1",
  title: "P3",
  semester: "2026.1",
  details: "Álgebra Linear, Terceira Prova",
  questions: [
    q(
      "Questão 1",
      r`Seja $A$ uma matriz $2\times2$ com autovetor $(1,-2)$ associado ao autovalor $5$ e autovetor $(0,-1)$ associado ao autovalor $2$.

Determine $A$ e assinale o valor de sua entrada $a_{21}$.`,
      [
        r`Diagonalização: $A=PDP^{-1}$ com $P=\begin{bmatrix}1&0\\-2&-1\end{bmatrix}$ (autovetores nas colunas) e $D=\begin{bmatrix}5&0\\0&2\end{bmatrix}$.`,
        r`$\det P=-1$ e $P^{-1}=\begin{bmatrix}1&0\\-2&-1\end{bmatrix}$ (aqui $P$ é a própria inversa).`,
        r`$PD=\begin{bmatrix}5&0\\-10&-2\end{bmatrix}$ e $A=PDP^{-1}=\begin{bmatrix}5&0\\-10+4&2\end{bmatrix}=\begin{bmatrix}5&0\\-6&2\end{bmatrix}$.`,
        r`Conferindo: $A(1,-2)=(5,-6-4)=(5,-10)$ ✓ e $A(0,-1)=(0,-2)$ ✓. Logo $a_{21}=-6$.`,
      ],
      r`(D) $-6$`,
      { options: ["$-9$", "$-8$", "$-7$", "$-6$", "$-5$", "$-4$"] },
    ),
    q(
      "Questão 2",
      r`A imagem de um círculo de raio $1$ pela transformação linear $T=\begin{bmatrix}-3&1\\-1&3\end{bmatrix}$ é uma elipse. A área desta elipse é:`,
      [
        r`Uma transformação linear multiplica áreas por $|\det T|$.`,
        r`$\det T=(-3)(3)-(1)(-1)=-9+1=-8$, então o fator é $8$.`,
        r`Área do círculo $\pi$; área da elipse $8\pi$.`,
      ],
      r`(D) $8\pi$`,
      { options: [r`$5\pi$`, r`$6\pi$`, r`$7\pi$`, r`$8\pi$`, r`$9\pi$`, r`$10\pi$`] },
    ),
    q(
      "Questão 3",
      r`Uma matriz $A$, $2\times2$, possui autovetor $(1,1)$ associado ao autovalor $1$ e autovetor $(1,-1)$ associado ao autovalor $-\frac17$.

Se $\vec v=(7,3)$, calcule $(x,y)=\lim_{n\to\infty}A^n\vec v$. Então $x$ vale:`,
      [
        r`Escreva $\vec v$ na base de autovetores: $(7,3)=\alpha(1,1)+\beta(1,-1)$, com $\alpha+\beta=7$ e $\alpha-\beta=3$: $\alpha=5$, $\beta=2$.`,
        r`$A^n\vec v=5\cdot1^n(1,1)+2\left(-\tfrac17\right)^n(1,-1)$.`,
        r`Como $\left|-\frac17\right|<1$, o segundo termo vai a zero: o limite é $(5,5)$.`,
      ],
      r`(D) $x=5$`,
      { options: ["$2$", "$3$", "$4$", "$5$", "$6$", "$7$"] },
    ),
    q(
      "Questão 4",
      r`O maior autovalor de $\begin{bmatrix}4&-1\\2&1\end{bmatrix}$ é:`,
      [
        r`Para $2\times2$: $\lambda^2-(\text{traço})\lambda+\det=0$. Traço $5$, determinante $4+2=6$.`,
        r`$\lambda^2-5\lambda+6=(\lambda-2)(\lambda-3)=0$: autovalores $2$ e $3$.`,
      ],
      r`(C) $3$`,
      { options: ["$1$", "$2$", "$3$", "$4$", "$5$", "$6$"] },
    ),
    q(
      "Questão 5",
      r`Seja $A$ uma matriz $2\times2$ com autovetor $(1,-3)$ associado ao autovalor $\sqrt[3]2$ e autovetor $(1,-4)$ associado ao autovalor $\sqrt2$.

Calcule a matriz $B=A^6$. Sua entrada $b_{2,2}$ é:`,
      [
        r`$A^6$ tem os mesmos autovetores, com autovalores elevados à sexta: $(\sqrt[3]2)^6=4$ e $(\sqrt2)^6=8$.`,
        r`$B=PDP^{-1}$ com $P=\begin{bmatrix}1&1\\-3&-4\end{bmatrix}$, $D=\begin{bmatrix}4&0\\0&8\end{bmatrix}$. $\det P=-4+3=-1$, então $P^{-1}=\begin{bmatrix}4&1\\-3&-1\end{bmatrix}$.`,
        r`$PD=\begin{bmatrix}4&8\\-12&-32\end{bmatrix}$. A entrada $(2,2)$ de $B$ é a linha 2 de $PD$ vezes a coluna 2 de $P^{-1}$: $(-12)(1)+(-32)(-1)=20$.`,
        r`Conferindo: $B=\begin{bmatrix}-8&-4\\48&20\end{bmatrix}$ e $B(1,-3)=(4,-12)=4(1,-3)$ ✓.`,
      ],
      r`(A) $20$`,
      { options: ["$20$", "$24$", "$28$", "$32$", "$36$", "$40$"] },
    ),
    q(
      "Questão 6",
      r`Segue o gráfico de $f(x,y)=ax^2+bxy+cy^2$.

(Figura: uma superfície em forma de cúpula, com o topo na origem e descendo em todas as direções; o eixo $z$ aponta para cima.)

Que opção pode conter autovalores de $\begin{bmatrix}a&b/2\\b/2&c\end{bmatrix}$?`,
      [
        r`Nos eixos principais (autovetores da matriz simétrica), $f=\lambda_1u^2+\lambda_2v^2$. O formato do gráfico depende só dos sinais dos autovalores.`,
        r`A cúpula desce em todas as direções a partir da origem: $f<0$ fora da origem. A forma é negativa definida, então os dois autovalores são negativos.`,
        r`Um autovalor zero daria uma calha (constante numa direção); sinais opostos dariam uma sela; os dois positivos, uma tigela para cima. Só (B) tem os dois negativos.`,
      ],
      r`(B) $-8$ e $-7$`,
      { options: ["$0$ e $7$", "$-8$ e $-7$", "$-7$ e $0$", "$-7$ e $8$", "$7$ e $8$"] },
    ),
    q(
      "Questão 7",
      r`Seja $A$ uma matriz quadrada. Pode-se afirmar que:`,
      [
        r`(C) é o teorema espectral: toda matriz simétrica (real) é diagonalizável, inclusive por uma matriz ortogonal.`,
        r`(A) falha: $\begin{bmatrix}1&1\\0&1\end{bmatrix}$ é invertível e não é diagonalizável. (B) falha: a matriz nula é simétrica e não é invertível.`,
        r`(D) falha: $\begin{bmatrix}1&1\\0&2\end{bmatrix}$ tem autovalores distintos (é diagonalizável) e não é simétrica. (E) falha pelo mesmo exemplo de (A).`,
      ],
      r`(C) Se $A$ é simétrica, então $A$ é diagonalizável.`,
      {
        options: [
          r`Se $A$ é invertível, então $A$ é diagonalizável.`,
          r`Se $A$ é simétrica, então $A$ é invertível.`,
          r`Se $A$ é simétrica, então $A$ é diagonalizável.`,
          r`Se $A$ é diagonalizável, então $A$ é simétrica.`,
          r`Se $A$ é invertível, então $A$ é simétrica.`,
        ],
      },
    ),
    q(
      "Questão 8",
      r`Sejam $A$ e $B$ matrizes $n\times n$, com $A$ invertível, e seja $\alpha$ um escalar. Assinale a afirmativa **falsa**.`,
      [
        r`(A), (C), (D) e (E) são propriedades do determinante: multiplicativo, $\det A^{-1}=1/\det A$, $\det A^T=\det A$ e cada uma das $n$ linhas multiplicada por $\alpha$ tira um fator $\alpha$.`,
        r`(B) é falsa: o determinante não é aditivo. Com $A=B=I_2$: $\det(2I)=4$, mas $\det I+\det I=2$.`,
      ],
      r`(B) $\det(A+B)=\det(A)+\det(B)$`,
      {
        options: [
          r`$\det(AB)=\det(A)\det(B)$`,
          r`$\det(A+B)=\det(A)+\det(B)$`,
          r`$\det(A^{-1})=(\det(A))^{-1}$`,
          r`$\det(A^T)=\det(A)$`,
          r`$\det(\alpha A)=\alpha^n\det(A)$`,
        ],
      },
    ),
    q(
      "Questão 9",
      r`Se $\begin{bmatrix}4&3\\-2&-1\end{bmatrix}=P\begin{bmatrix}a&0\\0&b\end{bmatrix}P^{-1}$, com $a<b$, então a $2^{\text{a}}$ coluna da matriz $P$ é múltipla de:`,
      [
        r`$a$ e $b$ são os autovalores: traço $3$, determinante $-4+6=2$, então $\lambda^2-3\lambda+2=0$, $\lambda=1$ ou $2$. Com $a<b$: $b=2$.`,
        r`A segunda coluna de $P$ é autovetor de $b=2$: $(M-2I)=\begin{bmatrix}2&3\\-2&-3\end{bmatrix}$, ou seja, $2x+3y=0$, com solução $(3,-2)$.`,
        r`Conferindo: $\begin{bmatrix}4&3\\-2&-1\end{bmatrix}\begin{bmatrix}3\\-2\end{bmatrix}=\begin{bmatrix}6\\-4\end{bmatrix}=2\begin{bmatrix}3\\-2\end{bmatrix}$ ✓.`,
      ],
      r`(E) $\begin{bmatrix}3\\-2\end{bmatrix}$`,
      {
        options: [
          r`$\begin{bmatrix}3\\-6\end{bmatrix}$`,
          r`$\begin{bmatrix}3\\-5\end{bmatrix}$`,
          r`$\begin{bmatrix}3\\-4\end{bmatrix}$`,
          r`$\begin{bmatrix}3\\-3\end{bmatrix}$`,
          r`$\begin{bmatrix}3\\-2\end{bmatrix}$`,
        ],
      },
    ),
    q(
      "Questão 10",
      r`Seja $\{\vec v_1,\vec v_2,\vec v_3,\vec v_4\}$ uma base do $\mathbb R^4$. Se $A$ é uma matriz $4\times4$ tal que $\vec v_1$ e $\vec v_2$ são autovetores associados ao autovalor $3$ e $\vec v_3$ e $\vec v_4$ são autovetores associados ao autovalor $-1$, então o determinante de $A$ vale:`,
      [
        r`Há uma base de autovetores, então $A=PDP^{-1}$ com $D=\text{diag}(3,3,-1,-1)$.`,
        r`$\det A=\det D=3\cdot3\cdot(-1)\cdot(-1)=9$.`,
      ],
      r`(B) $9$`,
      { options: ["$-2$", "$9$", "$-3$", "$2$", "$3$", "$-9$"] },
    ),
    q(
      "Questão 11",
      r`Seja $A\in\mathbb R^{n\times n}$. Considere as afirmativas abaixo:

I. A multiplicidade geométrica de um autovalor de $A$ é sempre igual à multiplicidade algébrica desse autovalor.

II. Se $A$ tem um autovalor com multiplicidade algébrica igual a $2$ então $A$ não é diagonalizável.`,
      [
        r`I: falsa. Em geral só vale $1\le$ geométrica $\le$ algébrica. Ex.: $\begin{bmatrix}1&1\\0&1\end{bmatrix}$ tem $\lambda=1$ com algébrica 2 e geométrica 1.`,
        r`II: falsa. A identidade $2\times2$ tem $\lambda=1$ com multiplicidade algébrica 2 e já é diagonal.`,
      ],
      r`(A) Todas são falsas.`,
      { options: vf },
    ),
    q(
      "Questão 12",
      r`Calcule o seguinte determinante:
$$\det\begin{pmatrix}0&5&5&5\\1&1&1&1\\1&-4&-2&-2\\-1&-6&-6&-7\end{pmatrix}$$`,
      [
        r`Zere a primeira coluna usando a linha 2: $L_3-L_2=(0,-5,-3,-3)$ e $L_4+L_2=(0,-5,-5,-6)$. Essas operações não mudam o determinante.`,
        r`Expandindo pela primeira coluna, só sobra o 1 da posição $(2,1)$, com sinal $(-1)^{2+1}=-1$: $\det=-\det\begin{bmatrix}5&5&5\\-5&-3&-3\\-5&-5&-6\end{bmatrix}$.`,
        r`Somando a linha 1 às outras duas: $\begin{bmatrix}5&5&5\\0&2&2\\0&0&-1\end{bmatrix}$, triangular, com determinante $5\cdot2\cdot(-1)=-10$.`,
        r`Total: $-(-10)=10$.`,
      ],
      r`(C) $10$`,
      { options: ["$8$", "$9$", "$10$", "$11$", "$12$", "$13$"] },
    ),
    q(
      "Questão 13",
      r`Dado que $(1,a,b)$ é um autovetor associado ao autovalor $\lambda=5$ da matriz $\begin{bmatrix}-3&1&-2\\0&5&3\\0&0&7\end{bmatrix}$, assinale o valor de $a$.`,
      [
        r`Resolva $(A-5I)\vec v=\vec0$ com $A-5I=\begin{bmatrix}-8&1&-2\\0&0&3\\0&0&2\end{bmatrix}$.`,
        r`As duas últimas linhas dão $b=0$.`,
        r`Primeira linha: $-8\cdot1+a-2\cdot0=0$, então $a=8$. Autovetor $(1,8,0)$.`,
      ],
      r`(F) $a=8$`,
      { options: ["$3$", "$4$", "$5$", "$6$", "$7$", "$8$"] },
    ),
    q(
      "Questão 14",
      r`Assinale a matriz abaixo que possui dois autovetores ortogonais. Dica: não é necessário calcular os autovetores.`,
      [
        r`Matrizes simétricas têm autovetores ortogonais (teorema espectral). Basta procurar a simétrica, com $a_{12}=a_{21}$.`,
        r`Só (B) é simétrica: $a_{12}=a_{21}=-6$.`,
      ],
      r`(B) $\begin{bmatrix}5&-6\\-6&-9\end{bmatrix}$`,
      {
        options: [
          r`$\begin{bmatrix}-6&5\\-5&-9\end{bmatrix}$`,
          r`$\begin{bmatrix}5&-6\\-6&-9\end{bmatrix}$`,
          r`$\begin{bmatrix}0&-6\\-9&-1\end{bmatrix}$`,
          r`$\begin{bmatrix}5&9\\-5&9\end{bmatrix}$`,
          r`$\begin{bmatrix}5&-6\\0&5\end{bmatrix}$`,
          r`$\begin{bmatrix}-9&9\\-6&6\end{bmatrix}$`,
        ],
      },
    ),
  ],
};
